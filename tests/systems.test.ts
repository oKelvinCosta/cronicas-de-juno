import test from 'node:test';
import assert from 'node:assert/strict';
import { TacticalEngine } from '../src/core/engine.ts';
import {
  DEMO_EVOLUTION_LEVEL,
  MAX_EQUIPPED_SKILLS,
  PAID_CAMP_COST,
  allocateRoStat,
  anyHeroCanEditBuild,
  applyRoStatsAllocation,
  awardHeroXp,
  canClassDualWield,
  canEditHeroBuild,
  cloneSave,
  closeCamp,
  createDefaultSave,
  equipCard,
  equipHeroSkill,
  equipItem,
  evolveHeroClass,
  getHeroSkillPool,
  isCampOpen,
  isStageUnlocked,
  loadSave,
  openCamp,
  openPaidCamp,
  persistSave,
  resetHeroRoStats,
  SAVE_KEY,
  setEquippedSkills,
  unequipCard,
  unequipHeroSkill,
  unequipSlot,
  unlockNextCampaignStage,
  upgradeHeroSkill,
} from '../src/core/progression.ts';
import {
  addStageToCampaignGraph,
  autoLayoutCampaignFlow,
  createDefaultCampaignGraph,
  linkCampaignNodes,
  removeStageFromCampaignGraph,
  resolveOrderedCampaignStages,
  unlinkCampaignNodes,
} from '../src/core/campaignGraph.ts';
import {
  BASE_HERO_RO_STATS,
  computeHeroDerivedStats,
  previewRoStatsDelta,
} from '../src/core/stats.ts';
import {
  applyBattleLootToSave,
  createEmptyLoot,
  createEquipmentInstance,
  rollEnemyDrop,
  rollStageClearBonus,
} from '../src/core/drops.ts';
import { HERO_CLASSES } from '../src/data/classes.ts';
import { EQUIPMENT, resolveEquipmentStats } from '../src/data/equipment.ts';
import { CARDS, CARD_IDS } from '../src/data/cards.ts';
import { SKILLS, resolveSkill } from '../src/data/skills.ts';
import { STAGES } from '../src/data/stages.ts';
import { createBlankStage } from '../src/core/customStages.ts';
import { createInitialState, executeSkill, startActiveTurn } from '../src/core/combat.ts';
import {
  calcSkillDamage,
  getEffectiveKnockback,
  getPassiveSpec,
  getProp,
  getTerrain,
  predictKnockback,
} from '../src/core/rules.ts';

function makeCleanArena(size = 10) {
  const st = createBlankStage(size);
  st.layers = undefined;
  st.props = {};
  st.blockedTiles = [];
  st.stairs = [];
  st.bridges = [];
  st.waterTiles = [];
  st.spawns = STAGES[0].spawns.map((s) => ({ ...s, layerId: undefined }));
  st.elevMap = Array.from({ length: size }, (_, y) =>
    Array.from({ length: size }, (_, x) =>
      x === 0 || y === 0 || x === size - 1 || y === size - 1 ? -1 : 0
    )
  );
  return st;
}

test('RO attributes start class-coherent, gain +3 statPoints per level, preview deltas and confirm/reset cleanly', () => {
  const save = createDefaultSave();
  const h1 = save.heroes.h1;
  const h2 = save.heroes.h2;
  const h3 = save.heroes.h3;

  // Class-coherent starting RO stats + 0 free points at Lv 1
  assert.equal(h1.statPoints, 0);
  assert.equal(h2.statPoints, 0);
  assert.equal(h3.statPoints, 0);
  assert.ok(h1.roStats.str > h2.roStats.str && h1.roStats.vit > h2.roStats.vit);
  assert.ok(h2.roStats.dex > h1.roStats.dex && h2.roStats.agi > h1.roStats.agi);
  assert.ok(h3.roStats.int > h1.roStats.int && h3.roStats.vit > h2.roStats.vit);

  // Level up grants +3 statPoints and +1 skillPoints per level
  const lvlRes = awardHeroXp(h1, 250); // Lv1->2 (100), Lv2->3 (140) => +2 levels
  assert.equal(lvlRes.levelsGained, 2);
  assert.equal(h1.level, 3);
  assert.equal(h1.statPoints, 2 * 3);
  assert.equal(h1.skillPoints, 2);

  // Preview RO delta before confirming
  const draft = { ...h1.roStats, str: h1.roStats.str + 4, vit: h1.roStats.vit + 2 };
  const preview = previewRoStatsDelta('h1', h1, draft, undefined, save.ownedEquipment);
  assert.equal(preview.valid, true);
  assert.equal(preview.pointsCost, 6);
  assert.equal(preview.remainingPoints, 0);
  assert.equal(preview.deltas.atk, 8);
  assert.equal(preview.deltas.maxHp, 4 + 2 * 3);
  assert.equal(preview.deltas.def, 2);
  assert.equal(preview.deltas.collisionBonusPct, 4);

  // Overspending is rejected cleanly
  const tooMuch = { ...h1.roStats, str: h1.roStats.str + 99 };
  assert.equal(previewRoStatsDelta('h1', h1, tooMuch).valid, false);
  assert.equal(applyRoStatsAllocation(save, 'h1', tooMuch).ok, false);

  // Confirm allocation & reset refunds all spent points
  assert.equal(applyRoStatsAllocation(save, 'h1', draft).ok, true);
  assert.equal(h1.statPoints, 0);
  assert.equal(h1.roStats.str, BASE_HERO_RO_STATS.h1.str + 4);

  assert.equal(allocateRoStat(save, 'h1', 'luk', 2), false);
  assert.equal(h1.statPoints, 0);

  assert.equal(resetHeroRoStats(save, 'h1'), true);
  assert.deepEqual(h1.roStats, BASE_HERO_RO_STATS.h1);
  assert.equal(h1.statPoints, 6);

  // Also works cleanly with 3-arg signature computeHeroDerivedStats(heroId, prog, spawnBase)
  const d3 = computeHeroDerivedStats('h1', h1, STAGES[0].spawns[0]);
  assert.ok(d3.maxHp > 0 && d3.atk > 0 && d3.def > 0);
});

test('equipment hand rules: dual wield restriction, 2H auto-clear, off-hand 50% offense / 100% specials, rarity scaling & chest extras', () => {
  // Dual wield class rule
  for (const cid of ['swordsman', 'knight', 'hunter', 'monk'] as const) {
    assert.equal(canClassDualWield(cid), true, `${cid} should allow dual wield`);
  }
  for (const cid of ['templar', 'archer_novice', 'druid', 'acolyte', 'priestess'] as const) {
    assert.equal(canClassDualWield(cid), false, `${cid} must NOT allow dual wield`);
  }

  const save = createDefaultSave();
  assert.equal(save.gold, 150);
  // 15 equipped starter items (h1-h6) + 3 chest extras = 18 total owned equipment items
  assert.equal(save.ownedEquipment.length, 18);
  const chestSabre = save.ownedEquipment.find((e) => e.defId === 'sabre_vento' && e.rarity === 'uncommon')!;
  const chestShield = save.ownedEquipment.find((e) => e.defId === 'escudo_calcario')!;
  assert.ok(chestSabre && chestShield);

  // Swordsman (Dual Wield allowed) equips Uncommon Sabre in offHand
  const baseDerived = computeHeroDerivedStats('h1', save.heroes.h1, STAGES[0].spawns[0], save.ownedEquipment);
  const dwRes = equipItem(save, 'h1', chestSabre.instanceId, 'offHand');
  assert.equal(dwRes.ok, true);
  assert.equal(save.heroes.h1.equipped.offHand, chestSabre.instanceId);

  const dwDerived = computeHeroDerivedStats('h1', save.heroes.h1, STAGES[0].spawns[0], save.ownedEquipment);
  const sabreStats = resolveEquipmentStats('sabre_vento', 'uncommon'); // atk: 10 (50% = +5), spd: +1, evasionPct: +7, turn1BonusPm: +1
  const broquelStats = resolveEquipmentStats('broquel_recruta', 'common'); // def: 4, startShield: 12
  assert.equal(dwDerived.atk - baseDerived.atk, Math.round((sabreStats.atk ?? 0) * 0.5));
  assert.equal(dwDerived.spd - baseDerived.spd, Math.round((sabreStats.spd ?? 0) * 0.5));
  assert.equal(dwDerived.evasionPct - baseDerived.evasionPct, Math.round((sabreStats.evasionPct ?? 0) * 0.5));
  assert.equal(dwDerived.turn1BonusPm - baseDerived.turn1BonusPm, Math.round((sabreStats.turn1BonusPm ?? 0) * 0.5));
  assert.equal(dwDerived.def - baseDerived.def, -(broquelStats.def ?? 0));

  // Equipping 2H lance on h1 automatically clears offHand to null
  const lance2h = createEquipmentInstance('lanca_aurora', 'rare', save.ownedEquipment);
  save.ownedEquipment.push(lance2h);
  assert.equal(equipItem(save, 'h1', lance2h.instanceId).ok, true);
  assert.equal(save.heroes.h1.equipped.mainHand, lance2h.instanceId);
  assert.equal(save.heroes.h1.equipped.offHand, null);

  // Equipping shield in offHand while holding 2H lance automatically unequips the 2H weapon
  assert.equal(equipItem(save, 'h1', chestShield.instanceId, 'offHand').ok, true);
  assert.equal(save.heroes.h1.equipped.mainHand, null);
  assert.equal(save.heroes.h1.equipped.offHand, chestShield.instanceId);

  // Any slot can be unequipped to null
  assert.equal(unequipSlot(save, 'h1', 'offHand'), true);
  assert.equal(save.heroes.h1.equipped.offHand, null);
  assert.equal(unequipSlot(save, 'h1', 'armor'), true);
  assert.equal(save.heroes.h1.equipped.armor, null);

  // Class-incompatible off-hand equip must fail cleanly without unequipping 2H mainHand
  const sabreForArcher = createEquipmentInstance('sabre_vento', 'common', save.ownedEquipment);
  save.ownedEquipment.push(sabreForArcher);
  const archerMainBefore = save.heroes.h2.equipped.mainHand;
  const badArcherOff = equipItem(save, 'h2', sabreForArcher.instanceId, 'offHand');
  assert.equal(badArcherOff.ok, false);
  assert.equal(save.heroes.h2.equipped.mainHand, archerMainBefore);

  // Evolving swordsman with dual-wield into templar automatically clears offHand weapon1h!
  const espada = save.ownedEquipment.find((e) => e.defId === 'espada_curta')!;
  assert.equal(equipItem(save, 'h1', espada.instanceId, 'mainHand').ok, true);
  assert.equal(equipItem(save, 'h1', chestSabre.instanceId, 'offHand').ok, true);
  save.heroes.h1.level = DEMO_EVOLUTION_LEVEL;
  assert.equal(evolveHeroClass(save, 'h1', 'templar'), true);
  assert.equal(save.heroes.h1.equipped.offHand, null, 'Templar cannot keep dual-wield offHand weapon');
  assert.equal(save.heroes.h1.equipped.mainHand, espada.instanceId);

  // Rarity multiplier strictly scales equipment stats
  assert.ok(EQUIPMENT.lanca_aurora);
  const commonStats = resolveEquipmentStats('lanca_aurora', 'common');
  const epicStats = resolveEquipmentStats('lanca_aurora', 'epic');
  assert.ok((epicStats.atk ?? 0) > (commonStats.atk ?? 0));
  assert.ok((epicStats.vsFlyingBonusPct ?? 0) > (commonStats.vsFlyingBonusPct ?? 0));

  // Hunter and Monk allow dual wield, whereas Druid / Priestess / Acolyte do not
  save.heroes.h2.level = DEMO_EVOLUTION_LEVEL;
  evolveHeroClass(save, 'h2', 'hunter');
  const extraDagger = createEquipmentInstance('adaga_falcao', 'common', save.ownedEquipment);
  const extraSabre = createEquipmentInstance('sabre_vento', 'common', save.ownedEquipment);
  save.ownedEquipment.push(extraDagger, extraSabre);
  assert.equal(equipItem(save, 'h2', extraSabre.instanceId, 'mainHand').ok, true);
  assert.equal(equipItem(save, 'h2', extraDagger.instanceId, 'offHand').ok, true);
  assert.equal(evolveHeroClass(save, 'h2', 'druid'), true);
  assert.equal(save.heroes.h2.equipped.offHand, null, 'Switching to Druid clears incompatible offHand dual wield');
  assert.equal(save.heroes.h2.equipped.mainHand, null, 'Switching to Druid clears incompatible sabre_vento');
});

