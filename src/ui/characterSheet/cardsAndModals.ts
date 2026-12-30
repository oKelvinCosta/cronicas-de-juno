import type { TacticalEngine } from '../../core/engine.ts';
import {
  MAX_EQUIPPED_BOSS_CARDS,
  getCardEquippedCount,
} from '../../core/progression.ts';
import type { DerivedHeroStats, HeroClassId, HeroProgress } from '../../core/types.ts';
import { CARDS } from '../../data/cards.ts';
import {
  DEMO_EVOLUTION_LEVEL,
  HERO_CLASSES,
  RECOMMENDED_EVOLUTION_LEVEL,
  getClassChoicesForHero,
  type HeroClassDef,
} from '../../data/classes.ts';
import {
  EQUIP_RARITY_COLOR,
  EQUIP_RARITY_LABEL,
  canClassUseEquipment,
  resolveOwnedEquipmentRef,
} from '../../data/equipment.ts';
import { SKILLS } from '../../data/skills.ts';
import { PORTRAIT_URLS, SPRITE_URLS } from '../../render/assets.ts';
import { escapeHtml } from '../sharedStyles.ts';
import {
  EQUIP_SLOTS,
  RARITY_RANK,
  formatBonusesShort,
  type SheetHost,
} from './sheetHelpers.ts';

