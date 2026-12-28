import './skillTooltip.css';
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
  line: 'Linha Perfurante',
  square3: 'Área 3×3',
  diamond3: 'Terremoto (Raio 3)',
};

const FORM_LABEL: Record<'human' | 'wolf' | 'bear' | 'draco', string> = {
  human: 'Humana',
  wolf: 'Lobo',
  bear: 'Urso',
  draco: 'Draco Voador',
};

let tooltipEl: HTMLElement | null = null;
let pendingTimer: number | null = null;
let activeOwner: HTMLElement | null = null;
let touchOpenMode = false;
let globalDismissBound = false;

function ensureStyles(): void {
  ensureSharedUiStyles();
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

  if (spec.dmg) {
    const hitCount = Math.max(1, spec.hits ?? 1);
    const dmgLabel =
      hitCount > 1
        ? `⚔ ${spec.dmg}×${hitCount} (${spec.dmg * hitCount}) Dano`
        : `⚔ ${spec.dmg} Dano`;
    chips.push({ text: dmgLabel, cls: 'dmg' });
  }
  if (spec.heal) chips.push({ text: `✚ +${spec.heal} Cura`, cls: 'heal' });
  if (spec.shield) chips.push({ text: `🛡 +${spec.shield} Escudo`, cls: 'shield' });
  if (spec.kb) chips.push({ text: `⇄ Empurrão ${spec.kb}`, cls: 'kb' });
  if (spec.pull) chips.push({ text: `🪝 Puxa ${spec.pull} tile${spec.pull > 1 ? 's' : ''}`, cls: 'kb' });
  if (spec.swapWithTarget) chips.push({ text: '⇄ Troca de Posição', cls: 'extra' });
  if (spec.summonProp === 'barrel-explosive') chips.push({ text: '🛢 Planta Barril', cls: 'extra' });
  if (spec.summonUnit === 'earth-drake') chips.push({ text: '🐉 Invoca Draco Terrestre', cls: 'shield' });
  if (spec.bannerSpec) {
    chips.push({
      text: `⚑ Bandeira (+${spec.bannerSpec.dmgBonusPct}% Dano • +${spec.bannerSpec.shieldPerTurn} Esc/t)`,
      cls: 'shield',
    });
  }
  if (spec.grantPm) chips.push({ text: `» +${spec.grantPm} PM`, cls: 'extra' });
  if (spec.hpCostPct) chips.push({ text: `💔 Custo: ${spec.hpCostPct}% HP`, cls: 'kb' });
  if (spec.hpCostFlat) chips.push({ text: `💔 Custo: ${spec.hpCostFlat} HP`, cls: 'kb' });
  if (spec.castTurns && spec.castTurns > 0) {
    chips.push({ text: `⏳ Conjura ${spec.castTurns}t`, cls: 'kb' });
  }
  if (spec.cancelsCasts) chips.push({ text: '⚡ Interrompe Conjuração', cls: 'kb' });
  if (spec.blockedByObstacles) chips.push({ text: '🧱 Obstáculos Protegem', cls: 'shield' });
  if (spec.ignoreObstacles) chips.push({ text: '☄ Ignora Obstáculos', cls: 'extra' });
  if (spec.splitDamage) chips.push({ text: '÷N Divide Dano no Grupo', cls: 'extra' });
  if (spec.lowHpMaxBonusPct) chips.push({ text: `🩸 Até +${spec.lowHpMaxBonusPct}% (HP baixo)`, cls: 'dmg' });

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
      const hitCount = Math.max(1, spec.hits ?? 1);
      chips.push({
        text: hitCount > 1 ? `★ Crítico por hit (+50%)` : '★ Crítico via SOR (+50%)',
        cls: 'extra',
      });
    }
    if (spec.heal && scaleMode !== 'matk') {
      chips.push({ text: '✚ Cura escala c/ MATK (INT)', cls: 'heal' });
    }
  }

  if (spec.cooldown && spec.cooldown > 0) chips.push({ text: `⏳ Recarga ${spec.cooldown}t`, cls: 'extra' });
  if (spec.appliesVulnerable) chips.push({ text: `⚠ Vulnerável (${spec.appliesVulnerable}t)`, cls: 'extra' });
  if (spec.appliesBurn) chips.push({ text: `🔥 Queimadura (${spec.appliesBurn}t)`, cls: 'kb' });
  if (spec.cleanseBurn) chips.push({ text: '✨ Purifica', cls: 'heal' });
  if (spec.bonusVsFlying) {
    chips.push({ text: `✦ +${Math.round(spec.bonusVsFlying * 100)}% vs Voador`, cls: 'extra' });
  }

  if (spec.transformsTo) {
    chips.push({
      text:
        spec.transformsTo === 'draco'
          ? '🪽 Forma Draco • Imune a Abismo'
          : `Forma ${FORM_LABEL[spec.transformsTo]}`,
      cls: 'extra',
    });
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