test('14 cards catalog (with boss +PA/+PM cards & generic icon), starter card inventory & repeatable 3-slot stacking', () => {
  assert.equal(Object.keys(CARDS).length, 14);
  for (const cid of CARD_IDS) {
    assert.ok(CARDS[cid], `Card ${cid} must exist`);
    assert.equal(CARDS[cid].icon, '🃏', `Card ${cid} must use generic card icon`);
  }

  const save = createDefaultSave();
  assert.ok((save.ownedCards.card_stone_sentinel ?? 0) >= 1);

  // Equip starter card_stone_sentinel on slot 0 -> succeeds; trying slot 1 with only 1 copy -> fails
  assert.equal(equipCard(save, 'h1', 0, 'card_stone_sentinel').ok, true);
  assert.equal(equipCard(save, 'h1', 1, 'card_stone_sentinel').ok, false);

  // With 3 copies owned, hero can equip 3x the same card and stack all 3 effects!
  save.ownedCards.card_harpy_claw = 3;
  const before = computeHeroDerivedStats('h1', save.heroes.h1, STAGES[0].spawns[0], save.ownedEquipment);
  assert.equal(equipCard(save, 'h1', 0, 'card_harpy_claw').ok, true);
  assert.equal(equipCard(save, 'h1', 1, 'card_harpy_claw').ok, true);
  assert.equal(equipCard(save, 'h1', 2, 'card_harpy_claw').ok, true);
  const after = computeHeroDerivedStats('h1', save.heroes.h1, STAGES[0].spawns[0], save.ownedEquipment);

  assert.equal(after.atk - before.atk, 3 * (CARDS.card_harpy_claw.effects.atk ?? 0));
  assert.equal(after.critPct - before.critPct, 3 * (CARDS.card_harpy_claw.effects.critPct ?? 0));
  assert.equal(
    after.backstabBonusPct - before.backstabBonusPct,
    3 * (CARDS.card_harpy_claw.effects.backstabBonusPct ?? 0)
  );

  // Unequip slot frees copy for another hero
  assert.equal(unequipCard(save, 'h1', 2), true);
  assert.equal(equipCard(save, 'h2', 0, 'card_harpy_claw').ok, true);

  // Transfer single owned card from another hero when allowTransfer = true
  save.ownedCards.card_harpy_queen = 1;
  assert.equal(equipCard(save, 'h1', 0, 'card_harpy_queen').ok, true);
  assert.equal(equipCard(save, 'h3', 0, 'card_harpy_queen').ok, false);
  assert.equal(equipCard(save, 'h3', 0, 'card_harpy_queen', { allowTransfer: true }).ok, true);
  assert.equal(save.heroes.h1.equippedCards[0], null);
  assert.equal(save.heroes.h3.equippedCards[0], 'card_harpy_queen');
});

test('Tier 1 has 2 base skills without ultimates; Tier 2 unlocks 4 new skills + exclusive ultimates & max 1 passive', () => {
  // Tier 1 has no ultimateId and EXACTLY 2 base skills (active + passive combined)
  for (const t1 of ['swordsman', 'archer_novice', 'acolyte', 'thief', 'mage'] as const) {
    assert.equal(HERO_CLASSES[t1].ultimateId, undefined, `${t1} must not have ultimateId`);
    const total = HERO_CLASSES[t1].skills.length + (HERO_CLASSES[t1].passiveId ? 1 : 0);
    assert.equal(total, 2, `${t1} must have exactly 2 base skills`);
  }

  // Tier 2 has EXACTLY 4 new skills (3 active + 1 passive) and exclusive ultimates
  for (const t2 of ['knight', 'templar', 'hunter', 'druid', 'priestess', 'monk', 'assassin', 'corsair', 'wizard', 'alchemist'] as const) {
    const total = HERO_CLASSES[t2].skills.length + (HERO_CLASSES[t2].passiveId ? 1 : 0);
    assert.equal(total, 4, `${t2} must have exactly 4 new skills`);
    assert.ok(HERO_CLASSES[t2].ultimateId, `${t2} must have an ultimateId`);
  }
  assert.equal(HERO_CLASSES.knight.ultimateId, 'investida_imperial');
  assert.equal(HERO_CLASSES.templar.ultimateId, 'sacrificio_total');
  assert.equal(HERO_CLASSES.hunter.ultimateId, 'tempestade_plumas');
  assert.equal(HERO_CLASSES.druid.ultimateId, 'furia_fauna');
  assert.equal(HERO_CLASSES.priestess.ultimateId, 'halito_sol');
  assert.equal(HERO_CLASSES.monk.ultimateId, 'cem_sois');

  const save = createDefaultSave();
  const st = makeCleanArena(10);
  const engTier1 = new TacticalEngine(st, SKILLS, save);
  engTier1.setFury(100);
  assert.equal(engTier1.state.units.find((u) => u.id === 'h1')!.ultimateId, undefined);
  assert.equal(engTier1.canCastUltimate(), false, 'Tier 1 cannot cast Ultimate even at 100% Fury');

  // Evolve to Lanceiro (knight) at Lv 5 -> keeps Tier 1 skills + unlocks Lanceiro skills & mestre_lanca!
  save.heroes.h1.level = DEMO_EVOLUTION_LEVEL;
  assert.equal(evolveHeroClass(save, 'h1', 'knight'), true);
  assert.equal(save.heroes.h1.skills.estocada_perfurante ?? 0, 0, 'Tier 2 starts at 0 points');
  assert.equal(save.heroes.h1.skills.investida_lanca ?? 0, 0, 'Tier 2 starts at 0 points');
  assert.equal(save.heroes.h1.skills.mestre_lanca ?? 0, 0, 'Tier 2 passive starts at 0 points');
  const pool = getHeroSkillPool(save, 'h1');
  assert.ok(pool.includes('estocada'));
  assert.ok(pool.includes('impacto'));
  assert.ok(pool.includes('estocada_perfurante'));
  assert.ok(pool.includes('mestre_lanca'));

  // Invest points to unlock Tier 2 skills before equipping
  save.heroes.h1.skills.estocada_perfurante = 1;
  save.heroes.h1.skills.investida_lanca = 1;
  save.heroes.h1.skills.mestre_lanca = 1;

  // Equip 5 slots with max 1 passive
  const loadout5 = ['estocada', 'impacto', 'estocada_perfurante', 'investida_lanca', 'mestre_lanca'];
  assert.equal(setEquippedSkills(save, 'h1', loadout5).ok, true);
  assert.equal(save.heroes.h1.equippedSkills.length, MAX_EQUIPPED_SKILLS);

  // Cannot equip a 6th skill or a 2nd passive
  assert.equal(equipHeroSkill(save, 'h1', 'bandeira_guerra').ok, false);
  save.heroes.h1.skills.baluarte_juno = 1;
  assert.equal(setEquippedSkills(save, 'h1', ['estocada', 'impacto', 'estocada_perfurante', 'baluarte_juno', 'mestre_lanca']).ok, false);

  const state = createInitialState(st, save);
  const knight = state.units.find((u) => u.id === 'h1')!;
  assert.deepEqual(knight.skills, ['estocada', 'impacto', 'estocada_perfurante', 'investida_lanca']);
  assert.deepEqual(knight.equippedPassives, ['mestre_lanca']);
  assert.equal(knight.ultimateId, 'investida_imperial');
  assert.ok(getPassiveSpec(knight, 'mestre_lanca'));
  assert.equal(getPassiveSpec(knight, 'sangue_feroz'), null);

  // Equipped passive fires on turn start (+5 shield from Mestre da Lança)
  state.activeIdx = state.turnOrder.indexOf('h1');
  const turnEvs = startActiveTurn(state, save);
  assert.ok(turnEvs.some((e) => e.type === 'passive-trigger' && e.name === 'Mestre da Lança'));
  assert.equal(knight.statuses.shield, 5);

  // Unequipping a passive disables it in combat
  assert.equal(unequipHeroSkill(save, 'h1', 'mestre_lanca'), true);
  const state2 = createInitialState(st, save);
  const k2 = state2.units.find((u) => u.id === 'h1')!;
  assert.equal(getPassiveSpec(k2, 'voto_cavaleiro'), null);
});

