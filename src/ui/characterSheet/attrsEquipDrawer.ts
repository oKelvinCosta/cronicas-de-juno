import type { TacticalEngine } from '../../core/engine.ts';
import { findEquipmentOwner, xpForNextLevel } from '../../core/progression.ts';
import {
  RO_ATTR_KEYS,
  RO_ATTR_META,
  computeHeroDerivedStats,
  getBaseRoStatsForHero,
} from '../../core/stats.ts';
import type {
  DerivedHeroStats,
  EquipSlot,
  HeroAIRole,
  HeroProgress,
  OwnedEquipment,
} from '../../core/types.ts';
import { HERO_BASE_CLASS, HERO_CLASSES, type HeroClassDef } from '../../data/classes.ts';
import {
  EQUIP_RARITY_COLOR,
  EQUIP_RARITY_LABEL,
  canClassDualWield,
  canClassUseEquipment,
  resolveEquipmentStats,
  resolveOwnedEquipmentRef,
} from '../../data/equipment.ts';
import { PORTRAIT_URLS, SPRITE_URLS } from '../../render/assets.ts';
import { escapeHtml } from '../sharedStyles.ts';
import {
  AI_ROLE_LABELS,
  ATTR_SHORT_HINT,
  EQUIP_SLOTS,
  KIND_LABELS,
  RARITY_RANK,
  SECONDARY_STAT_META,
  SLOT_ICONS,
  SLOT_LABELS,
  formatBonusesShort,
  getNextBreakpointHint,
  type SheetHost,
} from './sheetHelpers.ts';

