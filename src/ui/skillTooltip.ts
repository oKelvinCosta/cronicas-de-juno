import type { AoePattern, ElementType, SkillDef, SkillLevelSpec } from '../core/types.ts';
import { isTouchMode } from '../platform/device.ts';
import { ensureSharedUiStyles } from './sharedStyles.ts';

export type SkillTooltipContext = 'battle' | 'sheet';

export interface SkillTooltipData {
  skill: SkillDef;
  level: number;
  equipped?: boolean;
  note?: string;
  context?: SkillTooltipContext;
  casterStats?: { atk?: number; matk?: number; rangedAtk?: number; critPct?: number; healBonusPct?: number };
}

const STYLE_ID = 'juno-skill-tooltip-css';
const TOOLTIP_ID = 'junoSkillTooltip';

const ELEMENT_META: Record<ElementType, { label: string; color: string; bg: string; border: string }> = {
  physical: {
    label: 'Físico',
    color: '#e2e8f0',
    bg: 'rgba(100, 116, 139, 0.28)',
    border: 'rgba(148, 163, 184, 0.45)',
  },
  light: {
    label: 'Luz',
    color: '#fef08a',
    bg: 'rgba(202, 138, 4, 0.26)',
    border: 'rgba(250, 204, 21, 0.55)',
  },
  wind: {
    label: 'Vento',
    color: '#86efac',
    bg: 'rgba(22, 163, 74, 0.25)',
    border: 'rgba(74, 222, 128, 0.5)',
  },
  fire: {
    label: 'Fogo',
    color: '#fdba74',
    bg: 'rgba(234, 88, 12, 0.28)',
    border: 'rgba(251, 146, 60, 0.55)',
  },
  storm: {
    label: 'Raio',
    color: '#93c5fd',
    bg: 'rgba(37, 99, 235, 0.28)',
    border: 'rgba(96, 165, 250, 0.55)',
  },
  dark: {
    label: 'Trevas',
    color: '#d8b4fe',
    bg: 'rgba(88, 28, 135, 0.3)',
    border: 'rgba(192, 132, 252, 0.55)',
  },
  water: {
    label: 'Água',
    color: '#7dd3fc',
    bg: 'rgba(2, 132, 199, 0.28)',
    border: 'rgba(56, 189, 248, 0.55)',
  },
  nature: {
    label: 'Natureza',
    color: '#86efac',
    bg: 'rgba(21, 128, 61, 0.28)',
    border: 'rgba(74, 222, 128, 0.55)',
  },
};

const AOE_LABEL: Record<AoePattern, string> = {
  single: 'Alvo Único',
  cross: 'Cruz',
  cross2: 'Grande Cruz',
  global: 'Global',
};

const FORM_LABEL: Record<'human' | 'wolf' | 'bear', string> = {
  human: 'Humana',
  wolf: 'Lobo',
  bear: 'Urso',
};