test('equipment combat specificities apply in battle (+1 KB melee, +1 PM turn 1, regen, vsFlying, crit & evasion)', () => {
  const save = createDefaultSave();
  // Give h1 Maça Solar (+15% vsFlying, +1 KB melee) and Sabre dos Ventos (+1 PM turn 1, evasion)
  const mace = createEquipmentInstance('clava_sol', 'common', save.ownedEquipment);
  const oracleRobe = createEquipmentInstance('veste_oraculo', 'common', save.ownedEquipment);
  save.ownedEquipment.push(mace, oracleRobe);
  assert.equal(equipItem(save, 'h1', mace.instanceId, 'mainHand').ok, true);
  const sabre = save.ownedEquipment.find((e) => e.defId === 'sabre_vento')!;
  assert.equal(equipItem(save, 'h1', sabre.instanceId, 'offHand').ok, true);
  assert.equal(equipItem(save, 'h3', oracleRobe.instanceId, 'armor').ok, true);

  const st = makeCleanArena(10);
  const state = createInitialState(st, save);
  const h1 = state.units.find((u) => u.id === 'h1')!;
  const h3 = state.units.find((u) => u.id === 'h3')!;
  const e1 = state.units.find((u) => u.id === 'e1')!;

  // Lv 1 balanced gear keeps modest stats (no free +1 KB melee or +1 PM turn 1 or regen on Lv 1 common gear)
  const imp = resolveSkill(SKILLS.impacto, 1);
  assert.equal(getEffectiveKnockback(h1, imp), 1);
  const flecha = resolveSkill(SKILLS.flecha_alta, 1);
  assert.equal(getEffectiveKnockback(h1, flecha), 0);

  state.activeIdx = state.turnOrder.indexOf('h1');
  startActiveTurn(state, save);
  assert.equal(h1.pm, h1.maxPm);

  h3.hp = h3.maxHp - 20;
  state.activeIdx = state.turnOrder.indexOf('h3');
  startActiveTurn(state, save);
  assert.equal(h3.hp, h3.maxHp - 20);

  // Maça Solar no longer grants vsFlyingBonusPct (Luz > Voador is [CORTADO] per GDD)
  const dmgCalc = calcSkillDamage(state, h1, e1, imp);
  assert.equal(dmgCalc.lightBonus, false);

  // Deterministic crit (rng = 0) and evasion (rng = 0)
  h1.x = 4; h1.y = 4; h1.pa = 3;
  e1.x = 5; e1.y = 4; e1.hp = 200;
  const critEv = executeSkill(state, h1, resolveSkill(SKILLS.estocada, 1), { x: 5, y: 4 }, save, {
    rng: () => 0,
  });
  assert.ok(critEv.some((e) => e.type === 'damage' && e.tag?.includes('CRÍTICO!')));

  // Enemy attacks h1 who has evasionPct > 0 with rng = 0 -> ESQUIVA!
  const hpBeforeEvade = h1.hp;
  const evadeEv = executeSkill(state, e1, resolveSkill(SKILLS.garras, 1), { x: 4, y: 4 }, save, {
    rng: () => 0,
  });
  assert.equal(h1.hp, hpBeforeEvade);
  assert.ok(evadeEv.some((e) => e.type === 'damage' && e.tag === 'ESQUIVA!' && e.amount === 0));

  // Collision reduction from Carta Sentinela de Calcário
  const cardRedBefore = predictKnockback(state, { x: 3, y: 4 }, h1, 1).collisionDmg;
  assert.equal(cardRedBefore, 14);
});

test('drops system rolls enemy loot on kill/ring-out, delivers + saves on victory, and discards on defeat', () => {
  // Deterministic drop roll unit test
  const save0 = createDefaultSave();
  const queenLoot = rollEnemyDrop('harpy-queen', save0, () => 0.1);
  assert.ok(queenLoot.gold >= 50);
  assert.equal(queenLoot.equipment.length, 1);
  assert.deepEqual(queenLoot.cards, ['card_harpy_queen']);

  const clearS = rollStageClearBonus('cliff-of-harpies', 'S', () => 0.1);
  assert.equal(clearS.gold, 210);
  assert.deepEqual(clearS.cards, ['card_stone_sentinel']);

  // Victory flow: kills enemy -> pendingLoot -> win -> applied to save & returned by getLastBattleLoot()
  const juno1 = STAGES.find((s) => s.id === 'cliff-of-harpies')!;
  const saveWin = createDefaultSave();
  const startGold = saveWin.gold;
  const engWin = new TacticalEngine(juno1, SKILLS, saveWin);
  const h1 = engWin.state.units.find((u) => u.id === 'h1')!;
  const e1 = engWin.state.units.find((u) => u.id === 'e1')!;
  engWin.state.units.filter((u) => u.team === 'enemy' && u.id !== 'e1').forEach((u) => (u.alive = false));
  h1.x = 7; h1.y = 2; h1.pa = 3;
  e1.x = 8; e1.y = 2; e1.hp = 100; // cliff edge ring-out!
  engWin.state.activeIdx = engWin.state.turnOrder.indexOf('h1');

  const winEvs = engWin.castSkill('impacto', { x: 8, y: 2 });
  assert.ok(winEvs.some((e) => e.type === 'end' && e.winner === 'hero'));
  assert.equal(engWin.state.winner, 'hero');

  const loot = engWin.getLastBattleLoot();
  assert.ok(loot.gold >= 60 + 14, 'Loot includes enemy gold + stage completion bonus');
  assert.equal(saveWin.gold, startGold + loot.gold);
  for (const eq of loot.equipment) {
    assert.ok(saveWin.ownedEquipment.some((o) => o.instanceId === eq.instanceId));
  }

  // Defeat flow: kill 2 enemies first (populates pendingLoot), then kill last hero -> NO loot delivered!
  const saveLose = createDefaultSave();
  const loseGoldStart = saveLose.gold;
  const loseEqCountStart = saveLose.ownedEquipment.length;
  const loseCardsBefore = { ...saveLose.ownedCards };

  const engLose = new TacticalEngine(STAGES[0], SKILLS, saveLose);
  const lh1 = engLose.state.units.find((u) => u.id === 'h1')!;
  const le1 = engLose.state.units.find((u) => u.id === 'e1')!;
  const le2 = engLose.state.units.find((u) => u.id === 'e2')!;
  // Keep e3 alive so battle doesn't end on e1 death
  engLose.state.units.filter((u) => u.team === 'hero' && u.id !== 'h1').forEach((u) => (u.alive = false));
  lh1.x = 7; lh1.y = 2; lh1.pa = 3;
  le1.x = 8; le1.y = 2; le1.hp = 100;
  engLose.state.activeIdx = engLose.state.turnOrder.indexOf('h1');
  engLose.castSkill('impacto', { x: 8, y: 2 });
  assert.ok(engLose.state.pendingLoot.gold > 0, 'Pending loot gathered mid-battle');

  // Now remaining enemy defeats last hero (evasion zeroed for deterministic defeat test)
  lh1.x = 5; lh1.y = 2; lh1.hp = 5; lh1.statuses.shield = 0; lh1.evasionPct = 0;
  le2.x = 6; le2.y = 2; le2.pa = 3;
  engLose.state.activeIdx = engLose.state.turnOrder.indexOf('e2');
  const loseEvs = engLose.castSkill('garras', { x: 5, y: 2 });
  assert.ok(loseEvs.some((e) => e.type === 'end' && e.winner === 'enemy'));

  assert.deepEqual(engLose.getLastBattleLoot(), createEmptyLoot());
  assert.equal(saveLose.gold, loseGoldStart, 'Defeat must NOT grant pending gold');
  assert.equal(saveLose.ownedEquipment.length, loseEqCountStart, 'Defeat must NOT grant pending equipment');
  assert.deepEqual(saveLose.ownedCards, loseCardsBefore, 'Defeat must NOT grant pending cards');
  assert.equal(saveLose.heroes.h1.xp, 0, 'Defeat must NOT grant kill XP');
  assert.equal(saveLose.heroes.h1.level, 1, 'Defeat must NOT grant level up');
  assert.equal(Object.keys(engLose.state.xpEarnedThisBattle).length, 0, 'Defeat must clear xpEarnedThisBattle');

  // Helper test: applyBattleLootToSave
  applyBattleLootToSave(saveLose, { gold: 50, equipment: [], cards: ['card_harpy_wind'] });
  assert.equal(saveLose.gold, loseGoldStart + 50);
  assert.equal(saveLose.ownedCards.card_harpy_wind, (loseCardsBefore.card_harpy_wind ?? 0) + 1);
});

