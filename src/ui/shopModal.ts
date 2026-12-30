import './shopModal.css';
import type { TacticalEngine } from '../core/engine.ts';
import {
  PAID_CAMP_COST,
  buyCard,
  buyEquipment,
  getEquipmentPrice,
  getEquipmentUpgradeInfo,
  isCampOpen,
  openPaidCamp,
  upgradeEquipmentRarity,
} from '../core/progression.ts';
import {
  EQUIP_RARITY_COLOR,
  EQUIP_RARITY_LABEL,
  EQUIPMENT,
  resolveEquipmentStats,
} from '../data/equipment.ts';
import { CARDS } from '../data/cards.ts';
import { HERO_LORE } from '../data/dialogue.ts';
import {
  SHOP_OUTPOSTS,
  getDefaultShopOutpost,
  getShopOutpost,
  isShopOutpostUnlocked,
} from '../data/shops.ts';
import type { HeroStatBonuses, ItemKind } from '../core/types.ts';
import { escapeHtml } from './sharedStyles.ts';

type ShopTab = 'equip' | 'cards' | 'forge';

const ITEM_KIND_PT: Record<ItemKind, string> = {
  weapon1h: 'Arma 1M',
  weapon2h: 'Arma 2M',
  shield: 'Escudo',
  armor: 'Armadura',
};

const STAT_LABEL_PT: Partial<Record<keyof HeroStatBonuses, string>> = {
  maxHp: 'HP',
  atk: 'ATK',
  matk: 'MATK',
  rangedAtk: 'DIST',
  def: 'DEF',
  mdef: 'MDEF',
  spd: 'VEL',
  jump: 'PULO',
  maxPa: 'PA',
  maxPm: 'PM',
  critPct: 'CRIT%',
  evasionPct: 'ESQ%',
  collisionBonusPct: 'COL%',
  vsFlyingBonusPct: 'VOA%',
  elemDmgPct: 'ELEM%',
  healBonusPct: 'CURA%',
  furyGainPct: 'FÚRIA%',
  startShield: 'ESC',
  regenPerTurn: 'REGEN',
  kbResist: 'RES.KB',
};

function formatStatSummary(stats: HeroStatBonuses): string {
  const parts: string[] = [];
  for (const key of Object.keys(STAT_LABEL_PT) as Array<keyof HeroStatBonuses>) {
    const val = stats[key];
    if (typeof val === 'number' && val !== 0) {
      parts.push(`+${val} ${STAT_LABEL_PT[key]}`);
    }
  }
  return parts.join(' • ');
}

function formatStatDiff(
  defId: string,
  curRarity: Parameters<typeof resolveEquipmentStats>[1],
  nextRarity: Parameters<typeof resolveEquipmentStats>[1]
): string {
  const cur = resolveEquipmentStats(defId, curRarity);
  const nxt = resolveEquipmentStats(defId, nextRarity);
  const parts: string[] = [];
  for (const key of Object.keys(STAT_LABEL_PT) as Array<keyof HeroStatBonuses>) {
    const a = cur[key] ?? 0;
    const b = nxt[key] ?? 0;
    if (a === 0 && b === 0) continue;
    if (a === b) parts.push(`${STAT_LABEL_PT[key]} ${a}`);
    else parts.push(`${STAT_LABEL_PT[key]} ${a} → ${b}`);
  }
  return parts.length > 0
    ? parts.join(' • ')
    : 'Aprimora atributos base e bônus especiais mantendo o item equipado.';
}

export interface ShopModalCallbacks {
  onMutated: (toast: string) => void;
  onOpenSquad?: () => void;
}

export class ShopModalUI {
  private cb: ShopModalCallbacks;
  private backdrop: HTMLDivElement | null = null;
  private activeTab: ShopTab = 'equip';
  private activeOutpostId: string | null = null;
  private engineRef: TacticalEngine | null = null;
  private escHandler = (e: KeyboardEvent): void => {
    if (e.key === 'Escape') {
      e.preventDefault();
      this.hide();
    }
  };

  constructor(cb: ShopModalCallbacks) {
    this.cb = cb;
  }

  show(engine: TacticalEngine, initialTab: ShopTab = 'equip', outpostId?: string): void {
    this.engineRef = engine;
    this.activeTab = initialTab;
    const requested = getShopOutpost(outpostId);
    this.activeOutpostId = requested ? requested.id : getDefaultShopOutpost(engine.save).id;
    this.render();
  }

