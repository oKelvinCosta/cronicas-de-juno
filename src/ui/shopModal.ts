import './shopModal.css';
import type { TacticalEngine } from '../core/engine.ts';
import {
  SHOP_CARD_PRICES,
  buyCard,
  buyEquipment,
  getEquipmentUpgradeInfo,
  getShopCardIds,
  getShopEquipmentIds,
  upgradeEquipmentRarity,
} from '../core/progression.ts';
import {
  EQUIP_RARITY_COLOR,
  EQUIP_RARITY_LABEL,
  EQUIPMENT,
} from '../data/equipment.ts';
import { CARDS } from '../data/cards.ts';
import { escapeHtml } from './sharedStyles.ts';

type ShopTab = 'equip' | 'cards' | 'forge';

export interface ShopModalCallbacks {
  onMutated: (toast: string) => void;
}

export class ShopModalUI {
  private cb: ShopModalCallbacks;
  private backdrop: HTMLDivElement | null = null;
  private activeTab: ShopTab = 'equip';
  private engineRef: TacticalEngine | null = null;

  constructor(cb: ShopModalCallbacks) {
    this.cb = cb;
  }

  show(engine: TacticalEngine, initialTab: ShopTab = 'equip'): void {
    this.engineRef = engine;
    this.activeTab = initialTab;
    this.render();
  }

  hide(): void {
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

    const backdrop = document.createElement('div');
    backdrop.className = 'jshop-backdrop';
    backdrop.onclick = (e) => {
      if (e.target === backdrop) this.hide();
    };

    const card = document.createElement('div');
    card.className = 'jshop-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-label', 'Loja e Ferreiro');