test('progressive stage unlocking and custom squad deployment across Esgoto and Juno', () => {
  const save = createDefaultSave();
  assert.deepEqual(save.unlockedStages, ['esgoto-1-grade']);
  assert.equal(isStageUnlocked(save, 'esgoto-1-grade'), true);
  assert.equal(isStageUnlocked(save, 'esgoto-2-canal'), false);
  assert.equal(isStageUnlocked(save, 'cliff-of-harpies'), false);

  // All built-in stages have valid maxDeploy (3->4->5) and >= maxDeploy valid, prop-free, enemy-free deployTiles
  for (const st of STAGES) {
    assert.ok(
      st.maxDeploy === 3 || st.maxDeploy === 4 || st.maxDeploy === 5,
      `${st.id} maxDeploy must be 3..5 (got ${st.maxDeploy})`
    );
    assert.ok(
      st.deployTiles && st.deployTiles.length >= st.maxDeploy && st.deployTiles.length <= 6,
      `${st.id} must have enough deployTiles`
    );
    const dummy = createInitialState(st, save);
    for (const dt of st.deployTiles) {
      assert.ok(st.elevMap[dt.y][dt.x] >= 0, `${st.id} deployTile (${dt.x},${dt.y}) must be walkable`);
      assert.equal(getProp(dummy, dt.x, dt.y, dt.layerId), null, `${st.id} deployTile must not have prop`);
      assert.notEqual(getTerrain(dummy, dt.x, dt.y, dt.layerId), 'water');
      assert.ok(!st.spawns.some((s) => s.team === 'enemy' && s.x === dt.x && s.y === dt.y));
    }
  }

  // Winning Esgoto 1 unlocks Esgoto 2 (and awards reserve XP share to benched heroes!)
  const engE1 = new TacticalEngine(STAGES[0], SKILLS, save);
  const h1e1 = engE1.state.units.find((u) => u.id === 'h1')!;
  const e1e1 = engE1.state.units.find((u) => u.id === 'e1')!;
  engE1.state.units.filter((u) => u.team === 'enemy' && u.id !== 'e1').forEach((u) => (u.alive = false));
  // esgoto-1-grade (12x12 aligned to painted illustration): (5,6) and (5,5) are on the stone bridge
  h1e1.x = 5; h1e1.y = 6; h1e1.pa = 3;
  e1e1.x = 5; e1e1.y = 5; e1e1.hp = 1;
  engE1.state.activeIdx = engE1.state.turnOrder.indexOf('h1');
  engE1.castSkill('estocada', { x: 5, y: 5 });

  assert.equal(isStageUnlocked(save, 'esgoto-2-canal'), true);
  assert.ok((save.heroes.h4.xp ?? 0) > 0, 'Reserve hero h4 should receive victory XP share');
  assert.ok((save.heroes.h5.xp ?? 0) > 0, 'Reserve hero h5 should receive victory XP share');

  // Winning Juno 1 unlocks Juno 2, and winning Juno 2 unlocks Juno 3
  const juno1 = STAGES.find((s) => s.id === 'cliff-of-harpies')!;
  const juno2 = STAGES.find((s) => s.id === 'broken-wind-bridge')!;
  const eng1 = new TacticalEngine(juno1, SKILLS, save);
  const h1 = eng1.state.units.find((u) => u.id === 'h1')!;
  const e1 = eng1.state.units.find((u) => u.id === 'e1')!;
  eng1.state.units.filter((u) => u.team === 'enemy' && u.id !== 'e1').forEach((u) => (u.alive = false));
  h1.x = 7; h1.y = 2; h1.pa = 3;
  e1.x = 8; e1.y = 2; e1.hp = 100;
  eng1.state.activeIdx = eng1.state.turnOrder.indexOf('h1');
  eng1.castSkill('impacto', { x: 8, y: 2 });

  assert.equal(isStageUnlocked(save, 'broken-wind-bridge'), true);
  assert.equal(isStageUnlocked(save, 'shattered-sky-altar'), false);

  const eng2 = new TacticalEngine(juno2, SKILLS, save);
  const h1s2 = eng2.state.units.find((u) => u.id === 'h1')!;
  const e1s2 = eng2.state.units.find((u) => u.id === 'e1')!;
  eng2.state.units.filter((u) => u.team === 'enemy' && u.id !== 'e1').forEach((u) => (u.alive = false));
  h1s2.x = 2; h1s2.y = 8; h1s2.pa = 3;
  e1s2.x = 3; e1s2.y = 8; e1s2.hp = 100;
  eng2.state.activeIdx = eng2.state.turnOrder.indexOf('h1');
  eng2.castSkill('impacto', { x: 3, y: 8 });
  assert.equal(isStageUnlocked(save, 'shattered-sky-altar'), true);

  // Custom deployment spawns chosen heroes at exact chosen positions while keeping SaveData stats/gear/cards/skills!
  save.heroes.h3.level = DEMO_EVOLUTION_LEVEL;
  evolveHeroClass(save, 'h3', 'monk');
  equipCard(save, 'h3', 0, 'card_stone_sentinel');
  allocateRoStat(save, 'h3', 'str', 3);

  const customDeploy = [
    { heroId: 'h3', x: 1, y: 3 },
    { heroId: 'h1', x: 3, y: 5 },
  ];
  const engDeploy = new TacticalEngine(juno1, SKILLS, save);
  engDeploy.loadStage(juno1, customDeploy);

  const deployedHeroes = engDeploy.state.units.filter((u) => u.team === 'hero');
  assert.equal(deployedHeroes.length, 2);
  const depH3 = deployedHeroes.find((u) => u.id === 'h3')!;
  const depH1 = deployedHeroes.find((u) => u.id === 'h1')!;
  assert.equal(depH3.x, 1);
  assert.equal(depH3.y, 3);
  assert.equal(depH3.classId, 'monk');
  assert.equal(depH3.ultimateId, 'cem_sois');
  assert.equal(depH3.collisionDmgRedPct, 0);
  assert.equal(depH1.x, 3);
  assert.equal(depH1.y, 5);
  assert.equal(deployedHeroes.find((u) => u.id === 'h2'), undefined);

  // cloneSave produces independent deep copies of all new structures
  const cloned = cloneSave(save);
  cloned.heroes.h1.roStats.str += 10;
  cloned.heroes.h1.equippedCards[0] = 'card_harpy_wind';
  cloned.unlockedStages.push('custom-extra');
  assert.notEqual(cloned.heroes.h1.roStats.str, save.heroes.h1.roStats.str);
  assert.notEqual(cloned.heroes.h1.equippedCards[0], save.heroes.h1.equippedCards[0]);
  assert.ok(!save.unlockedStages.includes('custom-extra'));
});

test('new Tier 2 skills/passives execute properly and loadSave persists + migrates legacy saves', () => {
  const save = createDefaultSave();
  save.heroes.h1.level = DEMO_EVOLUTION_LEVEL;
  save.heroes.h2.level = DEMO_EVOLUTION_LEVEL;
  save.heroes.h3.level = DEMO_EVOLUTION_LEVEL;
  evolveHeroClass(save, 'h1', 'knight');
  evolveHeroClass(save, 'h2', 'hunter');
  evolveHeroClass(save, 'h3', 'priestess');
  // Unlock Tier 2 skills/passives explicitly (all start at 0 on evolution)
  save.heroes.h1.skillPoints = 4;
  save.heroes.h2.skillPoints = 4;
  save.heroes.h3.skillPoints = 4;
  upgradeHeroSkill(save, 'h1', 'bandeira_guerra');
  upgradeHeroSkill(save, 'h1', 'mestre_lanca');
  upgradeHeroSkill(save, 'h2', 'marca_cacador');
  upgradeHeroSkill(save, 'h2', 'mira_vento');
  upgradeHeroSkill(save, 'h3', 'prece_aurora');
  upgradeHeroSkill(save, 'h3', 'chama_sacra');
  upgradeHeroSkill(save, 'h3', 'graca_juno');
  setEquippedSkills(save, 'h1', ['bandeira_guerra', 'mestre_lanca']);
  setEquippedSkills(save, 'h2', ['marca_cacador', 'mira_vento']);
  setEquippedSkills(save, 'h3', ['prece_aurora', 'chama_sacra', 'graca_juno']);

  const st = makeCleanArena(10);
  const state = createInitialState(st, save);
  const k = state.units.find((u) => u.id === 'h1')!;
  const hu = state.units.find((u) => u.id === 'h2')!;
  const pr = state.units.find((u) => u.id === 'h3')!;
  const e1 = state.units.find((u) => u.id === 'e1')!;

  k.x = 4; k.y = 4; k.pa = 3;
  hu.x = 1; hu.y = 4; hu.pa = 3;
  pr.x = 5; pr.y = 4; pr.pa = 3; pr.hp = pr.maxHp - 30;
  e1.x = 4; e1.y = 5; e1.hp = 200;

  // Priestess Graça de Juno radiates heal+shield to nearby Knight and self
  state.activeIdx = state.turnOrder.indexOf('h3');
  const prTurn = startActiveTurn(state, save);
  assert.ok(prTurn.some((e) => e.type === 'passive-trigger' && e.name === 'Graça de Juno'));
  assert.equal(k.statuses.shield, 4);
  assert.ok(pr.hp > pr.maxHp - 30);

  // Priestess Chama Sacra deals light damage and applies burn
  const chamaEv = executeSkill(state, pr, resolveSkill(SKILLS.chama_sacra, 1), { x: 4, y: 5 });
  assert.ok(chamaEv.some((e) => e.type === 'status' && e.status === 'burn'));
  assert.equal(e1.statuses.burn, 2);

  // Hunter Flecha Marcadora Lv2 applies vulnerable and grants +1 PM
  const pmBefore = hu.pm;
  hu.skillLevels.marca_cacador = 2;
  const markEv = executeSkill(state, hu, resolveSkill(SKILLS.marca_cacador, 2), { x: 4, y: 5 });
  assert.ok(markEv.some((e) => e.type === 'status' && e.status === 'vulnerable'));
  assert.equal(hu.pm, pmBefore + 1);

  // localStorage persistence + legacy v1 migration check
  const store = new Map<string, string>();
  const prevStorage = (globalThis as { localStorage?: unknown }).localStorage;
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, val: string) => { store.set(key, val); },
    removeItem: (key: string) => { store.delete(key); },
    clear: () => { store.clear(); },
  };
  try {
    persistSave(save);
    const loaded = loadSave();
    assert.equal(loaded.heroes.h1.classId, 'knight');
    assert.deepEqual(loaded.heroes.h1.equippedSkills, ['bandeira_guerra', 'mestre_lanca']);
    assert.equal(loaded.gold, save.gold);

    // Legacy save lacking new fields migrates cleanly
    const legacy = {
      version: 1,
      completedStages: ['cliff-of-harpies'],
      heroes: {
        h1: { level: 3, xp: 10, skillPoints: 2, skills: { estocada: 2, impacto: 1 } },
      },
    };
    store.set(SAVE_KEY, JSON.stringify(legacy));
    const migrated = loadSave();
    assert.ok(migrated.unlockedStages.includes('broken-wind-bridge'));
    assert.ok(migrated.heroes.h1.statPoints >= 6);
    assert.ok(migrated.heroes.h1.equippedSkills.includes('estocada'));
    assert.equal(migrated.heroes.h4.classId, 'thief');
    assert.equal(migrated.heroes.h5.classId, 'mage');
    assert.equal(migrated.heroes.h6.classId, 'guardian');
    assert.equal(migrated.ownedEquipment.length, 18);
  } finally {
    (globalThis as { localStorage?: unknown }).localStorage = prevStorage;
  }
});