export function buildCardsDrawer(
  host: SheetHost,
engine: TacticalEngine, prog: HeroProgress, derived: DerivedHeroStats): HTMLElement {
    const wrap = document.createElement('div');
    wrap.className = 'jcs-cards-wrap';

    const hdr = document.createElement('div');
    hdr.className = 'jcs-sec-title';
    const equippedCards = prog.equippedCards ?? [null, null, null];
    const epicUsed = equippedCards.filter((cid) => cid && CARDS[cid]?.rarity === 'epic').length;
    const paChip = derived.bonusPa > 0 ? ` • <strong style="color:#fde047">+${derived.bonusPa} PA</strong>` : '';
    hdr.innerHTML = `
      <span>Slots de Cartas (Clique em um slot para selecionar)</span>
      <span style="font-size:11px;color:#cbd5e1">Boss/Épica: <strong style="color:#f472b6">${epicUsed}/${MAX_EQUIPPED_BOSS_CARDS}</strong>${paChip} • PM ${derived.maxPm} • HP ${derived.maxHp} • ATK ${derived.atk} • MATK ${derived.matk}</span>
    `;
    wrap.appendChild(hdr);

    const slotsRow = document.createElement('div');
    slotsRow.className = 'jcs-card-slots';
    for (let i = 0; i < 3; i++) {
      const idx = i as 0 | 1 | 2;
      const cid = equippedCards[idx];
      const def = cid ? CARDS[cid] : null;
      const slot = document.createElement('div');
      slot.className = `jcs-card-slot ${host.selectedCardSlot === idx ? 'active' : ''}`;
      if (def) {
        slot.style.borderColor = host.selectedCardSlot === idx ? '#fde047' : `${def.accent}99`;
        slot.innerHTML = `
          <span style="font-size:26px">🃏</span>
          <div style="flex:1;min-width:0">
            <div style="font-size:9.5px;color:#9eb0c9">Slot ${idx + 1} • ${EQUIP_RARITY_LABEL[def.rarity]}</div>
            <div style="font-size:12.5px;font-weight:800;color:${def.accent}">${escapeHtml(def.name)}</div>
            <div style="font-size:10.5px;color:#86efac">${escapeHtml(formatBonusesShort(def.effects))}</div>
          </div>
          <button type="button" class="juno-btn-glass" style="padding:4px 8px;font-size:10.5px">×</button>
        `;
        slot.querySelector('button')!.onclick = (e) => {
          e.stopPropagation();
          engine.unequipHeroCard(host.heroId, idx);
          host.cb.onPlaySfx?.('undo');
          host.cb.onDataChanged();
          host.render();
        };
      } else {
        slot.innerHTML = `
          <span style="font-size:24px;opacity:0.38">🃏</span>
          <div>
            <div style="font-size:10px;color:#9eb0c9">Slot ${idx + 1}</div>
            <div style="font-size:12px;color:#64748b">Vazio — selecione uma carta abaixo</div>
          </div>
        `;
      }
      slot.onclick = () => {
        host.selectedCardSlot = idx;
        host.cb.onPlaySfx?.('click');
        host.render();
      };
      slotsRow.appendChild(slot);
    }
    wrap.appendChild(slotsRow);

    const allCardIds = Object.keys(CARDS).filter((cid) => Boolean(CARDS[cid]));
    const ownedUniqueCount = allCardIds.filter((cid) => (engine.save.ownedCards?.[cid] ?? 0) > 0).length;
    const ownedTotalCopies = allCardIds.reduce((sum, cid) => sum + Math.max(0, engine.save.ownedCards?.[cid] ?? 0), 0);

    const invHead = document.createElement('div');
    invHead.className = 'jcs-sec-title';
    invHead.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap';
    invHead.innerHTML = `
      <span>Coleção de Cartas • <strong style="color:#86efac">${ownedUniqueCount}/${allCardIds.length}</strong> obtidas (${ownedTotalCopies} cópias)</span>
    `;
    const filterWrap = document.createElement('div');
    filterWrap.style.cssText = 'display:inline-flex;gap:6px';
    const makeFilterBtn = (mode: 'all' | 'owned', label: string) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = host.cardFilter === mode ? 'juno-btn-gold' : 'juno-btn-glass';
      b.style.cssText = 'padding:3px 9px;font-size:10.5px';
      b.textContent = label;
      b.onclick = () => {
        host.cardFilter = mode;
        host.cb.onPlaySfx?.('click');
        host.render();
      };
      return b;
    };
    filterWrap.append(
      makeFilterBtn('owned', `Obtidas (${ownedUniqueCount})`),
      makeFilterBtn('all', `Todas (${allCardIds.length})`)
    );
    invHead.appendChild(filterWrap);
    wrap.appendChild(invHead);

    const sortedCardIds = allCardIds
      .filter((cid) => host.cardFilter === 'all' || (engine.save.ownedCards?.[cid] ?? 0) > 0)
      .sort((a, b) => {
        const qa = (engine.save.ownedCards?.[a] ?? 0) > 0 ? 1 : 0;
        const qb = (engine.save.ownedCards?.[b] ?? 0) > 0 ? 1 : 0;
        if (qa !== qb) return qb - qa;
        const ra = RARITY_RANK[CARDS[a].rarity] ?? 0;
        const rb = RARITY_RANK[CARDS[b].rarity] ?? 0;
        if (ra !== rb) return rb - ra;
        return CARDS[a].name.localeCompare(CARDS[b].name, 'pt-BR');
      });

    const grid = document.createElement('div');
    grid.className = 'jcs-card-grid';
    if (sortedCardIds.length === 0) {
      const empty = document.createElement('div');
      empty.style.cssText = 'grid-column:1/-1;text-align:center;color:#9eb0c9;padding:18px;font-size:12px';
      empty.textContent = 'Nenhuma carta obtida ainda. Derrote inimigos, chefes ou visite uma Loja!';
      grid.appendChild(empty);
    }
    for (const cid of sortedCardIds) {
      const def = CARDS[cid];
      if (!def) continue;
      const qty = engine.save.ownedCards?.[cid] ?? 0;
      const used = getCardEquippedCount(engine.save, cid);
      const avail = Math.max(0, qty - used);
      const card = document.createElement('div');
      card.className = 'jcs-card jcs-inv-card';
      card.style.opacity = qty > 0 ? '1' : '0.46';
      card.style.borderColor = qty > 0 ? def.accent : `${def.accent}44`;
      if (qty > 0) {
        card.style.boxShadow = `0 0 0 1px ${def.accent}33, inset 0 0 16px ${def.accent}12`;
      }
      card.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
          <div style="display:flex;align-items:center;gap:7px">
            <span style="font-size:22px">🃏</span>
            <div>
              <div style="font-size:12px;font-weight:800;color:${def.accent}">${escapeHtml(def.name)}</div>
              <div style="font-size:9.5px;color:#9eb0c9">${EQUIP_RARITY_LABEL[def.rarity]}${def.rarity === 'epic' ? ' • Máx 1/herói' : ''}</div>
            </div>
          </div>
          <span class="jcs-pill" style="${qty > 0 ? 'background:rgba(16,185,129,0.22);border-color:rgba(52,211,153,0.65);color:#bbf7d0' : ''}">${qty > 0 ? `${avail}/${qty}` : '0'}</span>
        </div>
        <div style="font-size:10.5px;color:#86efac;font-weight:700">${escapeHtml(formatBonusesShort(def.effects))}</div>
        <div style="font-size:10.5px;color:#cbd5e1;line-height:1.3">${escapeHtml(def.desc)}</div>
      `;
      const eqBtn = document.createElement('button');
      eqBtn.type = 'button';
      eqBtn.className = avail > 0 ? 'juno-btn-gold' : 'juno-btn-glass';
      eqBtn.style.cssText = 'padding:5px 10px;font-size:11px;margin-top:auto';
      eqBtn.textContent = qty === 0 ? 'Não obtida' : avail > 0 ? `Equipar no Slot ${host.selectedCardSlot + 1}` : 'Transferir';
      eqBtn.disabled = qty === 0;
      eqBtn.onclick = () => {
        const res = engine.equipHeroCard(host.heroId, host.selectedCardSlot, cid, true);
        if (!res.ok) {
          host.cb.onToast?.(res.reason ?? 'Não foi possível equipar a carta.');
          return;
        }
        host.cb.onPlaySfx?.('equip');
        host.cb.onDataChanged();
        host.render();
      };
      card.appendChild(eqBtn);
      grid.appendChild(card);
    }
    wrap.appendChild(grid);
    return wrap;
  }

export function buildEvolutionModal(
  host: SheetHost,
engine: TacticalEngine, prog: HeroProgress, curCls: HeroClassDef): HTMLElement {
    const backdrop = document.createElement('div');
    backdrop.className = 'jcs-modal-backdrop';
    backdrop.onclick = (e) => {
      if (e.target === backdrop) {
        host.evoModalOpen = false;
        host.render();
      }
    };
    const modal = document.createElement('div');
    modal.className = 'jcs-modal';
    const unlocked = prog.level >= DEMO_EVOLUTION_LEVEL;
    modal.innerHTML = `
      <div class="jcs-sec-title">
        <span>✦ Evolução de Classe</span>
        <button type="button" class="juno-btn-glass jcs-close-modal" style="padding:4px 10px;font-size:11px">Fechar</button>
      </div>
      <div style="font-size:11px;color:#cbd5e1">
        Recomendado: Nvl ${RECOMMENDED_EVOLUTION_LEVEL} • Nesta demo liberado no Nvl ${DEMO_EVOLUTION_LEVEL} (atual: <strong>Nvl ${prog.level}</strong>).
      </div>
    `;
    modal.querySelector<HTMLButtonElement>('.jcs-close-modal')!.onclick = () => {
      host.evoModalOpen = false;
      host.render();
    };

    const grid = document.createElement('div');
    grid.className = 'jcs-evo-grid';
    for (const choice of getClassChoicesForHero(host.heroId)) {
      const isCur = curCls.id === choice.id;
      const incompatibleGear: string[] = [];
      for (const slot of EQUIP_SLOTS) {
        const ref = resolveOwnedEquipmentRef(prog.equipped?.[slot], engine.save.ownedEquipment);
        if (ref && !canClassUseEquipment(choice.id as HeroClassId, ref.def, slot).ok) {
          incompatibleGear.push(ref.def.name);
        }
      }
      const card = document.createElement('div');
      card.className = 'jcs-card jcs-evo-card';
      card.style.borderColor = isCur ? '#4ade80' : `${choice.accent}88`;
      const spUrl = SPRITE_URLS[choice.sprite] ?? '';
      card.innerHTML = `
        ${spUrl ? `<img src="${escapeHtml(spUrl)}" alt="${escapeHtml(choice.name)}" />` : ''}
        <div style="text-align:center;font-family:var(--juno-font-title,Georgia,serif);font-size:15px;font-weight:700;color:${choice.accent}">${escapeHtml(choice.name)}</div>
        <div style="text-align:center;font-size:10.5px;color:#9eb0c9">${escapeHtml(choice.role)}</div>
        <div style="font-size:11px;color:#dce6f5;line-height:1.3">${escapeHtml(choice.tagline)}</div>
        ${incompatibleGear.length > 0 ? `<div style="font-size:10px;color:#fbbf24;background:rgba(180,83,9,0.22);border:1px solid rgba(251,191,36,0.4);border-radius:6px;padding:4px 7px">⚠ Desequipa: ${escapeHtml(incompatibleGear.join(', '))}</div>` : ''}
      `;
      const skillsBox = document.createElement('div');
      skillsBox.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px';
      const ids = choice.passiveId ? [...choice.skills, choice.passiveId] : [...choice.skills];
      for (const sid of ids) {
        const def = engine.getSkillDef(sid) ?? SKILLS[sid];
        if (!def) continue;
        const chip = document.createElement('span');
        chip.className = 'jcs-pill';
        chip.textContent = `${def.icon} ${def.name}`;
        skillsBox.appendChild(chip);
      }
      card.appendChild(skillsBox);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = isCur ? 'juno-btn-glass' : 'juno-btn-gold';
      btn.style.cssText = 'padding:7px 12px;font-size:11.5px;margin-top:auto';
      btn.textContent = isCur ? '✓ Classe Ativa' : unlocked ? (curCls.tier === 1 ? '✦ Evoluir' : '⇄ Trocar Ramo') : `🔒 Nvl ${DEMO_EVOLUTION_LEVEL}`;
      btn.disabled = isCur || !unlocked;
      btn.onclick = () => {
        if (engine.evolveClass(host.heroId, choice.id)) {
          host.evoModalOpen = false;
          host.selectedSkillId = null;
          host.cb.onPlaySfx?.('levelup');
          host.cb.onDataChanged();
          host.cb.onToast?.(`Classe alterada para ${choice.name}!`);
          host.render();
        }
      };
      card.appendChild(btn);
      grid.appendChild(card);
    }
    modal.appendChild(grid);
    backdrop.appendChild(modal);
    return backdrop;
  }

export function buildUnsavedModal(host: SheetHost): HTMLElement {
    const backdrop = document.createElement('div');
    backdrop.className = 'jcs-modal-backdrop';
    const modal = document.createElement('div');
    modal.className = 'jcs-modal';
    modal.style.maxWidth = '420px';
    modal.innerHTML = `
      <div class="jcs-sec-title"><span>Pontos RO não confirmados</span></div>
      <div style="font-size:12px;color:#dce6f5;line-height:1.4">
        Você ajustou atributos sem clicar em <strong>Confirmar Pontos</strong>. Deseja descartar as alterações?
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:6px">
        <button type="button" class="juno-btn-glass jcs-stay" style="padding:6px 12px;font-size:11.5px">Continuar Editando</button>
        <button type="button" class="juno-btn-gold jcs-discard" style="padding:6px 12px;font-size:11.5px">Descartar</button>
      </div>
    `;
    modal.querySelector<HTMLButtonElement>('.jcs-stay')!.onclick = () => {
      host.pendingLeaveAction = null;
      host.render();
    };
    modal.querySelector<HTMLButtonElement>('.jcs-discard')!.onclick = () => {
      const act = host.pendingLeaveAction;
      host.pendingLeaveAction = null;
      host.draftRoStats = null;
      act?.();
    };
    backdrop.appendChild(modal);
    return backdrop;
  }