const TOOLTIP_CSS = `
/* ── Crônicas de Juno: Hover Skill Tooltip ─────────────────────────── */
#${TOOLTIP_ID} {
  position: fixed;
  z-index: 220;
  width: min(336px, calc(100vw - 16px));
  padding: 12px 13px 11px;
  border-radius: 12px;
  pointer-events: none;
  color: var(--juno-text, #f8f5ec);
  font-family: var(--juno-font-sans, "Segoe UI", "Inter", system-ui, -apple-system, sans-serif);
  background: var(--juno-panel-elevated, linear-gradient(155deg, rgba(24, 35, 56, 0.98), rgba(11, 17, 30, 0.99)));
  border: 1.5px solid var(--juno-border, rgba(229, 201, 132, 0.82));
  box-shadow:
    0 16px 38px rgba(0, 0, 0, 0.72),
    0 0 18px rgba(223, 195, 125, 0.14),
    inset 0 1px 0 rgba(255, 246, 214, 0.16);
  opacity: 0;
  transform: translateY(4px) scale(0.98);
  transition: opacity 0.14s ease-out, transform 0.14s ease-out;
}
#${TOOLTIP_ID}.compact {
  width: min(256px, calc(100vw - 16px));
  padding: 8px 10px;
  border-radius: 10px;
  box-shadow:
    0 12px 28px rgba(0, 0, 0, 0.74),
    inset 0 1px 0 rgba(255, 246, 214, 0.14);
}
#${TOOLTIP_ID}.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}
#${TOOLTIP_ID}.hidden {
  display: none;
}
.jst-head {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(223, 195, 125, 0.24);
}
#${TOOLTIP_ID}.compact .jst-head {
  gap: 8px;
  padding-bottom: 6px;
}
.jst-icon {
  width: 38px;
  height: 38px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 19px;
  flex-shrink: 0;
  background: rgba(10, 16, 28, 0.92);
  border: 1.5px solid var(--jst-accent, rgba(223, 195, 125, 0.75));
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.42);
}
#${TOOLTIP_ID}.compact .jst-icon {
  width: 30px;
  height: 30px;
  border-radius: 7px;
  font-size: 15px;
}
.jst-head-meta {
  flex: 1;
  min-width: 0;
}
.jst-title-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px;
}
.jst-name {
  font-family: var(--juno-font-title, Georgia, "Cinzel", "Times New Roman", serif);
  font-size: 14.5px;
  font-weight: 700;
  color: var(--juno-gold-bright, #fae3a2);
  line-height: 1.2;
}
#${TOOLTIP_ID}.compact .jst-name {
  font-size: 13px;
}
.jst-lvl {
  font-size: 10.5px;
  font-weight: 800;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(234, 179, 8, 0.18);
  border: 1px solid rgba(250, 204, 21, 0.55);
  color: #fef08a;
  white-space: nowrap;
}
#${TOOLTIP_ID}.compact .jst-lvl {
  font-size: 9.5px;
  padding: 1px 5px;
}
.jst-lvl.unlearned {
  background: rgba(51, 65, 85, 0.55);
  border-color: rgba(148, 163, 184, 0.42);
  color: #cbd5e1;
}
.jst-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 5px;
}
#${TOOLTIP_ID}.compact .jst-badges {
  margin-top: 4px;
  gap: 3px;
}
.jst-pill {
  font-size: 9.5px;
  font-weight: 800;
  padding: 1.5px 6px;
  border-radius: 999px;
  letter-spacing: 0.25px;
  border: 1px solid rgba(223, 195, 125, 0.35);
  background: rgba(16, 24, 40, 0.88);
  color: #e2e8f0;
}
#${TOOLTIP_ID}.compact .jst-pill {
  font-size: 9px;
  padding: 1px 5px;
}
.jst-pill.kind-active { background: rgba(196, 134, 24, 0.25); border-color: rgba(245, 158, 11, 0.55); color: #fde68a; }
.jst-pill.kind-passive { background: rgba(14, 116, 144, 0.32); border-color: rgba(56, 189, 248, 0.55); color: #bae6fd; }
.jst-pill.kind-ult { background: rgba(180, 83, 9, 0.42); border-color: #fde047; color: #fffbeb; }
.jst-pill.equipped { background: rgba(16, 185, 129, 0.22); border-color: rgba(52, 211, 153, 0.55); color: #a7f3d0; }

.jst-specs {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 8px;
}
#${TOOLTIP_ID}.compact .jst-specs {
  gap: 4px;
  margin-top: 6px;
}
.jst-spec {
  font-size: 10.5px;
  font-weight: 700;
  padding: 3px 7px;
  border-radius: 6px;
  background: rgba(10, 16, 28, 0.78);
  border: 1px solid rgba(148, 163, 184, 0.26);
  color: #f8f5ec;
}
#${TOOLTIP_ID}.compact .jst-spec {
  font-size: 9.8px;
  padding: 2px 5.5px;
  border-radius: 5px;
}
.jst-spec.pa { border-color: rgba(56, 189, 248, 0.45); color: #bae6fd; }
.jst-spec.dmg { border-color: rgba(248, 113, 113, 0.45); color: #fecaca; }
.jst-spec.heal { border-color: rgba(52, 211, 153, 0.45); color: #a7f3d0; }
.jst-spec.shield { border-color: rgba(125, 211, 252, 0.45); color: #e0f2fe; }
.jst-spec.kb { border-color: rgba(251, 146, 60, 0.5); color: #fed7aa; }
.jst-spec.extra { border-color: rgba(250, 204, 21, 0.4); color: #fef08a; }

.jst-desc {
  margin: 8px 0 0;
  font-size: 11.5px;
  line-height: 1.42;
  color: #dce6f5;
}
#${TOOLTIP_ID}.compact .jst-desc {
  margin-top: 6px;
  font-size: 10.8px;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  line-clamp: 2;
  overflow: clip;
}
.jst-levels {
  margin-top: 9px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-top: 8px;
  border-top: 1px solid rgba(223, 195, 125, 0.2);
}
.jst-lvl-row {
  display: flex;
  align-items: baseline;
  gap: 7px;
  padding: 4px 7px;
  border-radius: 7px;
  font-size: 10.5px;
  line-height: 1.3;
  background: rgba(10, 15, 26, 0.62);
  border: 1px solid rgba(148, 163, 184, 0.16);
  color: #9fb0c8;
}
.jst-lvl-row.current {
  background: linear-gradient(90deg, rgba(164, 114, 24, 0.28), rgba(32, 46, 72, 0.85));
  border-color: rgba(250, 224, 130, 0.72);
  color: #fff8e6;
  font-weight: 700;
  box-shadow: 0 0 10px rgba(250, 204, 21, 0.14);
}
.jst-lvl-tag {
  font-size: 9.5px;
  font-weight: 800;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(15, 23, 42, 0.9);
  color: #cbd5e1;
  flex-shrink: 0;
}
.jst-lvl-row.current .jst-lvl-tag {
  background: #facc15;
  color: #17141d;
}
.jst-note {
  margin-top: 7px;
  padding: 5px 8px;
  border-radius: 7px;
  font-size: 10.5px;
  font-weight: 600;
  color: #fde68a;
  background: rgba(180, 120, 20, 0.18);
  border: 1px solid rgba(250, 204, 21, 0.35);
}
#${TOOLTIP_ID}.compact .jst-note {
  margin-top: 6px;
  padding: 4px 7px;
  font-size: 10px;
}

.jst-close {
  display: none;
  width: 36px;
  height: 36px;
  min-width: 36px;
  min-height: 36px;
  margin: -4px -4px 0 2px;
  border-radius: 999px;
  border: 1px solid rgba(223, 195, 125, 0.55);
  background: rgba(14, 21, 36, 0.94);
  color: #f8f5ec;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
#${TOOLTIP_ID}.touch-open {
  pointer-events: auto;
}
#${TOOLTIP_ID}.touch-open .jst-close {
  display: inline-flex;
}

/* Mobile bottom-sheet presentation when opened via touch on short/narrow screens */
html.is-short #${TOOLTIP_ID}.touch-open,
html.is-narrow #${TOOLTIP_ID}.touch-open {
  left: 50% !important;
  top: auto !important;
  bottom: max(10px, env(safe-area-inset-bottom, 0px)) !important;
  width: min(520px, calc(100vw - 20px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
  max-height: calc(var(--app-h, 100dvh) - 24px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  padding: 12px 14px;
  border-radius: 14px;
  transform: translateX(-50%) translateY(8px);
}
html.is-short #${TOOLTIP_ID}.touch-open.visible,
html.is-narrow #${TOOLTIP_ID}.touch-open.visible {
  transform: translateX(-50%) translateY(0);
}
html.is-short #${TOOLTIP_ID}.touch-open.compact,
html.is-narrow #${TOOLTIP_ID}.touch-open.compact {
  width: min(460px, calc(100vw - 20px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
}
html.is-short #${TOOLTIP_ID}.touch-open.compact .jst-desc,
html.is-narrow #${TOOLTIP_ID}.touch-open.compact .jst-desc {
  -webkit-line-clamp: unset;
  line-clamp: unset;
  overflow: visible;
}
html.is-short #${TOOLTIP_ID}.touch-open .jst-close,
html.is-narrow #${TOOLTIP_ID}.touch-open .jst-close {
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
}

@media (max-height: 500px) {
  #${TOOLTIP_ID} {
    max-height: calc(var(--app-h, 100dvh) - 16px);
    overflow-y: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  #${TOOLTIP_ID} {
    transition: none;
  }
}
`;