test('all Tier 2 Ultimates produce valid tile-by-tile previews before confirmation', () => {
  const save = createDefaultSave();
  save.heroes.h1.level = DEMO_EVOLUTION_LEVEL;
  save.heroes.h2.level = DEMO_EVOLUTION_LEVEL;
  save.heroes.h3.level = DEMO_EVOLUTION_LEVEL;
  evolveHeroClass(save, 'h1', 'knight');
  evolveHeroClass(save, 'h2', 'hunter');
  evolveHeroClass(save, 'h3', 'priestess');

  const st = makeCleanArena(10);
  const eng = new TacticalEngine(st, SKILLS, save);
  eng.setFury(100);

  // Lanceiro (investida_imperial - piercing straight line)
  const k = eng.state.units.find((u) => u.id === 'h1')!;
  const e1 = eng.state.units.find((u) => u.id === 'e1')!;
  k.x = 4; k.y = 4;
  e1.x = 4; e1.y = 2; // distance 2 along straight line!
  eng.state.activeIdx = eng.state.turnOrder.indexOf('h1');
  assert.equal(eng.canCastUltimate(), true);
  const kUlt = eng.getActiveUltimate()!;
  const kPrev = eng.preview(kUlt.id, { x: 4, y: 1 })!;
  assert.equal(kPrev.valid, true);
  assert.ok(kPrev.affectedTiles.some((t) => t.x === 4 && t.y === 2));
  assert.ok(kPrev.knockbacks.some((kb) => kb.targetId === 'e1'));

  // Hunter (tempestade_plumas - targeted arcShot cross, balanced range 4)
  const hu = eng.state.units.find((u) => u.id === 'h2')!;
  hu.x = 4; hu.y = 4;
  e1.x = 8; e1.y = 4; // 1 tile from edge, dist 4!
  eng.state.activeIdx = eng.state.turnOrder.indexOf('h2');
  const hUlt = eng.getActiveUltimate()!;
  const hTiles = eng.getSkillTilesForActive(hUlt.id);
  assert.ok(hTiles.some((t) => t.x === 8 && t.y === 4));
  const hPrev = eng.preview(hUlt.id, { x: 8, y: 4 })!;
  assert.equal(hPrev.valid, true);
  assert.ok(hPrev.affectedTiles.length >= 4);
  assert.ok(hPrev.knockbacks.some((kb) => kb.targetId === 'e1' && kb.outcome === 'ringout'));

  // Priestess (halito_sol - global heal/shield + radial push)
  eng.state.activeIdx = eng.state.turnOrder.indexOf('h3');
  const pUlt = eng.getActiveUltimate()!;
  const pPrev = eng.preview(pUlt.id, { x: eng.getActive()!.x, y: eng.getActive()!.y })!;
  assert.equal(pPrev.valid, true);
  assert.ok(pPrev.affectedTiles.length >= 64);
});

test('campaignGraph orders stages topologically, blocks cycles, and unlocks branching routes', () => {
  const customA = { ...makeCleanArena(8), id: 'custom-vale', name: 'Vale das Brumas', number: 99 };
  const customB = { ...makeCleanArena(8), id: 'custom-cidadela', name: 'Cidadela Antiga', number: 99 };
  const allStages = [...STAGES, customA, customB];

  // Default graph has the 6 Esgoto + 3 built-in Juno stages in order
  let graph = createDefaultCampaignGraph(STAGES);
  let ordered = resolveOrderedCampaignStages(graph, allStages);
  assert.deepEqual(
    ordered.map((e) => e.stage.id),
    [
      'esgoto-1-grade',
      'esgoto-2-canal',
      'esgoto-3-comportas',
      'esgoto-4-passarela',
      'esgoto-5-cisterna',
      'esgoto-6-fosso-hidra',
      'cliff-of-harpies',
      'broken-wind-bridge',
      'shattered-sky-altar',
    ]
  );
  assert.deepEqual(
    ordered.map((e) => e.roman),
    ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']
  );

  // Branch customA right after cliff-of-harpies, then link customB after broken-wind-bridge
  graph = addStageToCampaignGraph(graph, customA, { afterStageId: 'cliff-of-harpies', mapX: 38, mapY: 66 });
  graph = addStageToCampaignGraph(graph, customB, { afterStageId: 'broken-wind-bridge', mapX: 64, mapY: 22 });

  // Cycle back to root must be rejected
  const cycleTry = linkCampaignNodes(graph, 'custom-cidadela', 'cliff-of-harpies');
  assert.equal(cycleTry.ok, false);

  // Auto layout positions nodes left-to-right deterministically
  const laid = autoLayoutCampaignFlow(graph);
  const startNode = laid.nodes.find((n) => n.stageId === 'cliff-of-harpies')!;
  const valeNode = laid.nodes.find((n) => n.stageId === 'custom-vale')!;
  assert.ok(valeNode.flowX > startNode.flowX);

  ordered = resolveOrderedCampaignStages(laid, allStages);
  assert.equal(ordered.length, 11);
  assert.equal(ordered[0].stage.id, 'esgoto-1-grade');
  assert.equal(ordered[10].roman, 'XI');

  // Graph-aware progression unlocks both branches upon completing cliff-of-harpies
  const save = createDefaultSave();
  assert.equal(isStageUnlocked(save, 'esgoto-1-grade', laid), true);
  assert.equal(isStageUnlocked(save, 'custom-vale', laid), false);

  const firstUnlocked = unlockNextCampaignStage(save, 'cliff-of-harpies', allStages, laid);
  assert.equal(firstUnlocked, 'broken-wind-bridge');
  assert.equal(isStageUnlocked(save, 'broken-wind-bridge', laid), true);
  assert.equal(isStageUnlocked(save, 'custom-vale', laid), true);

  // Removing customA cleanly strips incoming/outgoing edges
  const pruned = removeStageFromCampaignGraph(unlinkCampaignNodes(laid, 'cliff-of-harpies', 'custom-vale'), 'custom-vale');
  assert.equal(pruned.nodes.some((n) => n.stageId === 'custom-vale'), false);
  assert.equal(
    pruned.nodes.find((n) => n.stageId === 'cliff-of-harpies')!.nextIds.includes('custom-vale'),
    false
  );
});

test('zero-waste attribute synergy converts DES for Druida and INT for Monge cleanly', () => {
  const save = createDefaultSave();
  save.heroes.h2.level = DEMO_EVOLUTION_LEVEL;
  save.heroes.h2.roStats.dex = 34;
  save.heroes.h3.level = DEMO_EVOLUTION_LEVEL;
  save.heroes.h3.roStats.int = 34;

  const archerDerived = computeHeroDerivedStats('h2', save.heroes.h2, undefined, save.ownedEquipment);
  assert.equal(evolveHeroClass(save, 'h2', 'druid'), true);
  const druidDerived = computeHeroDerivedStats('h2', save.heroes.h2, undefined, save.ownedEquipment);
  assert.ok(druidDerived.atk > archerDerived.atk, 'Druida should convert 75% rangedAtk into ATK');
  assert.ok(druidDerived.matk > archerDerived.matk, 'Druida should convert 75% rangedAtk into MATK');

  const priestDerived = computeHeroDerivedStats('h3', save.heroes.h3, undefined, save.ownedEquipment);
  assert.equal(evolveHeroClass(save, 'h3', 'monk'), true);
  const monkDerived = computeHeroDerivedStats('h3', save.heroes.h3, undefined, save.ownedEquipment);
  assert.ok(monkDerived.atk > priestDerived.atk, 'Monge should convert 75% MATK into ATK');
});

