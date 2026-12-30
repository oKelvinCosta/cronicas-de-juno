import type { TacticalEngine } from '../core/engine.ts';
import type { CombatEvent, TileRef } from '../core/types.ts';
import { clampCameraToPaintedRect, getPaintedMinZoom } from '../render/iso.ts';
import type { HD2DRenderer } from '../render/renderer.ts';
import type { GameHUD, HudState } from '../ui/hud.ts';
import type { CinematicUI } from '../ui/cutin.ts';
import type { StagePreviewUI } from '../ui/stagePreview.ts';
import type { SoundEngine } from '../audio/sfx.ts';
import { attachGestures, zoomAroundPoint } from '../input/gestures.ts';
import { haptic } from '../platform/device.ts';

export interface BattleCanvasInputContext {
  canvas: HTMLCanvasElement;
  engine: TacticalEngine;
  renderer: HD2DRenderer;
  hud: GameHUD;
  cinematic: CinematicUI;
  stagePreview: StagePreviewUI;
  sfx: SoundEngine;
  ui: HudState;
  threatBtnEl: HTMLButtonElement | null;
  syncThreatBtn: () => void;
  getShowThreat: () => boolean;
  setShowThreat: (next: boolean) => void;
  isPreviewActive: () => boolean;
  isBattleActive: () => boolean;
  isBattleStarted: () => boolean;
  getLastHoverKey: () => string;
  setLastHoverKey: (key: string) => void;
  sameTile: (a: TileRef, b: TileRef) => boolean;
  applyEvents: (events: CombatEvent[]) => void;
  castSkillWithCutIn: (casterId: string, skillId: string, target: TileRef) => Promise<void>;
  toggleHeroSkills: () => void;
  selectSkill: (skillId: string) => void;
  triggerUltimate: () => void;
  confirmUltimate: () => void;
  beginActiveTurn: (fromStartEvents?: CombatEvent[]) => void;
}

export interface BattleCanvasInputController {
  MAX_BATTLE_ZOOM: number;
  getMinBattleZoom: () => number;
  centerCamera: () => void;
  clampCameraPan: () => void;
  confirmPendingAction: () => void;
  cancelPendingAction: () => void;
}

export function setupBattleCanvasInput(ctx: BattleCanvasInputContext): BattleCanvasInputController {
  const {
    canvas,
    engine,
    renderer,
    hud,
    cinematic,
    stagePreview,
    sfx,
    ui,
    threatBtnEl,
    syncThreatBtn,
    sameTile,
    applyEvents,
    castSkillWithCutIn,
    toggleHeroSkills,
    selectSkill,
    triggerUltimate,
    confirmUltimate,
    beginActiveTurn,
  } = ctx;
  let lastFocusedCastId: string | null = null;
  const getLastHoverKey = () => ctx.getLastHoverKey();
  const setLastHoverKey = (v: string) => ctx.setLastHoverKey(v);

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
    setLastHoverKey('');
    hud.update(engine, ui);
  };

  const confirmPendingAction = () => {
    if (
      !ctx.isBattleActive() ||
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
        setLastHoverKey('');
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
        setLastHoverKey('');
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
    const isPreview = ctx.isPreviewActive();
    const isBattle = ctx.isBattleActive() && !engine.state.ended;
    if (!isPreview && !isBattle) return;

    ui.hoverTile = renderer.pickTile(engine, e.clientX, e.clientY);
    const hk = ui.hoverTile ? `${ui.hoverTile.x},${ui.hoverTile.y},${ui.hoverTile.layerId ?? ''}` : '';
    if (hk === getLastHoverKey()) return;
    setLastHoverKey(hk);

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
    if (!ui.hoverTile && !getLastHoverKey()) return;
    ui.hoverTile = null;
    setLastHoverKey('');
    if (ctx.isPreviewActive()) {
      hud.updateTargetHUD(engine, ui, true);
    } else if (ctx.isBattleActive() && !engine.state.ended) {
      hud.updateTargetHUD(engine, ui);
      hud.updateTileInfo(engine, ui);
    }
  });

  canvas.addEventListener('pointerup', (e) => {
    if (isTouchPtr(e) || e.button !== 0) return;
    if (ctx.isPreviewActive()) {
      sfx.unlock();
      const tile = renderer.pickTile(engine, e.clientX, e.clientY);
      stagePreview.handleCanvasClick(tile);
      return;
    }
    if (
      !ctx.isBattleActive() ||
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
        if (ctx.isPreviewActive()) {
          ui.hoverTile = tile;
          setLastHoverKey(tile ? `${tile.x},${tile.y},${tile.layerId ?? ''}` : '');
          stagePreview.handleCanvasClick(tile);
          hud.updateTargetHUD(engine, ui, true);
          return;
        }
        if (!ctx.isBattleActive() || engine.state.ended || ui.busy || ui.autoMode) {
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
              setLastHoverKey(`${tile.x},${tile.y},${tile.layerId ?? ''}`);
              hud.update(engine, ui);
            }
          } else {
            // Tapping an enemy or another tile inspects it without wasting the turn.
            ui.pendingTargetTile = null;
            ui.hoverTile = tile;
            setLastHoverKey(`${tile.x},${tile.y},${tile.layerId ?? ''}`);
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
            setLastHoverKey(`${tile.x},${tile.y},${tile.layerId ?? ''}`);
            hud.update(engine, ui);
          }
        }
      },
      longPress: (p) => {
        if (cinematic.isBlocking()) return;
        const tile = renderer.pickTile(engine, p.x, p.y);
        if (!tile) return;
        if (ctx.isPreviewActive()) {
          if (stagePreview.handleCanvasRightClick(tile)) haptic(14);
          return;
        }
        if (!ctx.isBattleActive()) return;
        haptic(12);
        ui.hoverTile = tile;
        setLastHoverKey(`${tile.x},${tile.y},${tile.layerId ?? ''}`);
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
        if (!ctx.isBattleActive() && !ctx.isPreviewActive()) return;
        renderer.cam.panX += dx;
        renderer.cam.panY += dy;
        clampCameraPan();
      },
      pinch: (info) => {
        if (!ctx.isBattleActive() && !ctx.isPreviewActive()) return;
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
    if (ctx.isPreviewActive()) {
      e.preventDefault();
      sfx.unlock();
      const tile = renderer.pickTile(engine, e.clientX, e.clientY);
      stagePreview.handleCanvasRightClick(tile);
    }
  });

  canvas.addEventListener('dragover', (e) => {
    if (!ctx.isPreviewActive()) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    ui.hoverTile = renderer.pickTile(engine, e.clientX, e.clientY);
  });

  canvas.addEventListener('dragleave', () => {
    if (ctx.isPreviewActive()) {
      ui.hoverTile = null;
      setLastHoverKey('');
    }
  });

  canvas.addEventListener('drop', (e) => {
    if (!ctx.isPreviewActive()) return;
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
    ctx.setShowThreat(!ctx.getShowThreat());
    syncThreatBtn();
    sfx.click();
    hud.toast(
      ctx.getShowThreat() ? '⚠ Zona de ameaça inimiga visível (T)' : 'Zona de ameaça oculta',
      1500
    );
  };
  threatBtnEl?.addEventListener('click', toggleThreatOverlay);

  window.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || cinematic.isBlocking()) return;

    if (ctx.isPreviewActive()) {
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

    if (!ctx.isBattleActive()) return;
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

  return {
    MAX_BATTLE_ZOOM,
    getMinBattleZoom,
    centerCamera,
    clampCameraPan,
    confirmPendingAction,
    cancelPendingAction,
  };
}