let tooltipEl: HTMLElement | null = null;
let pendingTimer: number | null = null;
let activeOwner: HTMLElement | null = null;
let touchOpenMode = false;
let globalDismissBound = false;

function ensureStyles(): void {
  if (typeof document === 'undefined') return;
  ensureSharedUiStyles();
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = TOOLTIP_CSS;
  document.head.appendChild(style);
}

function ensureTooltipEl(): HTMLElement {
  ensureStyles();
  if (tooltipEl && tooltipEl.isConnected) return tooltipEl;
  const existing = document.getElementById(TOOLTIP_ID);
  if (existing) {
    tooltipEl = existing;
    return existing;
  }
  const el = document.createElement('div');
  el.id = TOOLTIP_ID;
  el.className = 'hidden';
  el.setAttribute('role', 'tooltip');
  el.setAttribute('aria-hidden', 'true');
  document.body.appendChild(el);
  tooltipEl = el;

  if (!globalDismissBound) {
    globalDismissBound = true;
    window.addEventListener('blur', hideSkillTooltip);
    window.addEventListener(
      'scroll',
      (e) => {
        if (touchOpenMode && tooltipEl && e.target instanceof Node && tooltipEl.contains(e.target)) {
          return;
        }
        hideSkillTooltip();
      },
      true
    );
    document.addEventListener(
      'pointerdown',
      (e) => {
        if (!touchOpenMode || !tooltipEl || tooltipEl.classList.contains('hidden')) return;
        const target = e.target as Node | null;
        if (!target) return;
        if (tooltipEl.contains(target)) return;
        if (activeOwner && activeOwner.contains(target)) return;
        hideSkillTooltip();
      },
      true
    );
    window.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape') hideSkillTooltip();
      },
      true
    );
  }
  return el;
}