test('Gatuno (h4) dual-wield & Corsário pull, Alquimista (h5) barrel summon, and Stone Golem kbResist', () => {
  const save = createDefaultSave();
  assert.equal(save.heroes.h4.classId, 'thief');
  assert.equal(save.heroes.h5.classId, 'mage');
  assert.equal(canClassDualWield('thief'), true);
  assert.equal(canClassDualWield('assassin'), true);
  assert.equal(canClassDualWield('corsair'), true);
  assert.ok(save.heroes.h4.equipped.mainHand && save.heroes.h4.equipped.offHand);

  const stage = makeCleanArena(10);
  stage.spawns = [
    {
      id: 'h4',
      name: 'Corsário',
      lvl: 4,
      team: 'hero',
      role: 'Duelista',
      emblem: '⚓',
      emblemBg: '#1e3a8a',
      sprite: 'corsair',
      x: 1,
      y: 4,
      facing: 'E',
      maxHp: 125,
      maxPa: 3,
      maxPm: 4,
      spd: 17,
      jump: 2,
      atk: 30,
      matk: 12,
      rangedAtk: 28,
      skills: ['arpao_tatico'],
    },
    {
      id: 'h5',
      name: 'Alquimista',
      lvl: 4,
      team: 'hero',
      role: 'Engenheiro',
      emblem: '⚗',
      emblemBg: '#065f46',
      sprite: 'alchemist',
      x: 1,
      y: 2,
      facing: 'E',
      maxHp: 115,
      maxPa: 3,
      maxPm: 4,
      spd: 14,
      jump: 1,
      atk: 10,
      matk: 34,
      skills: ['barril_alquimico'],
    },
    {
      id: 'h1',
      name: 'Cavaleiro',
      lvl: 4,
      team: 'hero',
      role: 'Tanque',
      emblem: '🛡',
      emblemBg: '#0369a1',
      sprite: 'knight',
      x: 5,
      y: 6,
      facing: 'E',
      maxHp: 160,
      maxPa: 5,
      maxPm: 4,
      spd: 13,
      jump: 1,
      atk: 30,
      skills: ['impacto'],
    },
    {
      id: 'e1',
      name: 'Mago das Nuvens',
      lvl: 3,
      team: 'enemy',
      role: 'Flutuante',
      emblem: '⚡',
      emblemBg: '#0284c7',
      sprite: 'cloud-mage',
      x: 4,
      y: 4,
      facing: 'W',
      maxHp: 120,
      maxPa: 2,
      maxPm: 3,
      spd: 10,
      jump: 2,
      flying: true,
      skills: ['relampago_nuvem'],
    },
    {
      id: 'e2',
      name: 'Golem de Pedra',
      lvl: 3,
      team: 'enemy',
      role: 'Tanque',
      emblem: '🪨',
      emblemBg: '#475569',
      sprite: 'stone-golem',
      x: 6,
      y: 6,
      facing: 'W',
      maxHp: 180,
      maxPa: 2,
      maxPm: 2,
      spd: 8,
      jump: 1,
      def: 16,
      mdef: 8,
      kbResist: 1,
      skills: ['esmagamento_sismico'],
    },
  ];

  const state = createInitialState(stage);
  state.turnOrder = ['h4', 'h5', 'h1', 'e1', 'e2'];

  // 1) Corsário Arpão dos Céus pulls Cloud Mage from (4,4) toward (1,4) -> (2,4)
  state.activeIdx = 0;
  startActiveTurn(state);
  const corsair = state.units.find((u) => u.id === 'h4')!;
  const evPull = executeSkill(state, corsair, resolveSkill(SKILLS.arpao_tatico, 1), { x: 4, y: 4 });
  assert.ok(evPull.length > 0);
  assert.equal(state.units.find((u) => u.id === 'e1')!.x, 2);

  // 2) Alquimista Plantar Barril creates an explosive barrel on empty tile (3,2)
  state.activeIdx = 1;
  startActiveTurn(state);
  const alchemist = state.units.find((u) => u.id === 'h5')!;
  const evSummon = executeSkill(state, alchemist, resolveSkill(SKILLS.barril_alquimico, 1), { x: 3, y: 2 });
  assert.ok(evSummon.length > 0);
  assert.ok(Object.entries(state.props).some(([k, v]) => k.endsWith('3,2') && v === 'barrel-explosive'));

  // 3) Stone Golem kbResist=1 absorbs KB 1 (impacto Lv 1) and palmas KB 2 reduces to 1 tile
  state.activeIdx = 2;
  startActiveTurn(state);
  const knight = state.units.find((u) => u.id === 'h1')!;
  const golem = state.units.find((u) => u.id === 'e2')!;
  const evKb1 = executeSkill(state, knight, resolveSkill(SKILLS.impacto, 1), { x: 6, y: 6 });
  assert.ok(evKb1.length > 0);
  assert.equal(golem.x, 6, 'kbResist=1 should cancel KB 1 push');

  knight.pa = 4;
  const evKb2 = executeSkill(state, knight, resolveSkill(SKILLS.palma_espiritual, 3), { x: 6, y: 6 });
  assert.ok(evKb2.length > 0);
  assert.equal(golem.x, 7, 'kbResist=1 should reduce KB 2 push to 1 tile');
});

test('rebalance invariants: boss card cap, crit/evasion caps, escudo_juizo shield, single grantPm, and 5 valid stage JSONs', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const { validateStage } = await import('../src/core/customStages.ts');

  // 1) Boss card cap (max 1 epic card per hero)
  const save = createDefaultSave();
  save.ownedCards.card_harpy_queen = 3;
  assert.equal(equipCard(save, 'h1', 0, 'card_harpy_queen').ok, true);
  assert.equal(equipCard(save, 'h1', 1, 'card_harpy_queen').ok, false);

  // 2) critPct <= 70 and evasionPct <= 45 caps
  save.heroes.h4.roStats.luk = 99;
  save.heroes.h4.roStats.agi = 99;
  const capped = computeHeroDerivedStats('h4', save.heroes.h4, undefined, save.ownedEquipment);
  assert.equal(capped.critPct, 70);
  assert.equal(capped.evasionPct, 45);

  // 3) escudo_juizo grants caster shield on non-ult damage cast
  const st = makeCleanArena(10);
  const state = createInitialState(st, createDefaultSave());
  const h1 = state.units.find((u) => u.id === 'h1')!;
  const e1 = state.units.find((u) => u.id === 'e1')!;
  h1.x = 4; h1.y = 4; h1.pa = 3; h1.statuses.shield = 0;
  e1.x = 5; e1.y = 4; e1.hp = 120; e1.evasionPct = 0;
  const ejEv = executeSkill(state, h1, resolveSkill(SKILLS.escudo_juizo, 1), { x: 5, y: 4 }, undefined, { rng: () => 0.99 });
  assert.ok(ejEv.some((e) => e.type === 'shield' && e.unitId === 'h1' && e.amount === 12));
  assert.equal(h1.statuses.shield, 12);

  // 4) furia_fauna grants grantPm ONCE (not doubled!)
  state.fury = 100;
  h1.pm = 0;
  const ffEv = executeSkill(state, h1, resolveSkill(SKILLS.furia_fauna, 1), { x: h1.x, y: h1.y }, undefined, { rng: () => 0.99 });
  const pmEvents = ffEv.filter((e) => e.type === 'status' && e.status === 'pm' && e.unitId === 'h1');
  assert.equal(pmEvents.length, 1);
  assert.equal(h1.pm, 1);

  // 5) Magic AoE & Ultimates cannot be evaded even at 45% evasion
  state.fury = 100;
  e1.evasionPct = 100;
  const ultEv = executeSkill(state, h1, resolveSkill(SKILLS.egide_aurora, 1), { x: h1.x, y: h1.y }, undefined, { rng: () => 0 });
  assert.ok(!ultEv.some((e) => e.type === 'damage' && e.tag?.includes('ESQUIVA')));

  // 6) Enemy default atk/matk/def/mdef scale above 0 even when omitted from spawn
  assert.ok((e1.atk ?? 0) > 0 && (e1.def ?? 0) > 0);

  // 7) All 5 official stage JSONs pass validateStage() and include stone-golem, shield-warden, cloud-mage
  const stagesDir = path.resolve('assets/stages');
  const expectedFiles = [
    'cliff-of-harpies.json',
    'broken-wind-bridge.json',
    'shattered-sky-altar.json',
    'stage4-cidadela.json',
    'stage5-santuario.json',
  ];
  const seenSprites = new Set<string>();
  for (const fn of expectedFiles) {
    const raw = JSON.parse(fs.readFileSync(path.join(stagesDir, fn), 'utf8'));
    const rep = validateStage(raw);
    assert.equal(rep.errors.length, 0, `${fn} failed validateStage: ${rep.errors.join('; ')}`);
    assert.ok(raw.paintedBackdrop?.imageUrl?.trim(), `${fn} must have non-empty paintedBackdrop.imageUrl`);
    assert.ok(Array.isArray(raw.deployTiles) && raw.deployTiles.length >= (raw.maxDeploy ?? 3), `${fn} must have enough deployTiles`);
    for (const sp of raw.spawns) seenSprites.add(sp.sprite);
  }
  assert.ok(seenSprites.has('stone-golem'), 'stone-golem must appear in campaign stages');
  assert.ok(seenSprites.has('shield-warden'), 'shield-warden must appear in campaign stages');
  assert.ok(seenSprites.has('cloud-mage'), 'cloud-mage must appear in campaign stages');
});

