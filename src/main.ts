import type { CombatEvent, StageDef } from './core/types.ts';
import { TacticalEngine } from './core/engine.ts';
import { loadSave, resetSave } from './core/progression.ts';
import {
  clearCustomStages,
  clearDraftStage,
  loadCustomStages,
  loadDraftStage,
  parseStageJson,
  syncElevMapFromLayers,
  upsertCustomStage,
  validateStage,
} from './core/customStages.ts';
import { loadProjectStages } from './core/stageStorage.ts';
import { SKILLS } from './data/skills.ts';
import { STAGES } from './data/stages.ts';
import { SoundEngine } from './audio/sfx.ts';
import { ensureStageImage, loadAssetBank } from './render/assets.ts';
import { HD2DRenderer } from './render/renderer.ts';
import { GameHUD, type HudState } from './ui/hud.ts';

async function bootstrap(): Promise<void> {
  const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
  const sfx = new SoundEngine();

  const projectLoad = await loadProjectStages();
  const builtInIds = new Set<string>(STAGES.map((s) => s.id));
  const stageList: StageDef[] = STAGES.map((s) => s);
  const projectIds = new Set<string>();

  // Project stages saved in assets/stages/*.json override built-in stages with the same id
  // so edits saved via the Editor show up immediately in index.html too.
  for (const st of projectLoad.stages) {
    if (st.layers?.length) syncElevMapFromLayers(st);
    projectIds.add(st.id);
    const existingIdx = stageList.findIndex((s) => s.id === st.id);
    if (existingIdx >= 0) stageList[existingIdx] = st;
    else stageList.push(st);
  }
  for (const st of loadCustomStages()) {
    if (projectIds.has(st.id) || builtInIds.has(st.id)) continue;
    if (stageList.some((s) => s.id === st.id)) continue;
    if (st.layers?.length) syncElevMapFromLayers(st);
    stageList.push(st);
  }
  let stagesRef: StageDef[] = stageList;
  let draftStageId: string | null = null;

  const params = new URLSearchParams(window.location.search);
  const wantDraft = params.get('stage') === 'draft';
  if (wantDraft) {
    const draft = loadDraftStage();
    if (draft) {
      if (draft.layers?.length) syncElevMapFromLayers(draft);
      draftStageId = draft.id;
      stagesRef = [...stagesRef.filter((s) => s.id !== draft.id), draft];
    }
  }

  let stageIdx = wantDraft && draftStageId ? stagesRef.findIndex((s) => s.id === draftStageId) : 0;
  if (stageIdx < 0) stageIdx = 0;

  const save = loadSave();
  const engine = new TacticalEngine(stagesRef[stageIdx], SKILLS, save);
  const bank = await loadAssetBank();
  const renderer = new HD2DRenderer(canvas, bank);
  renderer.resetVisuals(engine);

  const ui: HudState = {
    started: false,
    busy: false,
    autoMode: false,
    showRolePanel: false,
    muted: false,
    mode: 'move',
    showSkills: false,
    selectedSkillId: null,
    hoverTile: null,
    stageIndex: stageIdx,
    totalStages: stagesRef.length,
    treeOpen: false,
    selectedTreeHero: 'h1',
  };

  let aiToken = 0;

  function isCustomIndex(idx: number): boolean {
    const st = stagesRef[idx];
    return Boolean(st && (!builtInIds.has(st.id) || st.id === draftStageId));
  }

  async function preloadStageLayers(stage: StageDef): Promise<void> {
    const tasks: Promise<unknown>[] = [];
    if (stage.skyBackgroundUrl) {
      tasks.push(ensureStageImage(bank, stage.skyBackgroundUrl).catch(() => null));
    }
    if (stage.paintedBackdrop?.imageUrl) {
      tasks.push(ensureStageImage(bank, stage.paintedBackdrop.imageUrl).catch(() => null));
    }
    await Promise.all(tasks);
  }

  function playEventsAudio(events: CombatEvent[]): void {
    for (const ev of events) {
      switch (ev.type) {
        case 'move': sfx.step(); break;
        case 'undo': sfx.undo(); break;
        case 'attack': {
          const sk = engine.getSkillDef(ev.skillId);
          if (sk?.id.includes('flecha') || sk?.id.includes('tiro') || sk?.id.includes('chuva')) sfx.arrow();
          else if (sk?.element === 'light' && sk.kind === 'damage') sfx.solar();
          else if (sk?.id.includes('impacto')) sfx.shieldSlam();
          else if (sk?.element === 'wind' || sk?.element === 'storm') sfx.wind();
          else if (sk?.kind === 'damage' || sk?.kind === 'dash') sfx.slash();
          break;
        }
        case 'heal': sfx.heal(); break;
        case 'shield': sfx.shield(); break;
        case 'collision': sfx.collision(); break;
        case 'barrel-explode': sfx.explosion(); break;
        case 'ringout': sfx.fall(); break;
        case 'xp': if (ev.leveledUp) sfx.ultimate(); break;
        case 'end':
          ev.winner === 'hero' ? sfx.victory() : sfx.defeat();
          break;
      }
    }
  }

  function applyEvents(events: CombatEvent[]): void {
    playEventsAudio(events);
    renderer.handleEvents(engine, events, (unitId) => {
      engine.completeFall(unitId);
      hud.update(engine, ui);
    });
    if (events.some((e) => e.type === 'end')) {
      ui.busy = true;
      window.setTimeout(() => {
        hud.showEndModal(engine, stageIdx, stagesRef.length, isCustomIndex(stageIdx));
      }, 680);
    }
  }

  function refreshStageChips(): void {
    ui.totalStages = stagesRef.length;
    hud.renderStageChips(
      stagesRef.map((s) => (s.id === draftStageId ? `Rascunho: ${s.name}` : s.name)),
      engine.save.completedStages,
      stagesRef.map((s) => s.id),
      stageIdx,
      stagesRef.map((_, i) => isCustomIndex(i))
    );
    hud.updateTitlePointsBadge(engine);
  }

  function beginActiveTurn(fromStartEvents?: CombatEvent[]): void {
    const events = fromStartEvents ?? [];
    if (events.length > 0) applyEvents(events);
    if (engine.state.ended) {
      hud.update(engine, ui);
      return;
    }

    ui.mode = 'move';
    ui.selectedSkillId = null;
    ui.showSkills = false;
    const act = engine.getActive();
    if (!act) {
      ui.busy = false;
      return;
    }

    if (act.team === 'enemy' || ui.autoMode) {
      ui.busy = true;
      hud.update(engine, ui);
      hud.toast(`Vez de ${act.name}...`, 1050);
      const token = ++aiToken;
      window.setTimeout(() => runAI(token), 520);
    } else {
      ui.busy = false;
      hud.update(engine, ui);
      sfx.turnChime();
      hud.toast(`${act.name} — ${act.pa} PA / ${act.pm} PM`);
    }
  }

  function runAI(token: number): void {
    if (token !== aiToken || engine.state.ended || !ui.started) return;
    const act = engine.getActive();
    if (!act || !act.alive || act.falling) {
      // Never get stuck in busy state if active unit died before acting
      beginActiveTurn(engine.endTurn());
      return;
    }
    const decision = engine.decideAI();
    if (decision.moveTo) {
      const mEvents = engine.moveActive(decision.moveTo);
      applyEvents(mEvents);
      hud.update(engine, ui);
    }
    const delay = decision.moveTo ? 520 : 180;
    window.setTimeout(() => {
      if (token !== aiToken || engine.state.ended) return;
      if (decision.skill && decision.targetCoord) {
        const sEvents = engine.castSkill(decision.skill.id, decision.targetCoord);
        applyEvents(sEvents);
        hud.update(engine, ui);
      }
      window.setTimeout(() => {
        if (token !== aiToken || engine.state.ended) return;
        const endEvents = engine.endTurn();
        beginActiveTurn(endEvents);
      }, 580);
    }, delay);
  }

  function startStage(idx: number, showHud = true): void {
    aiToken++;
    sfx.unlock();
    stageIdx = Math.max(0, Math.min(stagesRef.length - 1, idx));
    const stage = stagesRef[stageIdx];
    ui.stageIndex = stageIdx;
    ui.totalStages = stagesRef.length;
    ui.busy = false;
    ui.autoMode = false;
    ui.mode = 'move';
    ui.selectedSkillId = null;
    ui.showSkills = false;
    ui.hoverTile = null;
    ui.treeOpen = false;
    hud.renderSkillTree(engine, ui);
    hud.hideEndModal();
    const events = engine.loadStage(stage);
    renderer.resetVisuals(engine);
    refreshStageChips();
    void preloadStageLayers(stage);
    if (showHud) {
      ui.started = true;
      hud.showBattleHUD(true);
      beginActiveTurn(events);
    }
  }

  function toggleHeroSkills(): void {
    if (!ui.started || ui.busy || ui.autoMode || engine.state.ended) return;
    const act = engine.getActive();
    if (!act || act.team !== 'hero') return;
    sfx.unlock();
    sfx.click();
    ui.showSkills = !ui.showSkills;
    if (!ui.showSkills && ui.mode === 'skill') {
      ui.mode = 'move';
      ui.selectedSkillId = null;
    }
    hud.update(engine, ui);
  }

  function selectSkill(skillId: string): void {
    if (!ui.started || ui.busy || ui.autoMode || engine.state.ended) return;
    sfx.unlock();
    sfx.click();
    const sk = engine.getActiveSkill(skillId);
    if (!sk) return;
    // Instant self-cast buff (Bastião Sagrado)
    if (sk.selfCastOnly && sk.kind === 'buff') {
      const act = engine.getActive();
      if (act && act.pa >= sk.pa) {
        applyEvents(engine.castSkill(skillId, { x: act.x, y: act.y, layerId: act.layerId }));
        ui.mode = 'move';
        ui.selectedSkillId = null;
        ui.showSkills = false;
        hud.update(engine, ui);
        return;
      }
    }
    ui.mode = 'skill';
    ui.selectedSkillId = skillId;
    hud.toast(`${sk.name} Lv${sk.level}: ${sk.summary}`, 2400);
    hud.update(engine, ui);
  }

  const hud = new GameHUD({
    onSelectStage: (idx) => {
      sfx.unlock();
      sfx.click();
      startStage(idx, false);
    },
    onStartBattle: () => startStage(stageIdx, true),
    onResetStage: () => startStage(stageIdx, true),
    onNextStage: () => startStage(stageIdx + 1, true),
    onOpenSkillTree: () => {
      // Only accessible between battles (title screen or post-battle modal)
      sfx.unlock();
      sfx.click();
      ui.treeOpen = true;
      hud.renderSkillTree(engine, ui);
    },
    onCloseSkillTree: () => {
      sfx.click();
      ui.treeOpen = false;
      hud.renderSkillTree(engine, ui);
      refreshStageChips();
    },
    onSelectTreeHero: (heroId) => {
      sfx.click();
      ui.selectedTreeHero = heroId;
      hud.renderSkillTree(engine, ui);
    },
    onUpgradeSkill: (heroId, skillId) => {
      sfx.unlock();
      if (engine.upgradeSkill(heroId, skillId)) {
        sfx.heal();
        hud.renderSkillTree(engine, ui);
        refreshStageChips();
      }
    },
    onResetSave: () => {
      sfx.unlock();
      sfx.undo();
      engine.replaceSave(resetSave());
      hud.renderSkillTree(engine, ui);
      refreshStageChips();
      hud.toast('Save resetado — 2 pts livres por herói!');
    },
    onToggleAuto: () => {
      sfx.unlock();
      sfx.click();
      ui.autoMode = !ui.autoMode;
      if (ui.autoMode) ui.showRolePanel = true;
      const act = engine.getActive();
      if (ui.autoMode && act && act.team === 'hero' && !ui.busy && !engine.state.ended) {
        ui.busy = true;
        const token = ++aiToken;
        runAI(token);
      }
      hud.update(engine, ui);
    },
    onToggleRolePanel: () => {
      sfx.unlock();
      sfx.click();
      ui.showRolePanel = !ui.showRolePanel;
      hud.renderAutoRolePanel(engine, ui);
    },
    onSetHeroAIRole: (heroId, role) => {
      sfx.unlock();
      sfx.click();
      engine.setAIRole(heroId, role);
      const labels: Record<string, string> = {
        aggressive: 'Agressivo',
        tactical: 'Tático',
        guardian: 'Guardião',
        support: 'Suporte',
      };
      const heroNames: Record<string, string> = { h1: 'Cavaleiro', h2: 'Arqueiro', h3: 'Sacerdotisa' };
      hud.toast(`${heroNames[heroId] ?? 'Herói'}: modo ${labels[role] ?? role}`);
      hud.renderAutoRolePanel(engine, ui);
    },
    onToggleMute: () => {
      sfx.unlock();
      sfx.muted = !sfx.muted;
      ui.muted = sfx.muted;
      hud.update(engine, ui);
    },
    onRotate: (dir) => {
      sfx.unlock();
      if (engine.state.stage.paintedBackdrop) {
        hud.toast('Ângulo fixo no cenário ilustrado.', 1600);
        return;
      }
      sfx.rotate();
      renderer.cam.rotation = (((renderer.cam.rotation + dir) % 4) + 4) % 4 as 0 | 1 | 2 | 3;
    },
    onToggleSkills: toggleHeroSkills,
    onSelectSkill: selectSkill,
    onReturnOrPass: () => {
      if (!ui.started || ui.busy || ui.autoMode || engine.state.ended) return;
      const act = engine.getActive();
      if (!act || act.team !== 'hero') return;
      sfx.unlock();
      sfx.click();
      if (ui.mode === 'skill' || ui.showSkills) {
        ui.mode = 'move';
        ui.selectedSkillId = null;
        ui.showSkills = false;
        hud.update(engine, ui);
      } else if (engine.canUndoMove()) {
        applyEvents(engine.undoMove());
        hud.toast('Movimento desfeito!');
        hud.update(engine, ui);
      } else {
        // Always works cleanly even without moving first!
        beginActiveTurn(engine.endTurn());
      }
    },
    onImportStageJson: (file) => {
      sfx.unlock();
      const reader = new FileReader();
      reader.onerror = () => hud.toast('Falha ao ler arquivo JSON.', 2800);
      reader.onload = () => {
        const res = parseStageJson(String(reader.result ?? ''));
        if (!res.stage) {
          hud.toast(`JSON inválido: ${res.error ?? 'verifique o arquivo.'}`, 3400);
          return;
        }
        const st = res.stage;
        if (st.layers?.length) syncElevMapFromLayers(st);
        const report = validateStage(st);
        if (report.errors.length > 0) {
          hud.toast(`Fase com erro: ${report.errors[0]}`, 3800);
          return;
        }
        const saved = upsertCustomStage(st);
        stagesRef = [...stagesRef.filter((s) => s.id !== st.id), st];
        const newIdx = stagesRef.findIndex((s) => s.id === st.id);
        startStage(newIdx, false);
        hud.toast(
          saved.ok
            ? `Fase "${st.name}" importada e salva!`
            : `Fase "${st.name}" carregada (localStorage cheio).`,
          3000
        );
      };
      reader.readAsText(file);
    },
    onClearCustomStages: () => {
      sfx.unlock();
      sfx.undo();
      clearCustomStages();
      clearDraftStage();
      draftStageId = null;
      stagesRef = [...STAGES];
      startStage(0, false);
      hud.toast('Fases customizadas e rascunho removidos.', 2400);
    },
  });

  if (wantDraft && draftStageId) {
    await preloadStageLayers(stagesRef[stageIdx]);
    startStage(stageIdx, true);
    hud.toast(`Testando rascunho: ${stagesRef[stageIdx].name}`, 2600);
  } else {
    refreshStageChips();
    hud.showBattleHUD(false);
    void preloadStageLayers(stagesRef[stageIdx]);
  }

  // Input handling
  let dragging = false;
  let dragMoved = false;
  let lastX = 0;
  let lastY = 0;

  canvas.addEventListener('pointerdown', (e) => {
    sfx.unlock();
    dragging = true;
    dragMoved = false;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  canvas.addEventListener('pointermove', (e) => {
    if (dragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.hypot(dx, dy) > 4) dragMoved = true;
      if (dragMoved) {
        renderer.cam.panX = Math.max(-540, Math.min(540, renderer.cam.panX + dx));
        renderer.cam.panY = Math.max(-360, Math.min(360, renderer.cam.panY + dy));
      }
      lastX = e.clientX;
      lastY = e.clientY;
    }
    if (ui.started && !engine.state.ended) {
      ui.hoverTile = renderer.pickTile(engine, e.clientX, e.clientY);
      hud.updateTargetHUD(engine, ui);
      hud.updateTileInfo(engine, ui);
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    const wasDrag = dragMoved;
    dragging = false;
    dragMoved = false;
    if (wasDrag || !ui.started || engine.state.ended || ui.busy || ui.autoMode || ui.treeOpen) return;
    const act = engine.getActive();
    if (!act || act.team !== 'hero') return;
    const tile = renderer.pickTile(engine, e.clientX, e.clientY);
    if (!tile) return;

    // Intuitive: clicking the active hero opens/closes skill menu even without moving!
    if (
      ui.mode === 'move' &&
      tile.x === act.x &&
      tile.y === act.y &&
      (!tile.layerId || !act.layerId || tile.layerId === act.layerId)
    ) {
      toggleHeroSkills();
      return;
    }

    if (ui.mode === 'move') {
      const reach = engine.getReachableForActive();
      if (
        reach.some(
          (r) => r.x === tile.x && r.y === tile.y && (!tile.layerId || !r.layerId || r.layerId === tile.layerId)
        )
      ) {
        applyEvents(engine.moveActive(tile));
        hud.update(engine, ui);
      }
    } else if (ui.mode === 'skill' && ui.selectedSkillId) {
      const valid = engine.getSkillTilesForActive(ui.selectedSkillId);
      if (
        valid.some(
          (t) => t.x === tile.x && t.y === tile.y && (!tile.layerId || !t.layerId || t.layerId === tile.layerId)
        )
      ) {
        const events = engine.castSkill(ui.selectedSkillId, tile);
        if (events.length > 0) {
          applyEvents(events);
          ui.mode = 'move';
          ui.selectedSkillId = null;
          ui.showSkills = false;
          hud.update(engine, ui);
        }
      }
    }
  });

  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      renderer.cam.zoom = Math.max(0.68, Math.min(1.85, renderer.cam.zoom - e.deltaY * 0.0008));
    },
    { passive: false }
  );

  window.addEventListener('keydown', (e) => {
    if (!ui.started || ui.treeOpen) return;
    if (e.key === 'q' || e.key === 'Q') {
      if (engine.state.stage.paintedBackdrop) {
        hud.toast('Ângulo fixo no cenário ilustrado.', 1500);
      } else {
        sfx.rotate();
        renderer.cam.rotation = (((renderer.cam.rotation - 1) % 4) + 4) % 4 as 0 | 1 | 2 | 3;
      }
    } else if (e.key === 'e' || e.key === 'E') {
      if (engine.state.stage.paintedBackdrop) {
        hud.toast('Ângulo fixo no cenário ilustrado.', 1500);
      } else {
        sfx.rotate();
        renderer.cam.rotation = ((renderer.cam.rotation + 1) % 4) as 0 | 1 | 2 | 3;
      }
    } else if (e.key === 'a' || e.key === 'A') {
      toggleHeroSkills();
    } else if (['1', '2', '3', '4'].includes(e.key) && !ui.busy && !ui.autoMode) {
      const act = engine.getActive();
      const idx = Number(e.key) - 1;
      if (act && act.team === 'hero' && act.skills[idx]) {
        ui.showSkills = true;
        selectSkill(act.skills[idx]);
      }
    } else if (e.key === 'Escape' && (ui.mode === 'skill' || ui.showSkills)) {
      ui.mode = 'move';
      ui.selectedSkillId = null;
      ui.showSkills = false;
      hud.update(engine, ui);
    } else if ((e.key === 'z' || e.key === 'Z') && !ui.busy && !ui.autoMode && engine.canUndoMove()) {
      applyEvents(engine.undoMove());
      hud.toast('Movimento desfeito!');
      hud.update(engine, ui);
    } else if ((e.key === ' ' || e.key === 'Enter') && !ui.busy && !ui.autoMode && !engine.state.ended) {
      e.preventDefault();
      beginActiveTurn(engine.endTurn());
    }
  });

  window.addEventListener('resize', () => renderer.resize());

  let last = performance.now();
  function frame(now: number): void {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    renderer.render(engine, ui, dt, now / 1000);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

window.addEventListener('DOMContentLoaded', () => {
  void bootstrap();
});