function sanitizeCssColor(color: string, fallback = '#dfc37d'): string {
  const c = color.trim();
  if (/^#[0-9a-fA-F]{3,8}$/.test(c)) return c;
  if (/^(rgba?|hsla?)\(\s*[\d.,\s/%+-]+\)$/.test(c)) return c;
  return fallback;
}

function formatRange(skill: SkillDef, spec: SkillLevelSpec): string {
  if (skill.isPassive) return 'Passiva';
  if (skill.selfCastOnly && spec.maxRange === 0) return 'Próprio';
  if (spec.minRange === spec.maxRange) return `Alc ${spec.minRange}`;
  return `Alc ${spec.minRange}–${spec.maxRange}`;
}

function buildSpecChips(
  skill: SkillDef,
  spec: SkillLevelSpec,
  isBattle: boolean
): Array<{ text: string; cls: string }> {
  const chips: Array<{ text: string; cls: string }> = [];

  if (skill.isUltimate) {
    chips.push({ text: isBattle ? '⚡ 0 PA • 100% Fúria' : '⚡ 0 PA • 100% Fúria', cls: 'pa' });
  } else if (skill.isPassive) {
    chips.push({ text: isBattle ? '◈ Passiva' : '◈ Passiva (0 PA)', cls: 'pa' });
  } else {
    chips.push({ text: `◆ ${spec.pa} PA`, cls: 'pa' });
  }

  chips.push({ text: formatRange(skill, spec), cls: '' });

  const aoeLabel = AOE_LABEL[spec.aoe ?? 'single'];
  chips.push({ text: `◎ ${aoeLabel}`, cls: '' });

  if (!isBattle) {
    if (skill.requiresLine) chips.push({ text: 'Linha Reta', cls: '' });
    if (skill.requiresLoS) chips.push({ text: 'Linha de Visão', cls: '' });
    if (skill.arcShot) chips.push({ text: 'Tiro em Arco', cls: '' });
  }

  if (spec.dmg) chips.push({ text: `⚔ ${spec.dmg} Dano`, cls: 'dmg' });
  if (spec.heal) chips.push({ text: `✚ +${spec.heal} Cura`, cls: 'heal' });
  if (spec.shield) chips.push({ text: `🛡 +${spec.shield} Escudo`, cls: 'shield' });
  if (spec.kb) chips.push({ text: `⇄ Empurrão ${spec.kb}`, cls: 'kb' });
  if (spec.pull) chips.push({ text: `🪝 Puxa ${spec.pull} tile${spec.pull > 1 ? 's' : ''}`, cls: 'kb' });
  if (spec.summonProp === 'barrel-explosive') chips.push({ text: '🛢 Planta Barril', cls: 'extra' });
  if (spec.grantPm) chips.push({ text: `» +${spec.grantPm} PM`, cls: 'extra' });

  if (spec.dmg || spec.heal) {
    const scaleMode =
      skill.statType ??
      (skill.arcShot && skill.element === 'wind'
        ? 'rangedAtk'
        : skill.element === 'physical'
        ? 'atk'
        : 'matk');
    const scaleLabel =
      scaleMode === 'atk'
        ? '⚔ Escala: ATK (FOR)'
        : scaleMode === 'rangedAtk'
        ? '🏹 Escala: DIST (DES)'
        : scaleMode === 'adaptive'
        ? '✦ Adaptativo (Maior ATK/MATK/DIST)'
        : scaleMode === 'hybrid'
        ? '✦ Híbrido (70% Maior + 30% Menor ATK/MATK)'
        : '✦ Escala: MATK (INT)';
    chips.push({ text: scaleLabel, cls: 'extra' });
    if (spec.dmg) {
      chips.push({ text: '★ Crítico via SOR (+50%)', cls: 'extra' });
    }
    if (spec.heal && scaleMode !== 'matk') {
      chips.push({ text: '✚ Cura escala c/ MATK (INT)', cls: 'heal' });
    }
  }

  if (spec.appliesVulnerable) chips.push({ text: `⚠ Vulnerável (${spec.appliesVulnerable}t)`, cls: 'extra' });
  if (spec.appliesBurn) chips.push({ text: `🔥 Queimadura (${spec.appliesBurn}t)`, cls: 'kb' });
  if (spec.cleanseBurn) chips.push({ text: '✨ Purifica', cls: 'heal' });
  if (spec.bonusVsFlying) {
    chips.push({ text: `✦ +${Math.round(spec.bonusVsFlying * 100)}% vs Voador`, cls: 'extra' });
  }

  if (spec.transformsTo) {
    chips.push({ text: `Forma ${FORM_LABEL[spec.transformsTo]}`, cls: 'extra' });
  }
  if (spec.dmgReductionPct) chips.push({ text: `🛡 -${spec.dmgReductionPct}% Dano`, cls: 'shield' });
  if (spec.turnStartShield) chips.push({ text: `🛡 +${spec.turnStartShield} Esc/t`, cls: 'shield' });
  if (spec.collisionBonusPct) chips.push({ text: `💥 +${spec.collisionBonusPct}% Colisão`, cls: 'kb' });
  if (spec.extraElevPct) chips.push({ text: `⛰ +${spec.extraElevPct}% Terreno Alto`, cls: 'extra' });
  if (spec.extraBackstabPct) chips.push({ text: `🗡 +${spec.extraBackstabPct}% Costas`, cls: 'extra' });
  if (spec.extraRangeHigh) chips.push({ text: `🎯 +${spec.extraRangeHigh} Alc Alto`, cls: 'extra' });
  if (spec.auraHeal) chips.push({ text: `❀ Aura +${spec.auraHeal} HP`, cls: 'heal' });
  if (spec.auraShield) chips.push({ text: `❀ Aura +${spec.auraShield} Esc`, cls: 'shield' });
  if (spec.auraVsFlyingPct) chips.push({ text: `✦ +${spec.auraVsFlyingPct}% vs Voador`, cls: 'extra' });
  if (spec.beastBonusDmgPct) chips.push({ text: `🐺 +${spec.beastBonusDmgPct}% Bestial`, cls: 'extra' });

  return chips;
}

function resolveTooltipContext(data: SkillTooltipData, anchor?: HTMLElement): SkillTooltipContext {
  if (data.context) return data.context;
  // Auto-detect battle HUD anchors when callers omit context so combat tooltips stay compact.
  if (anchor?.closest('#skillMenu, #bottomRightHud')) return 'battle';
  return 'sheet';
}

function renderTooltipContent(box: HTMLElement, data: SkillTooltipData, context: SkillTooltipContext): void {
  const { skill, level, equipped, note } = data;
  const isBattle = context === 'battle';
  const clampedLevel = level >= 1 ? Math.min(3, Math.floor(level)) : 0;
  const previewIdx = clampedLevel >= 1 ? clampedLevel - 1 : 0;
  const spec = skill.levels[previewIdx];
  const elMeta = ELEMENT_META[skill.element] ?? ELEMENT_META.physical;

  box.classList.toggle('compact', isBattle);
  box.textContent = '';
  box.style.setProperty('--jst-accent', sanitizeCssColor(skill.color));

  // Header
  const head = document.createElement('div');
  head.className = 'jst-head';

  const iconBox = document.createElement('div');
  iconBox.className = 'jst-icon';
  iconBox.textContent = skill.icon;

  const meta = document.createElement('div');
  meta.className = 'jst-head-meta';

  const titleRow = document.createElement('div');
  titleRow.className = 'jst-title-row';

  const nameEl = document.createElement('div');
  nameEl.className = 'jst-name';
  nameEl.textContent = skill.name;

  const lvlBadge = document.createElement('span');
  lvlBadge.className = `jst-lvl ${clampedLevel === 0 ? 'unlearned' : ''}`;
  lvlBadge.textContent = isBattle
    ? `Lv ${Math.max(1, clampedLevel)}`
    : clampedLevel > 0
    ? `Lv ${clampedLevel}/3`
    : 'Lv 0/3';

  titleRow.append(nameEl, lvlBadge);

  const badges = document.createElement('div');
  badges.className = 'jst-badges';

  const kindBadge = document.createElement('span');
  if (skill.isUltimate) {
    kindBadge.className = 'jst-pill kind-ult';
    kindBadge.textContent = 'Arte Suprema';
  } else if (skill.isPassive) {
    kindBadge.className = 'jst-pill kind-passive';
    kindBadge.textContent = 'Passiva';
  } else {
    kindBadge.className = 'jst-pill kind-active';
    kindBadge.textContent = 'Ativa';
  }

  const elemBadge = document.createElement('span');
  elemBadge.className = 'jst-pill';
  elemBadge.textContent = elMeta.label;
  elemBadge.style.color = elMeta.color;
  elemBadge.style.background = elMeta.bg;
  elemBadge.style.borderColor = elMeta.border;

  badges.append(kindBadge, elemBadge);

  if (!isBattle && equipped) {
    const eqBadge = document.createElement('span');
    eqBadge.className = 'jst-pill equipped';
    eqBadge.textContent = '✓ Equipada';
    badges.appendChild(eqBadge);
  }

  meta.append(titleRow, badges);
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'jst-close';
  closeBtn.setAttribute('aria-label', 'Fechar detalhes');
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    hideSkillTooltip();
  });
  head.append(iconBox, meta, closeBtn);
  box.appendChild(head);

  // Spec chips
  const specsWrap = document.createElement('div');
  specsWrap.className = 'jst-specs';
  for (const ch of buildSpecChips(skill, spec, isBattle)) {
    const sp = document.createElement('span');
    sp.className = `jst-spec ${ch.cls}`.trim();
    sp.textContent = ch.text;
    specsWrap.appendChild(sp);
  }
  box.appendChild(specsWrap);

  // Description
  const desc = document.createElement('p');
  desc.className = 'jst-desc';
  desc.textContent = skill.desc;
  box.appendChild(desc);

  // Level breakdown (Lv 1 / Lv 2 / Lv 3) — shown only in Sheet mode
  if (!isBattle) {
    const lvlsWrap = document.createElement('div');
    lvlsWrap.className = 'jst-levels';
    skill.levels.forEach((lvSpec, idx) => {
      const lvNum = idx + 1;
      const row = document.createElement('div');
      row.className = `jst-lvl-row ${clampedLevel === lvNum ? 'current' : ''}`;

      const tag = document.createElement('span');
      tag.className = 'jst-lvl-tag';
      tag.textContent = `Lv ${lvNum}`;

      const sum = document.createElement('span');
      sum.textContent = lvSpec.summary;

      row.append(tag, sum);
      lvlsWrap.appendChild(row);
    });
    box.appendChild(lvlsWrap);
  }

  if (note) {
    const noteEl = document.createElement('div');
    noteEl.className = 'jst-note';
    noteEl.textContent = note;
    box.appendChild(noteEl);
  }
}

