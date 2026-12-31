import type { EquipRarity, HeroStatBonuses, RegionId, StageDef } from '../../core/types.ts';
import type { TacticalEngine } from '../../core/engine.ts';
import { findEquipmentOwner, getCardEquippedCount, isCampOpen } from '../../core/progression.ts';
import {
  EQUIP_RARITY_COLOR,
  EQUIP_RARITY_LABEL,
  EQUIPMENT,
  resolveEquipmentStats,
} from '../../data/equipment.ts';
import { CARDS } from '../../data/cards.ts';
import { createQualityCycleButton } from '../qualityToggle.ts';
import { cleanStageDisplayName, enableDialogLightDismiss, escapeHtml } from '../sharedStyles.ts';

export interface MapDialogsHost {
  bagTab: 'all' | 'equip' | 'card';
  bagKind: 'all' | 'weapon' | 'shield' | 'armor';
  bagSelectedKey: string | null;
  optionsDialog: HTMLDialogElement | null;
  optionsState: { muted: boolean; musicMuted: boolean; fastMode: boolean };
  cb: {
    onOpenSquad?: () => void;
    onOpenClasses?: () => void;
    onStartStage: (idx: number) => void;
    onOpenCampaignFlow?: () => void;
    onOpenEditor?: (stageId?: string) => void;
    onOpenGuide?: () => void;
    onToggleMusic?: () => void;
    onToggleMute?: () => void;
    onToggleSpeed?: () => void;
  };
  populateBagDialog(dlg: HTMLDialogElement, engine: TacticalEngine): void;
  syncOptionsDialogButtons(): void;
}

export interface RegionMeta {
  id: RegionId;
  actLabel: string;
  shortName: string;
  name: string;
  levelRange: string;
  squadRange: string;
  desc: string;
  mapThumb: string;
  hubX: number;
  hubY: number;
  accent: string;
}

export const REGION_META: Record<RegionId, RegionMeta> = {
  esgoto: {
    id: 'esgoto',
    actLabel: 'ATO I',
    shortName: 'Esgoto',
    name: 'Esgoto da Capital de Baixo',
    levelRange: 'Nvl 1–3',
    squadRange: '3 → 5 heróis',
    desc: 'Túneis alagados, comportas de bronze e passarelas sobre fossos profundos. Domine alturas e Ring-Outs até o Rei dos Esgotos para despertar a Evolução no Nível 3.',
    mapThumb: './assets/bg/world-map-esgoto.webp',
    hubX: 28,
    hubY: 69,
    accent: '#34d399',
  },
  juno: {
    id: 'juno',
    actLabel: 'ATO II',
    shortName: 'Juno',
    name: 'Platôs de Juno',
    levelRange: 'Nvl 3–5',
    squadRange: '4 → 5 heróis',
    desc: 'Ilhas flutuantes banhadas por nuvens douradas, pontes partidas e o zigurate solar. Enfrente harpias, golens e o Soberano do Crepúsculo com heróis evoluídos.',
    mapThumb: './assets/bg/world-map-juno.webp',
    hubX: 74,
    hubY: 31,
    accent: '#f3d78a',
  },
};

export const OFFICIAL_THUMBS_BY_ID: Record<string, string> = {
  'esgoto-1-grade': './assets/bg/esgoto-1-grade-clean.webp',
  'esgoto-2-canal': './assets/bg/esgoto-2-canal-clean.webp',
  'esgoto-3-comportas': './assets/bg/esgoto-3-comportas-clean.webp',
  'esgoto-4-passarela': './assets/bg/esgoto-4-passarela-clean.webp',
  'esgoto-5-cisterna': './assets/bg/esgoto-5-cisterna-clean.webp',
  'esgoto-6-fosso-hidra': './assets/bg/esgoto-6-fosso-hidra-clean.webp',
  'cliff-of-harpies': './assets/bg/stage1-penhasco-clean.webp',
  'broken-wind-bridge': './assets/bg/stage2-ponte-clean.webp',
  'shattered-sky-altar': './assets/bg/stage3-altar-clean.webp',
  'stage4-cidadela': './assets/bg/stage4-cidadela-clean.webp',
  'stage5-santuario': './assets/bg/stage5-santuario-clean.webp',
};