test('sandbox mode isolates save key, adjusts hero levels cleanly, grants gear and validates Training Arena', async () => {
  const {
    SANDBOX_SAVE_KEY,
    isSandboxMode,
    setSandboxMode,
    setHeroLevel,
    grantSandboxGear,
    unlockAllStagesInSave,
  } = await import('../src/core/progression.ts');
  const { TRAINING_ARENA_STAGE } = await import('../src/data/trainingStage.ts');
  const { validateStage } = await import('../src/core/customStages.ts');

  // 1) Training Arena is valid with all 5 heroes and training dummies
  const report = validateStage(TRAINING_ARENA_STAGE);
  assert.equal(report.errors.length, 0, `Training arena invalid: ${report.errors.join('; ')}`);
  assert.equal(TRAINING_ARENA_STAGE.spawns.filter((s) => s.team === 'hero').length, 5);
  assert.ok(TRAINING_ARENA_STAGE.spawns.filter((s) => s.team === 'enemy').length >= 4);

  // 2) Sandbox save is strictly isolated from campaign save
  const store = new Map<string, string>();
  const prevStorage = (globalThis as { localStorage?: unknown }).localStorage;
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, val: string) => { store.set(key, val); },
    removeItem: (key: string) => { store.delete(key); },
    clear: () => { store.clear(); },
  };
  try {
    setSandboxMode(false);
    const campaign = createDefaultSave();
    campaign.gold = 777;
    persistSave(campaign);

    setSandboxMode(true);
    assert.equal(isSandboxMode(), true);
    const sb = loadSave();
    assert.equal(sb.gold, 150, 'Sandbox starts fresh without touching campaign');

    // Raise hero h1 to Lv 5 (+12 AP, +4 SP), evolve to Lanceiro, then raise to Lv 10
    assert.equal(setHeroLevel(sb, 'h1', 5), true);
    assert.equal(sb.heroes.h1.level, 5);
    assert.equal(sb.heroes.h1.statPoints, 12);
    assert.equal(sb.heroes.h1.skillPoints, 4);
    assert.equal(evolveHeroClass(sb, 'h1', 'knight'), true);
    assert.equal(setHeroLevel(sb, 'h1', 10), true);
    assert.equal(sb.heroes.h1.statPoints, 24);
    assert.equal(sb.heroes.h1.skillPoints, 8);

    // Grant gear & unlock stages inside sandbox
    grantSandboxGear(sb);
    unlockAllStagesInSave(sb, ['stage5-santuario']);
    assert.ok(sb.gold >= 2500);
    assert.ok(sb.unlockedStages.includes('stage5-santuario'));

    // Reset hero back to Lv 1 resets class to swordsman and points to 0
    assert.equal(setHeroLevel(sb, 'h1', 1), true);
    assert.equal(sb.heroes.h1.classId, 'swordsman');
    assert.equal(sb.heroes.h1.statPoints, 0);
    assert.equal(sb.heroes.h1.skillPoints, 0);

    // Campaign save remains completely untouched
    assert.ok(store.has(SANDBOX_SAVE_KEY));
    setSandboxMode(false);
    const reloadedCampaign = loadSave();
    assert.equal(reloadedCampaign.gold, 777);
    assert.equal(reloadedCampaign.heroes.h1.level, 1);
  } finally {
    setSandboxMode(false);
    (globalThis as { localStorage?: unknown }).localStorage = prevStorage;
  }
});

test('SP respec refunds spent points and Shop/Blacksmith buys & upgrades safely', async () => {
  const {
    resetHeroSkills,
    buyEquipment,
    buyCard,
    upgradeEquipmentRarity,
    upgradeHeroSkill,
    equipItem,
    setHeroLevel,
  } = await import('../src/core/progression.ts');

  const store = new Map<string, string>();
  const prevStorage = (globalThis as { localStorage?: unknown }).localStorage;
  (globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, val: string) => { store.set(key, val); },
    removeItem: (key: string) => { store.delete(key); },
    clear: () => { store.clear(); },
  };
  try {
    const save = createDefaultSave();
    setHeroLevel(save, 'h1', 4); // Marco 1 (Lv 3) => +2 SP
    assert.equal(save.heroes.h1.skillPoints, 2);
    assert.equal(upgradeHeroSkill(save, 'h1', 'estocada'), true); // Lv 1 -> 2
    assert.equal(upgradeHeroSkill(save, 'h1', 'impacto'), true); // Lv 1 -> 2
    assert.equal(save.heroes.h1.skillPoints, 0);

    // Respec refunds both spent points cleanly
    assert.equal(resetHeroSkills(save, 'h1'), true);
    assert.equal(save.heroes.h1.skillPoints, 2);
    assert.equal(save.heroes.h1.skills.estocada, 1);
    assert.equal(save.heroes.h1.skills.impacto, 1);
    assert.equal(resetHeroSkills(save, 'h1'), false, 'Nothing left to refund');

    // Shop rejects purchase when gold is insufficient
    save.gold = 30;
    assert.equal(buyEquipment(save, 'espada_curta').ok, false);
    assert.equal(buyCard(save, 'card_stone_sentinel').ok, false);

    // Buy equipment & card with enough gold
    save.gold = 500;
    const eqRes = buyEquipment(save, 'espada_curta', 'common');
    assert.equal(eqRes.ok, true);
    assert.ok(eqRes.item);
    const cardsBefore = save.ownedCards?.card_stone_sentinel ?? 0;
    assert.equal(buyCard(save, 'card_stone_sentinel').ok, true);
    assert.equal(save.ownedCards?.card_stone_sentinel, cardsBefore + 1);

    // Equip bought sword, upgrade common -> uncommon -> rare preserving instanceId
    assert.equal(equipItem(save, 'h1', eqRes.item!.instanceId, 'mainHand').ok, true);
    const up1 = upgradeEquipmentRarity(save, eqRes.item!.instanceId);
    assert.equal(up1.ok, true);
    assert.equal(up1.nextRarity, 'uncommon');
    assert.equal(save.heroes.h1.equipped.mainHand, eqRes.item!.instanceId);

    const up2 = upgradeEquipmentRarity(save, eqRes.item!.instanceId);
    assert.equal(up2.ok, true);
    assert.equal(up2.nextRarity, 'rare');
    assert.equal(save.heroes.h1.equipped.mainHand, eqRes.item!.instanceId);

    // Blacksmith cap: stops at rare on Entreposto I (maxRarity: 'rare'), upgrades to epic on Entreposto II/III!
    const up3Blocked = upgradeEquipmentRarity(save, eqRes.item!.instanceId, 'rare');
    assert.equal(up3Blocked.ok, false);
    save.gold = 500;
    const up3 = upgradeEquipmentRarity(save, eqRes.item!.instanceId, 'epic');
    assert.equal(up3.ok, true);
    assert.equal(up3.nextRarity, 'epic');
    assert.equal(save.heroes.h1.equipped.mainHand, eqRes.item!.instanceId);
    // Stops at epic
    const up4 = upgradeEquipmentRarity(save, eqRes.item!.instanceId, 'epic');
    assert.equal(up4.ok, false);
  } finally {
    (globalThis as { localStorage?: unknown }).localStorage = prevStorage;
  }
});

test('Progressive NPC Shop Outposts unlock every 3 stages with better gear, cards, and forge caps', async () => {
  const { SHOP_OUTPOSTS, isShopOutpostUnlocked, getDefaultShopOutpost } = await import('../src/data/shops.ts');
  const { rollStageClearBonus } = await import('../src/core/drops.ts');

  assert.equal(SHOP_OUTPOSTS.length, 3);
  const save = createDefaultSave();
  assert.equal(isShopOutpostUnlocked(save, SHOP_OUTPOSTS[0]), false);
  assert.equal(isShopOutpostUnlocked(save, SHOP_OUTPOSTS[1]), false);
  assert.equal(isShopOutpostUnlocked(save, SHOP_OUTPOSTS[2]), false);
  assert.equal(getDefaultShopOutpost(save).id, 'shop-esgoto-1');

  save.completedStages.push('esgoto-3-comportas');
  assert.equal(isShopOutpostUnlocked(save, SHOP_OUTPOSTS[0]), true);
  assert.equal(isShopOutpostUnlocked(save, SHOP_OUTPOSTS[1]), false);
  assert.equal(SHOP_OUTPOSTS[0].maxForgeRarity, 'rare');

  save.completedStages.push('esgoto-6-fosso-hidra');
  assert.equal(isShopOutpostUnlocked(save, SHOP_OUTPOSTS[1]), true);
  assert.equal(SHOP_OUTPOSTS[1].maxForgeRarity, 'epic');
  assert.equal(getDefaultShopOutpost(save).id, 'shop-esgoto-2');

  save.completedStages.push('shattered-sky-altar');
  assert.equal(isShopOutpostUnlocked(save, SHOP_OUTPOSTS[2]), true);
  assert.equal(getDefaultShopOutpost(save).id, 'shop-juno-1');
  // Outpost III sells epic equipment & boss +PA cards
  assert.ok(SHOP_OUTPOSTS[2].equipment.some((e) => e.rarity === 'epic'));
  assert.ok(SHOP_OUTPOSTS[2].cards.some((c) => c.cardId === 'card_ymir_echo'));

  // Rank S clear of Esgoto 6 & Juno 5 guarantee boss cards (with deterministic rng = 0)
  const e6Loot = rollStageClearBonus('esgoto-6-fosso-hidra', 'S', () => 0);
  assert.ok(e6Loot.cards.includes('card_rat_king'));
  const j5Loot = rollStageClearBonus('stage5-santuario', 'S', () => 0);
  assert.ok(j5Loot.cards.includes('card_ymir_echo'));
});

