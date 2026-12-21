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
import { STAGE_NARRATIVES, ULTIMATE_QUOTES } from './data/dialogue.ts';
import { SoundEngine } from './audio/sfx.ts';
import { MusicEngine, type MusicTrack } from './audio/music.ts';
import { ensureStageImage, loadAssetBank } from './render/assets.ts';
import { HD2DRenderer } from './render/renderer.ts';
import { GameHUD, type HudState } from './ui/hud.ts';
import { WorldMapUI } from './ui/worldMap.ts';
import { CinematicUI } from './ui/cutin.ts';

async function bootstrap(): Promise<void> {
  const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
  const sfx = new SoundEngine();
  const music = new MusicEngine();
  const cinematic = new CinematicUI();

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
  const rawFury = Number(params.get('fury'));
  const startFuryOverride = Number.isFinite(rawFury) && params.get('fury') !== null ? rawFury : null;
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
    musicMuted: false,
    fastMode: false,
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
  let lastTurnTeam: 'hero' | 'enemy' | null = null;
  let lastHoverKey = '';
  const shownIntros = new Set<string>();

  function speedMs(base: number): number {
    return ui.fastMode ? Math.max(120, Math.round(base * 0.48)) : base;
  }

  function unlockAudioAndPlay(track: MusicTrack): void {
    sfx.unlock();
    music.unlock();
    music.play(track);
  }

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
          else if (sk?.id === 'raio_borrasca') sfx.thunder();
          else if (sk?.id === 'rajada_real') { sfx.windGust(); sfx.bossRoar(); }
          else if (sk?.element === 'light' && sk.kind === 'damage') sfx.solar();
          else if (sk?.id.includes('impacto')) sfx.shieldSlam();
          else if (sk?.element === 'wind' || sk?.element === 'storm') sfx.windGust();
          else if (sk?.kind === 'damage' || sk?.kind === 'dash') sfx.slash();
          break;
        }
        case 'damage':
          if (ev.tag?.includes('COSTAS')) sfx.critical();
          break;
        case 'heal': sfx.heal(); break;
        case 'shield': sfx.shield(); break;
        case 'collision': sfx.collision(); break;
        case 'prop-destroy':
          if (ev.prop !== 'barrel-explosive') sfx.crateBreak();
          break;
        case 'barrel-explode': sfx.explosion(); break;
        case 'ringout':
          sfx.fall();
          music.duckFor(1.1, 0.35);
          break;
        case 'fury':
          if (ev.ready) {
            sfx.furyReady();
            hud.toast('☀ FÚRIA DE JUNO 100%! Aperte U para Suprema!', 2800);
          } else if (ev.amount > 0) {
            sfx.furyGain(ev.total);
          }
          break;
        case 'ultimate':
          sfx.ultimate();
          break;
        case 'xp':
          if (ev.leveledUp) sfx.levelUp();
          break;
        case 'transform':
          sfx.heal();
          hud.toast(
            ev.form === 'wolf' ? '🐺 Forma de Lobo ativada!' : ev.form === 'bear' ? '🐻 Forma de Urso ativada!' : '🌿 Forma Humana restaurada!',
            1800
          );
          break;
        case 'combo':
          sfx.critical();
          hud.toast(`⚡ ${ev.label}${ev.sub ? ' — ' + ev.sub : ''}`, 2400);
          break;
        case 'passive-trigger':
          break;
        case 'death': {
          const dead = engine.state.units.find((u) => u.id === ev.unitId);
          if (dead?.isBoss) {
            cinematic.showBossKillBanner(dead.name, ev.ringout);
            music.duckFor(1.8, 0.25);
          }
          break;
        }
        case 'end':
          if (ev.winner === 'hero') {
            sfx.victoryFanfare();
            music.play('victory');
          } else {
            sfx.defeat();
            music.play('defeat');
          }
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
      const killedBoss = events.some((e) => {
        if (e.type !== 'death') return false;
        return Boolean(engine.state.units.find((u) => u.id === e.unitId)?.isBoss);
      });
      window.setTimeout(() => {
        cinematic.dismissAll();
        hud.setDialogueHidden(false);
        hud.showEndModal(engine, stageIdx, stagesRef.length, isCustomIndex(stageIdx));
      }, killedBoss ? 1550 : 920);
    }
  }

  async function castSkillWithCutIn(
    casterId: string,
    skillId: string,
    target: { x: number; y: number; layerId?: string }
  ): Promise<void> {
    const sk = engine.getSkillDef(skillId);
    const caster = engine.state.units.find((u) => u.id === casterId);
    if (sk?.isUltimate && caster) {
      const q = ULTIMATE_QUOTES[skillId] ?? { title: sk.name, quote: 'Pela luz de Juno!', accent: sk.color };
      const prevBusy = ui.busy;
      ui.busy = true;
      hud.update(engine, ui);
      sfx.ultimateCutIn();
      music.duckFor(1.8, 0.2);
      await cinematic.playUltimateCutIn(caster.sprite, caster.name, q.title, q.quote, q.accent);
      ui.busy = prevBusy;
    }
    const events = engine.castSkill(skillId, target);
    if (events.length > 0) {
      applyEvents(events);
      ui.mode = 'move';
      ui.selectedSkillId = null;
      ui.showSkills = false;
      hud.update(engine, ui);
    }
  }

  function refreshWorldMap(): void {
    ui.totalStages = stagesRef.length;
    worldMap.render(
      stagesRef,
      stageIdx,
      engine,
      stagesRef.map((_, i) => isCustomIndex(i))
    );
    hud.updateTitlePointsBadge(engine);
  }

  function refreshStageChips(): void {
    refreshWorldMap();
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

    if (lastTurnTeam !== act.team) {
      lastTurnTeam = act.team;
      if (ui.started && !cinematic.isBlocking()) {
        cinematic.showTurnBanner(act.team === 'enemy' ? 'TURNO DAS HARPIAS' : 'SUA VEZ', act.team === 'enemy');
      }
    }

    if (act.team === 'enemy' || ui.autoMode) {
      ui.busy = true;
      hud.update(engine, ui);
      hud.toast(`Vez de ${act.name}...`, speedMs(1050));
      const token = ++aiToken;
      window.setTimeout(() => runAI(token), speedMs(520));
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
      beginActiveTurn(engine.endTurn());
      return;
    }
    const decision = engine.decideAI();
    if (decision.moveTo) {
      const mEvents = engine.moveActive(decision.moveTo);
      applyEvents(mEvents);
      hud.update(engine, ui);
    }
    const delay = decision.moveTo ? speedMs(520) : speedMs(180);
    window.setTimeout(() => {
      void (async () => {
        if (token !== aiToken || engine.state.ended) return;
        if (decision.skill && decision.targetCoord) {
          await castSkillWithCutIn(act.id, decision.skill.id, decision.targetCoord);
        }
        window.setTimeout(() => {
          if (token !== aiToken || engine.state.ended) return;
          const endEvents = engine.endTurn();
          beginActiveTurn(endEvents);
        }, speedMs(decision.skill?.isUltimate ? 880 : 580));
      })();
    }, delay);
  }

  function startStage(idx: number, showHud = true): void {
    aiToken++;
    cinematic.dismissAll();
    hud.setDialogueHidden(false);
    lastTurnTeam = null;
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
    if (startFuryOverride !== null) {
      engine.setFury(startFuryOverride);
    }
    renderer.resetVisuals(engine);
    refreshStageChips();
    void preloadStageLayers(stage);
    if (showHud) {
      unlockAudioAndPlay(stage.theme);
      ui.started = true;
      hud.showBattleHUD(true);
      const narrative = STAGE_NARRATIVES[stage.id];
      const adaptedLines = narrative
        ? narrative.lines.map((line) => {
            if (line.side !== 'left') return line;
            const hid =
              line.sprite === 'knight' || line.sprite === 'swordsman' || line.sprite === 'templar'
                ? 'h1'
                : line.sprite === 'archer' || line.sprite === 'archer-novice' || line.sprite === 'druid'
                ? 'h2'
                : 'h3';
            const cls = engine.getHeroClass(hid);
            return { ...line, speaker: cls.name, role: cls.role, sprite: cls.portrait };
          })
        : [];
      if (narrative && !shownIntros.has(stage.id)) {
        shownIntros.add(stage.id);
        ui.busy = true;
        hud.setDialogueHidden(true);
        hud.update(engine, ui);
        cinematic.showChapterBanner(narrative.chapter, narrative.title, narrative.objective);
        window.setTimeout(() => {
          if (!ui.started || engine.state.ended) return;
          cinematic.showDialogue(
            adaptedLines,
            () => {
              hud.setDialogueHidden(false);
              beginActiveTurn(events);
            },
            () => sfx.dialogueBlip()
          );
        }, 1250);
      } else {
        if (narrative) {
          cinematic.showChapterBanner(narrative.chapter, narrative.title, narrative.objective);
        }
        beginActiveTurn(events);
      }
    } else {
      ui.started = false;
      hud.showBattleHUD(false);
      music.play('title');
    }
  }

  function toggleHeroSkills(): void {
    if (!ui.started || ui.busy || ui.autoMode || engine.state.ended || cinematic.isBlocking()) return;
    const act = engine.getActive();
    if (!act || act.team !== 'hero') return;
    sfx.unlock();
    sfx.skillOpen();
    ui.showSkills = !ui.showSkills;
    if (!ui.showSkills && ui.mode === 'skill') {
      ui.mode = 'move';
      ui.selectedSkillId = null;
    }
    hud.update(engine, ui);
  }

  function selectSkill(skillId: string): void {
    if (!ui.started || ui.busy || ui.autoMode || engine.state.ended || cinematic.isBlocking()) return;
    sfx.unlock();
    sfx.click();
    const sk = engine.getActiveSkill(skillId);
    if (!sk) return;
    const act = engine.getActive();
    // Instant self-cast buff / self-cast ultimate
    if (sk.selfCastOnly && act && (sk.isUltimate ? engine.getFury() >= 100 : act.pa >= sk.pa)) {
      void castSkillWithCutIn(act.id, skillId, { x: act.x, y: act.y, layerId: act.layerId });
      return;
    }
    ui.mode = 'skill';
    ui.selectedSkillId = skillId;
    hud.toast(`${sk.name} Lv${sk.level}: ${sk.summary}`, 2400);
    hud.update(engine, ui);
  }

  function triggerUltimate(): void {
    if (!ui.started || ui.busy || ui.autoMode || engine.state.ended || cinematic.isBlocking()) return;
    const act = engine.getActive();
    const ult = engine.getActiveUltimate();
    if (!act || !ult || act.team !== 'hero') return;
    if (engine.getFury() < 100) {
      hud.toast(`Fúria em ${Math.round(engine.getFury())}% — use combos, barris e Ring-Outs!`, 2000);
      return;
    }
    selectSkill(ult.id);
  }

  const worldMap = new WorldMapUI({
    onSelectStage: (idx) => {
      sfx.unlock();
      sfx.click();
      startStage(idx, false);
    },
    onStartStage: (idx) => {
      sfx.unlock();
      startStage(idx, true);
    },
    onOpenClasses: () => {
      sfx.unlock();
      sfx.click();
      ui.treeOpen = true;
      hud.renderSkillTree(engine, ui);
    },
  });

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
    onEvolveClass: (heroId, nextClassId) => {
      sfx.unlock();
      if (engine.evolveClass(heroId, nextClassId)) {
        const cls = engine.getHeroClass(heroId);
        sfx.levelUp();
        hud.toast(`✦ Evoluiu para ${cls.name}!`, 2600);
        hud.renderSkillTree(engine, ui);
        refreshStageChips();
      }
    },
    onOpenWorldMap: () => {
      sfx.unlock();
      sfx.click();
      startStage(stageIdx, false);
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
      const cls = engine.getHeroClass(heroId);
      hud.toast(`${cls.shortName}: modo ${labels[role] ?? role}`);
      hud.renderAutoRolePanel(engine, ui);
    },
    onToggleMute: () => {
      sfx.unlock();
      sfx.muted = !sfx.muted;
      ui.muted = sfx.muted;
      hud.update(engine, ui);
    },
    onToggleMusic: () => {
      music.unlock();
      music.setMuted(!music.muted);
      ui.musicMuted = music.muted;
      if (!music.muted && ui.started) music.play(engine.state.ended ? (engine.state.winner === 'hero' ? 'victory' : 'defeat') : engine.state.stage.theme);
      hud.update(engine, ui);
    },
    onToggleSpeed: () => {
      sfx.unlock();
      sfx.click();
      ui.fastMode = !ui.fastMode;
      renderer.setSpeedScale(ui.fastMode ? 2 : 1);
      hud.toast(ui.fastMode ? 'Velocidade 2× ativada!' : 'Velocidade normal (1×)', 1200);
      hud.update(engine, ui);
    },
    onToggleHelp: () => {
      sfx.unlock();
      sfx.click();
      cinematic.toggleHelpModal();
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
    onTriggerUltimate: triggerUltimate,
    onReturnOrPass: () => {
      if (!ui.started || ui.busy || ui.autoMode || engine.state.ended || cinematic.isBlocking()) return;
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

  // Input handling (click-drag map panning intentionally removed for crisp tactical selection)
  canvas.addEventListener('pointerdown', () => {
    sfx.unlock();
  });

  canvas.addEventListener('pointermove', (e) => {
    if (ui.started && !engine.state.ended) {
      ui.hoverTile = renderer.pickTile(engine, e.clientX, e.clientY);
      const hk = ui.hoverTile ? `${ui.hoverTile.x},${ui.hoverTile.y},${ui.hoverTile.layerId ?? ''}` : '';
      if (hk && hk !== lastHoverKey) {
        lastHoverKey = hk;
        sfx.hoverTick();
      } else if (!hk) {
        lastHoverKey = '';
      }
      hud.updateTargetHUD(engine, ui);
      hud.updateTileInfo(engine, ui);
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    if (!ui.started || engine.state.ended || ui.busy || ui.autoMode || ui.treeOpen || cinematic.isBlocking()) return;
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
        void castSkillWithCutIn(act.id, ui.selectedSkillId, tile);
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
    if (!ui.started || ui.treeOpen || cinematic.isBlocking()) return;
    if (e.key === 'h' || e.key === 'H' || e.key === '?') {
      cinematic.toggleHelpModal();
      return;
    }
    if (e.key === 'u' || e.key === 'U') {
      triggerUltimate();
      return;
    }
    if (e.key === 'r' || e.key === 'R') {
      const isPainted = Boolean(engine.state.stage.paintedBackdrop);
      renderer.cam.panX = renderer.getDefaultPanX(isPainted);
      renderer.cam.panY = renderer.getDefaultPanY(isPainted);
      renderer.cam.zoom = 1.0;
      hud.toast('Câmera centralizada.', 1100);
      return;
    }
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