export const SLOT_LABEL: Record<string, string> = {
  weapon1h: 'Arma 1M',
  weapon2h: 'Arma 2M',
  shield: 'Escudo',
  armor: 'Armadura',
};

export function formatStatBonuses(b: HeroStatBonuses): string[] {
  const out: string[] = [];
  if (b.maxHp) out.push(`+${b.maxHp} HP`);
  if (b.atk) out.push(`+${b.atk} ATK`);
  if (b.matk) out.push(`+${b.matk} MATK`);
  if (b.rangedAtk) out.push(`+${b.rangedAtk} DIST`);
  if (b.def) out.push(`+${b.def} DEF`);
  if (b.mdef) out.push(`+${b.mdef} DEFM`);
  if (b.spd) out.push(`+${b.spd} Vel`);
  if (b.jump) out.push(`+${b.jump} Salto`);
  if (b.maxPa) out.push(`+${b.maxPa} PA`);
  if (b.maxPm) out.push(`+${b.maxPm} PM`);
  if (b.critPct) out.push(`+${b.critPct}% Crít`);
  if (b.evasionPct) out.push(`+${b.evasionPct}% Esq`);
  if (b.collisionBonusPct) out.push(`+${b.collisionBonusPct}% Colisão`);
  if (b.vsFlyingBonusPct) out.push(`+${b.vsFlyingBonusPct}% vs Voador`);
  if (b.elemDmgPct) out.push(`+${b.elemDmgPct}% Elem`);
  if (b.healBonusPct) out.push(`+${b.healBonusPct}% Cura`);
  if (b.furyGainPct) out.push(`+${b.furyGainPct}% Fúria`);
  if (b.startShield) out.push(`+${b.startShield} Escudo inicial`);
  if (b.regenPerTurn) out.push(`+${b.regenPerTurn} Regen/t`);
  if (b.kbBonus) out.push(`+${b.kbBonus} KB`);
  if (b.kbResist) out.push(`+${b.kbResist} Resist. KB`);
  if (b.backstabBonusPct) out.push(`+${b.backstabBonusPct}% Costas`);
  if (b.highGroundBonusPct) out.push(`+${b.highGroundBonusPct}% Terreno Alto`);
  if (b.collisionDmgRedPct) out.push(`-${b.collisionDmgRedPct}% Colisão receb.`);
  if (b.turn1BonusPm) out.push(`+${b.turn1BonusPm} PM Turno 1`);
  return out;
}