    const head = document.createElement('div');
    head.className = 'jshop-head';
    head.innerHTML = `
      <div class="jshop-title-wrap">
        <h2 class="jshop-title">🏪 Loja &amp; Ferreiro</h2>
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

    const tabs = document.createElement('div');
    tabs.className = 'jshop-tabs';
    const tabDefs: Array<{ id: ShopTab; label: string }> = [
      { id: 'equip', label: '⚔ Equipamentos' },
      { id: 'cards', label: '🃏 Cartas' },
      { id: 'forge', label: '🔨 Ferreiro' },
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
      const ids = getShopEquipmentIds();
      for (const defId of ids) {
        const def = EQUIPMENT[defId];
        if (!def) continue;
        const cost = Math.max(20, def.price ?? 100);
        const ownedCount = save.ownedEquipment.filter((e) => e.defId === defId).length;
        const canAfford = save.gold >= cost;

        const el = document.createElement('div');
        el.className = 'jshop-item';
        el.style.setProperty('--r-col', EQUIP_RARITY_COLOR.common);
        el.innerHTML = `
          <div class="jshop-item-head">
            <span class="jshop-ico">${escapeHtml(def.icon)}</span>
            <div class="jshop-item-meta">
              <div class="jshop-item-name">${escapeHtml(def.name)}</div>
              <div class="jshop-item-sub">${escapeHtml(def.kind)} • Possui: ${ownedCount}</div>
            </div>
          </div>
          <div class="jshop-item-desc">${escapeHtml(def.desc)}</div>
          <div class="jshop-item-foot">
            <span class="jshop-tag">${EQUIP_RARITY_LABEL.common}</span>
            <button type="button" class="jshop-buy-btn" ${canAfford ? '' : 'disabled'}>🪙 ${cost}</button>
          </div>
        `;
        const buyBtn = el.querySelector<HTMLButtonElement>('.jshop-buy-btn');
        buyBtn?.addEventListener('click', () => {
          const res = buyEquipment(save, defId, 'common');
          if (!res.ok) return;
          this.cb.onMutated(`${def.name} comprado por ${res.cost} ouro!`);
          this.render();
        });
        body.appendChild(el);
      }
    } else if (this.activeTab === 'cards') {
      const ids = getShopCardIds();
      for (const cardId of ids) {
        const cdef = CARDS[cardId];
        const cost = SHOP_CARD_PRICES[cardId];
        if (!cdef || typeof cost !== 'number') continue;
        const ownedCount = save.ownedCards?.[cardId] ?? 0;
        const canAfford = save.gold >= cost;
        const rCol = EQUIP_RARITY_COLOR[cdef.rarity] ?? '#cbd5e1';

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
          <div class="jshop-item-desc">${escapeHtml(cdef.desc)}</div>
          <div class="jshop-item-foot">
            <span class="jshop-tag">${EQUIP_RARITY_LABEL[cdef.rarity]}</span>
            <button type="button" class="jshop-buy-btn" ${canAfford ? '' : 'disabled'}>🪙 ${cost}</button>
          </div>
        `;
        const buyBtn = el.querySelector<HTMLButtonElement>('.jshop-buy-btn');
        buyBtn?.addEventListener('click', () => {
          const res = buyCard(save, cardId);
          if (!res.ok) return;
          this.cb.onMutated(`${cdef.name} adquirida por ${res.cost} ouro!`);
          this.render();
        });
        body.appendChild(el);
      }
    } else {
      const upgradeable = save.ownedEquipment.filter((eq) => getEquipmentUpgradeInfo(eq.rarity) !== null);
      if (upgradeable.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'jshop-empty';
        empty.textContent = 'Todos os seus equipamentos já estão em raridade Rara ou Épica!';
        body.appendChild(empty);
      } else {
        for (const eq of upgradeable) {
          const def = EQUIPMENT[eq.defId];
          const info = getEquipmentUpgradeInfo(eq.rarity);
          if (!def || !info) continue;
          const canAfford = save.gold >= info.cost;
          const ownerEntry = Object.entries(save.heroes).find(([, h]) =>
            Object.values(h.equipped ?? {}).includes(eq.instanceId)
          );
          const ownerTag = ownerEntry ? ` • Equipado` : '';
          const rCol = EQUIP_RARITY_COLOR[eq.rarity] ?? '#cbd5e1';
          const nextCol = EQUIP_RARITY_COLOR[info.next] ?? '#60a5fa';

          const el = document.createElement('div');
          el.className = 'jshop-item';
          el.style.setProperty('--r-col', rCol);
          el.innerHTML = `
            <div class="jshop-item-head">
              <span class="jshop-ico">${escapeHtml(def.icon)}</span>
              <div class="jshop-item-meta">
                <div class="jshop-item-name">${escapeHtml(def.name)}</div>
                <div class="jshop-item-sub">${EQUIP_RARITY_LABEL[eq.rarity]} → <span style="color:${nextCol};font-weight:800">${EQUIP_RARITY_LABEL[info.next]}</span>${ownerTag}</div>
              </div>
            </div>
            <div class="jshop-item-desc">Aprimora atributos base e bônus especiais mantendo o item equipado.</div>
            <div class="jshop-item-foot">
              <span class="jshop-tag" style="color:${nextCol}">Forjar ${EQUIP_RARITY_LABEL[info.next]}</span>
              <button type="button" class="jshop-buy-btn" ${canAfford ? '' : 'disabled'}>🔨 🪙 ${info.cost}</button>
            </div>
          `;
          const buyBtn = el.querySelector<HTMLButtonElement>('.jshop-buy-btn');
          buyBtn?.addEventListener('click', () => {
            const res = upgradeEquipmentRarity(save, eq.instanceId);
            if (!res.ok) return;
            this.cb.onMutated(`${def.name} forjado para ${EQUIP_RARITY_LABEL[res.nextRarity!]}!`);
            this.render();
          });
          body.appendChild(el);
        }
      }
    }

    card.append(head, tabs, body);
    backdrop.appendChild(card);
    document.body.appendChild(backdrop);
    this.backdrop = backdrop;
  }
}