function positionTooltip(box: HTMLElement, anchor: HTMLElement): void {
  const rect = anchor.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const pad = 8;
  const gap = 10;

  box.style.left = '0px';
  box.style.top = '0px';
  const ttRect = box.getBoundingClientRect();
  const ttW = ttRect.width;
  const ttH = ttRect.height;

  // Prefer placing above, then below, then left, then right; clamp strictly to viewport.
  let left = rect.left + (rect.width - ttW) / 2;
  let top = rect.top - ttH - gap;

  if (top < pad) {
    const belowTop = rect.bottom + gap;
    if (belowTop + ttH <= vh - pad) {
      top = belowTop;
    } else if (rect.left - ttW - gap >= pad) {
      left = rect.left - ttW - gap;
      top = rect.top + (rect.height - ttH) / 2;
    } else if (rect.right + gap + ttW <= vw - pad) {
      left = rect.right + gap;
      top = rect.top + (rect.height - ttH) / 2;
    } else {
      top = belowTop;
    }
  }

  left = Math.max(pad, Math.min(vw - ttW - pad, left));
  top = Math.max(pad, Math.min(vh - ttH - pad, top));

  box.style.left = `${Math.round(left)}px`;
  box.style.top = `${Math.round(top)}px`;
}

function clearPendingTimer(): void {
  if (pendingTimer !== null) {
    window.clearTimeout(pendingTimer);
    pendingTimer = null;
  }
}