export function buildAttrsEquipDrawer(
  host: SheetHost,
    engine: TacticalEngine,
    prog: HeroProgress,
    curCls: HeroClassDef,
    curDerived: DerivedHeroStats,
    nextDerived: DerivedHeroStats,
    canEvolve: boolean
  ): HTMLElement {
    const grid = document.createElement('div');
    grid.className = 'jcs-attrs-grid';

    // LEFT COLUMN: Pedestal + 3 Vertical Equipment Slots
    const leftCol = document.createElement('div');
    leftCol.className = 'jcs-left-col';

    const pedestal = document.createElement('div');
    pedestal.className = 'jcs-card jcs-pedestal';
    const spriteUrl = SPRITE_URLS[curCls.sprite] ?? PORTRAIT_URLS[curCls.portrait] ?? '';
    const xpNext = xpForNextLevel(prog.level);
    const xpPct = Math.min(100, Math.round(((prog.xp ?? 0) / Math.max(1, xpNext)) * 100));
    pedestal.innerHTML = `
      <div class="jcs-pedestal-stage">
        <div class="jcs-pedestal-ring"></div>
        ${spriteUrl ? `<img src="${escapeHtml(spriteUrl)}" alt="${escapeHtml(curCls.name)}" />` : ''}
      </div>
      <div class="jcs-ped-name">${escapeHtml(curCls.name)}</div>
      <div class="jcs-ped-meta">
        <span>Nv ${prog.level}</span>
        <span>•</span>
        <span>${escapeHtml(curCls.role)}</span>
      </div>
      <div class="jcs-xp-bar" title="XP ${prog.xp}/${xpNext}"><div class="jcs-xp-fill" style="width:${xpPct}%"></div></div>
      <div class="jcs-ai-row">
        <span>Postura IA</span>
        <select class="jcs-ai-select" aria-label="Postura IA">
          ${(['guardian', 'tactical', 'aggressive', 'support'] as HeroAIRole[])
            .map((r) => `<option value="${r}" ${prog.aiRole === r ? 'selected' : ''}>${AI_ROLE_LABELS[r]}</option>`)
            .join('')}
        </select>
      </div>
    `;
    const aiSel = pedestal.querySelector<HTMLSelectElement>('.jcs-ai-select')!;
    aiSel.onchange = () => {
      engine.setAIRole(host.heroId, aiSel.value as HeroAIRole);
      host.cb.onPlaySfx?.('click');
      host.cb.onDataChanged();
      host.cb.onToast?.(`IA de ${curCls.shortName}: ${AI_ROLE_LABELS[aiSel.value as HeroAIRole]}`);
    };
    if (canEvolve || curCls.tier >= 2) {
      const evoBtn = document.createElement('button');
      evoBtn.type = 'button';
      evoBtn.className = 'jcs-evo-pill';
      evoBtn.style.cssText = 'width:100%;margin-top:2px;padding:5px 8px;';
      evoBtn.textContent = curCls.tier === 1 ? '✦ Evoluir!' : '⇄ Ramos';
      evoBtn.onclick = () => {
        host.cb.onPlaySfx?.('click');
        host.evoModalOpen = true;
        host.render();
      };
      pedestal.appendChild(evoBtn);
    }
    leftCol.appendChild(pedestal);

    const equipBox = document.createElement('div');
    equipBox.className = 'jcs-card jcs-equip-box';
    const eqTitle = document.createElement('div');
    eqTitle.className = 'jcs-sec-title';
    eqTitle.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px';
    const eqLbl = document.createElement('span');
    eqLbl.textContent = 'Equipamento';
    const eqRight = document.createElement('div');
    eqRight.style.cssText = 'display:flex;align-items:center;gap:6px';
    const dwTag = document.createElement('span');
    dwTag.style.cssText = 'font-size:10px;color:#9eb0c9';
    dwTag.textContent = canClassDualWield(curCls.id) ? 'Dual Wield' : '1 Arma';
    const autoBtn = document.createElement('button');
    autoBtn.type = 'button';
    autoBtn.className = 'juno-btn-glass';
    autoBtn.style.cssText = 'padding:2px 8px;font-size:10px;font-weight:800;border-radius:999px;color:#fde047;border-color:rgba(250,204,21,0.45)';
    autoBtn.title = 'Equipa automaticamente os melhores itens livres da mochila';
    autoBtn.textContent = '⚡ Otimizar';
    autoBtn.onclick = () => host.runAutoEquip(engine, curCls);
    eqRight.append(dwTag, autoBtn);
    eqTitle.append(eqLbl, eqRight);
    equipBox.appendChild(eqTitle);

    const mainRef = resolveOwnedEquipmentRef(prog.equipped?.mainHand, engine.save.ownedEquipment);
    const offRef = resolveOwnedEquipmentRef(prog.equipped?.offHand, engine.save.ownedEquipment);
    const isDual = mainRef?.def.kind === 'weapon1h' && offRef?.def.kind === 'weapon1h';

    for (const slot of EQUIP_SLOTS) {
      const ref = resolveOwnedEquipmentRef(prog.equipped?.[slot], engine.save.ownedEquipment);
      const isOffBlockedBy2H = slot === 'offHand' && mainRef?.def.kind === 'weapon2h';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jcs-slot-btn';
      if (ref) {
        btn.style.borderColor = `${EQUIP_RARITY_COLOR[ref.rarity]}88`;
        const effStats = resolveEquipmentStats(ref.def.id, ref.rarity);
        const halfTag = slot === 'offHand' && isDual ? ' (50%)' : '';
        btn.innerHTML = `
          <span class="jcs-slot-ico" style="border-color:${EQUIP_RARITY_COLOR[ref.rarity]}">${escapeHtml(ref.def.icon)}</span>
          <span class="jcs-slot-meta">
            <div class="jcs-slot-k">${SLOT_LABELS[slot]}${halfTag}</div>
            <div class="jcs-slot-name" style="color:${EQUIP_RARITY_COLOR[ref.rarity]}">${escapeHtml(ref.def.name)}</div>
            <div class="jcs-slot-stats">${escapeHtml(formatBonusesShort(effStats))}</div>
          </span>
        `;
      } else {
        btn.innerHTML = `
          <span class="jcs-slot-ico" style="opacity:0.48">${SLOT_ICONS[slot]}</span>
          <span class="jcs-slot-meta">
            <div class="jcs-slot-k">${SLOT_LABELS[slot]}</div>
            <div class="jcs-slot-name" style="color:#64748b">${isOffBlockedBy2H ? 'Ocupada (Arma 2M)' : 'Vazio'}</div>
            <div class="jcs-slot-hint">${isOffBlockedBy2H ? 'Troque a arma 2M para liberar' : 'Clique para equipar'}</div>
          </span>
        `;
      }
      btn.onclick = () => {
        host.cb.onPlaySfx?.('click');
        host.openEquipPickerSlot = slot;
        host.render();
      };
      equipBox.appendChild(btn);
    }
    leftCol.appendChild(equipBox);
    grid.appendChild(leftCol);

    // CENTER COLUMN: Spacious 6-row RO Allocator
    const roCol = document.createElement('div');
    roCol.className = 'jcs-card jcs-ro-col';
    const baseRo = getBaseRoStatsForHero(host.heroId);
    const savedRo = prog.roStats ?? baseRo;
    const draftRo = host.draftRoStats ?? savedRo;
    const remaining = host.getDraftPointsRemaining(prog);
    const dirty = host.hasUnsavedDraft();

    const roHdr = document.createElement('div');
    roHdr.className = 'jcs-sec-title';
    roHdr.innerHTML = `
      <span>Atributos (Sistema RO)</span>
      <span class="jcs-ro-pts">✦ ${remaining} ${remaining === 1 ? 'ponto' : 'pontos'}</span>
    `;
    roCol.appendChild(roHdr);

    const roList = document.createElement('div');
    roList.className = 'jcs-ro-list';
    for (const key of RO_ATTR_KEYS) {
      const meta = RO_ATTR_META[key];
      const isRec = curCls.recommendedStats.includes(key);
      const val = draftRo[key] ?? baseRo[key];
      const diff = val - (savedRo[key] ?? baseRo[key]);
      const row = document.createElement('div');
      row.className = `jcs-ro-row ${isRec ? 'rec' : ''}`;
      row.innerHTML = `
        <div class="jcs-ro-key">
          <div class="jcs-ro-short">${meta.short}${isRec ? `<span class="jcs-ro-star">★ Ideal</span>` : ''}</div>
          <div class="jcs-ro-full">${meta.label}</div>
        </div>
        <div>
          <div class="jcs-ro-desc">${ATTR_SHORT_HINT[key]}</div>
          <div class="jcs-ro-bp">${getNextBreakpointHint(key, val)}</div>
        </div>
        <div class="jcs-ro-ctrl">
          <button type="button" class="jcs-step-btn" data-op="-" ${val <= baseRo[key] ? 'disabled' : ''}>−</button>
          <div class="jcs-ro-val">${val}${diff > 0 ? `<span class="jcs-ro-delta">+${diff}</span>` : diff < 0 ? `<span class="jcs-delta-neg">${diff}</span>` : ''}</div>
          <button type="button" class="jcs-step-btn" data-op="+" ${remaining <= 0 ? 'disabled' : ''}>+</button>
        </div>
      `;
      row.querySelector<HTMLButtonElement>('[data-op="-"]')!.onclick = () => {
        if (!host.draftRoStats || host.draftRoStats[key] <= baseRo[key]) return;
        host.draftRoStats[key]--;
        host.cb.onPlaySfx?.('click');
        host.suppressEntryAnim = true;
        host.render();
      };
      row.querySelector<HTMLButtonElement>('[data-op="+"]')!.onclick = () => {
        if (!host.draftRoStats || host.getDraftPointsRemaining(prog) <= 0) return;
        host.draftRoStats[key]++;
        host.cb.onPlaySfx?.('click');
        host.suppressEntryAnim = true;
        host.render();
      };
      roList.appendChild(row);
    }
    roCol.appendChild(roList);

    const critNote = document.createElement('div');
    critNote.className = 'jcs-ro-note';
    critNote.textContent = '★ Dica: SOR aumenta a chance de Crítico (+50% dano) em TODAS as skills ofensivas (físicas e mágicas)!';
    roCol.appendChild(critNote);

    const roActions = document.createElement('div');
    roActions.className = 'jcs-ro-actions';

    const leftBtns = document.createElement('div');
    leftBtns.style.cssText = 'display:flex;gap:6px';
    const undoBtn = document.createElement('button');
    undoBtn.type = 'button';
    undoBtn.className = 'juno-btn-glass';
    undoBtn.style.cssText = 'padding:6px 11px;font-size:11.5px';
    undoBtn.textContent = 'Desfazer';
    undoBtn.disabled = !dirty;
    undoBtn.onclick = () => {
      host.draftRoStats = { ...savedRo };
      host.cb.onPlaySfx?.('undo');
      host.suppressEntryAnim = true;
      host.render();
    };
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'juno-btn-glass';
    resetBtn.style.cssText = 'padding:6px 11px;font-size:11.5px';
    resetBtn.textContent = 'Resetar Base';
    resetBtn.onclick = () => {
      host.draftRoStats = { ...baseRo };
      host.cb.onPlaySfx?.('undo');
      host.suppressEntryAnim = true;
      host.render();
    };
    leftBtns.append(undoBtn, resetBtn);

    const applyBtn = document.createElement('button');
    applyBtn.type = 'button';
    applyBtn.className = 'juno-btn-gold';
    applyBtn.style.cssText = 'padding:7px 18px;font-size:12px';
    applyBtn.textContent = '✓ Confirmar Pontos';
    applyBtn.disabled = !dirty;
    applyBtn.onclick = () => {
      if (!host.draftRoStats) return;
      const res = engine.applyHeroRoStats(host.heroId, host.draftRoStats);
      if (res.ok) {
        host.cb.onPlaySfx?.('levelup');
        host.cb.onDataChanged();
        host.cb.onToast?.('Atributos salvos!');
        host.draftRoStats = { ...(engine.save.heroes[host.heroId].roStats) };
        host.suppressEntryAnim = true;
        host.render();
      } else if (res.reason) {
        host.cb.onToast?.(res.reason);
      }
    };

    roActions.append(leftBtns, applyBtn);
    roCol.appendChild(roActions);
    grid.appendChild(roCol);

    // RIGHT COLUMN: Compact Resumo de Combate (6 hero numbers + collapsible Detalhes)
    const rightCol = document.createElement('div');
    rightCol.className = 'jcs-card jcs-right-col';

    const sumTitle = document.createElement('div');
    sumTitle.className = 'jcs-sec-title';
    sumTitle.textContent = 'Resumo de Combate';
    rightCol.appendChild(sumTitle);

    const fmtDelta = (k: keyof DerivedHeroStats) => {
      const d = nextDerived[k] - curDerived[k];
      if (d === 0) return '';
      return d > 0 ? `<span class="jcs-delta-pos">+${d}</span>` : `<span class="jcs-delta-neg">${d}</span>`;
    };

    const big = document.createElement('div');
    big.className = 'jcs-big-stats';
    big.innerHTML = `
      <div class="jcs-stat-tile"><div class="jcs-stat-k">HP Máx</div><div class="jcs-stat-v">${nextDerived.maxHp}${fmtDelta('maxHp')}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">ATK Melee</div><div class="jcs-stat-v">${nextDerived.atk}${fmtDelta('atk')}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">MATK Mag</div><div class="jcs-stat-v">${nextDerived.matk}${fmtDelta('matk')}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">DIST Arco</div><div class="jcs-stat-v">${nextDerived.rangedAtk}${fmtDelta('rangedAtk')}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">DEF / DEFM</div><div class="jcs-stat-v">${nextDerived.def}/${nextDerived.mdef}${fmtDelta('def')}</div></div>
      <div class="jcs-stat-tile"><div class="jcs-stat-k">Vel • PM</div><div class="jcs-stat-v">${nextDerived.spd} • ${nextDerived.maxPm}${fmtDelta('spd')}</div></div>
    `;
    rightCol.appendChild(big);

    const critRow = document.createElement('div');
    critRow.className = 'jcs-crit-row';
    critRow.innerHTML = `
      <div class="jcs-mini-pill"><span>★ Crítico</span><strong style="color:#fde047">${nextDerived.critPct}%</strong></div>
      <div class="jcs-mini-pill"><span>↷ Esquiva</span><strong style="color:#7dd3fc">${nextDerived.evasionPct}%</strong></div>
    `;
    rightCol.appendChild(critRow);

    if (curCls.statSynergyNote) {
      const syn = document.createElement('div');
      syn.className = 'jcs-syn-note';
      syn.textContent = `✦ ${curCls.statSynergyNote}`;
      rightCol.appendChild(syn);
    }

    const drawerBtn = document.createElement('button');
    drawerBtn.type = 'button';
    drawerBtn.className = 'jcs-drawer-btn';
    drawerBtn.innerHTML = `<span>Detalhes Avançados</span><span>${host.detailsExpanded ? '▾' : '▸'}</span>`;
    drawerBtn.onclick = () => {
      host.cb.onPlaySfx?.('click');
      host.detailsExpanded = !host.detailsExpanded;
      host.render();
    };
    rightCol.appendChild(drawerBtn);

    if (host.detailsExpanded) {
      const list = document.createElement('div');
      list.className = 'jcs-sec-list';
      for (const m of SECONDARY_STAT_META) {
        const val = nextDerived[m.key];
        const delta = nextDerived[m.key] - curDerived[m.key];
        const item = document.createElement('div');
        item.className = 'jcs-sec-item';
        const dHtml = delta !== 0 ? ` <span class="${delta > 0 ? 'jcs-delta-pos' : 'jcs-delta-neg'}">(${delta > 0 ? '+' : ''}${delta})</span>` : '';
        item.innerHTML = `<span>${m.label}</span><strong>${m.prefix ?? ''}${val}${m.suffix ?? ''}${dHtml}</strong>`;
        list.appendChild(item);
      }
      rightCol.appendChild(list);
    }

    grid.appendChild(rightCol);
    return grid;
  }

