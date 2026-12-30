import './styles/game.css';
import './ui/sharedStyles.css';
import type { CombatEvent, DeploymentEntry, SaveData, SpriteId, StageDef, TileRef } from './core/types.ts';
import { checkBattleEnd, createInitialState } from './core/combat.ts';
import { TacticalEngine } from './core/engine.ts';
import {
  cloneSave,
  closeCamp,
  getNextTeamMilestoneLevel,
  hasPendingCampActions,
  hasSavedProgress,
  isCampOpen,
  isSandboxMode,
  loadSave,
  openCamp,
  persistSave,
  resetSave,
  setLastDeployment,
  setSandboxMode,
} from './core/progression.ts';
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
import {
  addStageToCampaignGraph,
  cloneCampaignGraph,
  createDefaultCampaignGraph,
  getNextCampaignStageIds,
  getOrderedCampaignNodes,
  removeStageFromCampaignGraph,
} from './core/campaignGraph.ts';
import { loadCampaignGraph, resetCampaignGraphStorage } from './core/campaignStorage.ts';
import type { CampaignGraph } from './core/types.ts';
import { SKILLS } from './data/skills.ts';
import { STAGES } from './data/stages.ts';
import { TRAINING_ARENA_STAGE } from './data/trainingStage.ts';
import {
  TOWER_HEAL_BETWEEN_FLOORS_PCT,
  applyTowerRecommendedBuild,
  buildTowerFloorStage,
  getTowerFloorKind,
} from './core/tower.ts';
import { HERO_LORE, JUNO1_PROOF_ECHO, STAGE_NARRATIVES, ULTIMATE_QUOTES, type DialogueLine } from './data/dialogue.ts';
import { SoundEngine } from './audio/sfx.ts';
import { MusicEngine, themeToBattleTrack, type MusicTrack } from './audio/music.ts';
import {
  ensureSpriteImage,
  ensureStageImage,
  loadTitleEssentialAssets,
  preloadRemainingGameAssets,
} from './render/assets.ts';
import { HD2DRenderer, type RenderInputState } from './render/renderer.ts';
import { GameHUD, type HudState } from './ui/hud.ts';
import { TitleScreenUI } from './ui/titleScreen.ts';
import { WorldMapUI } from './ui/worldMap.ts';
import { SquadScreenUI } from './ui/squadScreen.ts';
import { CharacterSheetUI } from './ui/characterSheet.ts';
import { StagePreviewUI } from './ui/stagePreview.ts';
import { CampaignFlowScreenUI } from './ui/campaignFlowScreen.ts';
import { StageEditorScreenUI } from './ui/stageEditorScreen.ts';
import { SandboxPanelUI } from './ui/sandboxPanel.ts';
import { ShopModalUI } from './ui/shopModal.ts';
import { BattleLogUI } from './ui/battleLog.ts';
import { hideSkillTooltip } from './ui/skillTooltip.ts';
import { CinematicUI } from './ui/cutin.ts';
import { PrologueScreenUI } from './ui/prologueScreen.ts';
import { CodexScreenUI } from './ui/codexScreen.ts';
import { enterImmersiveLandscape, exitImmersive, haptic, initDevice, isTouchMode } from './platform/device.ts';
import { initPWA } from './platform/pwa.ts';
import { isLowQuality, onQualityChange, toggleQuality } from './platform/quality.ts';
import { attachGestures, zoomAroundPoint } from './input/gestures.ts';
import { clampCameraToPaintedRect, getPaintedMinZoom } from './render/iso.ts';

type ScreenId = 'title' | 'map' | 'squad' | 'sheet' | 'preview' | 'battle' | 'flow' | 'editor';

function sameTile(a: TileRef, b: TileRef): boolean {
  if (a.x !== b.x || a.y !== b.y) return false;
  if (a.layerId && b.layerId) return a.layerId === b.layerId;
  return true;
}