export function hideSkillTooltip(): void {
  clearPendingTimer();
  activeOwner = null;
  touchOpenMode = false;
  if (tooltipEl) {
    tooltipEl.classList.remove('visible', 'compact', 'touch-open');
    tooltipEl.classList.add('hidden');
    tooltipEl.setAttribute('aria-hidden', 'true');
  }
}

function showTooltipFor(el: HTMLElement, data: SkillTooltipData, asTouch: boolean): void {
  const box = ensureTooltipEl();
  const context = resolveTooltipContext(data, el);
  renderTooltipContent(box, data, context);
  touchOpenMode = asTouch;
  box.classList.toggle('touch-open', asTouch);
  box.classList.remove('hidden');
  box.setAttribute('aria-hidden', 'false');
  positionTooltip(box, el);
  requestAnimationFrame(() => {
    if (activeOwner === el && !box.classList.contains('hidden')) {
      box.classList.add('visible');
    }
  });
}

function isNestedInteractive(el: HTMLElement, target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  const hit = target.closest('button, a, input, select, textarea, [role="button"]');
  return Boolean(hit && hit !== el && el.contains(hit));
}

function isActionableAnchor(el: HTMLElement): boolean {
  if (el.dataset.tooltipTap === '1') return false;
  return el.matches('button, a, input, select, textarea, [role="button"]');
}