  hide(): void {
    window.removeEventListener('keydown', this.escHandler);
    if (this.backdrop) {
      this.backdrop.remove();
      this.backdrop = null;
    }
  }

  private render(): void {
    this.hide();
    const engine = this.engineRef;
    if (!engine) return;
    const save = engine.save;

    const outpost = getShopOutpost(this.activeOutpostId) ?? getDefaultShopOutpost(save);
    this.activeOutpostId = outpost.id;
    const maxForgeLabel = EQUIP_RARITY_LABEL[outpost.maxForgeRarity];
    const campOpen = isCampOpen(save);

    const backdrop = document.createElement('div');
    backdrop.className = 'jshop-backdrop';
    backdrop.onclick = (e) => {
      if (e.target === backdrop) this.hide();
    };

    const card = document.createElement('div');
    card.className = 'jshop-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-label', `${outpost.name} — ${outpost.npcName}`);

    const head = document.createElement('div');
    head.className = 'jshop-head';
    head.innerHTML = `
      <div class="jshop-title-wrap">
        <h2 class="jshop-title">🏪 ${escapeHtml(outpost.name)}</h2>
        <span class="jshop-tier-pill">Tier ${outpost.tier}</span>
        <span class="jshop-gold">🪙 ${save.gold}</span>
      </div>
    `;
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'jshop-close';
    closeBtn.textContent = '✕';
    closeBtn.setAttribute('aria-label', 'Fechar loja');
    closeBtn.onclick = () => this.hide();
    head.appendChild(closeBtn);

    // Outpost switcher row (lets player jump between unlocked NPC merchants)
    const outpostBar = document.createElement('div');
    outpostBar.className = 'jshop-outposts';
    for (const op of SHOP_OUTPOSTS) {
      const unlocked = isShopOutpostUnlocked(save, op) || op.id === SHOP_OUTPOSTS[0].id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `jshop-op-btn ${op.id === outpost.id ? 'active' : ''}`;
      btn.disabled = !unlocked;
      btn.title = unlocked
        ? `${op.npcName} — ${op.name} (Forja até ${EQUIP_RARITY_LABEL[op.maxForgeRarity]})`
        : 'Conclua mais fases para liberar este entreposto';
      btn.textContent = unlocked ? `${op.shortName} • ${op.npcName.split(' ')[op.npcName.split(' ').length - 1]}` : `🔒 ${op.shortName}`;
      btn.onclick = () => {
        if (!unlocked) return;
        this.activeOutpostId = op.id;
        this.render();
      };
      outpostBar.appendChild(btn);
    }

    // NPC Persona & Greeting Banner
    const npcBanner = document.createElement('div');
    npcBanner.className = 'jshop-npc';
    npcBanner.innerHTML = `
      <img class="jshop-npc-img" src="${escapeHtml(outpost.npcPortrait)}" alt="${escapeHtml(outpost.npcName)}" />
      <div class="jshop-npc-copy">
        <div class="jshop-npc-name-row">
          <strong>${escapeHtml(outpost.npcName)}</strong>
          <span>${escapeHtml(outpost.npcRole)}</span>
          <span class="jshop-forge-cap">🔨 Forja até ${escapeHtml(maxForgeLabel)}</span>
        </div>
        <p class="jshop-npc-quote">“${escapeHtml(outpost.greeting)}”</p>
      </div>
    `;

    // Camp Window status bar (open = direct Equipe shortcut; closed = pay 60g to open Camp)
    const campBar = document.createElement('div');
    campBar.className = `jshop-camp-bar ${campOpen ? 'open' : 'closed'}`;
    if (campOpen) {
      const copy = document.createElement('span');
      copy.textContent = '🏕 Acampamento Aberto — Equipe, Loja e Ferreiro liberados até a próxima luta';
      campBar.appendChild(copy);
      if (this.cb.onOpenSquad) {
        const goBtn = document.createElement('button');
        goBtn.type = 'button';
        goBtn.className = 'jshop-camp-btn';
        goBtn.textContent = '⚔ Ir para Equipe';
        goBtn.onclick = () => {
          this.hide();
          this.cb.onOpenSquad?.();
        };
        campBar.appendChild(goBtn);
      }
    } else {
      const copy = document.createElement('span');
      copy.textContent = '🔒 Fora de Marco — monte acampamento para negociar, forjar e abrir a Equipe';
      const payBtn = document.createElement('button');
      payBtn.type = 'button';
      payBtn.className = 'jshop-camp-btn';
      payBtn.disabled = save.gold < PAID_CAMP_COST;
      payBtn.textContent = `🏕 Montar Acampamento (🪙 ${PAID_CAMP_COST})`;
      payBtn.onclick = () => {
        const r = openPaidCamp(save, PAID_CAMP_COST);
        if (!r.ok) return;
        this.cb.onMutated('🏕 Acampamento montado! Loja, Ferreiro e Equipe liberados até a próxima batalha!');
        this.render();
      };
      campBar.append(copy, payBtn);
    }