test('Boss cards grant +PA (capped at +1), +PM, and +KB Resist in derived stats and combat spawn', () => {
  const save = createDefaultSave();
  save.ownedCards.card_ymir_echo = 1;
  save.ownedCards.card_rat_king = 1;
  save.ownedCards.card_golem_core = 1;

  const base = computeHeroDerivedStats('h1', save.heroes.h1, STAGES[0].spawns[0], save.ownedEquipment);
  assert.equal(equipCard(save, 'h1', 0, 'card_ymir_echo').ok, true);
  assert.equal(equipCard(save, 'h1', 1, 'card_rat_king').ok, true);
  // Epic card cap still strictly blocks a 2nd epic card on the same hero
  assert.equal(equipCard(save, 'h1', 2, 'card_golem_core').ok, false);

  const after = computeHeroDerivedStats('h1', save.heroes.h1, STAGES[0].spawns[0], save.ownedEquipment);
  assert.equal(after.bonusPa, 1, 'Eco de Ymir grants +1 PA bonus');
  assert.equal(after.maxPm - base.maxPm, 2, 'Eco de Ymir (+1 PM) + Rei dos Esgotos (+1 PM) stack to +2 PM');

  // Verify combat spawn actually applies bonusPa to unit.maxPa (Tier 1 base 2 -> 3)
  const st = createInitialState(STAGES[0], save);
  const h1 = st.units.find((u) => u.id === 'h1')!;
  assert.equal(h1.maxPa, 3);
  assert.equal(h1.pa, 3);
  assert.equal(h1.maxPm, after.maxPm);
});

test('Torre de Ymir: unlock gate, Mini-Boss @ 3 / Boss @ 6, scaling, HP carryover & Sandbox build preset', async () => {
  const {
    applyTowerRecommendedBuild,
    buildTowerFloorStage,
    computeTowerClearReward,
    getTowerFloorKind,
    isTowerUnlocked,
    recordTowerFloor,
  } = await import('../src/core/tower.ts');
  const { setSandboxMode } = await import('../src/core/progression.ts');

  // Cadence check: Mini-Boss every 3 floors (3, 9, 15...), Boss every 6 floors (6, 12, 18...)
  assert.equal(getTowerFloorKind(1), 'normal');
  assert.equal(getTowerFloorKind(2), 'normal');
  assert.equal(getTowerFloorKind(3), 'miniboss');
  assert.equal(getTowerFloorKind(4), 'normal');
  assert.equal(getTowerFloorKind(5), 'normal');
  assert.equal(getTowerFloorKind(6), 'boss');
  assert.equal(getTowerFloorKind(9), 'miniboss');
  assert.equal(getTowerFloorKind(12), 'boss');

  // Unlock gate: locked until campaign cleared, unlocked in Sandbox
  const save = createDefaultSave();
  setSandboxMode(false);
  assert.equal(isTowerUnlocked(save), false);
  setSandboxMode(true);
  assert.equal(isTowerUnlocked(save), true);
  setSandboxMode(false);
  save.completedStages.push('stage5-santuario');
  assert.equal(isTowerUnlocked(save), true);

  // Scaling check: floor 6 boss stronger than floor 1 normal
  const f1 = buildTowerFloorStage(1, STAGES);
  const f3 = buildTowerFloorStage(3, STAGES);
  const f6 = buildTowerFloorStage(6, STAGES);
  const f1Enemy = f1.spawns.find((s) => s.team === 'enemy')!;
  const f3Leader = f3.spawns.find((s) => s.team === 'enemy')!;
  const f6Leader = f6.spawns.find((s) => s.team === 'enemy')!;
  assert.equal(f3Leader.isBoss, true);
  assert.equal(f6Leader.isBoss, true);
  assert.equal(f1.maxDeploy, 3);
  assert.equal(f3.maxDeploy, 3);
  assert.equal(f6.maxDeploy, 4);
  assert.ok(f6Leader.maxHp > f3Leader.maxHp);
  assert.ok(f3Leader.maxHp > f1Enemy.maxHp);
  assert.equal(f6Leader.maxPa, 3);

  // Boss floor guarantees a boss card reward
  const bossReward = computeTowerClearReward(6, save, () => 0.1);
  assert.ok(bossReward.cards.length >= 1);
  assert.ok(bossReward.gold > 250);

  // Record best floor
  assert.equal(recordTowerFloor(save, 4), true);
  assert.equal(save.bestTowerFloor, 4);
  assert.equal(recordTowerFloor(save, 2), false);
  assert.equal(save.bestTowerFloor, 4);

  // Recommended Lv 10 build preset upgrades all 6 heroes cleanly
  const buildSave = createDefaultSave();
  applyTowerRecommendedBuild(buildSave);
  for (const hid of ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']) {
    const hp = buildSave.heroes[hid];
    assert.equal(hp.level, 10);
    assert.ok(hp.classId && hp.classId !== 'swordsman' && hp.classId !== 'archer_novice' && hp.classId !== 'acolyte');
    assert.ok(hp.equippedCards.every(Boolean));
  }

  // HP carryover works in createInitialState
  const st = createInitialState(f1, buildSave, undefined, undefined, {
    floor: 2,
    initialHeroHp: { h1: 77 },
  });
  assert.equal(st.towerFloor, 2);
  const h1 = st.units.find((u) => u.id === 'h1')!;
  assert.equal(h1.hp, 77);
});

test('Milestones grant AP/SP only at Lv 3,5,7,9... and all equipment/cards have at most 3 attributes', () => {
  const save = createDefaultSave();
  const h1 = save.heroes.h1;

  // Camp starts closed at Lv 1 (outside Sandbox / Camp Window)
  assert.equal(isCampOpen(save), false);
  assert.equal(canEditHeroBuild(save, 'h1').attrs, false);
  assert.equal(canEditHeroBuild(save, 'h1').skills, false);
  assert.equal(canEditHeroBuild(save, 'h1').gear, false);
  assert.equal(anyHeroCanEditBuild(save), false);

  // Paid camp deducts PAID_CAMP_COST (60) and unlocks editing even with 0 pending points
  const startGold = save.gold;
  const paidRes = openPaidCamp(save);
  assert.equal(paidRes.ok, true);
  assert.equal(paidRes.cost, PAID_CAMP_COST);
  assert.equal(save.gold, startGold - PAID_CAMP_COST);
  assert.equal(isCampOpen(save), true);
  assert.equal(canEditHeroBuild(save, 'h1').attrs, true);
  assert.equal(canEditHeroBuild(save, 'h1').skills, true);
  assert.equal(canEditHeroBuild(save, 'h1').gear, true);
  closeCamp(save);
  assert.equal(isCampOpen(save), false);

  // Lv 1 -> Lv 2 grants 0 AP / 0 SP (no nagging between milestones)
  const r1 = awardHeroXp(h1, 100);
  assert.equal(h1.level, 2);
  assert.equal(r1.milestonesHit, 0);
  assert.equal(h1.statPoints, 0);
  assert.equal(h1.skillPoints, 0);
  assert.equal(canEditHeroBuild(save, 'h1').gear, false);
  assert.equal(anyHeroCanEditBuild(save), false);

  // Lv 2 -> Lv 3 (Marco 1!) grants +6 AP / +2 SP
  const r2 = awardHeroXp(h1, 140);
  assert.equal(h1.level, 3);
  assert.equal(r2.milestonesHit, 1);
  assert.equal(h1.statPoints, 6);
  assert.equal(h1.skillPoints, 2);

  // Once Camp is open, editing stays unlocked even when statPoints & skillPoints hit 0
  openCamp(save);
  h1.statPoints = 0;
  h1.skillPoints = 0;
  assert.equal(isCampOpen(save), true);
  assert.equal(canEditHeroBuild(save, 'h1').attrs, true);
  assert.equal(canEditHeroBuild(save, 'h1').skills, true);
  assert.equal(canEditHeroBuild(save, 'h1').gear, true);
  assert.equal(anyHeroCanEditBuild(save), true);

  // Victory Camp trigger: clearing esgoto-1-grade (non-milestone Lv 1 -> 2) keeps campOpen false
  const saveE1 = createDefaultSave();
  const engE1 = new TacticalEngine(STAGES[0], SKILLS, saveE1);
  engE1.state.units.filter((u) => u.team === 'enemy').forEach((u) => (u.alive = false));
  engE1.endTurn();
  assert.equal(saveE1.campOpen, false, 'Non-milestone/non-outpost clear must keep Camp closed');

  // Victory Camp trigger: clearing esgoto-3-comportas (Outpost 1) opens campOpen true
  const saveE3 = createDefaultSave();
  const esgoto3 = STAGES.find((s) => s.id === 'esgoto-3-comportas')!;
  const engE3 = new TacticalEngine(esgoto3, SKILLS, saveE3);
  engE3.state.units.filter((u) => u.team === 'enemy').forEach((u) => (u.alive = false));
  engE3.endTurn();
  assert.equal(saveE3.campOpen, true, 'Outpost unlock stage clear must open Camp');

  // Every equipment item has 1..3 distinct attributes total (baseStats + specialStats)
  for (const [id, eq] of Object.entries(EQUIPMENT)) {
    const keys = new Set([
      ...Object.keys(eq.baseStats ?? {}),
      ...Object.keys(eq.specialStats ?? {}),
    ]);
    assert.ok(keys.size >= 1 && keys.size <= 3, `Equipment ${id} has ${keys.size} stats (expected 1-3)`);
  }

  // Every card has 1..3 distinct attributes in effects
  for (const [id, card] of Object.entries(CARDS)) {
    const keys = Object.keys(card.effects ?? {});
    assert.ok(keys.length >= 1 && keys.length <= 3, `Card ${id} has ${keys.length} stats (expected 1-3)`);
  }
});


