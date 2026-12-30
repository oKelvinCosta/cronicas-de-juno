import type { TacticalEngine } from '../../core/engine.ts';
import {
  MAX_EQUIPPED_PASSIVES,
  MAX_EQUIPPED_SKILLS,
  MAX_SKILL_LEVEL,
} from '../../core/progression.ts';
import type { DerivedHeroStats, HeroProgress } from '../../core/types.ts';
import {
  DEMO_EVOLUTION_LEVEL,
  RECOMMENDED_EVOLUTION_LEVEL,
  getClassChoicesForHero,
  type HeroClassDef,
} from '../../data/classes.ts';
import { SKILLS } from '../../data/skills.ts';
import { escapeHtml } from '../sharedStyles.ts';
import { SkillTilePreviewWidget } from '../skillTilePreview.ts';
import {
  ELEMENT_META,
  computeEstimatedDamage,
  computeEstimatedHeal,
  describeScaleMode,
  type SheetHost,
} from './sheetHelpers.ts';

export function buildSkillsTreeDrawer(
  host: SheetHost,
    engine: TacticalEngine,
    prog: HeroProgress,
    curCls: HeroClassDef,
    derived: DerivedHeroStats
  ): HTMLElement {
    const wrap = document.createElement('div');
    wrap.className = 'jcs-skills-wrap';

    const { baseClass, baseSkills, evoSkills, ultimateId, allSelectable } = host.getClassSkillLists(host.heroId, prog);
    if (!host.selectedSkillId || !allSelectable.includes(host.selectedSkillId)) {
      host.selectedSkillId = allSelectable[0] ?? null;
    }

    // Passo 1 — Loadout strip (non-sticky so it NEVER covers skills while scrolling!)
    const loBar = document.createElement('section');
    loBar.className = 'jcs-card jcs-loadout-bar';
    const equipped = prog.equippedSkills ?? [];
    const passiveCount = equipped.filter((sid) => SKILLS[sid]?.isPassive).length;
    const hasSpentSkillPts = Object.values(prog.skills ?? {}).some((lvl) => (lvl ?? 0) > 0);
    const canEvo = engine.canEvolve(host.heroId);

    const loTop = document.createElement('div');
    loTop.className = 'jcs-lo-top';
    const titleWrap = document.createElement('div');
    titleWrap.className = 'jcs-lo-title-wrap';
    titleWrap.innerHTML = `
      <span class="jcs-lo-title"><span class="jcs-step-num">1</span> SLOTS EQUIPADOS <strong>${equipped.length}/${MAX_EQUIPPED_SKILLS}</strong> · Passivas ${passiveCount}/${MAX_EQUIPPED_PASSIVES}</span>
      <span class="jcs-lo-guide">${prog.skillPoints > 0 ? 'Você tem pontos livres! Selecione uma skill abaixo para aprender ou subir de nível.' : 'Toque em um slot para inspecionar ou no × para remover.'}</span>
    `;

    const loRight = document.createElement('div');
    loRight.className = 'jcs-lo-right';
    const spBadge = document.createElement('div');
    spBadge.className = `jcs-ro-pts ${prog.skillPoints > 0 ? 'has-pts' : ''}`;
    spBadge.innerHTML = `✦ ${prog.skillPoints} ${prog.skillPoints === 1 ? 'Ponto Livre' : 'Pontos Livres'}${prog.skillPoints > 0 ? ` <span class="jcs-red-badge">${prog.skillPoints}</span>` : ''}`;

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'juno-btn-glass jcs-reset-skills-btn';
    resetBtn.textContent = '↺ Resetar Skills';
    resetBtn.disabled = !hasSpentSkillPts;
    resetBtn.title = hasSpentSkillPts ? 'Devolve todos os pontos de skill para redistribuir' : 'Nenhum ponto gasto para resetar';
    resetBtn.onclick = () => {
      if (!engine.resetHeroSkills(host.heroId)) return;
      host.cb.onPlaySfx?.('undo');
      host.cb.onToast?.('Pontos de skill resetados!');
      host.cb.onDataChanged();
      host.render();
    };
    loRight.append(spBadge, resetBtn);
    loTop.append(titleWrap, loRight);

    const slotsWrap = document.createElement('div');
    slotsWrap.className = 'jcs-loadout-slots';

    for (let i = 0; i < MAX_EQUIPPED_SKILLS; i++) {
      const sid = equipped[i];
      const def = sid ? (engine.getSkillDef(sid) ?? SKILLS[sid]) : null;
      const isSelected = Boolean(def && host.selectedSkillId === sid);
      const slot = document.createElement('div');
      slot.className = `jcs-lo-slot ${def ? (def.isPassive ? 'passive' : 'filled') : 'empty'} ${isSelected ? 'selected' : ''}`;
      if (def) {
        slot.innerHTML = `
          <button type="button" class="jcs-lo-select" title="Inspecionar ${escapeHtml(def.name)}">
            <span class="jcs-lo-idx">SLOT ${i + 1}${def.isPassive ? ' · PAS' : ''}</span>
            <span class="jcs-lo-main">${escapeHtml(def.icon)} ${escapeHtml(def.name)}</span>
          </button>
          <button type="button" class="jcs-lo-rm" title="Desequipar" aria-label="Desequipar ${escapeHtml(def.name)}">×</button>
        `;
        slot.querySelector<HTMLButtonElement>('.jcs-lo-select')!.onclick = () => {
          host.cb.onPlaySfx?.('click');
          host.selectedSkillId = sid;
          host.render();
        };
        slot.querySelector<HTMLButtonElement>('.jcs-lo-rm')!.onclick = (ev) => {
          ev.stopPropagation();
          engine.unequipHeroSkill(host.heroId, sid);
          host.cb.onPlaySfx?.('undo');
          host.cb.onDataChanged();
          host.render();
        };
      } else {
        slot.innerHTML = `
          <span class="jcs-lo-idx">SLOT ${i + 1}</span>
          <span class="jcs-lo-main">+ Vazio</span>
        `;
      }
      slotsWrap.appendChild(slot);
    }

    loBar.append(loTop, slotsWrap);
    wrap.appendChild(loBar);

    // 2-Column Didactic Grid (Step 2: Árvore de Skills | Step 3: Detalhes & Ações)
    const grid = document.createElement('div');
    grid.className = 'jcs-skills-grid';

    // Left/Main Skill Tree Canvas with compact horizontal tier pills
    const tree = document.createElement('section');
    tree.className = 'jcs-card jcs-tree-canvas';

    const treeHead = document.createElement('div');
    treeHead.className = 'jcs-tree-head';
    treeHead.innerHTML = `<span class="jcs-lo-title"><span class="jcs-step-num">2</span> ÁRVORE DE HABILIDADES</span>`;

    const rail = document.createElement('div');
    rail.className = 'jcs-tier-rail';
    const t1 = document.createElement('button');
    t1.type = 'button';
    t1.className = `jcs-tier-btn ${curCls.tier === 1 ? 'active' : ''}`;
    t1.innerHTML = `<strong>1ª</strong><span>${escapeHtml(baseClass.shortName)}</span>`;
    t1.onclick = () => {
      if (baseSkills[0]) {
        host.selectedSkillId = baseSkills[0];
        host.render();
      }
    };
    const t2 = document.createElement('button');
    t2.type = 'button';
    t2.className = `jcs-tier-btn ${curCls.tier === 2 ? 'active' : canEvo ? 'ready' : ''}`;
    t2.innerHTML = `<strong>2ª</strong><span>${curCls.tier === 2 ? escapeHtml(curCls.shortName) : canEvo ? 'Evoluir!' : `Nv ${DEMO_EVOLUTION_LEVEL}`}</span>`;
    t2.onclick = () => {
      if (curCls.tier === 2 && evoSkills[0]) {
        host.selectedSkillId = evoSkills[0];
        host.render();
      } else {
        host.evoModalOpen = true;
        host.render();
      }
    };
    const t3 = document.createElement('div');
    t3.className = 'jcs-tier-btn locked';
    t3.innerHTML = `<strong>3ª</strong><span>Em breve 🔒</span>`;
    rail.append(t1, t2, t3);
    treeHead.appendChild(rail);
    tree.appendChild(treeHead);

    const makeNode = (sid: string, isUlt = false): HTMLElement | null => {
      const def = engine.getSkillDef(sid) ?? SKILLS[sid];
      if (!def) return null;
      const lvl = isUlt ? (curCls.tier >= 2 ? 1 : 0) : (prog.skills[sid] ?? 0);
      const eqIdx = isUlt ? -1 : equipped.indexOf(sid);
      const isEq = eqIdx >= 0;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `jcs-node ${host.selectedSkillId === sid ? 'selected' : ''} ${lvl === 0 ? 'locked' : ''} ${isUlt ? 'ult' : ''}`;
      const elMeta = ELEMENT_META[def.element] ?? ELEMENT_META.physical;
      const pills: string[] = [];
      if (isUlt) pills.push(`<span class="jcs-pill ult">Suprema</span>`);
      else if (def.isPassive) pills.push(`<span class="jcs-pill pas">Passiva</span>`);
      else pills.push(`<span class="jcs-pill">Ativa</span>`);
      pills.push(`<span class="jcs-pill lvl">${isUlt ? '100% Fúria' : `Lv ${lvl}/${MAX_SKILL_LEVEL}`}</span>`);
      if (isEq) pills.push(`<span class="jcs-pill eq">✓ Slot ${eqIdx + 1}</span>`);

      btn.innerHTML = `
        <span class="jcs-node-ico" style="border-color:${isEq ? '#4ade80' : elMeta.color}">${escapeHtml(def.icon)}</span>
        <span class="jcs-node-meta">
          <div class="jcs-node-name">${escapeHtml(def.name)}</div>
          <div class="jcs-node-sub">${pills.join('')}</div>
        </span>
      `;
      btn.onclick = () => {
        host.cb.onPlaySfx?.('click');
        host.selectedSkillId = sid;
        host.render();
      };
      host.registerTooltip(btn, () => ({
        skill: def,
        level: lvl,
        equipped: isEq,
      }));
      return btn;
    };

    // Tier 1 Row (EXACT 2 base skills)
    const r1 = document.createElement('div');
    r1.className = 'jcs-tree-row';
    r1.innerHTML = `<div class="jcs-tree-lbl">1ª Classe • ${escapeHtml(baseClass.name)} (2 Skills Base)</div>`;
    const r1Nodes = document.createElement('div');
    r1Nodes.className = 'jcs-node-row';
    for (const sid of baseSkills) {
      const n = makeNode(sid);
      if (n) r1Nodes.appendChild(n);
    }
    r1.appendChild(r1Nodes);
    tree.appendChild(r1);

    const conn1 = document.createElement('div');
    conn1.className = 'jcs-connector';
    conn1.textContent = '▼   ▼';
    tree.appendChild(conn1);

    // Tier 2 Row (4 evolution skills or unlock banner)
    const r2 = document.createElement('div');
    r2.className = 'jcs-tree-row';
    if (curCls.tier === 2) {
      r2.innerHTML = `<div class="jcs-tree-lbl">2ª Classe • ${escapeHtml(curCls.name)} (4 Skills)</div>`;
      const r2Nodes = document.createElement('div');
      r2Nodes.className = 'jcs-node-row';
      for (const sid of evoSkills) {
        const n = makeNode(sid);
        if (n) r2Nodes.appendChild(n);
      }
      r2.appendChild(r2Nodes);
      tree.appendChild(r2);

      if (ultimateId) {
        const conn2 = document.createElement('div');
        conn2.className = 'jcs-connector';
        conn2.textContent = '▼';
        tree.appendChild(conn2);

        const ru = document.createElement('div');
        ru.className = 'jcs-tree-row';
        ru.innerHTML = `<div class="jcs-tree-lbl">Arte Suprema (100% Fúria)</div>`;
        const un = makeNode(ultimateId, true);
        if (un) ru.appendChild(un);
        tree.appendChild(ru);
      }
    } else {
      r2.innerHTML = `<div class="jcs-tree-lbl">2ª Classe • Evoluções (Requer Nvl ${DEMO_EVOLUTION_LEVEL})</div>`;
      const evoPrompt = document.createElement('div');
      evoPrompt.className = 'jcs-card jcs-evo-prompt';
      const [c1, c2] = getClassChoicesForHero(host.heroId);
      evoPrompt.innerHTML = `
        <div style="font-size:11.5px;color:#dce6f5;min-width:0">
          <strong style="color:#fae3a2">${escapeHtml(c1.shortName)}</strong> ou <strong style="color:#fae3a2">${escapeHtml(c2.shortName)}</strong>
          <div style="font-size:10.5px;color:#9eb0c9;margin-top:2px">+4 novas skills + Arte Suprema (recomendado Nv ${RECOMMENDED_EVOLUTION_LEVEL}; demo libera no Nv ${DEMO_EVOLUTION_LEVEL}).</div>
        </div>
      `;
      const eb = document.createElement('button');
      eb.type = 'button';
      eb.className = canEvo ? 'juno-btn-gold' : 'juno-btn-glass';
      eb.style.cssText = 'padding:7px 12px;font-size:11px;white-space:nowrap;flex-shrink:0';
      eb.textContent = canEvo ? '✦ Evoluir!' : `🔒 Nv ${prog.level}/${DEMO_EVOLUTION_LEVEL}`;
      eb.onclick = () => {
        host.evoModalOpen = true;
        host.render();
      };
      evoPrompt.appendChild(eb);
      r2.appendChild(evoPrompt);
      tree.appendChild(r2);
    }

    const r3 = document.createElement('div');
    r3.className = 'jcs-tree-row';
    r3.innerHTML = `<div class="jcs-tree-lbl" style="opacity:0.5">3ª Classe • Em Breve 🔒</div>`;
    tree.appendChild(r3);
    grid.appendChild(tree);

    // Passo 3 — Right Dedicated Skill Inspector
    const insp = document.createElement('section');
    insp.className = 'jcs-card jcs-inspector';
    const inspStep = document.createElement('div');
    inspStep.className = 'jcs-lo-title';
    inspStep.innerHTML = `<span class="jcs-step-num">3</span> DETALHES &amp; AÇÕES`;
    insp.appendChild(inspStep);

    const selDef = host.selectedSkillId ? (engine.getSkillDef(host.selectedSkillId) ?? SKILLS[host.selectedSkillId]) : null;
    if (selDef) {
      const isUlt = Boolean(selDef.isUltimate);
      const curLvl = isUlt ? (curCls.tier >= 2 ? 1 : 0) : (prog.skills[selDef.id] ?? 0);
      const previewLvl = Math.max(1, curLvl) as 1 | 2 | 3;
      const spec = selDef.levels[previewLvl - 1];
      const isEq = !isUlt && equipped.includes(selDef.id);
      const scaleInfo = describeScaleMode(selDef);
      const estDmg = computeEstimatedDamage(derived, selDef, spec);
      const estHeal = computeEstimatedHeal(derived, spec);
      const elMeta = ELEMENT_META[selDef.element] ?? ELEMENT_META.physical;

      const head = document.createElement('div');
      head.className = 'jcs-insp-head';
      head.innerHTML = `
        <div class="jcs-insp-ico" style="border-color:${elMeta.color}">${escapeHtml(selDef.icon)}</div>
        <div style="min-width:0;flex:1">
          <div class="jcs-insp-name">${escapeHtml(selDef.name)}</div>
          <div class="jcs-node-sub">
            <span class="jcs-pill">${isUlt ? 'Suprema' : selDef.isPassive ? 'Passiva' : `${spec.pa} PA`}</span>
            <span class="jcs-pill" style="color:${elMeta.color}">${elMeta.label}</span>
            <span class="jcs-pill lvl">${isUlt ? '100% Fúria' : `Lv ${curLvl}/${MAX_SKILL_LEVEL}`}</span>
          </div>
        </div>
      `;
      insp.appendChild(head);

      if (!isUlt) {
        const acts = document.createElement('div');
        acts.className = 'jcs-insp-actions';

        const upBtn = document.createElement('button');
        upBtn.type = 'button';
        upBtn.className = 'juno-btn-gold';
        upBtn.textContent = curLvl >= MAX_SKILL_LEVEL ? '✓ Nível Máx' : curLvl === 0 ? '+ Aprender (1 pt)' : `+ Subir Lv ${curLvl + 1}`;
        upBtn.disabled = prog.skillPoints <= 0 || curLvl >= MAX_SKILL_LEVEL;
        upBtn.onclick = () => {
          if (engine.upgradeSkill(host.heroId, selDef.id)) {
            host.cb.onPlaySfx?.('levelup');
            host.cb.onDataChanged();
            host.render();
          }
        };

        const eqBtn = document.createElement('button');
        eqBtn.type = 'button';
        eqBtn.className = 'juno-btn-glass';
        eqBtn.textContent = isEq ? 'Desequipar' : 'Equipar';
        eqBtn.disabled = curLvl === 0;
        eqBtn.onclick = () => {
          if (isEq) {
            engine.unequipHeroSkill(host.heroId, selDef.id);
            host.cb.onPlaySfx?.('undo');
          } else {
            const res = engine.equipHeroSkill(host.heroId, selDef.id);
            if (!res.ok && res.reason) {
              host.cb.onToast?.(res.reason);
              return;
            }
            host.cb.onPlaySfx?.('equip');
          }
          host.cb.onDataChanged();
          host.render();
        };
        acts.append(upBtn, eqBtn);
        insp.appendChild(acts);
      }

      // Explicit Scaling & Crit card
      const hitCount = Math.max(1, spec.hits ?? 1);
      const estDmgLabel =
        estDmg === null
          ? null
          : hitCount > 1
          ? `~${estDmg}×${hitCount} (~${estDmg * hitCount})`
          : `~${estDmg}`;
      const scaleCard = document.createElement('div');
      scaleCard.className = 'jcs-scale-card';
      scaleCard.innerHTML = `
        <div class="jcs-scale-row"><span>Escala com:</span><strong>${scaleInfo.label}</strong></div>
        <div class="jcs-scale-row" style="font-size:9.8px;color:#9eb0c9"><span>Fórmula:</span><span>${scaleInfo.formula}</span></div>
        ${estDmgLabel !== null ? `<div class="jcs-scale-row"><span>Dano estimado (base):</span><strong style="color:#fca5a5">${estDmgLabel}</strong></div>` : ''}
        ${estHeal !== null ? `<div class="jcs-scale-row"><span>Cura estimada (MATK):</span><strong style="color:#86efac">+${estHeal} HP</strong></div>` : ''}
        <div class="jcs-scale-row"><span>Crítico via SOR:</span><strong style="color:${estDmg !== null ? '#fde047' : '#94a3b8'}">${estDmg !== null ? `${derived.critPct}% (1.5×${hitCount > 1 ? ' por hit' : ' dano'})` : 'Não aplicável'}</strong></div>
        ${spec.cancelsCasts ? `<div class="jcs-scale-row"><span>Efeito tático:</span><strong style="color:#fbbf24">⚡ Interrompe conjuração</strong></div>` : ''}
        ${spec.summonUnit === 'earth-drake' ? `<div class="jcs-scale-row"><span>Efeito tático:</span><strong style="color:#86efac">🐉 Invoca Draco Terrestre (cobertura)</strong></div>` : ''}
        ${spec.transformsTo === 'draco' ? `<div class="jcs-scale-row"><span>Efeito tático:</span><strong style="color:#fca5a5">🪽 Voo • Imune ao abismo</strong></div>` : ''}
      `;
      insp.appendChild(scaleCard);

      const desc = document.createElement('p');
      desc.className = 'jcs-insp-desc';
      desc.textContent = selDef.desc;
      insp.appendChild(desc);

      const lvls = document.createElement('div');
      lvls.className = 'jcs-insp-lvls';
      const maxShown = isUlt ? 1 : 3;
      for (let i = 0; i < maxShown; i++) {
        const row = document.createElement('div');
        row.className = `jcs-insp-lvl ${previewLvl === i + 1 ? 'cur' : ''}`;
        row.innerHTML = `<span>Lv ${i + 1}</span><span>${escapeHtml(selDef.levels[i].summary)}</span>`;
        lvls.appendChild(row);
      }
      insp.appendChild(lvls);

      // Embedded 5x5 Isometric Preview Widget
      const previewMount = document.createElement('div');
      previewMount.className = 'jcs-preview-mount';
      insp.appendChild(previewMount);
      requestAnimationFrame(() => {
        if (!previewMount.isConnected) return;
        host.previewWidget = new SkillTilePreviewWidget(previewMount);
        host.previewWidget.setSkill(selDef, previewLvl, curCls.sprite);
      });
    }
    grid.appendChild(insp);

    wrap.appendChild(grid);
    return wrap;
  }