    const upgradeable = save.ownedEquipment.filter(
      (eq) => getEquipmentUpgradeInfo(eq.rarity, outpost.maxForgeRarity) !== null
    );
    const tabs = document.createElement('div');
    tabs.className = 'jshop-tabs';
    const tabDefs: Array<{ id: ShopTab; label: string }> = [
      { id: 'equip', label: `⚔ Equipamentos (${outpost.equipment.length})` },
      { id: 'cards', label: `🃏 Cartas (${outpost.cards.length})` },
      { id: 'forge', label: upgradeable.length > 0 ? `🔨 Ferreiro (${upgradeable.length})` : '🔨 Ferreiro' },
    ];
    for (const td of tabDefs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `jshop-tab ${this.activeTab === td.id ? 'active' : ''}`;
      btn.textContent = td.label;
      btn.onclick = () => {
        this.activeTab = td.id;
        this.render();
      };
      tabs.appendChild(btn);
    }

    const body = document.createElement('div');
    body.className = 'jshop-body juno-scroll';

    if (this.activeTab === 'equip') {
      for (const listing of outpost.equipment) {
        const def = EQUIPMENT[listing.defId];
        if (!def) continue;
        const cost = getEquipmentPrice(listing.defId, listing.rarity);
        const ownedCount = save.ownedEquipment.filter(
          (e) => e.defId === listing.defId && e.rarity === listing.rarity
        ).length;
        const canAfford = save.gold >= cost;
        const rCol = EQUIP_RARITY_COLOR[listing.rarity] ?? '#cbd5e1';
        const statsLine = formatStatSummary(resolveEquipmentStats(listing.defId, listing.rarity));

        const el = document.createElement('div');
        el.className = 'jshop-item';
        el.style.setProperty('--r-col', rCol);
        el.innerHTML = `
          <div class="jshop-item-head">
            <span class="jshop-ico">${escapeHtml(def.icon)}</span>
            <div class="jshop-item-meta">
              <div class="jshop-item-name">${escapeHtml(def.name)}</div>
              <div class="jshop-item-sub">${escapeHtml(ITEM_KIND_PT[def.kind] ?? def.kind)} • Possui: ${ownedCount}</div>
            </div>
          </div>
          <div class="jshop-item-desc">${escapeHtml(statsLine || def.desc)}</div>
          <div class="jshop-item-foot">
            <span class="jshop-tag">${EQUIP_RARITY_LABEL[listing.rarity]}</span>
            <button type="button" class="jshop-buy-btn" ${campOpen && canAfford ? '' : 'disabled'} ${campOpen ? '' : 'title="Monte acampamento para negociar e equipar"'}>🪙 ${cost}</button>
          </div>
        `;
        const buyBtn = el.querySelector<HTMLButtonElement>('.jshop-buy-btn');
        buyBtn?.addEventListener('click', () => {
          if (!campOpen) return;
          const res = buyEquipment(save, listing.defId, listing.rarity);
          if (!res.ok) return;
          this.cb.onMutated(`${def.name} (${EQUIP_RARITY_LABEL[listing.rarity]}) comprado por ${res.cost} ouro!`);
          this.render();
        });
        body.appendChild(el);
      }
    } else if (this.activeTab === 'cards') {
      for (const listing of outpost.cards) {
        const cdef = CARDS[listing.cardId];
        const cost = listing.price;
        if (!cdef) continue;
        const ownedCount = save.ownedCards?.[listing.cardId] ?? 0;
        const canAfford = save.gold >= cost;
        const rCol = EQUIP_RARITY_COLOR[cdef.rarity] ?? '#cbd5e1';
        const statsLine = formatStatSummary(cdef.effects);

        const el = document.createElement('div');
        el.className = 'jshop-item';
        el.style.setProperty('--r-col', rCol);
        // Todas as cartas usam o mesmo ícone genérico de carta (regra do projeto)
        el.innerHTML = `
          <div class="jshop-item-head">
            <span class="jshop-ico">🃏</span>
            <div class="jshop-item-meta">
              <div class="jshop-item-name">${escapeHtml(cdef.name)}</div>
              <div class="jshop-item-sub">${escapeHtml(cdef.subtitle)} • Possui: ${ownedCount}</div>
            </div>
          </div>
          <div class="jshop-item-desc">${escapeHtml(statsLine ? `${statsLine} — ${cdef.desc}` : cdef.desc)}</div>
          <div class="jshop-item-foot">
            <span class="jshop-tag">${EQUIP_RARITY_LABEL[cdef.rarity]}${cdef.rarity === 'epic' ? ' • Máx 1/herói' : ''}</span>
            <button type="button" class="jshop-buy-btn" ${campOpen && canAfford ? '' : 'disabled'} ${campOpen ? '' : 'title="Monte acampamento para negociar e equipar"'}>🪙 ${cost}</button>
          </div>
        `;
        const buyBtn = el.querySelector<HTMLButtonElement>('.jshop-buy-btn');
        buyBtn?.addEventListener('click', () => {
          if (!campOpen) return;
          const res = buyCard(save, listing.cardId, cost);
          if (!res.ok) return;
          this.cb.onMutated(`${cdef.name} adquirida por ${res.cost} ouro!`);
          this.render();
        });
        body.appendChild(el);
      }
    } else {
      if (upgradeable.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'jshop-empty';
        empty.textContent =
          outpost.maxForgeRarity === 'epic'
            ? 'Todos os seus equipamentos já estão em raridade Épica!'
            : `Todos os seus equipamentos já atingiram o limite de forja deste entreposto (${maxForgeLabel}). Libere o próximo entreposto para forjar até Épico!`;
        body.appendChild(empty);
      } else {
        for (const eq of upgradeable) {
          const def = EQUIPMENT[eq.defId];
          const info = getEquipmentUpgradeInfo(eq.rarity, outpost.maxForgeRarity);
          if (!def || !info) continue;
          const canAfford = save.gold >= info.cost;
          const ownerEntry = Object.entries(save.heroes).find(([, h]) =>
            Object.values(h.equipped ?? {}).includes(eq.instanceId)
          );
          const ownerName = ownerEntry ? (HERO_LORE[ownerEntry[0]]?.canonicalName ?? ownerEntry[0]) : null;
          const ownerTag = ownerName ? ` • Equipado em ${ownerName}` : '';
          const diffText = formatStatDiff(eq.defId, eq.rarity, info.next);
          const rCol = EQUIP_RARITY_COLOR[eq.rarity] ?? '#cbd5e1';
          const nextCol = EQUIP_RARITY_COLOR[info.next] ?? '#c084fc';

          const el = document.createElement('div');
          el.className = 'jshop-item';
          el.style.setProperty('--r-col', rCol);
          el.innerHTML = `
            <div class="jshop-item-head">
              <span class="jshop-ico">${escapeHtml(def.icon)}</span>
              <div class="jshop-item-meta">
                <div class="jshop-item-name">${escapeHtml(def.name)}</div>
                <div class="jshop-item-sub">${EQUIP_RARITY_LABEL[eq.rarity]} → <span style="color:${nextCol};font-weight:800">${EQUIP_RARITY_LABEL[info.next]}</span>${escapeHtml(ownerTag)}</div>
              </div>
            </div>
            <div class="jshop-item-desc">${escapeHtml(diffText)}</div>
            <div class="jshop-item-foot">
              <span class="jshop-tag" style="color:${nextCol}">Forjar ${EQUIP_RARITY_LABEL[info.next]}</span>
              <button type="button" class="jshop-buy-btn" ${campOpen && canAfford ? '' : 'disabled'} ${campOpen ? '' : 'title="Monte acampamento para negociar e equipar"'}>🔨 🪙 ${info.cost}</button>
            </div>
          `;
          const buyBtn = el.querySelector<HTMLButtonElement>('.jshop-buy-btn');
          buyBtn?.addEventListener('click', () => {
            if (!campOpen) return;
            const res = upgradeEquipmentRarity(save, eq.instanceId, outpost.maxForgeRarity);
            if (!res.ok) return;
            this.cb.onMutated(`${def.name} forjado para ${EQUIP_RARITY_LABEL[res.nextRarity!]}!`);
            this.render();
          });
          body.appendChild(el);
        }
      }
    }

    card.append(head, outpostBar, npcBanner, campBar, tabs, body);
    backdrop.appendChild(card);
    document.body.appendChild(backdrop);
    window.addEventListener('keydown', this.escHandler);
    this.backdrop = backdrop;
  }
}