export function attachSkillHoverTooltip(
  el: HTMLElement,
  getData: () => SkillTooltipData | null,
  delayMs = 250
): () => void {
  ensureStyles();

  let touchTimer: number | null = null;
  let touchStartX = 0;
  let touchStartY = 0;
  let touchMoved = false;
  let suppressClick = false;
  let activePointerId: number | null = null;

  const clearTouchTimer = (): void => {
    if (touchTimer !== null) {
      window.clearTimeout(touchTimer);
      touchTimer = null;
    }
  };

  const onEnter = (): void => {
    if (isTouchMode()) return;
    hideSkillTooltip();
    activeOwner = el;
    const wait = Math.max(0, delayMs);
    pendingTimer = window.setTimeout(() => {
      pendingTimer = null;
      if (activeOwner !== el || !el.isConnected) return;
      const data = getData();
      if (!data) return;
      showTooltipFor(el, data, false);
    }, wait);
  };

  const onPointerDown = (e: PointerEvent): void => {
    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
      if (isNestedInteractive(el, e.target)) return;
      activePointerId = e.pointerId;
      touchStartX = e.clientX;
      touchStartY = e.clientY;
      touchMoved = false;
      suppressClick = false;

      if (isActionableAnchor(el)) {
        clearTouchTimer();
        touchTimer = window.setTimeout(() => {
          touchTimer = null;
          if (!el.isConnected || touchMoved) return;
          const data = getData();
          if (!data) return;
          suppressClick = true;
          hideSkillTooltip();
          activeOwner = el;
          showTooltipFor(el, data, true);
        }, 420);
      }
      return;
    }
    onCancel();
  };

  const onPointerMove = (e: PointerEvent): void => {
    if (activePointerId !== e.pointerId) return;
    if (Math.hypot(e.clientX - touchStartX, e.clientY - touchStartY) > 10) {
      touchMoved = true;
      clearTouchTimer();
    }
  };

  const onPointerUp = (e: PointerEvent): void => {
    if (activePointerId !== e.pointerId) return;
    const moved = touchMoved;
    activePointerId = null;
    clearTouchTimer();

    if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
    if (moved || isNestedInteractive(el, e.target)) return;
    if (isActionableAnchor(el)) return;

    // Non-actionable cards/chips toggle tooltip directly on tap.
    e.preventDefault();
    if (activeOwner === el && touchOpenMode && tooltipEl && !tooltipEl.classList.contains('hidden')) {
      hideSkillTooltip();
      return;
    }
    const data = getData();
    if (!data) return;
    hideSkillTooltip();
    activeOwner = el;
    showTooltipFor(el, data, true);
  };

  const onPointerCancel = (): void => {
    activePointerId = null;
    clearTouchTimer();
  };

  const onCancel = (): void => {
    clearTouchTimer();
    if (touchOpenMode && activeOwner === el) return;
    if (activeOwner === el) {
      hideSkillTooltip();
    }
  };

  const onClickCapture = (e: MouseEvent): void => {
    if (suppressClick) {
      suppressClick = false;
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (!isTouchMode() || !touchOpenMode) {
      onCancel();
    }
  };

  el.addEventListener('mouseenter', onEnter);
  el.addEventListener('focus', onEnter);
  el.addEventListener('mouseleave', onCancel);
  el.addEventListener('blur', onCancel);
  el.addEventListener('pointerdown', onPointerDown);
  el.addEventListener('pointermove', onPointerMove);
  el.addEventListener('pointerup', onPointerUp);
  el.addEventListener('pointercancel', onPointerCancel);
  el.addEventListener('click', onClickCapture, true);

  return () => {
    clearTouchTimer();
    el.removeEventListener('mouseenter', onEnter);
    el.removeEventListener('focus', onEnter);
    el.removeEventListener('mouseleave', onCancel);
    el.removeEventListener('blur', onCancel);
    el.removeEventListener('pointerdown', onPointerDown);
    el.removeEventListener('pointermove', onPointerMove);
    el.removeEventListener('pointerup', onPointerUp);
    el.removeEventListener('pointercancel', onPointerCancel);
    el.removeEventListener('click', onClickCapture, true);
    if (activeOwner === el) {
      hideSkillTooltip();
    }
  };
}