export function populateWorldMapBagDialog(
  host: MapDialogsHost,
dlg: HTMLDialogElement, engine: TacticalEngine): void {
    const save = engine.save;

    type BagItem = {
      key: string;
      cat: 'equip' | 'card';
      kind: 'weapon' | 'shield' | 'armor' | 'card';
      icon: string;
      name: string;
      rarity: EquipRarity;
      color: string;
      sub: string;
      qty: number;
      equipped: boolean;
      ownerLabel: string;
      stats: string[];
    };

    const items: BagItem[] = [];

    for (const owned of save.ownedEquipment) {
      const def = EQUIPMENT[owned.defId];
      if (!def) continue;
      const rarity: EquipRarity = owned.rarity;
      const col = EQUIP_RARITY_COLOR[rarity] ?? '#94a3b8';
      const owner = findEquipmentOwner(save, owned.instanceId);
      const ownerName = owner ? engine.getHeroClass(owner.heroId).shortName : null;
      const kind: BagItem['kind'] =
        def.kind === 'weapon1h' || def.kind === 'weapon2h'
          ? 'weapon'
          : def.kind === 'shield'
          ? 'shield'
          : 'armor';
      const stats = formatStatBonuses(resolveEquipmentStats(def.id, rarity));
      items.push({
        key: `eq:${owned.instanceId}`,
        cat: 'equip',
        kind,
        icon: def.icon,
        name: def.name,
        rarity,
        color: col,
        sub: `${EQUIP_RARITY_LABEL[rarity] ?? 'Comum'} • ${SLOT_LABEL[def.kind] ?? def.slot}`,
        qty: 1,
        equipped: Boolean(ownerName),
        ownerLabel: ownerName ? `Com: ${ownerName}` : 'No Baú',
        stats: stats.length > 0 ? stats : [def.desc],
      });
    }

    const rarityOrder: Record<EquipRarity, number> = { epic: 4, rare: 3, uncommon: 2, common: 1 };
    const validCards = Object.entries(save.ownedCards ?? {})
      .filter(([cid, qty]) => qty > 0 && Boolean(CARDS[cid]))
      .sort(([ca], [cb]) => {
        const ra = rarityOrder[CARDS[ca].rarity] ?? 0;
        const rb = rarityOrder[CARDS[cb].rarity] ?? 0;
        if (ra !== rb) return rb - ra;
        return CARDS[ca].name.localeCompare(CARDS[cb].name, 'pt-BR');
      });
    for (const [cid, qty] of validCards) {
      const card = CARDS[cid];
      const col = EQUIP_RARITY_COLOR[card.rarity] ?? '#d9a938';
      const used = getCardEquippedCount(save, cid);
      const stats = formatStatBonuses(card.effects);
      items.push({
        key: `cd:${cid}`,
        cat: 'card',
        kind: 'card',
        // Regra do projeto: todas as cartas usam o mesmo ícone genérico.
        icon: '🃏',
        name: card.name,
        rarity: card.rarity,
        color: col,
        sub: `${EQUIP_RARITY_LABEL[card.rarity]} • Carta${card.rarity === 'epic' ? ' (Máx 1/herói)' : ''}`,
        qty,
        equipped: used > 0,
        ownerLabel: `Em uso: ${used}/${qty}`,
        stats: stats.length > 0 ? stats : [card.desc],
      });
    }

    const filtered = items.filter((it) => {
      if (host.bagTab !== 'all' && it.cat !== host.bagTab) return false;
      if (host.bagTab !== 'card' && host.bagKind !== 'all' && it.kind !== host.bagKind) return false;
      return true;
    });

    if (
      filtered.length > 0 &&
      (!host.bagSelectedKey || !filtered.some((it) => it.key === host.bagSelectedKey))
    ) {
      host.bagSelectedKey = filtered[0].key;
    }
    const sel = filtered.find((it) => it.key === host.bagSelectedKey) ?? null;

    const totalEquip = items.filter((i) => i.cat === 'equip').length;
    const totalCards = validCards.reduce((a, [, q]) => a + q, 0);

    const gridHtml =
      filtered.length === 0
        ? '<div class="wmh-empty">Nenhum item neste filtro.</div>'
        : `<div class="wmh-bag-grid ${host.bagTab === 'card' ? 'cards-mode' : ''} juno-scroll">${filtered
            .map((it) => {
              const active = sel?.key === it.key ? 'active' : '';
              const pin = it.equipped ? '<span class="wmh-bag-pin" title="Equipado"></span>' : '';
              const qty = it.qty > 1 ? `<span class="wmh-bag-qty">×${it.qty}</span>` : '';
              const shortCardName = it.cat === 'card' ? it.name.replace(/^Carta\s+/i, '') : '';
              return `
                <button
                  type="button"
                  class="wmh-bag-tile ${it.cat === 'card' ? 'is-card' : ''} ${active}"
                  style="--r-col:${escapeHtml(it.color)}"
                  data-bag-key="${escapeHtml(it.key)}"
                  aria-label="${escapeHtml(it.name)}"
                  title="${escapeHtml(it.name)}"
                >
                  ${pin}
                  <span class="wmh-bag-ico">${escapeHtml(it.icon)}</span>
                  ${shortCardName ? `<span class="wmh-bag-card-name">${escapeHtml(shortCardName)}</span>` : ''}
                  ${qty}
                </button>
              `;
            })
            .join('')}</div>`;

    const statRowsHtml = sel
      ? sel.stats
          .map((line) => {
            const parts = line.match(/^([+-]\d+%?)\s+(.+)$/);
            if (parts) {
              return `<div class="wmh-det-row"><span>${escapeHtml(parts[2])}</span><b>${escapeHtml(parts[1])}</b></div>`;
            }
            return `<div class="wmh-det-note">${escapeHtml(line)}</div>`;
          })
          .join('')
      : '';

    const detailHtml = sel
      ? `
        <aside class="wmh-bag-detail" style="--r-col:${escapeHtml(sel.color)}">
          <div class="wmh-det-crest">${escapeHtml(sel.icon)}</div>
          <div class="wmh-det-name">${escapeHtml(sel.name)}</div>
          <div class="wmh-det-sub">${escapeHtml(sel.sub)}</div>
          <div class="wmh-det-stats">${statRowsHtml}</div>
          <div class="wmh-det-owner ${sel.equipped ? 'used' : ''}">${escapeHtml(sel.ownerLabel)}</div>
          <div class="wmh-det-actions">
            ${
              isCampOpen(save)
                ? '<button type="button" class="juno-btn-gold wmh-det-btn" data-open-squad>Equipar na Equipe</button>'
                : '<div class="wmh-det-note" style="text-align:center;opacity:0.75">🔒 Equipe itens durante um Acampamento</div>'
            }
          </div>
        </aside>
      `
      : `
        <aside class="wmh-bag-detail empty">
          <div class="wmh-empty">Selecione um item para ver os atributos.</div>
        </aside>
      `;

    const kindChipsHtml =
      host.bagTab === 'card'
        ? ''
        : `
          <div class="wmh-bag-kinds" role="group" aria-label="Filtrar por tipo">
            <button type="button" class="wmh-kind-chip ${host.bagKind === 'all' ? 'active' : ''}" data-bag-kind="all" title="Todos">❖</button>
            <button type="button" class="wmh-kind-chip ${host.bagKind === 'weapon' ? 'active' : ''}" data-bag-kind="weapon" title="Armas">⚔️</button>
            <button type="button" class="wmh-kind-chip ${host.bagKind === 'shield' ? 'active' : ''}" data-bag-kind="shield" title="Escudos">🛡️</button>
            <button type="button" class="wmh-kind-chip ${host.bagKind === 'armor' ? 'active' : ''}" data-bag-kind="armor" title="Armaduras">🥋</button>
          </div>
        `;

    dlg.innerHTML = `
      <div class="wmh-dlg-body wmh-bag-shell">
        <div class="wmh-dlg-head wmh-bag-head">
          <div class="wmh-bag-title-wrap">
            <h1 id="wmhBagTitle" class="wmh-dlg-title">❖ Baú</h1>
            <span class="wmh-bag-gold">🪙 ${save.gold}</span>
          </div>
          <button type="button" class="wmh-dlg-close" aria-label="Fechar baú">×</button>
        </div>

        <div class="wmh-bag-tabs-row">
          <div class="wmh-bag-tabs" role="tablist" aria-label="Categorias do baú">
            <button type="button" role="tab" aria-selected="${host.bagTab === 'all'}" class="wmh-bag-tab ${host.bagTab === 'all' ? 'active' : ''}" data-bag-tab="all">Todos (${items.length})</button>
            <button type="button" role="tab" aria-selected="${host.bagTab === 'equip'}" class="wmh-bag-tab ${host.bagTab === 'equip' ? 'active' : ''}" data-bag-tab="equip">Equips (${totalEquip})</button>
            <button type="button" role="tab" aria-selected="${host.bagTab === 'card'}" class="wmh-bag-tab ${host.bagTab === 'card' ? 'active' : ''}" data-bag-tab="card">Cartas (${totalCards})</button>
          </div>
          ${kindChipsHtml}
        </div>

        <div class="wmh-bag-layout">
          <div class="wmh-bag-grid-wrap">${gridHtml}</div>
          ${detailHtml}
        </div>
      </div>
    `;

    dlg.querySelector('.wmh-dlg-close')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-open-squad]')?.addEventListener('click', () => {
      dlg.close();
      if (host.cb.onOpenSquad) host.cb.onOpenSquad();
      else host.cb.onOpenClasses?.();
    });
    dlg.querySelectorAll<HTMLButtonElement>('[data-bag-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.bagTab as 'all' | 'equip' | 'card';
        host.bagTab = t;
        if (t === 'card') host.bagKind = 'all';
        host.populateBagDialog(dlg, engine);
      });
    });
    dlg.querySelectorAll<HTMLButtonElement>('[data-bag-kind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        host.bagKind = btn.dataset.bagKind as 'all' | 'weapon' | 'shield' | 'armor';
        host.populateBagDialog(dlg, engine);
      });
    });
    dlg.querySelectorAll<HTMLButtonElement>('[data-bag-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        host.bagSelectedKey = btn.dataset.bagKey ?? null;
        host.populateBagDialog(dlg, engine);
      });
    });
  }