async function bootstrap(): Promise<void> {
  initDevice();
  initPWA();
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

  const campaignLoad = await loadCampaignGraph(stagesRef);
  let campaignGraph: CampaignGraph = campaignLoad.graph;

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

  const wantSandbox = params.get('test') === '1' || params.get('sandbox') === '1';
  if (wantSandbox) setSandboxMode(true);

  const save = loadSave();
  const engine = new TacticalEngine(stagesRef[stageIdx], SKILLS, save, undefined, campaignGraph);
  const bank = await loadTitleEssentialAssets();
  const renderer = new HD2DRenderer(canvas, bank);
  renderer.resetVisuals(engine);

  const AUDIO_PREFS_KEY = 'cronicas-de-juno-audio-v1';
  let audioPrefs = { muted: false, musicMuted: false, musicVolume: 0.78, sfxVolume: 0.85 };
  try {
    const raw = localStorage.getItem(AUDIO_PREFS_KEY);
    if (raw) {
      const p = JSON.parse(raw) as Partial<typeof audioPrefs>;
      if (typeof p.muted === 'boolean') audioPrefs.muted = p.muted;
      if (typeof p.musicMuted === 'boolean') audioPrefs.musicMuted = p.musicMuted;
      if (typeof p.musicVolume === 'number' && Number.isFinite(p.musicVolume)) {
        audioPrefs.musicVolume = Math.max(0, Math.min(1, p.musicVolume));
      }
      if (typeof p.sfxVolume === 'number' && Number.isFinite(p.sfxVolume)) {
        audioPrefs.sfxVolume = Math.max(0, Math.min(1, p.sfxVolume));
      }
    }
  } catch { /* ignore */ }
  sfx.muted = audioPrefs.muted;
  sfx.setVolume(audioPrefs.sfxVolume);
  music.setMuted(audioPrefs.musicMuted);
  music.setVolume(audioPrefs.musicVolume);
  function persistAudioPrefs(): void {
    try {
      localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify({
        muted: ui.muted,
        musicMuted: ui.musicMuted,
        musicVolume: music.getVolume(),
        sfxVolume: sfx.getVolume(),
      }));
    } catch { /* ignore */ }
  }

  const ui: HudState = {
    started: false,
    busy: false,
    autoMode: false,
    showRolePanel: false,
    muted: audioPrefs.muted,
    musicMuted: audioPrefs.musicMuted,
    fastMode: false,
    mode: 'move',
    showSkills: false,
    selectedSkillId: null,
    pendingTargetTile: null,
    hoverTile: null,
    stageIndex: stageIdx,
    totalStages: stagesRef.length,
  };

  let currentScreen: ScreenId = 'title';
  let studioReturnScreen: 'title' | 'map' | 'flow' = 'map';
  let currentBattleDeployment: DeploymentEntry[] = [];
  let aiToken = 0;
  let lastTurnTeam: 'hero' | 'enemy' | null = null;
  let lastHoverKey = '';
  let last = performance.now();
  const shownIntros = new Set<string>();

  function speedMs(base: number): number {
    return ui.fastMode ? Math.max(120, Math.round(base * 0.48)) : base;
  }

  function getBattleTrack(stage: StageDef): MusicTrack {
    return stage.musicTrack ?? themeToBattleTrack(stage.theme);
  }

  function unlockAudioAndPlay(track: MusicTrack): void {
    sfx.unlock();
    music.unlock();
    music.play(track);
  }

  // Global first-gesture audio unlock so Title Screen & ?stage=draft music always play cleanly
  const onFirstGesture = () => {
    sfx.unlock();
    music.unlock();
    if (!music.muted && !music.getCurrentTrack()) {
      music.play(
        currentScreen === 'battle'
          ? getBattleTrack(engine.state.stage)
          : currentScreen === 'map' || currentScreen === 'preview'
          ? 'worldmap'
          : 'title'
      );
    }
    window.removeEventListener('pointerdown', onFirstGesture);
    window.removeEventListener('keydown', onFirstGesture);
  };
  window.addEventListener('pointerdown', onFirstGesture, { passive: true });
  window.addEventListener('keydown', onFirstGesture, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !music.muted) {
      music.unlock();
    }
  });

  function isCustomIndex(idx: number): boolean {
    const st = stagesRef[idx];
    return Boolean(st && (!builtInIds.has(st.id) || st.id === draftStageId));
  }

  async function preloadStageAssets(stage: StageDef): Promise<void> {
    const tasks: Promise<unknown>[] = [];
    if (stage.skyBackgroundUrl) {
      tasks.push(ensureStageImage(bank, stage.skyBackgroundUrl).catch(() => null));
    }
    if (stage.paintedBackdrop?.imageUrl) {
      tasks.push(ensureStageImage(bank, stage.paintedBackdrop.imageUrl).catch(() => null));
    }
    const sprites = new Set<SpriteId>();
    for (const u of engine.state.units) sprites.add(u.sprite);
    for (const sp of stage.spawns) sprites.add(sp.sprite);
    for (const hid of Object.keys(engine.save.heroes)) {
      const cls = engine.getHeroClass(hid);
      sprites.add(cls.sprite);
      if (cls.id === 'druid') {
        sprites.add('druid-wolf');
        sprites.add('druid-bear');
      }
    }
    for (const sid of sprites) {
      tasks.push(ensureSpriteImage(bank, sid).catch(() => null));
    }
    await Promise.all(tasks);
  }

  const battleLog = new BattleLogUI();
  let showThreat = false;
  let lastFocusedCastId: string | null = null;
  const threatBtnEl = document.getElementById('threatBtn') as HTMLButtonElement | null;
  const syncThreatBtn = (): void => {
    if (!threatBtnEl) return;
    threatBtnEl.classList.toggle('threat-on', showThreat);
    threatBtnEl.setAttribute('aria-pressed', showThreat ? 'true' : 'false');
  };
  const shopModal = new ShopModalUI({
    onMutated: (msg) => {
      sfx.click();
      refreshActiveUiAfterSandboxChange();
      if (currentScreen === 'map') refreshWorldMap();
      hud.toast(msg, 2200);
    },
    onOpenSquad: () => {
      sfx.unlock();
      sfx.click();
      shopModal.hide();
      openSquad();
    },
  });

  function playEventsAudio(events: CombatEvent[]): void {
    for (const ev of events) {
      switch (ev.type) {
        case 'move': sfx.step(); break;
        case 'undo': sfx.undo(); break;
        case 'attack': {
          const sk = engine.getSkillDef(ev.skillId);
          if (sk?.id === 'tiro_pistol' || sk?.id === 'salva_canhao') sfx.pistolShot();
          else if (sk?.id === 'frasco_corrosivo' || sk?.id === 'elixir_vital') sfx.vialSplash();
          else if (sk?.id.includes('flecha') || sk?.id.includes('tiro') || sk?.id.includes('chuva')) sfx.arrow();
          else if (sk?.id === 'raio_borrasca' || sk?.id === 'relampago_nuvem' || sk?.id === 'relampago_cadeia') sfx.thunder();
          else if (sk?.id === 'rajada_real') { sfx.windGust(); sfx.bossRoar(); }
          else if (sk?.id === 'ataque_duplo') { sfx.slash(); setTimeout(() => sfx.slash(), 95); }
          else if (sk?.id === 'rugido_guardiao') { sfx.bossRoar(); sfx.shieldSlam(); }
          else if (sk?.id === 'invocar_draco_terra') { sfx.shieldSlam(); sfx.bossRoar(); }
          else if (sk?.id === 'sopro_celeste' || sk?.id === 'chama_altos_ceus') { sfx.fireCast(); sfx.windGust(); }
          else if (sk?.id === 'rasante_garras') { sfx.windGust(); sfx.slash(); }
          else if (sk?.id === 'muralha_escama' || sk?.id === 'escama_runica' || sk?.id === 'bastiao_obsidiana') { sfx.shield(); }
          else if (sk?.element === 'fire' && sk.kind === 'damage') sfx.fireCast();
          else if (sk?.element === 'light' && sk.kind === 'damage') sfx.solar();
          else if (sk?.id.includes('impacto') || sk?.id === 'investida_escudo' || sk?.id === 'esmagamento_sismico') sfx.shieldSlam();
          else if (sk?.element === 'wind' || sk?.element === 'storm') sfx.windGust();
          else if (sk?.kind === 'damage' || sk?.kind === 'dash') sfx.slash();
          break;
        }
        case 'damage':
          if (ev.tag?.includes('ESQUIVA')) sfx.dodge();
          else if (ev.tag?.includes('CRÍTICO') || ev.tag?.includes('COSTAS')) sfx.critical();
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
            ev.form === 'wolf'
              ? '🐺 Forma de Lobo ativada!'
              : ev.form === 'bear'
              ? '🐻 Forma de Urso ativada!'
              : ev.form === 'draco'
              ? '🪽 Forma de Draco Voador ativada! (Imune ao abismo)'
              : '🌿 Forma Humana restaurada!',
            1800
          );
          break;
        case 'combo':
          sfx.critical();
          hud.toast(`⚡ ${ev.label}${ev.sub ? ' — ' + ev.sub : ''}`, 2400);
          break;
        case 'cast-start':
          sfx.turnChime();
          hud.toast(
            ev.splitDamage
              ? `☄ ${ev.skillName}: agrupem-se na área dourada p/ DIVIDIR o dano!`
              : ev.blockedByObstacles
              ? `🛡 ${ev.skillName}: proteja-se atrás de um obstáculo!`
              : `🌋 ${ev.skillName}: saia da área vermelha antes do próximo turno!`,
            3200
          );
          break;
        case 'cast-detonate':
          sfx.explosion();
          sfx.thunder();
          break;
        case 'cast-cancel':
          sfx.undo();
          hud.toast(`✦ Conjuração de ${ev.skillName} interrompida!`, 2200);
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
            music.play('victory');
          } else {
            music.play('defeat');
          }
          break;
      }
    }
  }

  function applyEvents(events: CombatEvent[]): void {
    playEventsAudio(events);
    battleLog.recordEvents(engine.state, events);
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
      const stId = engine.state.stage.id;
      const win = engine.state.winner === 'hero';
      const narrative = win ? STAGE_NARRATIVES[stId] : undefined;
      window.setTimeout(() => {
        cinematic.dismissAll();
        const showFinalModal = () => {
          renderer.clearFocus(engine);
          renderer.clearEmotes();
          music.setDuck(1, 0.45);
          hud.setDialogueHidden(false);
          hud.showEndModal(engine, stageIdx, stagesRef.length, isCustomIndex(stageIdx));
        };
        const choiceDef = narrative?.choice;
        const saveKey = choiceDef?.saveKey ?? 'demoEnding';
        const alreadyChosen =
          saveKey === 'esgoto4'
            ? Boolean(engine.save.moralChoices?.esgoto4)
            : saveKey === 'esgoto6'
            ? Boolean(engine.save.moralChoices?.esgoto6)
            : false;
        const maybeChoice = () => {
          if (choiceDef && !alreadyChosen) {
            music.setDuck(0.42, 0.35);
            cinematic.showEndingChoice(
              choiceDef.prompt,
              choiceDef.options,
              (opt) => {
                sfx.levelUp();
                if (saveKey === 'esgoto4' && (opt.id === 'absorb' || opt.id === 'share')) {
                  engine.save.moralChoices = { ...(engine.save.moralChoices ?? {}), esgoto4: opt.id };
                } else if (saveKey === 'esgoto6' && (opt.id === 'leak' || opt.id === 'hold')) {
                  engine.save.moralChoices = { ...(engine.save.moralChoices ?? {}), esgoto6: opt.id };
                } else if (opt.id === 'pillars' || opt.id === 'chains') {
                  engine.save.demoEnding = opt.id;
                  const unlockedSet = new Set<'pillars' | 'chains'>(engine.save.unlockedEndings ?? []);
                  unlockedSet.add(opt.id);
                  engine.save.unlockedEndings = Array.from(unlockedSet);
                }
                persistSave(engine.save);
                const hasEpilogue = Boolean(opt.epilogueTitle && opt.epilogueText);
                playNarrativeLines(opt.lines, {
                  lastLabel: hasEpilogue ? 'Epílogo' : 'Continuar',
                  duck: 0.4,
                  onDone: () => {
                    if (hasEpilogue && opt.epilogueTitle && opt.epilogueText) {
                      cinematic.showEpilogue(
                        opt.eyebrow,
                        opt.epilogueTitle,
                        opt.epilogueText,
                        opt.accent,
                        showFinalModal
                      );
                    } else {
                      showFinalModal();
                    }
                  },
                });
              },
              {
                kicker: choiceDef.kicker,
                ctaLabel: choiceDef.ctaLabel,
                ariaLabel: saveKey === 'demoEnding' ? 'Escolha o destino de Skadiheim' : 'Escolha moral',
              }
            );
          } else {
            showFinalModal();
          }
        };
        const seenOutros = new Set(engine.save.seenOutros ?? []);
        const shouldPlayOutro = Boolean(
          narrative?.outro?.length &&
            ((Boolean(choiceDef) && (saveKey === 'demoEnding' || !alreadyChosen)) || !seenOutros.has(stId))
        );
        if (shouldPlayOutro && narrative?.outro) {
          seenOutros.add(stId);
          engine.save.seenOutros = Array.from(seenOutros);
          persistSave(engine.save);
          hud.setDialogueHidden(true);
          playNarrativeLines(narrative.outro, {
            lastLabel: choiceDef && !alreadyChosen ? 'Escolher' : 'Continuar',
            duck: 0.45,
            onDone: maybeChoice,
          });
        } else {
          maybeChoice();
        }
      }, killedBoss ? 1550 : 920);
    }
  }

  function adaptDialogueLines(lines: DialogueLine[]): DialogueLine[] {
    return lines.map((line) => {
      if (!line.heroId) return line;
      const cls = engine.getHeroClass(line.heroId);
      const lore = HERO_LORE[line.heroId];
      const speaker = lore?.canonicalName ?? cls.name;
      const role = cls.name;
      return { ...line, speaker, role, sprite: cls.portrait };
    });
  }

  function playNarrativeLines(
    rawLines: DialogueLine[],
    opts: { lastLabel?: string; duck?: number; onDone: () => void }
  ): void {
    const lines = adaptDialogueLines(rawLines);
    music.setDuck(opts.duck ?? 0.36, 0.35);
    cinematic.showDialogue(
      lines,
      () => {
        renderer.clearFocus(engine);
        renderer.clearEmotes();
        music.setDuck(1, 0.45);
        opts.onDone();
      },
      () => sfx.dialogueBlip(),
      {
        cinematic: true,
        lastLabel: opts.lastLabel ?? 'Iniciar',
        onLineStart: (line) => {
          if (line.music) music.play(line.music);
          if (typeof line.duck === 'number') music.setDuck(line.duck, 0.3);
          if (line.focus) renderer.focusOnTarget(engine, line.focus);
          if (line.emote && typeof line.focus === 'string') {
            renderer.setUnitEmote(line.focus, line.emote, 2.2);
          } else if (line.emote && line.heroId) {
            renderer.setUnitEmote(line.heroId, line.emote, 2.2);
          }
          if (line.shake) renderer.shake(8, 0.32);
          if (line.sfx === 'boom') sfx.explosion();
          else if (line.sfx === 'chime') sfx.turnChime();
          else if (line.sfx === 'critical') sfx.critical();
          else if (line.sfx === 'levelup') sfx.levelUp();
          else if (line.sfx === 'push') sfx.collision();
        },
      }
    );
  }

  async function castSkillWithCutIn(
    casterId: string,
    skillId: string,
    target: { x: number; y: number; layerId?: string }
  ): Promise<void> {
    const sk = engine.getSkillDef(skillId);
    const caster = engine.state.units.find((u) => u.id === casterId);
    ui.pendingTargetTile = null;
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
      ui.pendingTargetTile = null;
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
      stagesRef.map((_, i) => isCustomIndex(i)),
      campaignGraph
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
      ui.pendingTargetTile = null;
      hud.update(engine, ui);
      return;
    }

    ui.mode = 'move';
    ui.selectedSkillId = null;
    ui.pendingTargetTile = null;
    ui.showSkills = false;
    const act = engine.getActive();
    if (!act) {
      ui.busy = false;
      return;
    }

    if (lastTurnTeam !== act.team) {
      lastTurnTeam = act.team;
      if (ui.started && !cinematic.isBlocking()) {
        cinematic.showTurnBanner(act.team === 'enemy' ? 'TURNO INIMIGO' : 'SUA VEZ', act.team === 'enemy');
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

  function syncOptionsAcrossScreens(): void {
    const opts = {
      muted: ui.muted,
      musicMuted: ui.musicMuted,
      fastMode: ui.fastMode,
      musicVolume: music.getVolume(),
      sfxVolume: sfx.getVolume(),
    };
    titleScreen.updateOptionsState(opts);
    worldMap.setOptionsState(opts);
    persistAudioPrefs();
    if (ui.started) hud.update(engine, ui);
  }

  function toggleMuteSetting(): void {
    sfx.unlock();
    sfx.muted = !sfx.muted;
    ui.muted = sfx.muted;
    syncOptionsAcrossScreens();
  }

  function toggleMusicSetting(): void {
    music.unlock();
    music.setMuted(!music.muted);
    ui.musicMuted = music.muted;
    if (!music.muted) {
      if (currentScreen === 'battle' && ui.started) {
        music.play(
          engine.state.ended
            ? engine.state.winner === 'hero'
              ? 'victory'
              : 'defeat'
            : getBattleTrack(engine.state.stage)
        );
      } else {
        music.play(currentScreen === 'map' || currentScreen === 'preview' ? 'worldmap' : 'title');
      }
    }
    syncOptionsAcrossScreens();
  }

  function toggleSpeedSetting(): void {
    sfx.unlock();
    sfx.click();
    ui.fastMode = !ui.fastMode;
    renderer.setSpeedScale(ui.fastMode ? 2 : 1);
    hud.toast(ui.fastMode ? 'Velocidade 2× ativada!' : 'Velocidade normal (1×)', 1200);
    syncOptionsAcrossScreens();
  }

  function syncPreviewDeploymentToEngine(
    stage: StageDef,
    deployment: DeploymentEntry[],
    resetCam = false
  ): void {
    if (deployment.length > 0) {
      engine.state = createInitialState(stage, engine.save, deployment);
    } else {
      // createInitialState treats empty deployment as default spawns; strip heroes during empty Preview
      const emptyHeroState = createInitialState(stage, engine.save);
      emptyHeroState.units = emptyHeroState.units.filter((u) => u.team !== 'hero');
      emptyHeroState.turnOrder = emptyHeroState.turnOrder.filter((id) =>
        emptyHeroState.units.some((u) => u.id === id)
      );
      engine.state = emptyHeroState;
    }
    if (resetCam) {
      const isPainted = Boolean(stage.paintedBackdrop);
      renderer.cam.panX = renderer.getDefaultPanX(isPainted);
      renderer.cam.panY = renderer.getDefaultPanY(isPainted);
      renderer.cam.zoom = 1.0;
    }
    renderer.resetVisuals(engine);
  }

  function hideAllScreens(): void {
    titleScreen.hide();
    worldMap.hide();
    squadScreen.hide();
    characterSheet.hide();
    stagePreview.hide();
    campaignFlow.hide();
    stageEditorScreen.hide();
    hud.hideEndModal();
    hud.hideTargetHUD();
    shopModal.hide();
    prologueScreen.hide();
    codexScreen.hide();
    battleLog.setVisible(false);
    hideSkillTooltip();
    ui.hoverTile = null;
    lastHoverKey = '';
  }

  function openTitle(): void {
    aiToken++;
    cinematic.dismissAll();
    hud.setDialogueHidden(false);
    ui.started = false;
    ui.busy = false;
    ui.autoMode = false;
    ui.mode = 'move';
    ui.selectedSkillId = null;
    ui.pendingTargetTile = null;
    ui.showSkills = false;
    ui.hoverTile = null;
    hideAllScreens();
    hud.showBattleHUD(false);
    currentScreen = 'title';
    titleScreen.show({
      hasSave: hasSavedProgress(),
      muted: ui.muted,
      musicMuted: ui.musicMuted,
      fastMode: ui.fastMode,
      musicVolume: music.getVolume(),
      sfxVolume: sfx.getVolume(),
    });
    music.play('title');
  }

  function openWorldMap(playTitleMusic = true): void {
    aiToken++;
    cinematic.dismissAll();
    hud.setDialogueHidden(false);
    ui.started = false;
    ui.busy = false;
    ui.autoMode = false;
    ui.mode = 'move';
    ui.selectedSkillId = null;
    ui.pendingTargetTile = null;
    ui.showSkills = false;
    ui.hoverTile = null;
    hideAllScreens();
    hud.showBattleHUD(false);
    currentScreen = 'map';
    refreshWorldMap();
    worldMap.setOptionsState({
      muted: ui.muted,
      musicMuted: ui.musicMuted,
      fastMode: ui.fastMode,
    });
    worldMap.show();
    if (playTitleMusic) music.play('worldmap');
  }

  function confirmCloseCampBeforeBattle(): boolean {
    if (!isSandboxMode() && isCampOpen(engine.save) && hasPendingCampActions(engine.save)) {
      return window.confirm(
        'Você ainda tem pontos ou evolução pendentes! Ao iniciar a batalha, o Acampamento fechará até o próximo Marco. Iniciar mesmo assim?'
      );
    }
    return true;
  }

  function openSquad(): void {
    if (!isCampOpen(engine.save)) {
      hud.toast(
        `🔒 Equipe disponível apenas nos Acampamentos (Marco Nvl ${getNextTeamMilestoneLevel(engine.save)}, Entreposto ou ao Reagrupar).`,
        2600
      );
      return;
    }
    hideAllScreens();
    hud.showBattleHUD(false);
    currentScreen = 'squad';
    squadScreen.show(engine);
  }

  function openSheet(heroId: string): void {
    if (!isCampOpen(engine.save)) {
      hud.toast(
        `🔒 Equipe disponível apenas nos Acampamentos (Marco Nvl ${getNextTeamMilestoneLevel(engine.save)}, Entreposto ou ao Reagrupar).`,
        2600
      );
      return;
    }
    hideAllScreens();
    hud.showBattleHUD(false);
    currentScreen = 'sheet';
    characterSheet.show(engine, heroId);
  }

  function openCampaignFlow(focusStageId?: string, initialView?: 'flow' | 'map'): void {
    if (currentScreen !== 'flow' && currentScreen !== 'editor') {
      studioReturnScreen = currentScreen === 'title' ? 'title' : 'map';
    }
    hideAllScreens();
    hud.showBattleHUD(false);
    currentScreen = 'flow';
    campaignFlow.show({
      stages: stagesRef,
      graph: campaignGraph,
      projectStageIds: projectIds,
      focusStageId: focusStageId ?? stagesRef[stageIdx]?.id,
      initialView,
    });
  }

  function openStageEditor(stageId?: string, startBlank = false): void {
    if (currentScreen === 'title' || currentScreen === 'map' || currentScreen === 'flow') {
      studioReturnScreen = currentScreen;
    }
    hideAllScreens();
    hud.showBattleHUD(false);
    currentScreen = 'editor';
    void stageEditorScreen.show({ stageId, startBlank });
  }

  function openStagePreview(idx: number): void {
    aiToken++;
    cinematic.dismissAll();
    hud.setDialogueHidden(false);
    stageIdx = Math.max(0, Math.min(stagesRef.length - 1, idx));
    const stage = stagesRef[stageIdx];
    ui.started = false;
    ui.busy = false;
    ui.autoMode = false;
    ui.mode = 'move';
    ui.selectedSkillId = null;
    ui.pendingTargetTile = null;
    ui.showSkills = false;
    ui.hoverTile = null;
    ui.stageIndex = stageIdx;
    ui.totalStages = stagesRef.length;
    hideAllScreens();
    hud.showBattleHUD(false);
    currentScreen = 'preview';
    last = performance.now();
    stagePreview.show(engine, stage, engine.save.lastDeployment);
    syncPreviewDeploymentToEngine(stage, stagePreview.getDeployment(), true);
    void preloadStageAssets(stage);
    music.preload(getBattleTrack(stage));
    music.play('worldmap');
  }

  function startBattle(
    idx: number,
    deployment?: DeploymentEntry[],
    persistDeployment = true,
    forceIntro = false
  ): void {
    aiToken++;
    cinematic.dismissAll();
    music.setDuck(1, 0.25);
    hud.setDialogueHidden(false);
    lastTurnTeam = null;
    stageIdx = Math.max(0, Math.min(stagesRef.length - 1, idx));
    const stage = stagesRef[stageIdx];

    if (deployment && deployment.length > 0) {
      currentBattleDeployment = deployment.map((d) => ({ ...d }));
      if (persistDeployment) {
        setLastDeployment(engine.save, currentBattleDeployment);
        persistSave(engine.save);
      }
    } else if (deployment && deployment.length === 0) {
      currentBattleDeployment = [];
    }

    ui.stageIndex = stageIdx;
    ui.totalStages = stagesRef.length;
    ui.busy = false;
    ui.autoMode = false;
    ui.mode = 'move';
    ui.selectedSkillId = null;
    ui.pendingTargetTile = null;
    ui.showSkills = false;
    ui.hoverTile = null;
    hideAllScreens();
    currentScreen = 'battle';
    last = performance.now();

    const activeDeployment = currentBattleDeployment.length > 0 ? currentBattleDeployment : undefined;
    if (!isSandboxMode() && stage.id !== TRAINING_ARENA_STAGE.id) {
      closeCamp(engine.save);
    }
    battleStartSaveSnapshot = cloneSave(engine.save);
    const events = engine.loadStage(stage, activeDeployment);
    if (startFuryOverride !== null) {
      engine.setFury(startFuryOverride);
    }
    renderer.resetVisuals(engine);
    refreshStageChips();
    void preloadStageAssets(stage);
    unlockAudioAndPlay(getBattleTrack(stage));
    ui.started = true;
    hud.showBattleHUD(true);
    battleLog.clear();
    battleLog.setVisible(true);
    showThreat = false;
    syncThreatBtn();

    const narrative = STAGE_NARRATIVES[stage.id];
    const seenIntrosSaved = new Set(engine.save.seenIntros ?? []);
    const shouldPlayIntro = Boolean(
      narrative && (forceIntro || (!shownIntros.has(stage.id) && !seenIntrosSaved.has(stage.id)))
    );
    if (narrative && shouldPlayIntro) {
      shownIntros.add(stage.id);
      seenIntrosSaved.add(stage.id);
      engine.save.seenIntros = Array.from(seenIntrosSaved);
      persistSave(engine.save);
      ui.busy = true;
      hud.setDialogueHidden(true);
      hud.update(engine, ui);
      music.setDuck(0.32, 0.25);
      cinematic.playSceneFade();
      cinematic.showChapterBanner(narrative.chapter, narrative.title, narrative.objective);
      window.setTimeout(() => {
        if (!ui.started || engine.state.ended) return;
        const introLines =
          stage.id === 'cliff-of-harpies' && engine.save.moralChoices?.esgoto6
            ? [JUNO1_PROOF_ECHO[engine.save.moralChoices.esgoto6], ...narrative.lines]
            : narrative.lines;
        playNarrativeLines(introLines, {
          lastLabel: 'Iniciar',
          duck: 0.36,
          onDone: () => {
            hud.setDialogueHidden(false);
            beginActiveTurn(events);
          },
        });
      }, 1150);
    } else {
      if (narrative) {
        cinematic.showChapterBanner(narrative.chapter, narrative.title, narrative.objective);
      }
      beginActiveTurn(events);
    }
  }

  function importStageJsonFile(file: File): void {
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
      stageIdx = stagesRef.findIndex((s) => s.id === st.id);
      if (stageIdx < 0) stageIdx = 0;
      refreshStageChips();
      if (currentScreen === 'title') {
        openWorldMap();
      } else if (currentScreen === 'preview') {
        openStagePreview(stageIdx);
      }
      hud.toast(
        saved.ok
          ? `Fase "${st.name}" importada e salva!`
          : `Fase "${st.name}" carregada (localStorage cheio).`,
        3000
      );
    };
    reader.readAsText(file);
  }

  function clearAllCustomStages(): void {
    sfx.unlock();
    sfx.undo();
    clearCustomStages();
    clearDraftStage();
    resetCampaignGraphStorage();
    draftStageId = null;
    stagesRef = [...STAGES];
    campaignGraph = createDefaultCampaignGraph(stagesRef);
    engine.setCampaignGraph(campaignGraph);
    stageIdx = 0;
    refreshStageChips();
    if (currentScreen === 'preview') {
      openStagePreview(0);
    }
    hud.toast('Fases customizadas e rascunho removidos.', 2400);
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
      ui.pendingTargetTile = null;
    }
    hud.update(engine, ui);
  }

  function cancelUltimate(): void {
    if (!ui.started || ui.busy || ui.autoMode || engine.state.ended) return;
    sfx.unlock();
    sfx.undo();
    ui.mode = 'move';
    ui.selectedSkillId = null;
    ui.pendingTargetTile = null;
    ui.showSkills = false;
    hud.update(engine, ui);
  }

  function confirmUltimate(): void {
    if (!ui.started || ui.busy || ui.autoMode || engine.state.ended || cinematic.isBlocking()) return;
    const act = engine.getActive();
    if (!act || act.team !== 'hero') return;
    if (ui.mode !== 'skill' || !ui.selectedSkillId || !ui.pendingTargetTile) {
      hud.toast('Escolha o tile alvo no mapa antes de confirmar a Suprema.', 2000);
      return;
    }
    const sk = engine.getActiveSkill(ui.selectedSkillId);
    if (!sk?.isUltimate) return;
    if (engine.getFury() < 100) {
      hud.toast(`Fúria insuficiente (${Math.round(engine.getFury())}%).`, 2000);
      cancelUltimate();
      return;
    }
    sfx.unlock();
    sfx.click();
    const target: TileRef = { ...ui.pendingTargetTile };
    void castSkillWithCutIn(act.id, sk.id, target);
  }

  function selectSkill(skillId: string): void {
    if (!ui.started || ui.busy || ui.autoMode || engine.state.ended || cinematic.isBlocking()) return;
    sfx.unlock();
    const sk = engine.getActiveSkill(skillId);
    if (!sk) return;
    const act = engine.getActive();
    if (!act) return;

    // Option 2: Clicking/tapping the SAME selected skill button again confirms & executes when a valid target is locked!
    if (ui.mode === 'skill' && ui.selectedSkillId === skillId && ui.pendingTargetTile) {
      if (sk.isUltimate) {
        confirmUltimate();
        return;
      }
      if (act.pa >= sk.pa && (act.skillCooldowns?.[sk.id] ?? 0) === 0) {
        const pv = engine.preview(sk.id, ui.pendingTargetTile);
        if (pv?.valid) {
          sfx.click();
          const target: TileRef = { ...ui.pendingTargetTile };
          void castSkillWithCutIn(act.id, sk.id, target);
          return;
        }
      }
    }

    sfx.click();

    if (sk.isUltimate) {
      if (engine.getFury() < 100) {
        hud.toast(`Fúria em ${Math.round(engine.getFury())}% — use combos, barris e Ring-Outs!`, 2000);
        return;
      }
      ui.mode = 'skill';
      ui.selectedSkillId = sk.id;
      ui.showSkills = false;
      if (sk.selfCastOnly) {
        ui.pendingTargetTile = { x: act.x, y: act.y, layerId: act.layerId };
        hud.toast(`☀ ${sk.name}: toque de novo no alvo ou na Suprema para usar!`, 2400);
      } else {
        ui.pendingTargetTile = null;
        hud.toast(`☀ ${sk.name}: toque no alvo para prever e 2× para usar!`, 2400);
      }
      hud.update(engine, ui);
      return;
    }

    // Non-ultimate instant self-cast buff/transform only (damage self-cast like Onda de Cólera MUST show preview first)
    if (sk.selfCastOnly && (sk.kind === 'buff' || sk.kind === 'transform') && act.pa >= sk.pa) {
      ui.pendingTargetTile = null;
      void castSkillWithCutIn(act.id, skillId, { x: act.x, y: act.y, layerId: act.layerId });
      return;
    }

    ui.mode = 'skill';
    ui.selectedSkillId = skillId;
    ui.pendingTargetTile = null;

    if (sk.selfCastOnly) {
      ui.showSkills = false;
      ui.pendingTargetTile = { x: act.x, y: act.y, layerId: act.layerId };
      hud.toast(`${sk.name} Lv${sk.level}: toque novamente no alvo para usar!`, 2400);
      hud.update(engine, ui);
      return;
    }

    // Auto-select nearest valid enemy target for faster UX (desktop & mobile)
    if (sk.kind !== 'heal' && sk.kind !== 'buff' && sk.kind !== 'summon' && sk.kind !== 'leap') {
      const validTiles = engine.getSkillTilesForActive(skillId);
      let bestTile: TileRef | null = null;
      let bestDist = Infinity;
      for (const tc of validTiles) {
        const occ = engine.state.units.find(
          (u) => u.alive && !u.falling && u.x === tc.x && u.y === tc.y && (!tc.layerId || u.layerId === tc.layerId)
        );
        if (occ && occ.team !== act.team) {
          const d = Math.abs(act.x - tc.x) + Math.abs(act.y - tc.y);
          if (d < bestDist) {
            bestDist = d;
            bestTile = { x: tc.x, y: tc.y, layerId: tc.layerId };
          }
        }
      }
      if (bestTile) {
        ui.pendingTargetTile = bestTile;
      }
    }

    hud.toast(
      ui.pendingTargetTile
        ? `${sk.name} Lv${sk.level}: clique na skill ou no alvo para usar!`
        : `${sk.name} Lv${sk.level}: ${sk.summary}`,
      2200
    );
    hud.update(engine, ui);
  }

  function triggerUltimate(): void {
    if (!ui.started || ui.busy || ui.autoMode || engine.state.ended || cinematic.isBlocking()) return;
    const act = engine.getActive();
    const ult = engine.getActiveUltimate();
    if (!act || act.team !== 'hero') return;
    if (!ult) {
      hud.toast('Arte Suprema bloqueada — evolua este herói para Tier 2 (Nvl 6 na Demo)!', 2400);
      return;
    }
    if (engine.getFury() < 100) {
      hud.toast(`Fúria em ${Math.round(engine.getFury())}% — use combos, barris e Ring-Outs!`, 2000);
      return;
    }
    selectSkill(ult.id);
  }

  const prologueScreen = new PrologueScreenUI({
    onComplete: () => {
      engine.save.seenPrologue = true;
      persistSave(engine.save);
      music.setDuck(1, 0.35);
      openWorldMap();
    },
    onPlaySfx: (kind) => {
      sfx.unlock();
      if (kind === 'click') sfx.click();
      else sfx.dialogueBlip();
    },
  });

  function openPrologue(): void {
    hideAllScreens();
    hud.showBattleHUD(false);
    music.unlock();
    music.play('title');
    music.setDuck(0.72, 0.3);
    prologueScreen.show();
  }

  const codexScreen = new CodexScreenUI({
    onReplayPrologue: () => openPrologue(),
    onPlaySfx: (kind) => {
      sfx.unlock();
      if (kind === 'click') sfx.click();
    },
  });

  const titleScreen = new TitleScreenUI({
    onContinue: () => {
      sfx.unlock();
      music.unlock();
      sfx.click();
      if (!engine.save.seenPrologue && engine.save.completedStages.length === 0) {
        openPrologue();
      } else {
        openWorldMap();
      }
    },
    onNewGame: () => {
      sfx.unlock();
      music.unlock();
      sfx.click();
      engine.replaceSave(resetSave());
      shownIntros.clear();
      currentBattleDeployment = [];
      stageIdx = 0;
      hud.toast('Nova jornada iniciada!');
      openPrologue();
    },
    onToggleMusic: toggleMusicSetting,
    onToggleMute: toggleMuteSetting,
    onToggleSpeed: toggleSpeedSetting,
    onMusicVolumeChange: (v) => {
      music.unlock();
      music.setVolume(v);
      persistAudioPrefs();
    },
    onSfxVolumeChange: (v) => {
      sfx.unlock();
      sfx.setVolume(v);
      persistAudioPrefs();
    },
    onOpenGuide: () => {
      sfx.unlock();
      sfx.click();
      cinematic.toggleHelpModal();
    },
    onOpenEditor: () => {
      sfx.unlock();
      sfx.click();
      openStageEditor(stagesRef[stageIdx]?.id);
    },
    onOpenCampaignFlow: () => {
      sfx.unlock();
      sfx.click();
      openCampaignFlow();
    },
    onImportStageJson: importStageJsonFile,
    onClearCustomStages: clearAllCustomStages,
  });

  const worldMap = new WorldMapUI({
    onSelectStage: (idx) => {
      sfx.unlock();
      sfx.click();
      stageIdx = Math.max(0, Math.min(stagesRef.length - 1, idx));
      void preloadStageAssets(stagesRef[stageIdx]);
    },
    onStartStage: (idx) => {
      sfx.unlock();
      sfx.click();
      openStagePreview(idx);
    },
    onOpenSquad: () => {
      sfx.unlock();
      sfx.click();
      openSquad();
    },
    onOpenShop: (outpostId) => {
      sfx.unlock();
      sfx.click();
      shopModal.show(engine, 'equip', outpostId);
    },
    onStartTower: () => {
      sfx.unlock();
      sfx.click();
      openTowerPreview(1, true);
    },
    onOpenCampaignFlow: () => {
      sfx.unlock();
      sfx.click();
      openCampaignFlow();
    },
    onOpenEditor: (stageId) => {
      sfx.unlock();
      sfx.click();
      openStageEditor(stageId ?? stagesRef[stageIdx]?.id);
    },
    onOpenTitle: () => {
      sfx.unlock();
      sfx.click();
      openTitle();
    },
    onOpenGuide: () => {
      sfx.unlock();
      sfx.click();
      cinematic.toggleHelpModal();
    },
    onOpenCodex: () => {
      sfx.unlock();
      sfx.click();
      codexScreen.show(engine.save);
    },
    onReplayPrologue: () => {
      sfx.unlock();
      sfx.click();
      openPrologue();
    },
    onOpenSandbox: () => {
      sfx.unlock();
      sfx.click();
      sandboxPanel.open();
    },
    onViewModeChange: () => {
      if (!music.muted) {
        music.play('worldmap');
      }
    },
    onToggleMusic: toggleMusicSetting,
    onToggleMute: toggleMuteSetting,
    onToggleSpeed: toggleSpeedSetting,
    onOpenClasses: () => {
      sfx.unlock();
      sfx.click();
      openSquad();
    },
  });

  const campaignFlow = new CampaignFlowScreenUI({
    onBack: () => {
      sfx.unlock();
      sfx.click();
      if (studioReturnScreen === 'title') openTitle();
      else openWorldMap();
    },
    onGraphSaved: (nextGraph) => {
      campaignGraph = cloneCampaignGraph(nextGraph);
      engine.setCampaignGraph(campaignGraph);
      refreshWorldMap();
    },
    onOpenEditor: (stageId) => {
      sfx.unlock();
      sfx.click();
      openStageEditor(stageId, false);
    },
    onCreateNewStage: () => {
      sfx.unlock();
      sfx.click();
      openStageEditor(undefined, true);
    },
    onOpenStagePreview: (stageId) => {
      const idx = stagesRef.findIndex((s) => s.id === stageId);
      if (idx >= 0) {
        sfx.unlock();
        sfx.click();
        openStagePreview(idx);
      }
    },
    onToast: (msg, ms) => hud.toast(msg, ms),
    onPlaySfx: (kind) => {
      sfx.unlock();
      if (kind === 'click') sfx.click();
      else if (kind === 'equip') sfx.heal();
      else if (kind === 'undo') sfx.undo();
    },
  });

  const stageEditorScreen = new StageEditorScreenUI({
    onBack: () => {
      sfx.unlock();
      sfx.click();
      if (studioReturnScreen === 'flow') openCampaignFlow();
      else if (studioReturnScreen === 'title') openTitle();
      else openWorldMap();
    },
    onStageSaved: (savedStage, savedToDisk) => {
      if (savedStage.layers?.length) syncElevMapFromLayers(savedStage);
      if (savedToDisk) projectIds.add(savedStage.id);
      const existingIdx = stagesRef.findIndex((s) => s.id === savedStage.id);
      if (existingIdx >= 0) stagesRef[existingIdx] = savedStage;
      else stagesRef = [...stagesRef, savedStage];
      stageIdx = Math.max(0, stagesRef.findIndex((s) => s.id === savedStage.id));
      campaignFlow.updateData({ stages: stagesRef, projectStageIds: projectIds });
      refreshWorldMap();
    },
    onStageDeleted: (stageId) => {
      projectIds.delete(stageId);
      stagesRef = stagesRef.filter((s) => s.id !== stageId);
      if (stagesRef.length === 0) stagesRef = [...STAGES];
      stageIdx = 0;
      campaignGraph = removeStageFromCampaignGraph(campaignGraph, stageId);
      engine.setCampaignGraph(campaignGraph);
      campaignFlow.updateData({ stages: stagesRef, graph: campaignGraph, projectStageIds: projectIds });
      refreshWorldMap();
    },
    onOpenCampaignFlow: (savedStage) => {
      if (savedStage.layers?.length) syncElevMapFromLayers(savedStage);
      const existingIdx = stagesRef.findIndex((s) => s.id === savedStage.id);
      if (existingIdx >= 0) stagesRef[existingIdx] = savedStage;
      else stagesRef = [...stagesRef, savedStage];
      stageIdx = Math.max(0, stagesRef.findIndex((s) => s.id === savedStage.id));
      if (!campaignGraph.nodes.some((n) => n.stageId === savedStage.id)) {
        campaignGraph = addStageToCampaignGraph(campaignGraph, savedStage);
        engine.setCampaignGraph(campaignGraph);
        hud.toast(`"${savedStage.name}" adicionada ao Fluxograma! Posicione e salve a campanha.`, 3400);
      }
      openCampaignFlow(savedStage.id, 'flow');
    },
    onTestStage: (cleanedStage, withFury) => {
      if (cleanedStage.layers?.length) syncElevMapFromLayers(cleanedStage);
      const existingIdx = stagesRef.findIndex((s) => s.id === cleanedStage.id);
      if (existingIdx >= 0) stagesRef[existingIdx] = cleanedStage;
      else stagesRef = [...stagesRef, cleanedStage];
      stageIdx = Math.max(0, stagesRef.findIndex((s) => s.id === cleanedStage.id));
      void preloadStageAssets(stagesRef[stageIdx]);
      if (withFury) {
        startBattle(stageIdx, [], false);
        engine.setFury(100);
        hud.update(engine, ui);
        hud.toast(`Testando "${cleanedStage.name}" com Fúria 100%!`, 2600);
      } else {
        openStagePreview(stageIdx);
      }
    },
  });

  const squadScreen = new SquadScreenUI({
    onBackToMap: () => {
      sfx.unlock();
      sfx.click();
      openWorldMap();
    },
    onSelectHero: (heroId) => {
      sfx.unlock();
      sfx.click();
      openSheet(heroId);
    },
    onSetHeroAIRole: (heroId, role) => {
      sfx.unlock();
      sfx.click();
      engine.setAIRole(heroId, role);
      const cls = engine.getHeroClass(heroId);
      const labels: Record<string, string> = {
        aggressive: 'Agressivo',
        tactical: 'Tático',
        guardian: 'Guardião',
        support: 'Suporte',
      };
      hud.toast(`${cls.shortName}: papel ${labels[role] ?? role}`);
    },
  });

  const characterSheet = new CharacterSheetUI({
    onBackToSquad: () => {
      sfx.unlock();
      sfx.click();
      openSquad();
    },
    onDataChanged: () => {
      refreshWorldMap();
      hud.updateTitlePointsBadge(engine);
      if (ui.started) hud.update(engine, ui);
    },
    onToast: (msg) => hud.toast(msg),
    onPlaySfx: (kind) => {
      sfx.unlock();
      if (kind === 'click') sfx.click();
      else if (kind === 'equip') sfx.heal();
      else if (kind === 'levelup') sfx.levelUp();
      else if (kind === 'undo') sfx.undo();
    },
  });

  const stagePreview = new StagePreviewUI({
    onBackToMap: () => {
      sfx.unlock();
      sfx.click();
      pendingTowerPreview = null;
      openWorldMap();
    },
    onOpenSquad: () => {
      sfx.unlock();
      sfx.click();
      openSquad();
    },
    onPlayBattle: (deployment) => {
      sfx.unlock();
      sfx.click();
      if (!confirmCloseCampBeforeBattle()) return;
      if (pendingTowerPreview) {
        const { floor, freshRun, stage } = pendingTowerPreview;
        pendingTowerPreview = null;
        startTowerFloor(floor, freshRun, deployment, stage);
        return;
      }
      startBattle(stageIdx, deployment, true, false);
    },
    onWatchIntro: (deployment) => {
      sfx.unlock();
      sfx.click();
      if (!confirmCloseCampBeforeBattle()) return;
      if (pendingTowerPreview) {
        const { floor, freshRun, stage } = pendingTowerPreview;
        pendingTowerPreview = null;
        startTowerFloor(floor, freshRun, deployment, stage);
        return;
      }
      startBattle(stageIdx, deployment, true, true);
    },
    onDeploymentChanged: (deployment) => {
      const targetStage = pendingTowerPreview ? pendingTowerPreview.stage : stagesRef[stageIdx];
      syncPreviewDeploymentToEngine(targetStage, deployment, false);
    },
    onToast: (msg) => hud.toast(msg),
    onPlaySfx: (kind) => {
      sfx.unlock();
      if (kind === 'click') sfx.click();
      else if (kind === 'equip') sfx.heal();
      else if (kind === 'undo') sfx.undo();
    },
  });

  function startTrainingArena(): void {
    aiToken++;
    cinematic.dismissAll();
    hud.setDialogueHidden(false);
    lastTurnTeam = null;
    currentBattleDeployment = [];
    ui.stageIndex = stageIdx;
    ui.totalStages = stagesRef.length;
    ui.busy = false;
    ui.autoMode = false;
    ui.mode = 'move';
    ui.selectedSkillId = null;
    ui.pendingTargetTile = null;
    ui.showSkills = false;
    ui.hoverTile = null;
    hideAllScreens();
    currentScreen = 'battle';
    last = performance.now();

    const events = engine.loadStage(TRAINING_ARENA_STAGE);
    renderer.resetVisuals(engine);
    refreshStageChips();
    void preloadStageAssets(TRAINING_ARENA_STAGE);
    unlockAudioAndPlay(getBattleTrack(TRAINING_ARENA_STAGE));
    ui.started = true;
    hud.showBattleHUD(true);
    battleLog.clear();
    battleLog.setVisible(true);
    showThreat = false;
    syncThreatBtn();
    applyEvents(events);
    hud.update(engine, ui);
    hud.toast('🏟 Arena de Treino — Teste classes, linha reta, troca, abismo e arco!', 3000);
  }

  let towerHeroHp: Record<string, number> | undefined;
  let battleStartSaveSnapshot: SaveData | null = null;
  let pendingTowerPreview: { floor: number; freshRun: boolean; stage: StageDef } | null = null;

  function openTowerPreview(floor: number, freshRun = false): void {
    const f = Math.max(1, Math.floor(floor));
    if (freshRun) towerHeroHp = undefined;
    const towerStage = buildTowerFloorStage(f, stagesRef);
    pendingTowerPreview = { floor: f, freshRun, stage: towerStage };

    aiToken++;
    cinematic.dismissAll();
    hud.setDialogueHidden(false);
    ui.started = false;
    ui.busy = false;
    ui.autoMode = false;
    ui.mode = 'move';
    ui.selectedSkillId = null;
    ui.pendingTargetTile = null;
    ui.showSkills = false;
    ui.hoverTile = null;
    ui.stageIndex = stageIdx;
    ui.totalStages = stagesRef.length;
    hideAllScreens();
    hud.showBattleHUD(false);
    currentScreen = 'preview';
    last = performance.now();

    stagePreview.show(engine, towerStage, engine.save.lastDeployment);
    syncPreviewDeploymentToEngine(towerStage, stagePreview.getDeployment(), true);
    void preloadStageAssets(towerStage);
    music.preload(getTowerFloorKind(f) === 'boss' ? 'battle_boss' : getBattleTrack(towerStage));
    music.play('worldmap');
  }

  function exitBattleWithoutSaving(): void {
    aiToken++;
    cinematic.dismissAll();
    hud.setDialogueHidden(false);
    const inTower = Boolean(engine.state.towerFloor);
    if (battleStartSaveSnapshot) {
      const restored = cloneSave(battleStartSaveSnapshot);
      engine.replaceSave(restored);
      persistSave(restored);
      battleStartSaveSnapshot = null;
    }
    if (inTower) towerHeroHp = undefined;
    pendingTowerPreview = null;
    openWorldMap();
    hud.toast('Saiu da batalha sem salvar o progresso.', 2400);
  }

  function startTowerFloor(
    floor: number,
    freshRun = false,
    deployment?: DeploymentEntry[],
    presetStage?: StageDef
  ): void {
    const f = Math.max(1, Math.floor(floor));
    if (freshRun) towerHeroHp = undefined;
    const towerStage = presetStage ?? buildTowerFloorStage(f, stagesRef);
    const kind = getTowerFloorKind(f);

    if (deployment && deployment.length > 0) {
      currentBattleDeployment = deployment.slice(0, towerStage.maxDeploy ?? 4).map((d) => ({ ...d }));
      setLastDeployment(engine.save, currentBattleDeployment);
      persistSave(engine.save);
    } else if (freshRun) {
      currentBattleDeployment = [];
    }

    aiToken++;
    cinematic.dismissAll();
    hud.setDialogueHidden(false);
    lastTurnTeam = null;
    ui.stageIndex = stageIdx;
    ui.totalStages = stagesRef.length;
    ui.busy = false;
    ui.autoMode = false;
    ui.mode = 'move';
    ui.selectedSkillId = null;
    ui.pendingTargetTile = null;
    ui.showSkills = false;
    ui.hoverTile = null;
    hideAllScreens();
    currentScreen = 'battle';
    last = performance.now();

    if (!isSandboxMode()) {
      closeCamp(engine.save);
    }
    battleStartSaveSnapshot = cloneSave(engine.save);
    const activeDep = currentBattleDeployment.length > 0 ? currentBattleDeployment : undefined;
    const events = engine.loadStage(towerStage, activeDep, {
      floor: f,
      initialHeroHp: towerHeroHp,
    });
    renderer.resetVisuals(engine);
    refreshStageChips();
    void preloadStageAssets(towerStage);
    unlockAudioAndPlay(kind === 'boss' ? 'battle_boss' : getBattleTrack(towerStage));
    ui.started = true;
    hud.showBattleHUD(true);
    battleLog.clear();
    battleLog.setVisible(true);
    showThreat = false;
    syncThreatBtn();
    applyEvents(events);
    hud.update(engine, ui);
    const badge = kind === 'boss' ? '👑 BOSS' : kind === 'miniboss' ? '⚔ MINI-BOSS' : '🗼';
    hud.toast(`${badge} Torre de Ymir — Andar ${f}!`, 2800);
  }

  function refreshActiveUiAfterSandboxChange(): void {
    refreshWorldMap();
    hud.updateTitlePointsBadge(engine);
    if (currentScreen === 'squad') squadScreen.show(engine);
    else if (currentScreen === 'sheet') {
      const firstId = engine.save.heroes.h1 ? 'h1' : Object.keys(engine.save.heroes)[0];
      if (firstId) characterSheet.show(engine, firstId);
    } else if (currentScreen === 'battle' && ui.started) {
      hud.update(engine, ui);
    }
  }

  const sandboxPanel = new SandboxPanelUI({
    getEngine: () => engine,
    isInBattle: () => currentScreen === 'battle' && ui.started,
    getAllStageIds: () => stagesRef.map((s) => s.id),
    onEnterSandbox: (openArena) => {
      setSandboxMode(true);
      engine.replaceSave(loadSave());
      refreshActiveUiAfterSandboxChange();
      hud.toast('🧪 Modo Sandbox ativo! Seu save real está intacto.', 2600);
      if (openArena) startTrainingArena();
    },
    onExitSandbox: () => {
      setSandboxMode(false);
      engine.replaceSave(loadSave());
      if (engine.state.stage.id === TRAINING_ARENA_STAGE.id || engine.state.towerFloor) {
        openWorldMap();
      } else {
        refreshActiveUiAfterSandboxChange();
      }
      hud.toast('Voltou para a campanha normal.', 2200);
    },
    onStartTrainingArena: () => {
      if (!isSandboxMode()) {
        setSandboxMode(true);
        engine.replaceSave(loadSave());
      }
      startTrainingArena();
    },
    onStartTower: (withRecommendedBuild) => {
      if (!isSandboxMode()) {
        setSandboxMode(true);
        engine.replaceSave(loadSave());
      }
      if (withRecommendedBuild) {
        applyTowerRecommendedBuild(engine.save);
        refreshActiveUiAfterSandboxChange();
      }
      openTowerPreview(1, true);
    },
    onSaveMutated: (msg) => {
      refreshActiveUiAfterSandboxChange();
      hud.toast(msg, 2200);
    },
    onBattleFillFury: () => {
      engine.setFury(100);
      hud.update(engine, ui);
      hud.toast('🔥 Fúria de Juno em 100%!', 1800);
    },
    onBattleRestoreActive: () => {
      const act = engine.getActive();
      if (!act) return;
      act.hp = act.maxHp;
      act.pa = act.maxPa;
      act.pm = act.maxPm;
      act.statuses.burn = 0;
      hud.update(engine, ui);
      hud.toast(`✨ ${act.name} restaurado (HP/PA/PM)!`, 1800);
    },
    onBattleRestoreAll: () => {
      for (const u of engine.state.units) {
        if (u.team === 'hero' && u.alive) {
          u.hp = u.maxHp;
          u.pa = u.maxPa;
          u.pm = u.maxPm;
          u.statuses.burn = 0;
        }
      }
      hud.update(engine, ui);
      hud.toast('👥 Todos os heróis restaurados!', 1800);
    },
    onBattleRestart: () => {
      if (engine.state.stage.id === TRAINING_ARENA_STAGE.id) startTrainingArena();
      else if (engine.state.towerFloor) startTowerFloor(engine.state.towerFloor, false, currentBattleDeployment);
      else startBattle(stageIdx, currentBattleDeployment, false);
    },
    onBattleWinNow: () => {
      if (engine.state.ended) return;
      for (const u of engine.state.units) {
        if (u.team === 'enemy' && u.alive) {
          u.hp = 0;
          u.alive = false;
        }
      }
      const ev: CombatEvent[] = [];
      checkBattleEnd(engine.state, ev, engine.save);
      applyEvents(ev);
      hud.update(engine, ui);
    },
  });
  void sandboxPanel;

  const hud = new GameHUD({
    onResetStage: () => {
      if (engine.state.stage.id === TRAINING_ARENA_STAGE.id) {
        startTrainingArena();
      } else if (engine.state.towerFloor) {
        openTowerPreview(1, true);
      } else if (engine.state.ended) {
        openStagePreview(stageIdx);
      } else {
        startBattle(stageIdx, currentBattleDeployment, false);
      }
    },
    onNextStage: () => {
      const curTowerFloor = engine.state.towerFloor;
      if (curTowerFloor) {
        const isRestFloor = curTowerFloor % 3 === 0;
        const healPct = isRestFloor ? 0.5 : TOWER_HEAL_BETWEEN_FLOORS_PCT;
        const nextHp: Record<string, number> = {};
        for (const u of engine.state.units) {
          if (u.team !== 'hero' || u.isSummon) continue;
          if (!u.alive || u.falling) {
            nextHp[u.id] = Math.round(u.maxHp * (isRestFloor ? 0.5 : 0.35));
          } else {
            nextHp[u.id] = Math.min(u.maxHp, u.hp + Math.round(u.maxHp * healPct));
          }
        }
        towerHeroHp = nextHp;
        openTowerPreview(curTowerFloor + 1, false);
        if (isRestFloor) {
          shopModal.show(engine, 'equip', 'shop-juno-1');
          hud.toast(`🛌 Descanso após Andar ${curTowerFloor}: +50% HP e Loja aberta!`, 3200);
        } else {
          hud.toast(`💚 Cura parcial (+${Math.round(healPct * 100)}% HP) ao subir!`, 2200);
        }
        return;
      }
      const curId = stagesRef[stageIdx]?.id;
      if (curId) {
        const nextIds = getNextCampaignStageIds(campaignGraph, curId);
        const nextTargetId =
          nextIds.find((id) => stagesRef.some((s) => s.id === id)) ??
          (() => {
            const ord = getOrderedCampaignNodes(campaignGraph);
            const curPos = ord.findIndex((n) => n.stageId === curId);
            return curPos >= 0 && curPos + 1 < ord.length ? ord[curPos + 1].stageId : undefined;
          })();
        if (nextTargetId) {
          const nextIdx = stagesRef.findIndex((s) => s.id === nextTargetId);
          if (nextIdx >= 0) {
            openStagePreview(nextIdx);
            return;
          }
        }
      }
      if (stageIdx + 1 < stagesRef.length) {
        openStagePreview(stageIdx + 1);
      } else {
        openWorldMap();
      }
    },
    onOpenSquadFromEnd: () => {
      sfx.unlock();
      sfx.click();
      if (engine.state.ended && engine.state.winner === 'enemy') {
        openCamp(engine.save);
        hud.toast('🏕 Acampamento de reagrupamento aberto! Ajuste sua build (0 XP na derrota).', 2600);
      }
      openSquad();
    },
    onOpenWorldMap: () => {
      sfx.unlock();
      sfx.click();
      openWorldMap();
    },
    onExitWithoutSave: () => {
      sfx.unlock();
      sfx.click();
      if (ui.started && !engine.state.ended) {
        const ok = window.confirm('Sair da batalha sem salvar o progresso atual (XP e loot desta luta serão descartados)?');
        if (!ok) return;
      }
      exitBattleWithoutSaving();
    },
    onToggleAuto: () => {
      sfx.unlock();
      sfx.click();
      ui.autoMode = !ui.autoMode;
      if (ui.autoMode) {
        ui.showRolePanel = true;
        ui.mode = 'move';
        ui.selectedSkillId = null;
        ui.pendingTargetTile = null;
        ui.showSkills = false;
      }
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
    onToggleMute: toggleMuteSetting,
    onToggleMusic: toggleMusicSetting,
    onToggleSpeed: toggleSpeedSetting,
    onToggleHelp: () => {
      sfx.unlock();
      sfx.click();
      cinematic.toggleHelpModal();
    },
    onToggleQuality: () => {
      sfx.unlock();
      sfx.click();
      const nowLow = toggleQuality();
      renderer.resize();
      hud.toast(nowLow ? 'Qualidade Leve ativada (mais fluida no celular).' : 'Qualidade Alta ativada.', 1800);
      hud.update(engine, ui);
    },
    onToggleFullscreen: () => {
      sfx.unlock();
      if (document.fullscreenElement) {
        void exitImmersive();
      } else {
        void enterImmersiveLandscape();
      }
    },
    onCenterCam: () => {
      sfx.unlock();
      sfx.click();
      centerCamera();
    },
    onZoom: (delta) => {
      sfx.unlock();
      sfx.click();
      const minZ = getMinBattleZoom();
      const next = Math.max(minZ, Math.min(MAX_BATTLE_ZOOM, +(renderer.cam.zoom + delta).toFixed(3)));
      zoomAroundPoint(renderer.cam, next, renderer.width / 2, renderer.height / 2, renderer.width, renderer.height);
      clampCameraPan();
    },
    onToggleHudCollapsed: () => {
      sfx.unlock();
      sfx.click();
      const collapsed = document.body.classList.toggle('hud-collapsed');
      document.getElementById('toggleHudBtn')?.classList.toggle('active', collapsed);
    },
    onConfirmPending: () => {
      sfx.unlock();
      confirmPendingAction();
    },
    onCancelPending: () => {
      sfx.unlock();
      sfx.click();
      cancelPendingAction();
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
    onConfirmUltimate: confirmUltimate,
    onCancelUltimate: cancelUltimate,
    onReturnOrPass: () => {
      if (!ui.started || ui.busy || ui.autoMode || engine.state.ended || cinematic.isBlocking()) return;
      const act = engine.getActive();
      if (!act || act.team !== 'hero') return;
      sfx.unlock();
      sfx.click();
      if (ui.mode === 'skill' || ui.showSkills) {
        ui.mode = 'move';
        ui.selectedSkillId = null;
        ui.pendingTargetTile = null;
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
    onPassTurn: () => {
      if (!ui.started || ui.busy || ui.autoMode || engine.state.ended || cinematic.isBlocking()) return;
      const act = engine.getActive();
      if (!act || act.team !== 'hero') return;
      sfx.unlock();
      sfx.click();
      ui.mode = 'move';
      ui.selectedSkillId = null;
      ui.pendingTargetTile = null;
      ui.showSkills = false;
      beginActiveTurn(engine.endTurn());
    },
    onSetFacing: (screenDir) => {
      if (!ui.started || ui.busy || ui.autoMode || engine.state.ended || cinematic.isBlocking()) return;
      const dirs: Array<'N' | 'E' | 'S' | 'W'> = ['N', 'E', 'S', 'W'];
      const logicalDir = dirs[(dirs.indexOf(screenDir) + 4 - renderer.cam.rotation) % 4];
      if (engine.setActiveFacing(logicalDir)) {
        sfx.unlock();
        sfx.click();
        hud.update(engine, ui);
      }
    },
  });

  if (wantDraft && draftStageId) {
    await preloadStageAssets(stagesRef[stageIdx]);
    void preloadRemainingGameAssets(bank);
    startBattle(stageIdx, [], false);
    hud.toast(`Testando rascunho: ${stagesRef[stageIdx].name}`, 2600);
  } else {
    refreshStageChips();
    openTitle();
    void preloadRemainingGameAssets(bank);
  }

  const MIN_BATTLE_ZOOM = 0.5;
  const MAX_BATTLE_ZOOM = 2.4;

  const getActivePaintedBackdrop = () => {
    const cfg = engine.state.stage.paintedBackdrop;
    return cfg && cfg.imageUrl && cfg.imageUrl.trim() ? cfg : null;
  };

  const getMinBattleZoom = () => {
    const painted = getActivePaintedBackdrop();
    return painted ? getPaintedMinZoom(painted, renderer.width, renderer.height) : MIN_BATTLE_ZOOM;
  };

  const centerCamera = () => {
    const isPainted = Boolean(getActivePaintedBackdrop());
    renderer.cam.panX = renderer.getDefaultPanX(isPainted);
    renderer.cam.panY = renderer.getDefaultPanY(isPainted);
    renderer.cam.zoom = 1.0;
    clampCameraPan();
    hud.toast('Câmera centralizada.', 1100);
  };

  const clampCameraPan = () => {
    const painted = getActivePaintedBackdrop();
    if (painted) {
      clampCameraToPaintedRect(painted, renderer.cam, renderer.width, renderer.height, MAX_BATTLE_ZOOM);
      return;
    }
    const maxPanX = Math.max(360, renderer.width * 0.85 * Math.max(1, renderer.cam.zoom));
    const maxPanY = Math.max(300, renderer.height * 0.85 * Math.max(1, renderer.cam.zoom));
    renderer.cam.panX = Math.max(-maxPanX, Math.min(maxPanX, renderer.cam.panX));
    renderer.cam.panY = Math.max(-maxPanY, Math.min(maxPanY, renderer.cam.panY));
  };

  const cancelPendingAction = () => {
    ui.pendingTargetTile = null;
    ui.hoverTile = null;
    lastHoverKey = '';
    hud.update(engine, ui);
  };

  const confirmPendingAction = () => {
    if (
      currentScreen !== 'battle' ||
      !ui.started ||
      engine.state.ended ||
      ui.busy ||
      ui.autoMode ||
      cinematic.isBlocking()
    ) {
      return;
    }
    const act = engine.getActive();
    const tile = ui.pendingTargetTile;
    if (!act || act.team !== 'hero' || !tile) return;

    if (ui.mode === 'move') {
      const reach = engine.getReachableForActive();
      if (reach.some((r) => sameTile(r, tile))) {
        haptic(10);
        ui.pendingTargetTile = null;
        ui.hoverTile = null;
        lastHoverKey = '';
        applyEvents(engine.moveActive(tile));
        hud.update(engine, ui);
      }
      return;
    }
    if (ui.mode === 'skill' && ui.selectedSkillId) {
      const activeSk = engine.getActiveSkill(ui.selectedSkillId);
      if (activeSk?.isUltimate) {
        confirmUltimate();
        return;
      }
      const valid = engine.getSkillTilesForActive(ui.selectedSkillId);
      if (valid.some((t) => sameTile(t, tile))) {
        haptic(12);
        ui.pendingTargetTile = null;
        ui.hoverTile = null;
        lastHoverKey = '';
        void castSkillWithCutIn(act.id, ui.selectedSkillId, tile);
      }
    }
  };

  const isTouchPtr = (e: PointerEvent) => e.pointerType === 'touch' || e.pointerType === 'pen';

  // Input handling: mouse keeps crisp hover/click; touch uses attachGestures below.
  canvas.addEventListener('pointerdown', () => {
    sfx.unlock();
  });

  canvas.addEventListener('pointermove', (e) => {
    if (isTouchPtr(e)) return;
    const isPreview = currentScreen === 'preview' && stagePreview.isVisible();
    const isBattle = currentScreen === 'battle' && ui.started && !engine.state.ended;
    if (!isPreview && !isBattle) return;

    ui.hoverTile = renderer.pickTile(engine, e.clientX, e.clientY);
    const hk = ui.hoverTile ? `${ui.hoverTile.x},${ui.hoverTile.y},${ui.hoverTile.layerId ?? ''}` : '';
    if (hk === lastHoverKey) return;
    lastHoverKey = hk;

    if (isPreview) {
      hud.updateTargetHUD(engine, ui, true);
      return;
    }

    if (hk) sfx.hoverTick();
    hud.updateTargetHUD(engine, ui);
    hud.updateTileInfo(engine, ui);
  });

  canvas.addEventListener('pointerleave', (e) => {
    if (isTouchPtr(e)) return;
    if (!ui.hoverTile && !lastHoverKey) return;
    ui.hoverTile = null;
    lastHoverKey = '';
    if (currentScreen === 'preview' && stagePreview.isVisible()) {
      hud.updateTargetHUD(engine, ui, true);
    } else if (currentScreen === 'battle' && ui.started && !engine.state.ended) {
      hud.updateTargetHUD(engine, ui);
      hud.updateTileInfo(engine, ui);
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    if (isTouchPtr(e) || e.button !== 0) return;
    if (currentScreen === 'preview' && stagePreview.isVisible()) {
      sfx.unlock();
      const tile = renderer.pickTile(engine, e.clientX, e.clientY);
      stagePreview.handleCanvasClick(tile);
      return;
    }
    if (
      currentScreen !== 'battle' ||
      !ui.started ||
      engine.state.ended ||
      ui.busy ||
      ui.autoMode ||
      cinematic.isBlocking()
    ) {
      return;
    }
    const act = engine.getActive();
    if (!act || act.team !== 'hero') return;
    const tile = renderer.pickTile(engine, e.clientX, e.clientY);
    if (!tile) return;

    // Clicking the active hero in move mode opens/closes skill menu cleanly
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
      if (reach.some((r) => sameTile(r, tile))) {
        ui.pendingTargetTile = null;
        applyEvents(engine.moveActive(tile));
        hud.update(engine, ui);
      }
    } else if (ui.mode === 'skill' && ui.selectedSkillId) {
      const activeSk = engine.getActiveSkill(ui.selectedSkillId);
      const valid = engine.getSkillTilesForActive(ui.selectedSkillId);
      const inRange = valid.some((t) => sameTile(t, tile));

      if (activeSk?.isUltimate) {
        if (!inRange) {
          hud.toast('Escolha um tile dentro do alcance da Arte Suprema.', 1700);
          return;
        }
        if (ui.pendingTargetTile && sameTile(ui.pendingTargetTile, tile)) {
          confirmUltimate();
        } else {
          sfx.click();
          ui.pendingTargetTile = tile;
          hud.update(engine, ui);
        }
        return;
      }

      if (inRange) {
        ui.pendingTargetTile = null;
        void castSkillWithCutIn(act.id, ui.selectedSkillId, tile);
      }
    }
  });

  // Touch & stylus gestures: 1-finger tap (preview -> confirm), long-press (inspect/remove),
  // 1-finger drag (pan camera), 2-finger pinch (focal zoom + pan).
  attachGestures(
    canvas,
    {
      press: () => sfx.unlock(),
      tap: (p) => {
        if (cinematic.isBlocking()) return;
        const tile = renderer.pickTile(engine, p.x, p.y);
        if (currentScreen === 'preview' && stagePreview.isVisible()) {
          ui.hoverTile = tile;
          lastHoverKey = tile ? `${tile.x},${tile.y},${tile.layerId ?? ''}` : '';
          stagePreview.handleCanvasClick(tile);
          hud.updateTargetHUD(engine, ui, true);
          return;
        }
        if (currentScreen !== 'battle' || !ui.started || engine.state.ended || ui.busy || ui.autoMode) {
          return;
        }
        const act = engine.getActive();
        if (!act || act.team !== 'hero') return;
        if (!tile) {
          cancelPendingAction();
          return;
        }

        // Tapping active hero toggles skill menu cleanly.
        if (
          ui.mode === 'move' &&
          tile.x === act.x &&
          tile.y === act.y &&
          (!tile.layerId || !act.layerId || tile.layerId === act.layerId)
        ) {
          ui.pendingTargetTile = null;
          toggleHeroSkills();
          return;
        }

        if (ui.mode === 'move') {
          const reach = engine.getReachableForActive();
          if (reach.some((r) => sameTile(r, tile))) {
            if (ui.pendingTargetTile && sameTile(ui.pendingTargetTile, tile)) {
              confirmPendingAction();
            } else {
              sfx.click();
              haptic(6);
              ui.pendingTargetTile = tile;
              ui.hoverTile = tile;
              lastHoverKey = `${tile.x},${tile.y},${tile.layerId ?? ''}`;
              hud.update(engine, ui);
            }
          } else {
            // Tapping an enemy or another tile inspects it without wasting the turn.
            ui.pendingTargetTile = null;
            ui.hoverTile = tile;
            lastHoverKey = `${tile.x},${tile.y},${tile.layerId ?? ''}`;
            hud.update(engine, ui);
          }
          return;
        }

        if (ui.mode === 'skill' && ui.selectedSkillId) {
          const activeSk = engine.getActiveSkill(ui.selectedSkillId);
          const valid = engine.getSkillTilesForActive(ui.selectedSkillId);
          const inRange = valid.some((t) => sameTile(t, tile));
          if (!inRange) {
            ui.pendingTargetTile = null;
            ui.hoverTile = tile;
            hud.update(engine, ui);
            hud.toast(
              activeSk?.isUltimate
                ? 'Escolha um tile dentro do alcance da Arte Suprema.'
                : 'Alvo fora do alcance.',
              1500
            );
            return;
          }
          if (ui.pendingTargetTile && sameTile(ui.pendingTargetTile, tile)) {
            confirmPendingAction();
          } else {
            sfx.click();
            haptic(6);
            ui.pendingTargetTile = tile;
            ui.hoverTile = tile;
            lastHoverKey = `${tile.x},${tile.y},${tile.layerId ?? ''}`;
            hud.update(engine, ui);
          }
        }
      },
      longPress: (p) => {
        if (cinematic.isBlocking()) return;
        const tile = renderer.pickTile(engine, p.x, p.y);
        if (!tile) return;
        if (currentScreen === 'preview' && stagePreview.isVisible()) {
          if (stagePreview.handleCanvasRightClick(tile)) haptic(14);
          return;
        }
        if (currentScreen !== 'battle' || !ui.started) return;
        haptic(12);
        ui.hoverTile = tile;
        lastHoverKey = `${tile.x},${tile.y},${tile.layerId ?? ''}`;
        hud.updateTargetHUD(engine, ui);
        hud.updateTileInfo(engine, ui);
        const u = engine.getUnitAt(tile.x, tile.y, tile.layerId);
        if (u && u.alive) {
          const st: string[] = [];
          if (u.statuses.shield > 0) st.push(`Esc ${u.statuses.shield}`);
          if (u.statuses.burn > 0) st.push(`Queima ${u.statuses.burn}t`);
          if (u.statuses.vulnerable > 0) st.push(`Vuln ${u.statuses.vulnerable}t`);
          if (u.flying) st.push('Voador');
          hud.toast(
            `${u.name} (Nvl ${u.lvl}) • ${u.hp}/${u.maxHp} HP • PA ${u.pa} • PM ${u.pm}${st.length ? ' • ' + st.join(' ') : ''}`,
            2800
          );
        } else {
          const elev = engine.getElev(tile.x, tile.y, tile.layerId);
          hud.toast(elev >= 0 ? `Casa (${tile.x}, ${tile.y}) • Elev ${elev}` : 'Abismo (Ring-Out!)', 1800);
        }
      },
      dragMove: (_p, dx, dy) => {
        if (currentScreen !== 'battle' && currentScreen !== 'preview') return;
        renderer.cam.panX += dx;
        renderer.cam.panY += dy;
        clampCameraPan();
      },
      pinch: (info) => {
        if (currentScreen !== 'battle' && currentScreen !== 'preview') return;
        const minZ = getMinBattleZoom();
        const nextZoom = Math.max(minZ, Math.min(MAX_BATTLE_ZOOM, renderer.cam.zoom * info.dScale));
        zoomAroundPoint(renderer.cam, nextZoom, info.cx, info.cy, renderer.width, renderer.height);
        renderer.cam.panX += info.dx;
        renderer.cam.panY += info.dy;
        clampCameraPan();
      },
    },
    { pointerTypes: ['touch', 'pen'] }
  );

  canvas.addEventListener('contextmenu', (e) => {
    if (currentScreen === 'preview' && stagePreview.isVisible()) {
      e.preventDefault();
      sfx.unlock();
      const tile = renderer.pickTile(engine, e.clientX, e.clientY);
      stagePreview.handleCanvasRightClick(tile);
    }
  });

  canvas.addEventListener('dragover', (e) => {
    if (currentScreen !== 'preview' || !stagePreview.isVisible()) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    ui.hoverTile = renderer.pickTile(engine, e.clientX, e.clientY);
  });

  canvas.addEventListener('dragleave', () => {
    if (currentScreen === 'preview') {
      ui.hoverTile = null;
      lastHoverKey = '';
    }
  });

  canvas.addEventListener('drop', (e) => {
    if (currentScreen !== 'preview' || !stagePreview.isVisible()) return;
    e.preventDefault();
    sfx.unlock();
    const heroId = e.dataTransfer?.getData('text/plain') || undefined;
    const tile = renderer.pickTile(engine, e.clientX, e.clientY);
    ui.hoverTile = tile;
    stagePreview.handleCanvasDrop(tile, heroId);
  });

  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      const minZ = getMinBattleZoom();
      const nextZoom = Math.max(minZ, Math.min(MAX_BATTLE_ZOOM, renderer.cam.zoom - e.deltaY * 0.0009));
      zoomAroundPoint(renderer.cam, nextZoom, e.clientX, e.clientY, renderer.width, renderer.height);
      clampCameraPan();
    },
    { passive: false }
  );

  const toggleThreatOverlay = (): void => {
    showThreat = !showThreat;
    syncThreatBtn();
    sfx.click();
    hud.toast(
      showThreat ? '⚠ Zona de ameaça inimiga visível (T)' : 'Zona de ameaça oculta',
      1500
    );
  };
  threatBtnEl?.addEventListener('click', toggleThreatOverlay);

  window.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || cinematic.isBlocking()) return;

    if (currentScreen === 'preview' && stagePreview.isVisible()) {
      if (e.key === 'h' || e.key === 'H' || e.key === '?') {
        cinematic.toggleHelpModal();
      } else if (e.key === 'r' || e.key === 'R') {
        centerCamera();
      } else if (e.key === 'q' || e.key === 'Q') {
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
      }
      return;
    }

    if (currentScreen !== 'battle' || !ui.started) return;
    if (e.key === 'h' || e.key === 'H' || e.key === '?') {
      cinematic.toggleHelpModal();
      return;
    }
    if (e.key === 't' || e.key === 'T') {
      toggleThreatOverlay();
      return;
    }
    if (e.key === 'u' || e.key === 'U') {
      triggerUltimate();
      return;
    }
    if (e.key === 'r' || e.key === 'R') {
      centerCamera();
      return;
    }
    if (e.key === 'f' || e.key === 'F') {
      const casts = engine.state.pendingCasts ?? [];
      if (casts.length > 0 && lastFocusedCastId !== casts[0].id) {
        const c = casts[0];
        const owner = engine.state.units.find((u) => u.id === c.casterId);
        lastFocusedCastId = c.id;
        renderer.focusOnTarget(engine, owner ? owner.id : c.target);
        hud.toast(`⏳ Foco: ${owner?.name ?? 'Inimigo'} conjurando ${c.skillName}!`, 1700);
      } else {
        lastFocusedCastId = null;
        const act = engine.getActive();
        if (act) {
          renderer.focusOnTarget(engine, act.id);
          hud.toast(`◎ Foco: ${act.name}`, 1100);
        }
      }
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
    } else if (['1', '2', '3', '4', '5'].includes(e.key) && !ui.busy && !ui.autoMode) {
      const act = engine.getActive();
      const idx = Number(e.key) - 1;
      if (act && act.team === 'hero' && act.skills[idx]) {
        ui.showSkills = true;
        selectSkill(act.skills[idx]);
      }
    } else if (e.key === 'Escape' && (ui.mode === 'skill' || ui.showSkills)) {
      ui.mode = 'move';
      ui.selectedSkillId = null;
      ui.pendingTargetTile = null;
      ui.showSkills = false;
      hud.update(engine, ui);
    } else if ((e.key === 'z' || e.key === 'Z') && !ui.busy && !ui.autoMode && engine.canUndoMove()) {
      applyEvents(engine.undoMove());
      hud.toast('Movimento desfeito!');
      hud.update(engine, ui);
    } else if (e.key === 'Enter' && !ui.busy && !ui.autoMode && !engine.state.ended) {
      const pendingUlt =
        ui.mode === 'skill' && ui.selectedSkillId && ui.pendingTargetTile
          ? engine.getActiveSkill(ui.selectedSkillId)?.isUltimate
          : false;
      e.preventDefault();
      if (pendingUlt) {
        confirmUltimate();
      } else {
        beginActiveTurn(engine.endTurn());
      }
    } else if (e.key === ' ' && !ui.busy && !ui.autoMode && !engine.state.ended) {
      const pendingUlt =
        ui.mode === 'skill' && ui.selectedSkillId
          ? engine.getActiveSkill(ui.selectedSkillId)?.isUltimate
          : false;
      if (pendingUlt) return;
      e.preventDefault();
      beginActiveTurn(engine.endTurn());
    }
  });

  window.addEventListener('resize', () => renderer.resize());
  window.addEventListener('juno:viewport', () => renderer.resize());
  onQualityChange(() => renderer.resize());

  let pageHidden = document.hidden;
  document.addEventListener('visibilitychange', () => {
    pageHidden = document.hidden;
    if (!pageHidden) {
      last = performance.now();
      requestAnimationFrame(frame);
    }
  });

  function frame(now: number): void {
    if (pageHidden) return;
    const elapsed = now - last;
    if ((isTouchMode() || isLowQuality()) && elapsed < 15.5) {
      requestAnimationFrame(frame);
      return;
    }
    const dt = Math.min(0.05, Math.max(0, elapsed / 1000));
    last = now;
    if (currentScreen === 'battle' || currentScreen === 'preview') {
      const isPreview = currentScreen === 'preview' && stagePreview.isVisible();
      const renderInput: RenderInputState = {
        started: ui.started,
        busy: ui.busy,
        autoMode: ui.autoMode,
        mode: ui.mode,
        selectedSkillId: ui.selectedSkillId,
        hoverTile: ui.hoverTile,
        deployMode: isPreview,
        deployTiles: isPreview ? stagePreview.getDeployTiles() : undefined,
        selectedDeployHeroId: isPreview ? stagePreview.getSelectedHeroId() : null,
        pendingTargetTile: ui.started ? ui.pendingTargetTile : null,
        showThreat: ui.started && showThreat,
      };
      renderer.render(engine, renderInput, dt, now / 1000);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

window.addEventListener('DOMContentLoaded', () => {
  void bootstrap();
});