export function buildEquipPickerModal(
  host: SheetHost,
    engine: TacticalEngine,
    prog: HeroProgress,
    curCls: HeroClassDef,
    slot: EquipSlot,
    curDerived: DerivedHeroStats,
    spawnBase: { maxHp?: number; maxPm?: number; spd?: number; jump?: number }
  ): HTMLElement {
    const backdrop = document.createElement('div');
    backdrop.className = 'jcs-modal-backdrop';
    backdrop.onclick = (e) => {
      if (e.target === backdrop) {
        host.openEquipPickerSlot = null;
        host.render();
      }
    };

    const modal = document.createElement('div');
    modal.className = 'jcs-modal';
    const compatible: OwnedEquipment[] = (engine.save.ownedEquipment ?? [])
      .filter((owned) => {
        const ref = resolveOwnedEquipmentRef(owned.instanceId, engine.save.ownedEquipment);
        return ref && canClassUseEquipment(curCls.id, ref.def, slot).ok;
      })
      .sort((a, b) => (RARITY_RANK[b.rarity] ?? 0) - (RARITY_RANK[a.rarity] ?? 0));

    const itemCountLbl = compatible.length === 1 ? '1 item compatível' : `${compatible.length} itens compatíveis`;
    modal.innerHTML = `
      <div class="jcs-sec-title">
        <span>${SLOT_ICONS[slot]} ${SLOT_LABELS[slot]} — ${itemCountLbl}</span>
        <button type="button" class="juno-btn-glass jcs-close-modal" style="padding:4px 10px;font-size:11px">Fechar</button>
      </div>
    `;
    modal.querySelector<HTMLButtonElement>('.jcs-close-modal')!.onclick = () => {
      host.openEquipPickerSlot = null;
      host.render();
    };

    if (prog.equipped?.[slot]) {
      const unBtn = document.createElement('button');
      unBtn.type = 'button';
      unBtn.className = 'juno-btn-glass';
      unBtn.style.cssText = 'padding:6px 10px;font-size:11px;align-self:flex-start';
      unBtn.textContent = '× Remover item equipado neste slot';
      unBtn.onclick = () => {
        engine.unequipHeroSlot(host.heroId, slot);
        host.openEquipPickerSlot = null;
        host.cb.onPlaySfx?.('undo');
        host.cb.onDataChanged();
        host.render();
      };
      modal.appendChild(unBtn);
    }

    const list = document.createElement('div');
    list.className = 'jcs-picker-list juno-scroll';
    const sortedEntries = compatible
      .map((owned) => {
        const ref = resolveOwnedEquipmentRef(owned.instanceId, engine.save.ownedEquipment);
        if (!ref) return null;
        const owner = findEquipmentOwner(engine.save, owned.instanceId);
        const isHere = owner?.heroId === host.heroId && owner?.slot === slot;
        const simProg: HeroProgress = {
          ...prog,
          equipped: { ...prog.equipped, [slot]: owned.instanceId },
        };
        if (ref.def.kind === 'weapon2h') simProg.equipped.offHand = null;
        const simDerived = computeHeroDerivedStats(host.heroId, simProg, spawnBase, engine.save.ownedEquipment);
        const netScore =
          (simDerived.atk - curDerived.atk) * 2 +
          (simDerived.matk - curDerived.matk) * 2 +
          (simDerived.rangedAtk - curDerived.rangedAtk) * 2 +
          (simDerived.def - curDerived.def) * 1.5 +
          (simDerived.mdef - curDerived.mdef) * 1.2 +
          (simDerived.maxHp - curDerived.maxHp) * 0.25 +
          (simDerived.spd - curDerived.spd) * 1.5 +
          (simDerived.critPct - curDerived.critPct) +
          (simDerived.evasionPct - curDerived.evasionPct) +
          (simDerived.startShield - curDerived.startShield) * 0.6;
        return { owned, ref, owner, isHere, simDerived, netScore };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null)
      .sort((a, b) => {
        if (a.isHere !== b.isHere) return a.isHere ? -1 : 1;
        const aFree = !a.owner ? 1 : 0;
        const bFree = !b.owner ? 1 : 0;
        if (aFree !== bFree) return bFree - aFree;
        return b.netScore - a.netScore;
      });
    for (const entry of sortedEntries) {
      const { owned, ref, owner, isHere, simDerived, netScore } = entry;
      const eff = resolveEquipmentStats(ref.def.id, ref.rarity);
      const deltaMetrics: Array<[string, number]> = [
        ['HP', simDerived.maxHp - curDerived.maxHp],
        ['ATK', simDerived.atk - curDerived.atk],
        ['MATK', simDerived.matk - curDerived.matk],
        ['DIST', simDerived.rangedAtk - curDerived.rangedAtk],
        ['DEF', simDerived.def - curDerived.def],
        ['DEFM', simDerived.mdef - curDerived.mdef],
        ['VEL', simDerived.spd - curDerived.spd],
        ['CRIT%', simDerived.critPct - curDerived.critPct],
        ['ESQ%', simDerived.evasionPct - curDerived.evasionPct],
        ['ESC', simDerived.startShield - curDerived.startShield],
      ];
      const deltaSpans = deltaMetrics
        .filter(([, d]) => d !== 0)
        .map(([lbl, d]) => `<span style="color:${d > 0 ? '#86efac' : '#fca5a5'};font-weight:700">${d > 0 ? '+' : ''}${d} ${lbl}</span>`);
      const trendBadge = !isHere && deltaSpans.length > 0
        ? netScore > 0.5
          ? '<span style="font-size:9px;font-weight:800;padding:1px 5px;border-radius:999px;background:rgba(34,197,94,0.2);border:1px solid rgba(74,222,128,0.55);color:#86efac">▲ UP</span>'
          : netScore < -0.5
          ? '<span style="font-size:9px;font-weight:800;padding:1px 5px;border-radius:999px;background:rgba(239,68,68,0.18);border:1px solid rgba(248,113,113,0.45);color:#fca5a5">▼</span>'
          : ''
        : '';

      const row = document.createElement('div');
      row.className = 'jcs-picker-row';
      row.style.borderColor = `${EQUIP_RARITY_COLOR[ref.rarity]}66`;
      const ownerTag = owner && !isHere ? ` • Em ${HERO_CLASSES[engine.save.heroes[owner.heroId]?.classId ?? HERO_BASE_CLASS[owner.heroId]]?.shortName ?? owner.heroId}` : '';
      row.innerHTML = `
        <div style="display:flex;align-items:center;gap:9px;min-width:0">
          <span class="jcs-slot-ico" style="border-color:${EQUIP_RARITY_COLOR[ref.rarity]}">${escapeHtml(ref.def.icon)}</span>
          <div style="min-width:0">
            <div style="font-size:12px;font-weight:800;color:${EQUIP_RARITY_COLOR[ref.rarity]};display:flex;align-items:center;gap:5px;flex-wrap:wrap">${escapeHtml(ref.def.name)} <span style="font-size:9.5px;color:#9eb0c9">(${KIND_LABELS[ref.def.kind]}${ownerTag})</span>${trendBadge}</div>
            <div style="font-size:10.5px;color:#cbd5e1">${escapeHtml(formatBonusesShort(eff))}</div>
            ${deltaSpans.length > 0 && !isHere ? `<div style="font-size:10px;display:flex;flex-wrap:wrap;gap:6px;margin-top:2px">${deltaSpans.join('')}</div>` : ''}
          </div>
        </div>
      `;
      const actBtn = document.createElement('button');
      actBtn.type = 'button';
      actBtn.className = isHere ? 'juno-btn-glass' : 'juno-btn-gold';
      actBtn.style.cssText = 'padding:5px 12px;font-size:11px;white-space:nowrap';
      actBtn.textContent = isHere ? '✓ Equipado' : 'Equipar';
      actBtn.disabled = isHere;
      actBtn.onclick = () => {
        const res = engine.equipHeroItem(host.heroId, owned.instanceId, slot);
        if (!res.ok) {
          host.cb.onToast?.(res.reason ?? 'Não foi possível equipar.');
          return;
        }
        host.openEquipPickerSlot = null;
        host.cb.onPlaySfx?.('equip');
        host.cb.onDataChanged();
        host.render();
      };
      row.appendChild(actBtn);
      list.appendChild(row);
    }

    if (compatible.length === 0) {
      const empty = document.createElement('div');
      empty.style.cssText = 'font-size:12px;color:#9eb0c9;padding:12px;text-align:center';
      empty.textContent = 'Nenhum item compatível com este slot e classe.';
      list.appendChild(empty);
    }
    modal.appendChild(list);
    backdrop.appendChild(modal);
    return backdrop;
  }