export function populateWorldMapCustomDialog(
  host: MapDialogsHost,

    dlg: HTMLDialogElement,
    customStages: Array<{ st: StageDef; idx: number }>
  ): void {
    const listHtml =
      customStages.length === 0
        ? `<div class="wmh-empty">
             Nenhuma fase customizada encontrada.<br/>
             Crie arenas no Editor de Fases ou importe um JSON na Capa!
           </div>`
        : `<div style="display:flex;flex-direction:column;gap:8px">${customStages
            .map(({ st, idx }) => {
              const enemies = st.spawns.filter((s) => s.team === 'enemy').length;
              return `
                <div class="wmh-custom-row">
                  <div>
                    <strong>${escapeHtml(cleanStageDisplayName(st.name))}</strong>
                    <span>${escapeHtml(st.subtitle)} • ${st.gridSize}×${st.gridSize} • ${enemies} inimigos</span>
                  </div>
                  <button type="button" class="wmh-dlg-btn primary" data-play-custom="${idx}">▶ Jogar</button>
                </div>
              `;
            })
            .join('')}</div>`;

    dlg.innerHTML = `
      <div class="wmh-dlg-body juno-scroll">
        <div class="wmh-dlg-head">
          <h1 id="wmhCustomTitle" class="wmh-dlg-title">🗺 Fases Customizadas</h1>
          <button type="button" class="wmh-dlg-close" aria-label="Fechar fases custom">×</button>
        </div>

        ${listHtml}

        <div class="wmh-dlg-foot">
          <button type="button" class="wmh-dlg-btn" data-open-flow>◈ Fluxograma &amp; Mapa</button>
          <button type="button" class="wmh-dlg-btn" data-open-editor>🛠 Abrir Editor de Fases</button>
          <button type="button" class="wmh-dlg-btn primary" data-close>Fechar</button>
        </div>
      </div>
    `;

    dlg.querySelector('.wmh-dlg-close')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-open-flow]')?.addEventListener('click', () => {
      dlg.close();
      host.cb.onOpenCampaignFlow?.();
    });
    dlg.querySelector('[data-open-editor]')?.addEventListener('click', () => {
      dlg.close();
      host.cb.onOpenEditor?.();
    });
    dlg.querySelectorAll<HTMLButtonElement>('[data-play-custom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.playCustom);
        dlg.close();
        if (Number.isFinite(idx)) {
          host.cb.onStartStage(idx);
        }
      });
    });
  }

export function buildWorldMapOptionsDialog(host: MapDialogsHost): HTMLDialogElement {
    const dlg = document.createElement('dialog');
    dlg.className = 'wmh-dialog narrow';
    dlg.setAttribute('aria-labelledby', 'wmhOptTitle');

    dlg.innerHTML = `
      <div class="wmh-dlg-body juno-scroll">
        <div class="wmh-dlg-head">
          <h1 id="wmhOptTitle" class="wmh-dlg-title">⚙ Opções</h1>
          <button type="button" class="wmh-dlg-close" aria-label="Fechar opções">×</button>
        </div>

        <div class="wmh-opt-list">
          <div class="wmh-opt-row">
            <div><strong>♫ Música</strong><span>Trilha orquestral por PeriTune (CC BY 4.0)</span></div>
            <button id="wmhOptMusic" type="button" class="wmh-dlg-btn"></button>
          </div>
          <div class="wmh-opt-row">
            <div><strong>🔊 Efeitos Sonoros (SFX)</strong><span>Feedback tático e impactos</span></div>
            <button id="wmhOptSfx" type="button" class="wmh-dlg-btn"></button>
          </div>
          <div class="wmh-opt-row">
            <div><strong>⚡ Velocidade de Batalha</strong><span>Ritmo de IA e animações</span></div>
            <button id="wmhOptSpeed" type="button" class="wmh-dlg-btn"></button>
          </div>
          <div class="wmh-opt-row" id="wmhOptQualityRow">
            <div><strong>🖼 Qualidade de Imagem</strong><span>Auto (Alta no PC/S26), Alta ou 4G</span></div>
          </div>
          <div class="wmh-opt-row">
            <div><strong>? Guia Tático &amp; Atalhos</strong><span>Regras, giro (segurar Passar) e teclas</span></div>
            <button id="wmhOptGuide" type="button" class="wmh-dlg-btn">Abrir Guia</button>
          </div>
        </div>
        <p style="margin:10px 2px 0;font-size:10.5px;color:rgba(203,213,225,0.72);line-height:1.4">
          Créditos musicais: <strong>PeriTune</strong> (peritune.com) • CC BY 4.0 • Veja <code>assets/audio/CREDITS.md</code>.
        </p>

        <div class="wmh-dlg-foot" style="justify-content:flex-end">
          <button type="button" class="wmh-dlg-btn primary" data-close>Fechar</button>
        </div>
      </div>
    `;

    const qualRow = dlg.querySelector('#wmhOptQualityRow');
    if (qualRow) {
      qualRow.appendChild(createQualityCycleButton('wmh-dlg-btn'));
    }

    dlg.querySelector('.wmh-dlg-close')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
    dlg.querySelector('#wmhOptMusic')?.addEventListener('click', () => {
      host.optionsState.musicMuted = !host.optionsState.musicMuted;
      host.syncOptionsDialogButtons();
      host.cb.onToggleMusic?.();
    });
    dlg.querySelector('#wmhOptSfx')?.addEventListener('click', () => {
      host.optionsState.muted = !host.optionsState.muted;
      host.syncOptionsDialogButtons();
      host.cb.onToggleMute?.();
    });
    dlg.querySelector('#wmhOptSpeed')?.addEventListener('click', () => {
      host.optionsState.fastMode = !host.optionsState.fastMode;
      host.syncOptionsDialogButtons();
      host.cb.onToggleSpeed?.();
    });
    dlg.querySelector('#wmhOptGuide')?.addEventListener('click', () => {
      dlg.close();
      host.cb.onOpenGuide?.();
    });

    enableDialogLightDismiss(dlg);
    return dlg;
  }

export function syncWorldMapOptionsDialogButtons(host: MapDialogsHost): void {
    if (!host.optionsDialog) return;
    const mBtn = host.optionsDialog.querySelector<HTMLButtonElement>('#wmhOptMusic');
    const sBtn = host.optionsDialog.querySelector<HTMLButtonElement>('#wmhOptSfx');
    const spBtn = host.optionsDialog.querySelector<HTMLButtonElement>('#wmhOptSpeed');

    if (mBtn) {
      const on = !host.optionsState.musicMuted;
      mBtn.textContent = on ? '♫ Ligada' : '🔇 Desligada';
      mBtn.classList.toggle('on', on);
      mBtn.setAttribute('aria-pressed', String(on));
    }
    if (sBtn) {
      const on = !host.optionsState.muted;
      sBtn.textContent = on ? '🔊 Ligado' : '🔇 Mudo';
      sBtn.classList.toggle('on', on);
      sBtn.setAttribute('aria-pressed', String(on));
    }
    if (spBtn) {
      const fast = host.optionsState.fastMode;
      spBtn.textContent = fast ? '2× Rápido' : '1× Normal';
      spBtn.classList.toggle('on', fast);
      spBtn.setAttribute('aria-pressed', String(fast));
    }
}
