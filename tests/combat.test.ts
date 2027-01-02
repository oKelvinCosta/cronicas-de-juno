import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { TacticalEngine } from '../src/core/engine.ts';
import {
  DEMO_EVOLUTION_LEVEL,
  canHeroEvolve,
  createDefaultSave,
  equipHeroSkill,
  evolveHeroClass,
  recordStageRank,
  setHeroAIRole,
  upgradeHeroSkill,
} from '../src/core/progression.ts';
import { SKILLS, resolveSkill } from '../src/data/skills.ts';
import { JUNO_STAGES, STAGES } from '../src/data/stages.ts';
import {
  calcSkillDamage,
  calcSkillHeal,
  getEffectiveMaxRange,
  getEnemyThreatTiles,
  getProp,
  getReachable,
  getTerrain,
  getUnitAt,
  getUnitElev,
  getUnitTile,
  hasLineOfSight,
  isCastTileBlocked,
  isTileBlocked,
  predictKnockback,
  previewSkill,
} from '../src/core/rules.ts';
import {
  ENEMY_KB_CHANCE,
  KILL_BONUS_XP,
  applyDamage,
  computeStageClearXp,
  createInitialState,
  executeSkill,
  startActiveTurn,
} from '../src/core/combat.ts';
import {
  createBlankStage,
  createLayer,
  deleteLayerProp,
  ensureStageLayers,
  ensureUniqueLayerMesh,
  getAllStageTiles,
  getLayerProp,
  parsePropKey,
  parseStageJson,
  reindexLayersAsFloors,
  serializeStageToTS,
  setLayerProp,
  syncElevMapFromLayers,
  validateStage,
} from '../src/core/customStages.ts';
import { chooseBestAction } from '../src/core/ai.ts';
import { computeBattleRank } from '../src/core/ranks.ts';
import { getEffectiveZ, paintedProject, paintedScreenToLayerTile, paintedTileCorners, getPaintedRect } from '../src/render/iso.ts';

test('all 9 built-in stages (6 Esgoto + 3 Juno) have valid maps, backdrops and clean spawns', () => {
  assert.equal(STAGES.length, 9);
  const esgoto = STAGES.filter((s) => s.regionId === 'esgoto');
  assert.equal(esgoto.length, 6, 'Must have 6 Esgoto da Capital de Baixo stages');
  assert.deepEqual(
    esgoto.map((s) => s.maxDeploy),
    [3, 3, 4, 4, 4, 5],
    'Esgoto must scale party size from 3 to 5 heroes'
  );
  for (const st of esgoto) {
    assert.ok(st.skyBackgroundUrl?.includes('sewer'), `${st.id} should use sewer cavern backdrop`);
  }

  const s1 = JUNO_STAGES[0];
  assert.equal(s1.gridSize, 10);
  assert.ok(s1.paintedBackdrop, 'Juno Stage 1 should use painted backdrop config');
  assert.equal(s1.spawns.filter((u) => u.team === 'enemy').length, 3, 'Juno Stage 1 built-in must have 3 harpies');

  assert.equal(JUNO_STAGES[1].gridSize, 12);
  assert.ok(JUNO_STAGES[1].paintedBackdrop, 'Juno Stage 2 should use painted backdrop config');
  assert.equal(JUNO_STAGES[2].gridSize, 12);
  assert.ok(JUNO_STAGES[2].paintedBackdrop, 'Juno Stage 3 should use painted backdrop config');

  for (const st of STAGES) {
    assert.equal(st.elevMap.length, st.gridSize);
    const state = createInitialState(st);
    const seen = new Set<string>();
    for (const u of state.units) {
      const k = `${u.x},${u.y}`;
      assert.ok(!seen.has(k), `${st.id}: duplicate spawn at ${k}`);
      seen.add(k);
      assert.ok(u.x >= 0 && u.y >= 0 && u.x < st.gridSize && u.y < st.gridSize, `${st.id}: ${u.id} OOB`);
      assert.ok(state.elevMap[u.y][u.x] >= 0, `${st.id}: ${u.id} spawned on abyss`);
      assert.equal(getProp(state, u.x, u.y), null, `${st.id}: ${u.id} overlaps prop`);
      assert.notEqual(getTerrain(state, u.x, u.y), 'water', `${st.id}: ${u.id} spawned in water`);
    }
    for (const br of st.bridges) {
      assert.ok(state.elevMap[br.y][br.x] >= 0, `${st.id}: bridge (${br.x},${br.y}) must be walkable`);
    }
    for (const s of st.stairs) {
      assert.ok(state.elevMap[s.y][s.x] >= 0, `${st.id}: stair (${s.x},${s.y}) must sit on ground`);
    }
  }
});

test('hero can cast a skill or pass turn immediately WITHOUT moving first', () => {
  const eng = new TacticalEngine(JUNO_STAGES[0], SKILLS, createDefaultSave());
  const archer = eng.getActive()!;
  assert.equal(archer.id, 'h2');
  const startPos = { x: archer.x, y: archer.y };

  // Pass turn without moving -> advances to next unit (e2 Harpia Garra)
  const evPass = eng.endTurn();
  assert.ok(evPass.some((e) => e.type === 'turn-start'));
  assert.notEqual(eng.getActive()?.id, 'h2');

  // Fresh stage: cast skill without moving first
  eng.loadStage(JUNO_STAGES[0]);
  const a2 = eng.getActive()!;
  const target = eng.state.units.find((u) => u.id === 'e1')!;
  target.x = a2.x - 2; // (0, 2) elev 2 — wide open empty tile!
  target.y = a2.y;
  const oldHp = target.hp;
  const evCast = eng.castSkill('flecha_alta', { x: target.x, y: target.y });
  assert.ok(evCast.some((e) => e.type === 'attack'));
  assert.ok(target.hp < oldHp);
  assert.equal(a2.x, startPos.x);
  assert.equal(a2.y, startPos.y);
  assert.equal(a2.pa, a2.maxPa - 1);
});

test('movement respects jump height and undo restores position & PM', () => {
  const eng = new TacticalEngine(STAGES[0], SKILLS, createDefaultSave());
  const hero = eng.getActive()!;
  const startX = hero.x;
  const startY = hero.y;
  const startPm = hero.pm;

  const reach = eng.getReachableForActive();
  assert.ok(reach.length > 0);
  for (const n of reach) {
    assert.ok(eng.getElev(n.x, n.y) >= 0);
    assert.equal(eng.getUnitAt(n.x, n.y), null);
  }

  const dest = reach[0];
  assert.equal(eng.moveActive({ x: dest.x, y: dest.y })[0].type, 'move');
  assert.equal(hero.x, dest.x);
  assert.ok(hero.pm < startPm);
  assert.equal(eng.canUndoMove(), true);

  assert.equal(eng.undoMove()[0].type, 'undo');
  assert.equal(hero.x, startX);
  assert.equal(hero.y, startY);
  assert.equal(hero.pm, startPm);
});

test('skill tree upgrades up to Lv 3, unlocks passives & KB 2 breakpoint', () => {
  const save = createDefaultSave();
  assert.equal(save.heroes.h1.skillPoints, 0);
  save.heroes.h1.skillPoints = 2;
  assert.equal(upgradeHeroSkill(save, 'h1', 'impacto'), true);
  assert.equal(upgradeHeroSkill(save, 'h1', 'impacto'), true);
  assert.equal(save.heroes.h1.skills.impacto, 3);
  assert.equal(save.heroes.h1.skillPoints, 0);
  assert.equal(upgradeHeroSkill(save, 'h1', 'estocada'), false);

  const impactoLv3 = resolveSkill(SKILLS.impacto, 3);
  assert.equal(impactoLv3.kb, 1);
  assert.equal(impactoLv3.dmg, 28);

  save.heroes.h1.skillPoints = 5;
  assert.equal(upgradeHeroSkill(save, 'h1', 'impacto'), false);

  save.heroes.h1.skills.baluarte_juno = 3;
  equipHeroSkill(save, 'h1', 'baluarte_juno');
  const eng = new TacticalEngine(STAGES[0], SKILLS, save);
  eng.state.activeIdx = eng.state.turnOrder.indexOf('h1');
  const startEvs = startActiveTurn(eng.state, save);
  assert.ok(startEvs.some((e) => e.type === 'shield' && e.amount === 20));
});

test('archer passive Olho da Altitude boosts range & high-ground damage', () => {
  const save = createDefaultSave();
  save.heroes.h2.skills.olho_altitude = 3;
  equipHeroSkill(save, 'h2', 'olho_altitude');
  const state = createInitialState(JUNO_STAGES[0], save);
  const archer = state.units.find((u) => u.id === 'h2')!;
  const harpy = state.units.find((u) => u.id === 'e1')!;

  archer.x = 2; archer.y = 2; // elev 2 on painted Stage 1
  harpy.x = 5; harpy.y = 2; harpy.facing = 'E'; // elev 0 (diff 2, attacking from W = behind!)
  const sk = resolveSkill(SKILLS.flecha_alta, 1);
  assert.equal(getEffectiveMaxRange(state, archer, sk), 4); // 3 base + 1 capped bonus at elev >= 2

  const calc = calcSkillDamage(state, archer, harpy, sk);
  assert.equal(calc.elevModPct, 46); // 30% base (2*15%) + 16% Olho da Altitude Lv 3
  assert.equal(calc.facingTag, 'backstab');
  assert.equal(calc.facingModPct, 39); // 30% backstab + 9% passive Lv 3
});

test('KB 2 triggers Ring-Out on painted Stage 1 cliff edge & awards XP/Level Up', () => {
  const save = createDefaultSave();
  save.heroes.h1.xp = 200; // close to Lv 2 so battle clear triggers level-up under 300 XP curve
  save.heroes.h1.skills.impacto = 3; // KB 1 (put target right on edge at x=8!)
  const state = createInitialState(JUNO_STAGES[0], save);
  const knight = state.units.find((u) => u.id === 'h1')!;
  const harpy = state.units.find((u) => u.id === 'e1')!;
  const queen = state.units.find((u) => u.id === 'e3')!;
  assert.equal(queen.kbResist, 1, 'Mini-Boss Harpia Rainha resists KB 1');
  assert.ok(queen.statuses.shield > 0, 'Mini-Boss starts with initial shield');

  // Painted Stage 1 row y=2: (7,2)=0, (8,2)=0, (9,2)=-1 (abyss!)
  knight.x = 7; knight.y = 2;
  harpy.x = 8; harpy.y = 2;
  harpy.hp = 138;

  const sk = resolveSkill(SKILLS.impacto, 3);
  const pv = predictKnockback(state, knight, harpy, sk.kb!, knight);
  assert.equal(pv.outcome, 'ringout');

  // Remove other harpies to trigger victory XP bonus too
  state.units.filter((u) => u.team === 'enemy' && u.id !== 'e1').forEach((u) => (u.alive = false));
  const events = executeSkill(state, knight, sk, { x: harpy.x, y: harpy.y }, save);
  assert.ok(events.some((e) => e.type === 'ringout'));
  assert.equal(harpy.alive, false);
  assert.ok(save.heroes.h1.level >= 2);
  const expectedMilestones = Math.max(0, save.heroes.h1.level - 1);
  assert.equal(save.heroes.h1.skillPoints, expectedMilestones * 2);
});

test('knockback into explosive barrel on Stage 1 detonates & deals collateral damage', () => {
  const save = createDefaultSave();
  const state = createInitialState(JUNO_STAGES[0], save);
  const knight = state.units.find((u) => u.id === 'h1')!;
  const harpy = state.units.find((u) => u.id === 'e1')!;
  // Stage 1 has '7,4': 'barrel-explosive'
  knight.x = 5; knight.y = 4;
  harpy.x = 6; harpy.y = 4;
  const startHp = harpy.hp;

  const sk = resolveSkill(SKILLS.impacto, 1);
  const pv = predictKnockback(state, knight, harpy, sk.kb!, knight);
  assert.equal(pv.outcome, 'barrel-boom');

  const events = executeSkill(state, knight, sk, { x: harpy.x, y: harpy.y }, save);
  assert.ok(events.some((e) => e.type === 'barrel-explode'));
  assert.equal(state.props['7,4'], undefined);
  assert.ok(harpy.hp < startHp - 40);
});

test('AI prioritizes Ring-Out kill on Stage 1 cliff edge', () => {
  const save = createDefaultSave();
  const eng = new TacticalEngine(STAGES[0], SKILLS, save);
  const knight = eng.state.units.find((u) => u.id === 'h1')!;
  const e1 = eng.state.units.find((u) => u.id === 'e1')!;
  eng.state.activeIdx = eng.state.turnOrder.indexOf('h1');
  knight.x = 7; knight.y = 2; knight.pa = 3; knight.pm = 4;
  e1.x = 8; e1.y = 2; e1.hp = 100;
  eng.state.units.filter((u) => u.team === 'enemy' && u.id !== 'e1').forEach((u) => (u.alive = false));

  const decision = eng.decideAI();
  assert.equal(decision.skill?.id, 'impacto');
  assert.deepEqual(decision.targetCoord, { x: 8, y: 2 });
});

test('blockedTiles block movement & line of sight', () => {
  const st = createBlankStage(8);
  st.blockedTiles = [{ x: 3, y: 2 }];
  st.spawns = st.spawns.map((s) =>
    s.id === 'h1' ? { ...s, x: 2, y: 2 } : s.id === 'e1' ? { ...s, x: 4, y: 2 } : s
  );
  // Keep h2/h3 out of the way
  st.spawns = st.spawns.filter((s) => s.id === 'h1' || s.id === 'e1');
  const eng = new TacticalEngine(st, SKILLS, createDefaultSave());
  assert.equal(isTileBlocked(eng.state, 3, 2), true);
  assert.equal(isTileBlocked(eng.state, 2, 2), false);
  const reach = eng.getReachableForActive();
  assert.ok(!reach.some((r) => r.x === 3 && r.y === 2), 'Reachable must exclude blocked tile');
  assert.equal(hasLineOfSight(eng.state, { x: 2, y: 2 }, { x: 4, y: 2 }), false, 'Blocked tile blocks LoS');
});

test('getEffectiveZ combines uniform dzV, per-level elevOffsets, and per-tile tileHeightOffsets', () => {
  const cfg = {
    imageUrl: './assets/bg/stage1-penhasco-clean.jpg',
    imageAspect: 16 / 9,
    originU: 0.5,
    originV: 0.3,
    vxU: 0.04,
    vxV: 0.028,
    vyU: -0.04,
    vyV: 0.028,
    dzV: -0.08,
    fitMode: 'contain' as const,
    floorScale: 0.9,
    elevOffsets: { 2: -0.015 },
    tileHeightOffsets: { '3,4': 0.02 },
  };
  assert.ok(Math.abs(getEffectiveZ(0, cfg, 1, 1) - 0) < 1e-9);
  assert.ok(Math.abs(getEffectiveZ(1, cfg, 1, 1) - (-0.08)) < 1e-9);
  assert.ok(Math.abs(getEffectiveZ(2, cfg, 1, 1) - (-0.175)) < 1e-9);
  assert.ok(Math.abs(getEffectiveZ(2, cfg, 3, 4) - (-0.155)) < 1e-9);

  const rect = getPaintedRect(cfg, { panX: 0, panY: 0, zoom: 1, rotation: 0 }, 1280, 720);
  const pDefault = paintedProject(3, 4, 2, cfg, rect, false);
  const pOffset = paintedProject(3, 4, 2, cfg, rect, true);
  assert.ok(pOffset.sy > pDefault.sy, 'Positive tileHeightOffset shifts tile downward on screen');
  const corners = paintedTileCorners(3, 4, 2, cfg, rect);
  const avgY = corners.reduce((acc, c) => acc + c.y, 0) / 4;
  assert.ok(Math.abs(avgY - pOffset.sy) < 1e-6, 'All 4 tile corners share the individual tile height');
});

test('validateStage, parseStageJson and serializeStageToTS handle custom stages cleanly', () => {
  const st = createBlankStage(8);
  const okReport = validateStage(st);
  assert.equal(okReport.errors.length, 0);
  assert.ok(okReport.walkableTiles > 0);
  assert.ok(okReport.ringoutEdgeTiles > 0);

  // Spawn on blocked tile and abyss should produce errors
  st.blockedTiles = [{ x: st.spawns[0].x, y: st.spawns[0].y }];
  st.spawns[1].x = 0;
  st.spawns[1].y = 0; // abyss edge
  const badReport = validateStage(st);
  assert.ok(badReport.errors.some((e) => e.includes('bloqueado')));
  assert.ok(badReport.errors.some((e) => e.includes('abismo')));

  // parseStageJson round-trip + invalid JSON check + floorNames preservation
  assert.ok(parseStageJson('{bad json').error);
  assert.ok(parseStageJson(JSON.stringify({ gridSize: 2, elevMap: [], spawns: [] })).error);
  const sample = createBlankStage(12);
  sample.floorNames = { 0: 'Piso Base', 1: 'Escadaria', 5: 'Torre Celeste' };
  sample.elevMap[5][5] = 5;
  const parsed = parseStageJson(JSON.stringify(sample));
  assert.ok(parsed.stage);
  assert.equal(parsed.stage!.gridSize, 12);
  assert.equal(parsed.stage!.elevMap[5][5], 5);
  assert.equal(parsed.stage!.floorNames?.[5], 'Torre Celeste');

  // serializeStageToTS replaces huge data URLs with friendly placeholder paths
  const withData = createBlankStage(8);
  withData.skyBackgroundUrl = 'data:image/jpeg;base64,AAAA';
  withData.paintedBackdrop!.imageUrl = 'data:image/png;base64,BBBB';
  const ts = serializeStageToTS(withData);
  assert.ok(ts.includes('./assets/bg/SEU_CHAO.png'));
  assert.ok(ts.includes('./assets/bg/SEU_FUNDO.jpg'));
  assert.ok(!ts.includes('data:image/'));
});

test('independent layers allow overlapping elevated tiles without overwriting lower layers', () => {
  const st = createBlankStage(8);
  const layers = ensureStageLayers(st);
  assert.ok(layers.length >= 1);
  const baseLayer = layers[0];
  baseLayer.tiles['4,4'] = { x: 4, y: 4 }; // Z0

  const upperLayer = createLayer(2, layers, 'Balcão Elevado');
  upperLayer.tiles['4,4'] = { x: 4, y: 4, elev: 3, offsetZ: -0.02 }; // elevated right above base (4,4)!
  layers.push(upperLayer);

  syncElevMapFromLayers(st);
  assert.equal(baseLayer.tiles['4,4'].elev, undefined, 'Base layer tile must remain untouched');
  assert.equal(st.elevMap[4][4], 3, 'Top synthesized elevMap picks higher overlapping tile');
  assert.equal(st.paintedBackdrop!.tileHeightOffsets!['4,4'], -0.02);

  // Removing upper overlapping tile cleanly reveals lower layer tile!
  delete upperLayer.tiles['4,4'];
  syncElevMapFromLayers(st);
  assert.equal(st.elevMap[4][4], 0, 'Deleting upper layer tile restores lower layer tile');
  assert.equal(st.paintedBackdrop!.tileHeightOffsets!['4,4'], undefined);

  // JSON round-trip preserves independent layers
  upperLayer.tiles['4,4'] = { x: 4, y: 4, elev: 4 };
  const parsed = parseStageJson(JSON.stringify(st)).stage!;
  assert.equal(parsed.layers!.length, layers.length);
  assert.equal(parsed.layers![1].tiles['4,4'].elev, 4);
  assert.ok(parsed.layers![0].tiles['4,4'], 'Lower layer survives JSON round-trip');
});

test('jump attribute lets Archer (jump 2) climb Z0->Z2 directly while Knight (jump 1) must detour', () => {
  const st = createBlankStage(6);
  st.elevMap = [
    [-1, -1, -1, -1, -1, -1],
    [-1,  0,  2, -1, -1, -1], // direct 0->2 jump edge at (1,1)->(2,1)
    [-1,  0, -1, -1, -1, -1],
    [-1,  1,  2, -1, -1, -1], // detour stair path (1,1)->(1,2)->(1,3)->(2,3)
    [-1, -1, -1, -1, -1, -1],
    [-1, -1, -1, -1, -1, -1],
  ];
  const state = createInitialState(st, createDefaultSave());
  const knight = state.units.find((u) => u.id === 'h1')!;
  const archer = state.units.find((u) => u.id === 'h2')!;
  const priestess = state.units.find((u) => u.id === 'h3')!;
  priestess.alive = false;
  assert.equal(knight.jump, 1);
  assert.equal(archer.jump, 2);

  knight.x = 1; knight.y = 1; knight.pm = 1;
  const kReach1 = getReachable(state, knight);
  assert.ok(!kReach1.some((n) => n.x === 2 && n.y === 1), 'Knight jump 1 cannot jump Z0->Z2 directly');

  archer.x = 1; archer.y = 1; archer.pm = 1;
  const aReach1 = getReachable(state, archer);
  assert.ok(aReach1.some((n) => n.x === 2 && n.y === 1), 'Archer jump 2 leaps Z0->Z2 in 1 step');

  // With PM 4, Knight CAN reach (2,3) by walking around via (1,2)->(1,3)->(2,3) step-by-step!
  knight.pm = 4;
  const kReach4 = getReachable(state, knight);
  assert.ok(kReach4.some((n) => n.x === 2 && n.y === 3), 'Knight reaches high floor via 1-step detour');
});

test('reordering layers with reindexLayersAsFloors directly impacts Archer Olho da Altitude passive', () => {
  const save = createDefaultSave();
  save.heroes.h2.skills.olho_altitude = 3; // +1 range on elev >= 2 & high-ground bonus
  equipHeroSkill(save, 'h2', 'olho_altitude');
  const st = createBlankStage(8);
  const layers = ensureStageLayers(st);
  const l0 = createLayer(0, [], 'Base');
  l0.tiles['2,2'] = { x: 2, y: 2 };
  const l1 = createLayer(1, [l0], 'Meio');
  l1.tiles['4,2'] = { x: 4, y: 2 };
  const l2 = createLayer(2, [l0, l1], 'Topo');
  l2.tiles['5,2'] = { x: 5, y: 2 };
  st.layers = [l0, l1, l2]; // l0=Z0, l1=Z1, l2=Z2
  reindexLayersAsFloors(st);

  // Archer on l0 (Z0), target on l1 (Z1) -> NO high ground!
  const sk = resolveSkill(SKILLS.flecha_alta, 1);
  let state = createInitialState(st, save);
  let archer = state.units.find((u) => u.id === 'h2')!;
  let foe = state.units.find((u) => u.id === 'e1')!;
  archer.x = 2; archer.y = 2;
  foe.x = 4; foe.y = 2; foe.facing = 'W';
  assert.equal(getEffectiveMaxRange(state, archer, sk), 3);
  assert.equal(calcSkillDamage(state, archer, foe, sk).elevModPct, -10);

  // Now DRAG l0 to the TOP of the layer stack -> [l1(Z0), l2(Z1), l0(Z2)]!
  st.layers = [l1, l2, l0];
  reindexLayersAsFloors(st);
  assert.equal(l0.elev, 2);
  assert.equal(l1.elev, 0);

  state = createInitialState(st, save);
  archer = state.units.find((u) => u.id === 'h2')!;
  foe = state.units.find((u) => u.id === 'e1')!;
  archer.x = 2; archer.y = 2; // now Z2!
  foe.x = 4; foe.y = 2; foe.facing = 'W'; // now Z0!
  assert.equal(getEffectiveMaxRange(state, archer, sk), 4, 'Archer gains +1 range after dragging its layer to top!');
  assert.equal(calcSkillDamage(state, archer, foe, sk).elevModPct, 46, 'Archer gains full high-ground bonus!');
});

test('auto-battle hero AI roles change combat decisions meaningfully', () => {
  const save = createDefaultSave();
  setHeroAIRole(save, 'h3', 'support');
  const st = createBlankStage(8);
  const state = createInitialState(st, save);
  const priestess = state.units.find((u) => u.id === 'h3')!;
  const knight = state.units.find((u) => u.id === 'h1')!;
  const foe = state.units.find((u) => u.id === 'e1')!;
  state.units.filter((u) => u.id === 'h2').forEach((u) => (u.alive = false));

  knight.x = 2; knight.y = 3; knight.hp = Math.round(knight.maxHp * 0.65); // moderately hurt
  priestess.x = 3; priestess.y = 3; priestess.pa = 3; priestess.pm = 0;
  foe.x = 5; foe.y = 3; foe.hp = 60;

  // Support role prioritizes healing wounded ally
  const supDec = chooseBestAction(state, priestess, SKILLS);
  assert.equal(supDec.skill?.id, 'luz_curativa');

  // Switching to aggressive role chooses offensive attack instead!
  setHeroAIRole(save, 'h3', 'aggressive');
  priestess.aiRole = 'aggressive';
  const aggDec = chooseBestAction(state, priestess, SKILLS);
  assert.equal(aggDec.skill?.id, 'onda_solar');
});

test('cliff-of-harpies.json preserves overlapping layers, exact spawn layerIds, movement, undo and picking', () => {
  const raw = fs.readFileSync('assets/stages/cliff-of-harpies.json', 'utf8');
  const parsed = parseStageJson(raw);
  assert.ok(parsed.stage, parsed.error);
  const st = parsed.stage!;
  syncElevMapFromLayers(st);

  const report = validateStage(st);
  assert.equal(report.errors.length, 0, `Unexpected stage errors: ${report.errors.join('; ')}`);

  const eng = new TacticalEngine(st, SKILLS, createDefaultSave());
  const knight = eng.state.units.find((u) => u.id === 'h1')!;
  const priestess = eng.state.units.find((u) => u.id === 'h3')!;
  const archer = eng.state.units.find((u) => u.id === 'h2')!;

  // Spawns respect layerId (Knight on cyan stair layer-1 z1, NOT overwritten green layer-3 z2!)
  assert.equal(knight.layerId, 'layer-1');
  assert.equal(getUnitElev(eng.state, knight), 1);
  assert.equal(getUnitTile(eng.state, knight)?.offsetZ, 0);

  assert.equal(priestess.layerId, 'layer-3');
  assert.equal(getUnitElev(eng.state, priestess), 2);
  assert.equal(getUnitTile(eng.state, priestess)?.offsetZ, -0.03);

  assert.equal(archer.layerId, 'layer-2');
  assert.equal(getUnitElev(eng.state, archer), 3);

  // Overlapping (9,9) distinguishes Knight on layer-1 from empty tile on layer-3!
  assert.equal(getUnitAt(eng.state, 9, 9, 'layer-1')?.id, 'h1');
  assert.equal(getUnitAt(eng.state, 9, 9, 'layer-3'), null);

  // Archer can reach hidden lower overlapping tiles: layer-3:9,9, layer-1:9,7, layer-0:10,7, layer-1:8,7!
  const archerReach = getReachable(eng.state, archer);
  assert.ok(archerReach.some((n) => n.x === 9 && n.y === 9 && n.layerId === 'layer-3'), 'layer-3:9,9 must be reachable & empty');
  assert.ok(archerReach.some((n) => n.x === 9 && n.y === 7 && n.layerId === 'layer-1'), 'layer-1:9,7 stair under layer-2 must be reachable');
  assert.ok(archerReach.some((n) => n.x === 10 && n.y === 7 && n.layerId === 'layer-0'), 'layer-0:10,7 under layer-2 must be reachable');
  assert.ok(archerReach.some((n) => n.x === 9 && n.y === 8 && n.layerId === 'layer-1'), 'layer-1:9,8 must stay connected via layer-1:9,7');

  // Move archer onto layer-0:10,7 (exact offsetZ -0.025 preserved!) and undo back to layer-2:9,6
  const mEv = eng.moveActive({ x: 10, y: 7, layerId: 'layer-0' });
  assert.equal(mEv[0]?.type, 'move');
  assert.equal(archer.layerId, 'layer-0');
  assert.equal(getUnitElev(eng.state, archer), 0);
  assert.equal(getUnitTile(eng.state, archer)?.offsetZ, -0.025);

  const uEv = eng.undoMove();
  assert.equal(uEv[0]?.type, 'undo');
  assert.equal(archer.x, 9);
  assert.equal(archer.y, 6);
  assert.equal(archer.layerId, 'layer-2');

  // Knight can walk down the cyan stairs directly to layer-0!
  const kReach = getReachable(eng.state, knight);
  assert.ok(kReach.some((n) => n.x === 9 && n.y === 8 && n.layerId === 'layer-1'), 'Knight moves along layer-1 stair');
  assert.ok(kReach.some((n) => n.x === 10 && n.y === 8 && n.layerId === 'layer-0'), 'Knight steps from layer-1 onto layer-0');

  // Pixel picking accurately selects BOTH overlapping tiles at (9,9) depending on screen coordinate!
  const cfg = st.paintedBackdrop!;
  const rect = getPaintedRect(cfg, { panX: 0, panY: 0, zoom: 1, rotation: 0, tileW: 64, tileH: 32, elevH: 18 }, 1280, 720);
  const allTiles = getAllStageTiles(st, eng.state.elevMap);
  const pLower = paintedProject(9, 9, 1, cfg, rect, false, 0);
  const pUpper = paintedProject(9, 9, 2, cfg, rect, false, -0.03);
  const hitLower = paintedScreenToLayerTile(pLower.sx, pLower.sy, st.gridSize, cfg, rect, allTiles);
  const hitUpper = paintedScreenToLayerTile(pUpper.sx, pUpper.sy, st.gridSize, cfg, rect, allTiles);
  assert.deepEqual(hitLower, { x: 9, y: 9, layerId: 'layer-1' });
  assert.deepEqual(hitUpper, { x: 9, y: 9, layerId: 'layer-3' });

  // Lower overlapping layer-0:10,7 picks separately from upper layer-2:10,7
  const p0 = paintedProject(10, 7, 0, cfg, rect, false, -0.025);
  const p3 = paintedProject(10, 7, 3, cfg, rect, false, 0);
  assert.deepEqual(paintedScreenToLayerTile(p0.sx, p0.sy, st.gridSize, cfg, rect, allTiles), { x: 10, y: 7, layerId: 'layer-0' });
  assert.deepEqual(paintedScreenToLayerTile(p3.sx, p3.sy, st.gridSize, cfg, rect, allTiles), { x: 10, y: 7, layerId: 'layer-2' });
});

test('syncElevMapFromLayers respects explicit blocked=false on top layer', () => {
  const st = createBlankStage(6);
  const layers = ensureStageLayers(st);
  st.blockedTiles = [{ x: 2, y: 2 }];
  layers[0].tiles['2,2'] = { x: 2, y: 2, blocked: false };
  syncElevMapFromLayers(st);
  assert.ok(!st.blockedTiles.some((b) => b.x === 2 && b.y === 2));
});

test('each layer has an isolated tile mesh for props, blocked flags, terrain, and spawns while staying connected', () => {
  const st = createBlankStage(6);
  const base = createLayer(0, [], 'Base');
  const upper = createLayer(1, [base], 'Andar Superior');
  // Connected walkway across layers: base(1,1)->base(2,1)->upper(2,2)->upper(3,2)
  // Plus shared coordinate (2,2) present on BOTH layers!
  base.tiles = {
    '1,1': { x: 1, y: 1, terrain: 'stone' },
    '2,1': { x: 2, y: 1, terrain: 'stone' },
    '2,2': { x: 2, y: 2, terrain: 'water', blocked: true }, // water & blocked ONLY on base!
  };
  upper.tiles = {
    '2,2': { x: 2, y: 2, terrain: 'stone', blocked: false }, // stone & walkable on upper!
    '3,2': { x: 3, y: 2, terrain: 'stone' },
  };
  st.layers = [base, upper];
  st.spawns = [
    {
      id: 'h1', name: 'Cavaleiro', lvl: 1, team: 'hero', role: 'Guardião',
      emblem: '🛡', emblemBg: '#0369a1', sprite: 'knight', x: 2, y: 1, facing: 'E',
      maxHp: 145, maxPa: 3, maxPm: 4, spd: 13, jump: 1, flying: false, layerId: base.id,
      skills: ['impacto'],
    },
    {
      id: 'e1', name: 'Harpia', lvl: 1, team: 'enemy', role: 'Voador',
      emblem: '🪶', emblemBg: '#7e22ce', sprite: 'harpy-wind', x: 2, y: 2, facing: 'W',
      maxHp: 82, maxPa: 2, maxPm: 3, spd: 10, jump: 2, flying: true, layerId: upper.id,
      skills: ['garras'],
    },
  ];
  st.props = {};

  // Place completely different props on the SAME (2,2) coordinate in each layer!
  setLayerProp(st, 2, 2, base.id, 'barrel-explosive');
  setLayerProp(st, 2, 2, upper.id, 'grass-tuft');
  assert.equal(getLayerProp(st.props, st, 2, 2, base.id)?.prop, 'barrel-explosive');
  assert.equal(getLayerProp(st.props, st, 2, 2, upper.id)?.prop, 'grass-tuft');

  // Deleting prop from base leaves upper intact
  assert.equal(deleteLayerProp(st, 2, 2, base.id), true);
  assert.equal(getLayerProp(st.props, st, 2, 2, base.id), null);
  assert.equal(getLayerProp(st.props, st, 2, 2, upper.id)?.prop, 'grass-tuft');

  // Put blocking crate on base(2,2) only; enemy on upper(2,2) must STILL validate cleanly!
  setLayerProp(st, 2, 2, base.id, 'crate');
  base.tiles['2,2'].blocked = false;
  syncElevMapFromLayers(st);
  const rep = validateStage(st);
  assert.equal(rep.errors.length, 0, `Unexpected errors: ${rep.errors.join('; ')}`);

  // Runtime: Knight on base(2,1) walks onto upper(3,2) passing right through upper(2,2) if empty,
  // and sees base(2,2) blocked by crate while upper(2,2) stays unblocked!
  const eng = new TacticalEngine(st, SKILLS, createDefaultSave());
  const knight = eng.state.units.find((u) => u.id === 'h1')!;
  const enemy = eng.state.units.find((u) => u.id === 'e1')!;
  assert.equal(eng.getProp(2, 2, base.id), 'crate');
  assert.equal(eng.getProp(2, 2, upper.id), 'grass-tuft');
  assert.equal(eng.getTerrain(2, 2, base.id), 'water');
  assert.equal(eng.getTerrain(2, 2, upper.id), 'stone');

  // Move enemy out of the way to upper(3,2) and verify Knight can step directly from base(2,1) -> upper(2,2) -> upper(3,2)
  // AND cannot step onto base(2,2) because of the crate!
  enemy.x = 3;
  enemy.y = 2;
  const kReach = getReachable(eng.state, knight);
  assert.ok(kReach.some((n) => n.x === 2 && n.y === 2 && n.layerId === upper.id), 'Upper (2,2) is walkable');
  assert.ok(!kReach.some((n) => n.x === 2 && n.y === 2 && n.layerId === base.id), 'Base (2,2) is blocked by its own crate');

  // Knocking an explosive barrel on base(2,2) must NOT destroy grass-tuft on upper(2,2)!
  setLayerProp(eng.state.stage, 2, 2, base.id, 'barrel-explosive');
  eng.state.props = { ...eng.state.stage.props };
  const boomEvents = executeSkill(eng.state, knight, resolveSkill(SKILLS.impacto, 1), { x: 2, y: 2, layerId: base.id });
  assert.ok(boomEvents.some((e) => e.type === 'barrel-explode'));
  assert.equal(eng.getProp(2, 2, base.id), null, 'Base barrel destroyed');
  assert.equal(eng.getProp(2, 2, upper.id), 'grass-tuft', 'Upper grass-tuft untouched!');

  // ensureUniqueLayerMesh migrates legacy unscoped props & deduplicates layer IDs
  const realStage = parseStageJson(fs.readFileSync('assets/stages/cliff-of-harpies.json', 'utf8')).stage!;
  assert.equal(realStage.props['layer-2:9,7'], 'grass-tuft');

  const legacy = parseStageJson(fs.readFileSync('assets/stages/cliff-of-harpies.json', 'utf8')).stage!;
  delete legacy.props['layer-2:9,7'];
  legacy.props['9,7'] = 'grass-tuft';
  legacy.layers!.push({ ...legacy.layers![0], id: legacy.layers![0].id, name: 'Duplicate', tiles: {} });
  ensureUniqueLayerMesh(legacy);
  assert.equal(legacy.props['9,7'], undefined);
  assert.equal(legacy.props['layer-2:9,7'], 'grass-tuft');
  const ids = legacy.layers!.map((l) => l.id);
  assert.equal(new Set(ids).size, ids.length, 'Layer IDs must be deduplicated');
  assert.equal(parsePropKey('layer-2:9,7')?.layerId, 'layer-2');
  assert.equal(parsePropKey('layer-2:9,7')?.x, 9);
  assert.equal(parsePropKey('layer-2:9,7')?.y, 7);
});

function makeFlatStage(size: number, borderAbyss = true) {
  const st = createBlankStage(size);
  st.layers = undefined;
  st.props = {};
  st.blockedTiles = [];
  st.stairs = [];
  st.bridges = [];
  st.waterTiles = [];
  st.spawns = JUNO_STAGES[0].spawns.map((s) => ({ ...s, layerId: undefined }));
  st.elevMap = Array.from({ length: size }, (_, y) =>
    Array.from({ length: size }, (_, x) =>
      borderAbyss && (x === 0 || y === 0 || x === size - 1 || y === size - 1) ? -1 : 0
    )
  );
  return st;
}

test('fury starts at 0, grows slowly on hit/backstab/barrel/ring-out, and caps at 100', () => {
  const st = makeFlatStage(10, true);
  const state = createInitialState(st, createDefaultSave());
  assert.equal(state.fury, 0);

  const knight = state.units.find((u) => u.id === 'h1')!;
  const archer = state.units.find((u) => u.id === 'h2')!;
  const priestess = state.units.find((u) => u.id === 'h3')!;
  const e1 = state.units.find((u) => u.id === 'e1')!;
  const e2 = state.units.find((u) => u.id === 'e2')!;
  const e3 = state.units.find((u) => u.id === 'e3')!;

  archer.x = 1; archer.y = 1;
  priestess.x = 1; priestess.y = 2;
  e2.x = 7; e2.y = 7;
  e3.x = 7; e3.y = 6;

  // Frontal hit: +2 fury (0 -> 2)
  knight.x = 3; knight.y = 4; knight.pa = 3;
  e1.x = 4; e1.y = 4; e1.facing = 'W'; e1.hp = 200;
  executeSkill(state, knight, resolveSkill(SKILLS.estocada, 1), { x: 4, y: 4 });
  assert.equal(state.fury, 2);

  // Backstab hit: +2 + min(3, round(10*0.25)) = +5 fury (2 -> 7)
  e1.facing = 'E';
  executeSkill(state, knight, resolveSkill(SKILLS.estocada, 1), { x: 4, y: 4 });
  assert.equal(state.fury, 7);
  assert.equal(state.backstabsCount, 1);

  // Explosive barrel via knockback: hit (+2) + barrel (+5)
  state.props['6,4'] = 'barrel-explosive';
  e1.x = 5; e1.y = 4; e1.facing = 'W'; e1.hp = 200;
  knight.x = 4; knight.y = 4; knight.pa = 3;
  const beforeBarrel = state.fury;
  const barrelEv = executeSkill(state, knight, resolveSkill(SKILLS.impacto, 1), { x: 5, y: 4 });
  assert.ok(barrelEv.some((e) => e.type === 'barrel-explode'));
  assert.ok(state.fury >= beforeBarrel + 7, `Expected fury gain from barrel + hit, got ${beforeBarrel} -> ${state.fury}`);
  assert.equal(state.barrelExplosions, 1);

  // Ring-Out caps fury at 100 and emits ready: true
  state.fury = 92;
  knight.x = 7; knight.y = 4; knight.pa = 3;
  e1.x = 8; e1.y = 4; e1.facing = 'W'; e1.hp = 120; e1.alive = true; e1.falling = false;
  const roEv = executeSkill(state, knight, resolveSkill(SKILLS.impacto, 1), { x: 8, y: 4 });
  assert.ok(roEv.some((e) => e.type === 'ringout'));
  assert.ok(roEv.some((e) => e.type === 'fury' && e.ready && e.total === 100));
  assert.equal(state.fury, 100);
});

test('ultimate investida_imperial hits piercing line, damages/pushes enemies, resets fury and increments ultimatesUsed', () => {
  const st = makeFlatStage(10, true);
  const save = createDefaultSave();
  // Tier 1 has no ultimate; evolve h1 to Lanceiro (knight, Tier 2) at Lv 3
  assert.equal(DEMO_EVOLUTION_LEVEL, 3);
  save.heroes.h1.level = DEMO_EVOLUTION_LEVEL;
  assert.equal(createInitialState(st, save).units.find((u) => u.id === 'h1')!.ultimateId, undefined);
  assert.equal(evolveHeroClass(save, 'h1', 'knight'), true);

  const state = createInitialState(st, save);
  const lancer = state.units.find((u) => u.id === 'h1')!;
  const e1 = state.units.find((u) => u.id === 'e1')!;
  const e2 = state.units.find((u) => u.id === 'e2')!;
  const e3 = state.units.find((u) => u.id === 'e3')!;
  assert.equal(lancer.ultimateId, 'investida_imperial');
  assert.equal(lancer.maxPa, 3);

  lancer.x = 2; lancer.y = 4; lancer.pa = 3;
  e1.x = 3; e1.y = 4; e1.hp = 120; // consecutive enemy 1 in line
  e2.x = 4; e2.y = 4; e2.hp = 120; // consecutive enemy 2 in line (pierced!)
  e3.x = 8; e3.y = 8; e3.hp = 120; // outside line

  const ult = resolveSkill(SKILLS.investida_imperial, 1);

  // Blocked below 100 fury
  state.fury = 99;
  assert.equal(executeSkill(state, lancer, ult, { x: 5, y: 4 }).length, 0);
  assert.equal(state.ultimatesUsed, 0);

  // Unleashed at 100 fury
  state.fury = 100;
  const ev = executeSkill(state, lancer, ult, { x: 5, y: 4 });
  assert.ok(ev.some((e) => e.type === 'ultimate' && e.skillId === 'investida_imperial'));
  assert.ok(ev.some((e) => e.type === 'fury' && e.amount === -100 && e.total === 0));
  assert.equal(state.ultimatesUsed, 1);
  assert.equal(lancer.pa, 3, 'Ultimate costs 0 PA');

  assert.ok(e1.hp < 120, 'e1 should take damage');
  assert.ok(e2.hp < 120, 'e2 should be pierced behind e1');
  assert.equal(e3.hp, 120, 'e3 outside line should be untouched');
});

test('ultimate halito_sol globally heals & shields all heroes, cleanses burn, and pushes adjacent enemies', () => {
  const st = makeFlatStage(10, true);
  const save = createDefaultSave();
  save.heroes.h3.level = DEMO_EVOLUTION_LEVEL;
  assert.equal(evolveHeroClass(save, 'h3', 'priestess'), true);

  const state = createInitialState(st, save);
  const knight = state.units.find((u) => u.id === 'h1')!;
  const archer = state.units.find((u) => u.id === 'h2')!;
  const priestess = state.units.find((u) => u.id === 'h3')!;
  const e1 = state.units.find((u) => u.id === 'e1')!;
  const e2 = state.units.find((u) => u.id === 'e2')!;
  const e3 = state.units.find((u) => u.id === 'e3')!;
  assert.equal(priestess.ultimateId, 'halito_sol');

  priestess.x = 4; priestess.y = 4; priestess.hp = 40; priestess.statuses.burn = 2;
  knight.x = 8; knight.y = 8; knight.hp = 50; knight.statuses.burn = 2;
  archer.x = 1; archer.y = 1; archer.hp = 50;
  e1.x = 5; e1.y = 4; e1.hp = 100; // within dist 2
  e2.x = 8; e2.y = 1; e2.hp = 100; // far away
  e3.x = 1; e3.y = 8; e3.hp = 100; // far away

  state.fury = 100;
  const halito = resolveSkill(SKILLS.halito_sol, 1);
  const expectedHeal = calcSkillHeal(priestess, halito.heal!);
  const ev = executeSkill(state, priestess, halito, { x: priestess.x, y: priestess.y });

  assert.ok(ev.some((e) => e.type === 'ultimate' && e.skillId === 'halito_sol'));
  assert.equal(state.fury, 0);
  assert.equal(state.ultimatesUsed, 1);

  assert.equal(priestess.hp, 40 + expectedHeal);
  assert.equal(knight.hp, 50 + expectedHeal);
  assert.equal(archer.hp, 50 + expectedHeal);
  assert.equal(priestess.statuses.shield, 8);
  assert.equal(knight.statuses.shield, 8);
  assert.equal(archer.statuses.shield, 8);
  assert.equal(priestess.statuses.burn, 0);
  assert.equal(knight.statuses.burn, 0);

  assert.equal(e1.x, 5); assert.equal(e1.y, 4);
  assert.equal(e2.x, 8); assert.equal(e2.y, 1);
});

test('ultimate tempestade_plumas uses arcShot range 6 and KB 2 triggers Ring-Out', () => {
  const st = makeFlatStage(10, true);
  const save = createDefaultSave();
  save.heroes.h2.level = DEMO_EVOLUTION_LEVEL;
  assert.equal(evolveHeroClass(save, 'h2', 'hunter'), true);

  const state = createInitialState(st, save);
  const knight = state.units.find((u) => u.id === 'h1')!;
  const archer = state.units.find((u) => u.id === 'h2')!;
  const priestess = state.units.find((u) => u.id === 'h3')!;
  const e1 = state.units.find((u) => u.id === 'e1')!;
  const e2 = state.units.find((u) => u.id === 'e2')!;
  const e3 = state.units.find((u) => u.id === 'e3')!;
  assert.equal(archer.ultimateId, 'tempestade_plumas');

  knight.x = 1; knight.y = 1;
  priestess.x = 1; priestess.y = 2;
  archer.x = 4; archer.y = 4; // dist 4 to e1 at (8,4) — matches balanced range 4!
  state.props['6,4'] = 'pillar'; // tall obstacle between archer and target
  e1.x = 8; e1.y = 4; e1.hp = 120; // dist 4, 1 tile from abyss at x=9
  e2.x = 8; e2.y = 5; e2.hp = 120; // inside cross AoE, also 1 tile from abyss at x=9
  e3.x = 2; e3.y = 8; e3.hp = 120;

  state.fury = 100;
  const temp = resolveSkill(SKILLS.tempestade_plumas, 1);
  const ev = executeSkill(state, archer, temp, { x: 8, y: 4 });

  assert.ok(ev.some((e) => e.type === 'ultimate' && e.skillId === 'tempestade_plumas'));
  assert.ok(ev.some((e) => e.type === 'ringout' && e.unitId === 'e1'));
  assert.ok(ev.some((e) => e.type === 'ringout' && e.unitId === 'e2'));
  assert.equal(e1.alive, false);
  assert.equal(e2.alive, false);
  assert.equal(state.fallKills, 2);
  assert.ok(ev.some((e) => e.type === 'fury' && e.amount === -100 && e.total === 0 && e.reason === 'ultimate'));
  assert.ok(state.fury >= 16, 'Resets to 0 on cast, then 2 Ring-Outs grant Fury');
  assert.equal(state.ultimatesUsed, 1);
});

test('computeBattleRank returns S for stellar run, A for solid run, and B for slow/rough run', () => {
  const st = makeFlatStage(10, true);
  const stellar = createInitialState(st, createDefaultSave());
  stellar.stage.turnLimit = 10;
  stellar.turnNumber = 4;
  stellar.fallKills = 2;
  stellar.barrelExplosions = 1;
  stellar.backstabsCount = 2;
  stellar.ultimatesUsed = 1;
  stellar.collisionDamageTotal = 28;
  stellar.ended = true;
  stellar.winner = 'hero';

  const sRank = computeBattleRank(stellar);
  assert.equal(sRank.rank, 'S');
  assert.equal(sRank.label, 'Lenda de Juno');
  assert.ok(sRank.highlights.length >= 2 && sRank.highlights.length <= 3);
  assert.ok(sRank.highlights.includes('Ring-Out x2'));
  assert.ok(sRank.highlights.includes('Sem Baixas'));

  const solid = createInitialState(st, createDefaultSave());
  solid.stage.turnLimit = 10;
  solid.turnNumber = 7;
  solid.ended = true;
  solid.winner = 'hero';
  const aRank = computeBattleRank(solid);
  assert.equal(aRank.rank, 'A');
  assert.equal(aRank.label, 'Estrategista Celeste');
  assert.ok(aRank.highlights.length >= 2);

  const rough = createInitialState(st, createDefaultSave());
  rough.stage.turnLimit = 10;
  rough.turnNumber = 13;
  rough.units.find((u) => u.id === 'h2')!.alive = false;
  rough.units.find((u) => u.id === 'h3')!.alive = false;
  rough.ended = true;
  rough.winner = 'hero';
  const bRank = computeBattleRank(rough);
  assert.equal(bRank.rank, 'B');
  assert.ok(bRank.highlights.length >= 2);
});

test('AI unleashes hero Ultimates at Fury 100 when high-value targets exist', () => {
  // Hunter (Tier 2): tempestade_plumas hitting 2 enemies at long range
  const st1 = makeFlatStage(10, true);
  const save1 = createDefaultSave();
  save1.heroes.h2.level = DEMO_EVOLUTION_LEVEL;
  evolveHeroClass(save1, 'h2', 'hunter');
  const s1 = createInitialState(st1, save1);
  const archer = s1.units.find((u) => u.id === 'h2')!;
  s1.units.find((u) => u.id === 'h1')!.alive = false;
  s1.units.find((u) => u.id === 'h3')!.alive = false;
  s1.units.find((u) => u.id === 'e3')!.alive = false;
  archer.x = 3; archer.y = 4; archer.pm = 0; archer.pa = 3;
  s1.units.find((u) => u.id === 'e1')!.x = 7; s1.units.find((u) => u.id === 'e1')!.y = 4;
  s1.units.find((u) => u.id === 'e2')!.x = 7; s1.units.find((u) => u.id === 'e2')!.y = 5;
  s1.fury = 100;
  const archerDec = chooseBestAction(s1, archer, SKILLS);
  assert.equal(archerDec.skill?.id, 'tempestade_plumas');

  // Lanceiro (Tier 2): investida_imperial hitting 2 consecutive enemies in line
  const st2 = makeFlatStage(10, true);
  const save2 = createDefaultSave();
  save2.heroes.h1.level = DEMO_EVOLUTION_LEVEL;
  evolveHeroClass(save2, 'h1', 'knight');
  const s2 = createInitialState(st2, save2);
  const knight = s2.units.find((u) => u.id === 'h1')!;
  s2.units.find((u) => u.id === 'h2')!.alive = false;
  s2.units.find((u) => u.id === 'h3')!.alive = false;
  s2.units.find((u) => u.id === 'e3')!.alive = false;
  knight.x = 3; knight.y = 4; knight.pm = 0; knight.pa = 3;
  s2.units.find((u) => u.id === 'e1')!.x = 4; s2.units.find((u) => u.id === 'e1')!.y = 4;
  s2.units.find((u) => u.id === 'e2')!.x = 5; s2.units.find((u) => u.id === 'e2')!.y = 4;
  s2.fury = 100;
  const knightDec = chooseBestAction(s2, knight, SKILLS);
  assert.equal(knightDec.skill?.id, 'investida_imperial');

  // Priestess (Tier 2): halito_sol when team is critically hurt & burning
  const st3 = makeFlatStage(10, true);
  const save3 = createDefaultSave();
  save3.heroes.h3.level = DEMO_EVOLUTION_LEVEL;
  evolveHeroClass(save3, 'h3', 'priestess');
  const s3 = createInitialState(st3, save3);
  const priestess = s3.units.find((u) => u.id === 'h3')!;
  const allyK = s3.units.find((u) => u.id === 'h1')!;
  const allyA = s3.units.find((u) => u.id === 'h2')!;
  priestess.x = 4; priestess.y = 4; priestess.pm = 0; priestess.pa = 3;
  allyK.x = 8; allyK.y = 8; allyK.hp = Math.round(allyK.maxHp * 0.35); allyK.statuses.burn = 2;
  allyA.x = 1; allyA.y = 1; allyA.hp = Math.round(allyA.maxHp * 0.5);
  s3.units.find((u) => u.id === 'e1')!.x = 7; s3.units.find((u) => u.id === 'e1')!.y = 7;
  s3.units.find((u) => u.id === 'e2')!.alive = false;
  s3.units.find((u) => u.id === 'e3')!.alive = false;
  s3.fury = 100;
  const priestDec = chooseBestAction(s3, priestess, SKILLS);
  assert.equal(priestDec.skill?.id, 'halito_sol');

  // Priestess holds Fury when entire team is healthy and no enemies adjacent
  allyK.hp = allyK.maxHp; allyK.statuses.burn = 0;
  allyA.hp = allyA.maxHp;
  priestess.hp = priestess.maxHp;
  const holdDec = chooseBestAction(s3, priestess, SKILLS);
  assert.notEqual(holdDec.skill?.id, 'halito_sol');
});

test('AI penalizes barrel detonation endangering allies and favors shrine when wounded', () => {
  // Barrel friendly-fire avoidance
  const st1 = makeFlatStage(8, true);
  const s1 = createInitialState(st1, createDefaultSave());
  const knight = s1.units.find((u) => u.id === 'h1')!;
  const priestess = s1.units.find((u) => u.id === 'h3')!;
  const foe = s1.units.find((u) => u.id === 'e1')!;
  s1.units.find((u) => u.id === 'h2')!.alive = false;
  s1.units.find((u) => u.id === 'e2')!.alive = false;
  s1.units.find((u) => u.id === 'e3')!.alive = false;

  s1.props['5,3'] = 'barrel-explosive';
  knight.x = 3; knight.y = 3; knight.pm = 0; knight.pa = 3;
  foe.x = 4; foe.y = 3; foe.hp = 120;
  priestess.x = 5; priestess.y = 2; priestess.hp = 90; // inside barrel blast cross!
  const decBarrel = chooseBestAction(s1, knight, SKILLS);
  assert.equal(decBarrel.skill?.id, 'estocada', 'AI must avoid pushing enemy into barrel hurting ally');

  // Shrine preference when wounded (< 85%)
  const st2 = makeFlatStage(8, true);
  const s2 = createInitialState(st2, createDefaultSave());
  const k2 = s2.units.find((u) => u.id === 'h1')!;
  s2.units.find((u) => u.id === 'h2')!.alive = false;
  s2.units.find((u) => u.id === 'h3')!.alive = false;
  s2.units.find((u) => u.id === 'e2')!.alive = false;
  s2.units.find((u) => u.id === 'e3')!.alive = false;
  s2.units.find((u) => u.id === 'e1')!.x = 6; s2.units.find((u) => u.id === 'e1')!.y = 6;
  s2.props['1,2'] = 'shrine';
  k2.x = 2; k2.y = 2; k2.pm = 1; k2.hp = Math.round(k2.maxHp * 0.6);

  const woundedDec = chooseBestAction(s2, k2, SKILLS);
  assert.equal(woundedDec.moveTo, undefined, 'Wounded unit stays adjacent to shrine instead of walking away');

  k2.hp = k2.maxHp;
  const healthyDec = chooseBestAction(s2, k2, SKILLS);
  assert.ok(healthyDec.moveTo && (healthyDec.moveTo.x > 2 || healthyDec.moveTo.y > 2), 'Healthy unit advances toward foe');
});

test('class system starts at Tier 1 and evolves cleanly at DEMO_EVOLUTION_LEVEL', () => {
  const save = createDefaultSave();
  assert.equal(save.heroes.h1.classId, 'swordsman');
  assert.equal(save.heroes.h2.classId, 'archer_novice');
  assert.equal(save.heroes.h3.classId, 'acolyte');

  // Locked before evolution level (Lv 3)
  assert.equal(DEMO_EVOLUTION_LEVEL, 3);
  assert.equal(canHeroEvolve(save, 'h1'), false);
  assert.equal(evolveHeroClass(save, 'h1', 'templar'), false);

  // Unlock at Lv 3
  save.heroes.h1.level = DEMO_EVOLUTION_LEVEL;
  save.heroes.h2.level = DEMO_EVOLUTION_LEVEL;
  save.heroes.h3.level = DEMO_EVOLUTION_LEVEL;
  assert.equal(canHeroEvolve(save, 'h1'), true);
  assert.equal(evolveHeroClass(save, 'h1', 'templar'), true);
  assert.equal(evolveHeroClass(save, 'h2', 'druid'), true);
  assert.equal(evolveHeroClass(save, 'h3', 'monk'), true);

  const engine = new TacticalEngine(STAGES[0], SKILLS, save);
  const h1 = engine.state.units.find((u) => u.id === 'h1')!;
  const h2 = engine.state.units.find((u) => u.id === 'h2')!;
  const h3 = engine.state.units.find((u) => u.id === 'h3')!;
  assert.equal(h1.sprite, 'templar');
  assert.equal(h1.ultimateId, 'sacrificio_total');
  assert.equal(h2.sprite, 'druid');
  assert.equal(h2.druidForm, 'human');
  assert.equal(h2.ultimateId, 'furia_fauna');
  assert.equal(h3.sprite, 'monk');
  assert.equal(h3.ultimateId, 'cem_sois');
});

test('druid shapeshifts between human, wolf, and bear forms with 1-per-turn cap & passive triggers', () => {
  const save = createDefaultSave();
  save.heroes.h2.level = DEMO_EVOLUTION_LEVEL;
  assert.equal(evolveHeroClass(save, 'h2', 'druid'), true);
  assert.equal(save.heroes.h2.skills.instinto_selvagem ?? 0, 0, 'Tier 2 passive starts at 0');
  save.heroes.h2.skills.instinto_selvagem = 1;
  save.heroes.h2.skills.forma_lobo = 1;
  // Equip Druid's passive (respecting MAX_EQUIPPED_PASSIVES = 1)
  save.heroes.h2.equippedSkills = save.heroes.h2.equippedSkills.filter((sid) => sid !== 'olho_altitude');
  save.heroes.h2.equippedSkills.push('instinto_selvagem', 'forma_lobo');
  const st = makeFlatStage(8, true);
  const state = createInitialState(st, save);
  const druid = state.units.find((u) => u.id === 'h2')!;
  druid.x = 3; druid.y = 3; druid.pa = 3;

  const toWolf = executeSkill(state, druid, resolveSkill(SKILLS.forma_lobo, 1), { x: 3, y: 3 });
  assert.ok(toWolf.some((e) => e.type === 'transform' && e.form === 'wolf' && e.sprite === 'druid-wolf'));
  assert.equal(druid.sprite, 'druid-wolf');
  assert.equal(druid.druidForm, 'wolf');
  assert.ok(druid.skills.includes('mordida_voraz'));
  assert.ok(druid.skills.includes('bote_lobo'));

  // 2nd transform in the SAME turn must be blocked (prevents 0-PA infinite loop!)
  const blockedBear = executeSkill(state, druid, resolveSkill(SKILLS.forma_urso, 1), { x: 3, y: 3 });
  assert.equal(blockedBear.length, 0);
  assert.equal(druid.druidForm, 'wolf');

  // Next turn resets transformedThisTurn -> Bear succeeds!
  state.activeIdx = state.turnOrder.indexOf('h2');
  startActiveTurn(state, save);
  const toBear = executeSkill(state, druid, resolveSkill(SKILLS.forma_urso, 1), { x: 3, y: 3 });
  assert.ok(toBear.some((e) => e.type === 'transform' && e.form === 'bear' && e.sprite === 'druid-bear'));
  assert.equal(druid.sprite, 'druid-bear');
  assert.ok(druid.statuses.shield >= 20);
  assert.ok(druid.skills.includes('patada_sismica'));

  // Beast bonus damage passive fires on attack
  const foe = state.units.find((u) => u.id === 'e1')!;
  foe.x = 4; foe.y = 3; foe.hp = 140;
  druid.pa = 3;
  const hitEv = executeSkill(state, druid, resolveSkill(SKILLS.patada_sismica, 1), { x: 4, y: 3 });
  assert.ok(hitEv.some((e) => e.type === 'passive-trigger' && e.name === 'Instinto Selvagem'));

  // Next turn -> Return to human form heals
  state.activeIdx = state.turnOrder.indexOf('h2');
  startActiveTurn(state, save);
  druid.hp = Math.max(10, druid.maxHp - 40);
  const toHuman = executeSkill(state, druid, resolveSkill(SKILLS.forma_humana, 1), { x: 3, y: 3 });
  assert.ok(toHuman.some((e) => e.type === 'transform' && e.form === 'human' && e.sprite === 'druid'));
  assert.ok(toHuman.some((e) => e.type === 'heal'));
  assert.ok(druid.skills.includes('forma_lobo'));
});

test('chain barrel preview and combo banners trigger on adjacent barrels', () => {
  const st = makeFlatStage(8, true);
  const state = createInitialState(st, createDefaultSave());
  const archer = state.units.find((u) => u.id === 'h2')!;
  const foe = state.units.find((u) => u.id === 'e1')!;
  state.props['4,3'] = 'barrel-explosive';
  state.props['5,3'] = 'barrel-explosive';
  archer.x = 1; archer.y = 3; archer.pa = 3;
  foe.x = 6; foe.y = 3; foe.hp = 100;

  const pv = previewSkill(state, archer, resolveSkill(SKILLS.flecha_alta, 1), { x: 4, y: 3 });
  assert.equal(pv.triggersBarrel, true);
  assert.equal(pv.chainBarrelTiles?.length, 2, 'Preview should detect chained barrel');
  assert.ok(pv.chainHitTargets?.some((h) => h.unitId === 'e1'), 'Preview should report enemy hit by chain blast');

  const ev = executeSkill(state, archer, resolveSkill(SKILLS.flecha_alta, 1), { x: 4, y: 3 });
  assert.equal(ev.filter((e) => e.type === 'barrel-explode').length, 2);
  assert.ok(ev.some((e) => e.type === 'combo' && e.label === 'REAÇÃO EM CADEIA!'));
});

test('lancer mestre_lanca and monk punho_zen passives trigger at turn start and recordStageRank keeps best rank', () => {
  const save = createDefaultSave();
  save.heroes.h1.level = DEMO_EVOLUTION_LEVEL;
  save.heroes.h3.level = DEMO_EVOLUTION_LEVEL;
  evolveHeroClass(save, 'h1', 'knight');
  evolveHeroClass(save, 'h3', 'monk');
  assert.equal(save.heroes.h1.skills.mestre_lanca ?? 0, 0);
  assert.equal(save.heroes.h3.skills.punho_zen ?? 0, 0);
  save.heroes.h1.skills.mestre_lanca = 1;
  save.heroes.h1.equippedSkills = ['estocada', 'impacto', 'mestre_lanca'];
  save.heroes.h3.skills.punho_zen = 1;
  save.heroes.h3.equippedSkills = ['cura', 'orbe_luz', 'punho_zen'];
  const st = makeFlatStage(8, true);
  const state = createInitialState(st, save);
  const h1 = state.units.find((u) => u.id === 'h1')!;
  const h3 = state.units.find((u) => u.id === 'h3')!;

  state.activeIdx = state.turnOrder.indexOf(h1.id);
  const t1 = startActiveTurn(state, save);
  assert.ok(t1.some((e) => e.type === 'passive-trigger' && e.name === 'Mestre da Lança'));
  assert.ok(h1.statuses.shield >= 5);

  state.activeIdx = state.turnOrder.indexOf(h3.id);
  const t3 = startActiveTurn(state, save);
  assert.ok(t3.some((e) => e.type === 'passive-trigger' && e.name === 'Punho Zen'));
  assert.ok(h3.statuses.shield >= 5);

  recordStageRank(save, 'cliff-of-harpies', 'B');
  assert.equal(save.bestRanks?.['cliff-of-harpies'], 'B');
  recordStageRank(save, 'cliff-of-harpies', 'S');
  assert.equal(save.bestRanks?.['cliff-of-harpies'], 'S');
  recordStageRank(save, 'cliff-of-harpies', 'A');
  assert.equal(save.bestRanks?.['cliff-of-harpies'], 'S', 'Lower rank must not overwrite S');
});

test('new mechanics: bow +2 extended range miss, lancer banner aura & destruction, berserk hp sacrifice, assassin swap & vuln backstab', () => {
  const st = makeFlatStage(10, true);
  st.spawns.push({
    id: 'h4',
    name: 'Gatuno',
    lvl: 1,
    team: 'hero',
    role: 'Recruta • Emboscada',
    emblem: '🗡',
    emblemBg: '#0f766e',
    sprite: 'thief',
    x: 2,
    y: 7,
    facing: 'E',
    maxHp: 100,
    maxPa: 2,
    maxPm: 4,
    spd: 16,
    jump: 2,
    flying: false,
    skills: ['golpe_sombra'],
    passiveId: 'instinto_ladino',
  });
  const save = createDefaultSave();
  save.heroes.h1.level = 5;
  save.heroes.h4.level = 5;
  evolveHeroClass(save, 'h1', 'knight');
  evolveHeroClass(save, 'h4', 'assassin');
  const state = createInitialState(st, save);

  // 1) Base PA = 2, Evolved PA = 3
  const archer = state.units.find((u) => u.id === 'h2')!;
  const lancer = state.units.find((u) => u.id === 'h1')!;
  const assassin = state.units.find((u) => u.id === 'h4')!;
  const e1 = state.units.find((u) => u.id === 'e1')!;
  assert.equal(archer.maxPa, 2);
  assert.equal(lancer.maxPa, 3);
  assert.equal(assassin.maxPa, 3);

  // 2) Bow extended range +2 cells with miss chance
  archer.x = 1; archer.y = 1; archer.pa = 2;
  e1.x = 5; e1.y = 1; e1.hp = 100; // dist 4 (flecha_alta maxRange 3 -> +1 extra = 25% miss)
  const flecha = resolveSkill(SKILLS.flecha_alta, 1);
  const bowPv = previewSkill(state, archer, flecha, { x: 5, y: 1 });
  assert.equal(bowPv.valid, true);
  assert.equal(bowPv.missChancePct, 25);
  e1.x = 6; // dist 5 (+2 extra = 45% miss)
  const bowPv2 = previewSkill(state, archer, flecha, { x: 6, y: 1 });
  assert.equal(bowPv2.valid, true);
  assert.equal(bowPv2.missChancePct, 45);
  const missEv = executeSkill(state, archer, flecha, { x: 6, y: 1 }, undefined, { rng: () => 0.1 });
  assert.ok(missEv.some((e) => e.type === 'damage' && e.tag === 'ERROU!' && e.amount === 0));

  // 3) Lancer war banner buffs allies & can be destroyed by enemies
  lancer.x = 4; lancer.y = 4; lancer.pa = 3;
  const placeEv = executeSkill(state, lancer, resolveSkill(SKILLS.bandeira_guerra, 1), { x: 4, y: 5 });
  assert.ok(placeEv.some((e) => e.type === 'banner' && e.action === 'place'));
  assert.equal(state.banners.length, 1);
  const baseNoBanner = calcSkillDamage(state, lancer, e1, resolveSkill(SKILLS.estocada, 1)).dmg;
  assert.ok(baseNoBanner > 0);
  // Enemy destroys banner
  e1.x = 3; e1.y = 5; e1.pa = 3;
  const destroyEv = executeSkill(state, e1, resolveSkill(SKILLS.estocada, 3), { x: 4, y: 5 }, undefined, { rng: () => 0.99 });
  assert.ok(destroyEv.some((e) => e.type === 'banner' && (e.action === 'hit' || e.action === 'destroy')));

  // 4) Berserk sacrifices HP (never drops below 1 HP) & passive scales with missing HP
  const saveB = createDefaultSave();
  saveB.heroes.h1.level = 5;
  evolveHeroClass(saveB, 'h1', 'templar');
  const stB = createInitialState(makeFlatStage(8, true), saveB);
  const berserk = stB.units.find((u) => u.id === 'h1')!;
  const foeB = stB.units.find((u) => u.id === 'e1')!;
  berserk.x = 3; berserk.y = 3; berserk.pa = 3;
  foeB.x = 4; foeB.y = 3; foeB.hp = 120;
  const fullHpDmg = calcSkillDamage(stB, berserk, foeB, resolveSkill(SKILLS.golpe_sangrento, 1)).dmg;
  const bEv = executeSkill(stB, berserk, resolveSkill(SKILLS.golpe_sangrento, 1), { x: 4, y: 3 }, undefined, { rng: () => 0.99 });
  assert.ok(bEv.some((e) => e.type === 'self-damage'));
  assert.ok(berserk.hp < berserk.maxHp && berserk.hp >= 1);
  const lowHpDmg = calcSkillDamage(stB, berserk, foeB, resolveSkill(SKILLS.golpe_sangrento, 1)).dmg;
  assert.ok(lowHpDmg >= fullHpDmg);

  // 5) Assassin troca_sombria swaps positions & vulnerable dramatically boosts backstab
  assassin.x = 2; assassin.y = 7; assassin.pa = 3;
  e1.x = 4; e1.y = 7; e1.hp = 120; e1.facing = 'E';
  const swapEv = executeSkill(state, assassin, resolveSkill(SKILLS.troca_sombria, 1), { x: 4, y: 7 }, undefined, { rng: () => 0.99 });
  assert.ok(swapEv.some((e) => e.type === 'swap'));
  assert.equal(assassin.x, 4);
  assert.equal(e1.x, 2);
  assert.ok(e1.statuses.vulnerable >= 1);

  // Vulnerable + backstab bonus check
  assassin.x = 1; assassin.y = 7; // behind e1 (facing E)
  e1.statuses.vulnerable = 0;
  const backNoVuln = calcSkillDamage(state, assassin, e1, resolveSkill(SKILLS.ataque_duplo, 1)).dmg;
  e1.statuses.vulnerable = 2;
  const backWithVuln = calcSkillDamage(state, assassin, e1, resolveSkill(SKILLS.ataque_duplo, 1)).dmg;
  assert.ok(backWithVuln > Math.round(backNoVuln * 1.25), 'Vulnerable should boost backstab by more than flat +25%');
});

test('skill cooldown blocks reuse, previews reason, decrements on turn start, and AI skips it', () => {
  const save = createDefaultSave();
  save.heroes.h1.level = 5;
  evolveHeroClass(save, 'h1', 'knight'); // Lanceiro: estocada_perfurante has cooldown 1
  const state = createInitialState(makeFlatStage(8, true), save);
  const lancer = state.units.find((u) => u.id === 'h1')!;
  const foe = state.units.find((u) => u.id === 'e1')!;
  state.units.find((u) => u.id === 'h2')!.alive = false;
  state.units.find((u) => u.id === 'h3')!.alive = false;
  state.units.find((u) => u.id === 'e2')!.alive = false;
  state.units.find((u) => u.id === 'e3')!.alive = false;

  lancer.x = 2; lancer.y = 4; lancer.pa = 3; lancer.pm = 0;
  foe.x = 4; foe.y = 4; foe.hp = 140;

  const pierce = resolveSkill(SKILLS.estocada_perfurante, 1);
  assert.equal(pierce.cooldown, 1);

  const castEv = executeSkill(state, lancer, pierce, { x: 4, y: 4 }, undefined, { rng: () => 0.99 });
  assert.ok(castEv.some((e) => e.type === 'attack' && e.skillId === 'estocada_perfurante'));
  assert.equal(lancer.skillCooldowns?.estocada_perfurante, 1);

  // Preview reports cooldown and executeSkill rejects reuse
  lancer.pa = 3;
  const pv = previewSkill(state, lancer, pierce, { x: 4, y: 4 });
  assert.equal(pv.valid, false);
  assert.match(pv.reason ?? '', /Recarga/i);
  const blockedEv = executeSkill(state, lancer, pierce, { x: 4, y: 4 }, undefined, { rng: () => 0.99 });
  assert.equal(blockedEv.length, 0);

  // AI skips skill while on cooldown
  const aiDec = chooseBestAction(state, lancer, SKILLS);
  assert.notEqual(aiDec.skill?.id, 'estocada_perfurante');

  // Turn start decrements and clears cooldown
  state.activeIdx = state.turnOrder.indexOf(lancer.id);
  startActiveTurn(state);
  assert.equal(lancer.skillCooldowns?.estocada_perfurante, undefined);
  const pvReady = previewSkill(state, lancer, pierce, { x: 4, y: 4 });
  assert.equal(pvReady.valid, true);
});

test('berserk skills have extended range/line growth and cross2 AoE preview', () => {
  const corte1 = resolveSkill(SKILLS.golpe_sangrento, 1);
  const corte2 = resolveSkill(SKILLS.golpe_sangrento, 2);
  assert.equal(corte1.maxRange, 1);
  assert.equal(corte2.maxRange, 2);

  const feroz1 = resolveSkill(SKILLS.furia_sanguinaria, 1);
  const feroz3 = resolveSkill(SKILLS.furia_sanguinaria, 3);
  assert.equal(feroz1.aoe, 'line');
  assert.equal(feroz1.lineLength, 2);
  assert.equal(feroz1.maxRange, 2);
  assert.equal(feroz3.lineLength, 3);
  assert.equal(feroz3.maxRange, 3);

  const onda1 = resolveSkill(SKILLS.onda_colera, 1);
  assert.equal(onda1.aoe, 'cross2');
  const save = createDefaultSave();
  save.heroes.h1.level = 5;
  evolveHeroClass(save, 'h1', 'templar');
  const st = createInitialState(makeFlatStage(9, true), save);
  const berserk = st.units.find((u) => u.id === 'h1')!;
  berserk.x = 4; berserk.y = 4; berserk.pa = 3;
  const pv = previewSkill(st, berserk, onda1, { x: 4, y: 4 });
  assert.equal(pv.valid, true);
  assert.equal(pv.affectedTiles.length, 13, 'cross2 hits all 8 surrounding + 4 cardinal +2 + self');
  assert.ok((pv.hpCost ?? 0) > 0, 'preview includes HP sacrifice cost');
});

test('terremoto_ymir telegraphs for 1 turn, ignores pillar cover, and detonates with damage and knockback', () => {
  const save = createDefaultSave();
  const state = createInitialState(makeFlatStage(10, true), save);
  const caster = state.units.find((u) => u.id === 'e1')!;
  const hero = state.units.find((u) => u.id === 'h1')!;
  state.units.find((u) => u.id === 'h2')!.alive = false;
  state.units.find((u) => u.id === 'h3')!.alive = false;
  state.units.find((u) => u.id === 'e2')!.alive = false;
  state.units.find((u) => u.id === 'e3')!.alive = false;

  caster.x = 4; caster.y = 4; caster.pa = 2; caster.pm = 0; caster.hp = 200; caster.maxHp = 200;
  hero.x = 6; hero.y = 4; hero.hp = 200; hero.maxHp = 200; hero.def = 0;
  // Place a pillar between caster and hero — terremoto_ymir must ignore it
  setLayerProp(state.stage, 'base', 5, 4, 'pillar');
  state.props['5,4'] = 'pillar';

  const skill = resolveSkill(SKILLS.terremoto_ymir, 1);
  assert.equal(skill.castTurns, 1);
  assert.equal(skill.ignoreObstacles, true);

  const startEv = executeSkill(state, caster, skill, { x: 4, y: 4 }, undefined, { rng: () => 0.99 });
  assert.ok(startEv.some((e) => e.type === 'cast-start' && e.skillId === 'terremoto_ymir'));
  assert.equal(state.pendingCasts.length, 1);
  assert.equal(hero.hp, 200, 'Telegraphed cast must NOT deal immediate damage');
  assert.equal(isCastTileBlocked(state, state.pendingCasts[0], { x: 6, y: 4 }), false);

  // Trigger caster's next turn -> detonation
  state.activeIdx = state.turnOrder.indexOf(caster.id);
  const detEv = startActiveTurn(state);
  assert.ok(detEv.some((e) => e.type === 'cast-detonate' && e.skillId === 'terremoto_ymir'));
  assert.equal(state.pendingCasts.length, 0);
  assert.ok(hero.hp < 200, 'Hero inside diamond3 must take damage despite pillar');
  assert.equal(hero.x, 7, 'Hero should be knocked back 1 tile east by terremoto_ymir');
});

test('sopro_tempestade respects blocking obstacles so covered heroes take zero damage', () => {
  const save = createDefaultSave();
  const state = createInitialState(makeFlatStage(10, true), save);
  const caster = state.units.find((u) => u.id === 'e1')!;
  const coveredHero = state.units.find((u) => u.id === 'h1')!;
  const exposedHero = state.units.find((u) => u.id === 'h2')!;
  state.units.find((u) => u.id === 'h3')!.alive = false;
  state.units.find((u) => u.id === 'e2')!.alive = false;
  state.units.find((u) => u.id === 'e3')!.alive = false;

  caster.x = 1; caster.y = 4; caster.pa = 2; caster.pm = 0;
  coveredHero.x = 6; coveredHero.y = 4; coveredHero.hp = 180; coveredHero.maxHp = 180; coveredHero.mdef = 0;
  exposedHero.x = 4; exposedHero.y = 6; exposedHero.hp = 180; exposedHero.maxHp = 180; exposedHero.mdef = 0;

  // Pillar directly between target (4,4) and coveredHero (6,4)
  setLayerProp(state.stage, 'base', 5, 4, 'pillar');
  state.props['5,4'] = 'pillar';

  const skill = resolveSkill(SKILLS.sopro_tempestade, 1);
  const startEv = executeSkill(state, caster, skill, { x: 4, y: 4 }, undefined, { rng: () => 0.99 });
  assert.ok(startEv.some((e) => e.type === 'cast-start' && e.blockedByObstacles === true));
  const cast = state.pendingCasts[0];
  assert.equal(isCastTileBlocked(state, cast, { x: 6, y: 4 }), true);
  assert.equal(isCastTileBlocked(state, cast, { x: 4, y: 6 }), false);

  state.activeIdx = state.turnOrder.indexOf(caster.id);
  startActiveTurn(state);

  assert.equal(coveredHero.hp, 180, 'Hero behind pillar must be completely protected');
  assert.equal(coveredHero.statuses.vulnerable, 0);
  assert.ok(exposedHero.hp < 180, 'Exposed hero must take storm damage');
  assert.ok(exposedHero.statuses.vulnerable >= 1, 'Exposed hero must receive vulnerable status');
});

test('meteoro_convergente divides total damage across living heroes inside the AoE', () => {
  const runScenario = (heroCount: number): number[] => {
    const save = createDefaultSave();
    const state = createInitialState(makeFlatStage(10, true), save);
    const caster = state.units.find((u) => u.id === 'e1')!;
    const h1 = state.units.find((u) => u.id === 'h1')!;
    const h2 = state.units.find((u) => u.id === 'h2')!;
    const h3 = state.units.find((u) => u.id === 'h3')!;
    state.units.find((u) => u.id === 'e2')!.alive = false;
    state.units.find((u) => u.id === 'e3')!.alive = false;

    caster.x = 1; caster.y = 4; caster.pa = 2; caster.pm = 0;
    const heroes = [h1, h2, h3];
    const coords = [
      { x: 4, y: 4 },
      { x: 5, y: 4 },
      { x: 3, y: 4 },
    ];
    heroes.forEach((h, i) => {
      h.alive = i < heroCount;
      h.x = coords[i].x;
      h.y = coords[i].y;
      h.hp = 200;
      h.maxHp = 200;
      h.mdef = 0;
    });

    const skill = resolveSkill(SKILLS.meteoro_convergente, 1);
    executeSkill(state, caster, skill, { x: 4, y: 4 }, undefined, { rng: () => 0.99 });
    state.activeIdx = state.turnOrder.indexOf(caster.id);
    startActiveTurn(state);
    return heroes.slice(0, heroCount).map((h) => 200 - h.hp);
  };

  const [soloDmg] = runScenario(1);
  const groupDmgs = runScenario(3);
  assert.ok(soloDmg >= 100, `Expected heavy solo damage, got ${soloDmg}`);
  for (const d of groupDmgs) {
    assert.ok(d > 0 && d < soloDmg * 0.5, `Expected split damage (~1/3 of ${soloDmg}), got ${d}`);
  }
  assert.ok(Math.abs(groupDmgs[0] * 3 - soloDmg) <= 3, `Group split sum should match solo hit (${groupDmgs[0]}*3 vs ${soloDmg})`);
});

test('defeating caster before detonation cancels pending telegraphed cast cleanly', () => {
  const save = createDefaultSave();
  const state = createInitialState(makeFlatStage(10, true), save);
  const caster = state.units.find((u) => u.id === 'e1')!;
  const hero = state.units.find((u) => u.id === 'h1')!;
  const bystander = state.units.find((u) => u.id === 'e2')!;
  state.units.find((u) => u.id === 'h2')!.alive = false;
  state.units.find((u) => u.id === 'h3')!.alive = false;
  state.units.find((u) => u.id === 'e3')!.alive = false;

  caster.x = 4; caster.y = 4; caster.pa = 2; caster.hp = 5; caster.maxHp = 100;
  hero.x = 5; hero.y = 4; hero.pa = 2; hero.hp = 200; hero.maxHp = 200;
  bystander.x = 8; bystander.y = 8; bystander.hp = 100;

  const skill = resolveSkill(SKILLS.terremoto_ymir, 1);
  executeSkill(state, caster, skill, { x: 4, y: 4 }, undefined, { rng: () => 0.99 });
  assert.equal(state.pendingCasts.length, 1);

  // Hero finishes off the caster before its next turn
  const atk = resolveSkill(SKILLS.escudo_juizo, 1);
  const killEv = executeSkill(state, hero, atk, { x: 4, y: 4 }, undefined, { rng: () => 0.99 });
  assert.ok(killEv.some((e) => e.type === 'cast-cancel' && e.casterId === caster.id), 'Killing caster must emit cast-cancel');
  assert.equal(state.pendingCasts.length, 0, 'Pending cast must be cleared immediately on defeat');

  state.activeIdx = state.turnOrder.indexOf(bystander.id);
  startActiveTurn(state);
  assert.equal(hero.hp, 200, 'Canceled cast must never deal damage');
});

test('all stage JSONs with telegraphed skills pass validateStage and reference valid SKILLS', () => {
  const files = [
    'assets/stages/esgoto-5-cisterna.json',
    'assets/stages/esgoto-6-fosso-hidra.json',
    'assets/stages/cliff-of-harpies.json',
    'assets/stages/broken-wind-bridge.json',
    'assets/stages/shattered-sky-altar.json',
    'assets/stages/stage4-cidadela.json',
    'assets/stages/stage5-santuario.json',
  ];
  const telegraphedIds = new Set(['terremoto_ymir', 'sopro_tempestade', 'meteoro_convergente', 'detonacao_sucata']);
  for (const file of files) {
    const raw = fs.readFileSync(file, 'utf8');
    const parsed = parseStageJson(raw);
    assert.ok(parsed.stage && !parsed.error, `${file} failed to parse: ${parsed.error}`);
    const report = validateStage(parsed.stage);
    assert.equal(report.errors.length, 0, `${file} has validation errors: ${report.errors.join('; ')}`);
    let foundTelegraphed = 0;
    for (const s of parsed.stage.spawns) {
      for (const sid of s.skills ?? []) {
        assert.ok(SKILLS[sid], `${file} unit ${s.id} references unknown skill "${sid}"`);
        if (s.team === 'enemy' && telegraphedIds.has(sid)) foundTelegraphed++;
      }
    }
    assert.ok(foundTelegraphed >= 1, `${file} should assign at least 1 telegraphed skill to an enemy`);
  }
});

test('equal stage-clear XP awards identical base XP to all heroes with kill bonus to the killer', () => {
  const save = createDefaultSave();
  const state = createInitialState(makeFlatStage(8, true), save);
  const killer = state.units.find((u) => u.id === 'h1')!;
  const support = state.units.find((u) => u.id === 'h2')!;
  const foe = state.units.find((u) => u.id === 'e1')!;
  state.units.find((u) => u.id === 'h3')!.alive = false;
  state.units.find((u) => u.id === 'e2')!.alive = false;
  state.units.find((u) => u.id === 'e3')!.alive = false;

  killer.x = 3; killer.y = 4; killer.pa = 2;
  support.x = 1; support.y = 4;
  foe.x = 4; foe.y = 4; foe.hp = 200; foe.maxHp = 200; foe.def = 0;

  const expectedStageXp = computeStageClearXp(state);
  const atk = resolveSkill(SKILLS.escudo_juizo, 1);

  // Non-lethal hit must grant 0 XP
  executeSkill(state, killer, atk, { x: 4, y: 4 }, save, { rng: () => 0.99 });
  assert.equal(state.xpEarnedThisBattle[killer.id] ?? 0, 0, 'Non-lethal attack must grant 0 individual XP');

  // Lethal blow clears stage -> killer gets stageXp + KILL_BONUS_XP; support & reserve get stageXp
  killer.pa = 2;
  foe.x = 4; foe.y = 4; // escudo_juizo knocked foe back 1 tile on the first hit
  foe.hp = 1;
  executeSkill(state, killer, atk, { x: 4, y: 4 }, save, { rng: () => 0.99 });
  assert.equal(state.ended, true);
  assert.equal(state.xpEarnedThisBattle[killer.id], expectedStageXp + KILL_BONUS_XP);
  assert.equal(state.xpEarnedThisBattle[support.id], expectedStageXp);
  assert.equal(state.xpEarnedThisBattle['h4'], expectedStageXp, 'Reserve hero must also receive equal stage clear XP');
});

test('enemy knockback skills have cooldown 2 and respect ENEMY_KB_CHANCE', () => {
  assert.equal(ENEMY_KB_CHANCE, 0.30);
  assert.equal(resolveSkill(SKILLS.empurrao_cano, 1).cooldown, 2);
  assert.equal(resolveSkill(SKILLS.empurrao_cano, 3).kb, 1);
  assert.equal(Boolean(SKILLS.bomba_sucata.arcShot), false);
  assert.equal(resolveSkill(SKILLS.bomba_sucata, 1).maxRange, 2);
  assert.equal(resolveSkill(SKILLS.bomba_sucata, 2).maxRange, 3);
  assert.equal(resolveSkill(SKILLS.bomba_sucata, 1).cooldown, 2);
  assert.equal(resolveSkill(SKILLS.bomba_sucata, 1).kb ?? 0, 0);
  assert.equal(resolveSkill(SKILLS.bomba_sucata, 3).kb ?? 0, 0);
  assert.equal(resolveSkill(SKILLS.bomba_pressao, 1).aoe, 'cross');
  assert.equal(resolveSkill(SKILLS.bomba_pressao, 1).kb, 1);
  assert.equal(resolveSkill(SKILLS.rajada_vento, 1).cooldown, 2);

  const runKb = (roll: number): number => {
    const save = createDefaultSave();
    const state = createInitialState(makeFlatStage(8, true), save);
    const foe = state.units.find((u) => u.id === 'e1')!;
    const hero = state.units.find((u) => u.id === 'h1')!;
    state.units.find((u) => u.id === 'h2')!.alive = false;
    state.units.find((u) => u.id === 'h3')!.alive = false;
    state.units.find((u) => u.id === 'e2')!.alive = false;
    state.units.find((u) => u.id === 'e3')!.alive = false;
    foe.x = 3; foe.y = 4; foe.pa = 2;
    hero.x = 4; hero.y = 4; hero.hp = 200; hero.maxHp = 200;
    const sk = resolveSkill(SKILLS.empurrao_cano, 1);
    const ev = executeSkill(state, foe, sk, { x: 4, y: 4 }, undefined, { rng: () => roll });
    if (roll >= ENEMY_KB_CHANCE) {
      assert.ok(ev.some((e) => e.type === 'status' && /RESISTIU/i.test(e.label)));
    }
    return hero.x;
  };

  assert.equal(runKb(0.95), 4, 'High RNG roll must resist enemy knockback');
  assert.equal(runKb(0.1), 5, 'Low RNG roll must apply enemy knockback');
});

test('Act I moral choices apply subtle combat bonuses and persist cleanly', () => {
  const stBase = createInitialState(makeFlatStage(8, true), createDefaultSave());
  const hBase = stBase.units.find((u) => u.id === 'h1')!;

  const saveAgg = createDefaultSave();
  saveAgg.moralChoices = { esgoto4: 'absorb', esgoto6: 'leak' };
  const stAgg = createInitialState(makeFlatStage(8, true), saveAgg);
  const hAgg = stAgg.units.find((u) => u.id === 'h1')!;
  assert.equal(hAgg.elemDmgPct - hBase.elemDmgPct, 6);
  assert.equal(stAgg.fury - stBase.fury, 10);

  const saveDef = createDefaultSave();
  saveDef.moralChoices = { esgoto4: 'share', esgoto6: 'hold' };
  const stDef = createInitialState(makeFlatStage(8, true), saveDef);
  const hDef = stDef.units.find((u) => u.id === 'h1')!;
  assert.equal(hDef.startShield - hBase.startShield, 30, 'share (+12) + hold (+18) should total +30 startShield');
  assert.equal(stDef.fury, stBase.fury);
});

test('h6 Guardião evolves into Bastião (summons Earth Drake providing cover & cancels casts) and Draco (flying & immune to ringout)', () => {
  // 1) Bastião: Earth Drake summon + LOS cover + cast-cancel + excluded from defeat/XP
  const saveB = createDefaultSave();
  assert.ok(saveB.heroes.h6, 'Default save must include h6 Guardião');
  saveB.heroes.h6.level = 5;
  assert.equal(evolveHeroClass(saveB, 'h6', 'bastion'), true);
  const stB = createInitialState(makeFlatStage(10, true), saveB, [
    { heroId: 'h6', x: 3, y: 4 },
  ]);
  const bastion = stB.units.find((u) => u.id === 'h6')!;
  const foe = stB.units.find((u) => u.id === 'e1')!;
  const other = stB.units.find((u) => u.id === 'e2')!;
  stB.units.find((u) => u.id === 'e3')!.alive = false;
  foe.x = 6; foe.y = 4; foe.pa = 2; foe.hp = 200; foe.maxHp = 200;
  other.x = 8; other.y = 8;
  bastion.pa = 3;

  const summonSk = resolveSkill(SKILLS.invocar_draco_terra, 1);
  executeSkill(stB, bastion, summonSk, { x: 4, y: 4 }, saveB);
  const drake = stB.units.find((u) => u.isSummon && u.ownerId === 'h6')!;
  assert.ok(drake, 'Earth Drake must be spawned');
  assert.equal(drake.sprite, 'earth-drake');
  assert.equal(drake.providesCover, true);

  // Drake blocks LOS for blockedByObstacles cast centered at (6,4) toward bastion at (3,4)
  const blocked = isCastTileBlocked(
    stB,
    { losOrigin: { x: 6, y: 4 }, blockedByObstacles: true },
    { x: 3, y: 4 }
  );
  assert.equal(blocked, true, 'Earth Drake must shield units behind it from telegraphed casts');

  // Rugido do Guardião cancels enemy pending cast
  executeSkill(stB, foe, resolveSkill(SKILLS.terremoto_ymir, 1), { x: 6, y: 4 }, undefined, { rng: () => 0.99 });
  assert.equal(stB.pendingCasts.length, 1);
  bastion.pa = 3; bastion.x = 5; bastion.y = 4;
  const roarEv = executeSkill(stB, bastion, resolveSkill(SKILLS.rugido_guardiao, 1), { x: 6, y: 4 }, saveB, { rng: () => 0.99 });
  assert.ok(roarEv.some((e) => e.type === 'cast-cancel'), 'Rugido do Guardião must cancel enemy telegraphed casts');
  assert.equal(stB.pendingCasts.length, 0);

  // 2) Draco: transforms into flying Draco Voador and CANNOT be ring-out pushed off the abyss
  const saveD = createDefaultSave();
  saveD.heroes.h6.level = 5;
  assert.equal(evolveHeroClass(saveD, 'h6', 'draco'), true);
  const stD = createInitialState(makeFlatStage(8, true), saveD, [
    { heroId: 'h6', x: 6, y: 4 },
  ]);
  const draco = stD.units.find((u) => u.id === 'h6')!;
  const pusher = stD.units.find((u) => u.id === 'e1')!;
  stD.units.find((u) => u.id === 'e2')!.alive = false;
  stD.units.find((u) => u.id === 'e3')!.alive = false;
  draco.pa = 3; draco.hp = 200; draco.maxHp = 200;
  pusher.x = 5; pusher.y = 4; pusher.pa = 2;

  executeSkill(stD, draco, resolveSkill(SKILLS.forma_draco, 1), { x: 6, y: 4 }, saveD);
  assert.equal(draco.sprite, 'draco-wing');
  assert.equal(draco.flying, true);
  assert.equal(draco.immuneToRingout, true);

  // Edge knockback at x=6 toward border x=7 -> stays safely on tile, emits VOOU! (IMUNE)
  const kbPv = predictKnockback(stD, { x: 5, y: 4 }, draco, 2);
  assert.equal(kbPv.outcome, 'none', 'Draco Voador must never predict ringout');
  const pushEv = executeSkill(stD, pusher, resolveSkill(SKILLS.empurrao_cano, 1), { x: 6, y: 4 }, undefined, { rng: () => 0.1 });
  assert.equal(draco.alive, true, 'Draco Voador must survive abyss knockback');
  assert.equal(draco.x, 6);
  assert.ok(pushEv.some((e) => e.type === 'status' && /VOOU/i.test(e.label)));
});

test('Thief and Assassin rebalance: Corte Gêmeo executes 2 real hits and outscales Corte Furtivo; Olho Letal outscales Instinto Ladino', () => {
  const save = createDefaultSave();
  save.heroes.h4.level = 5;
  assert.equal(evolveHeroClass(save, 'h4', 'assassin'), true);
  const st = createInitialState(makeFlatStage(8, true), save, [{ heroId: 'h4', x: 3, y: 4 }]);
  const assassin = st.units.find((u) => u.id === 'h4')!;
  const foe = st.units.find((u) => u.id === 'e1')!;
  st.units.find((u) => u.id === 'e2')!.alive = false;
  st.units.find((u) => u.id === 'e3')!.alive = false;
  assassin.pa = 3;
  foe.x = 4; foe.y = 4; foe.hp = 200; foe.maxHp = 200; foe.def = 0;

  const corteFurtivo1 = resolveSkill(SKILLS.golpe_sombra, 1);
  const corteGemeo1 = resolveSkill(SKILLS.ataque_duplo, 1);
  assert.equal(corteGemeo1.hits, 2);
  assert.ok((corteGemeo1.dmg ?? 0) * 2 > (corteFurtivo1.dmg ?? 0) * 2, 'Corte Gêmeo (2 PA) must outdamage 2× Corte Furtivo (1 PA)');

  const ev = executeSkill(st, assassin, corteGemeo1, { x: 4, y: 4 }, save, { rng: () => 0.99 });
  const dmgEvents = ev.filter((e) => e.type === 'damage' && e.unitId === foe.id);
  assert.equal(dmgEvents.length, 2, 'Corte Gêmeo must emit 2 distinct damage events');
  assert.ok(foe.statuses.vulnerable >= 1);

  for (const lv of [1, 2, 3] as const) {
    const t1 = SKILLS.instinto_ladino.levels[lv - 1];
    const t2 = SKILLS.olho_letal.levels[lv - 1];
    assert.ok((t2.extraBackstabPct ?? 0) > (t1.extraBackstabPct ?? 0), `Olho Letal Lv${lv} backstab must exceed Instinto Ladino`);
    assert.ok((t2.turnStartShield ?? 0) > (t1.turnStartShield ?? 0), `Olho Letal Lv${lv} shield must exceed Instinto Ladino`);
  }
});

test('global Tier 1 vs Tier 2 balance invariants and Draco ultimate cap', () => {
  for (const lv of [1, 2, 3] as const) {
    const i = lv - 1;
    // Archer T1 vs Hunter T2 passive
    assert.ok(
      (SKILLS.mira_vento.levels[i].extraElevPct ?? 0) > (SKILLS.olho_altitude.levels[i].extraElevPct ?? 0),
      `Mira dos Ventos Lv${lv} must beat Olho da Altitude high-ground bonus`
    );
    assert.ok(
      (SKILLS.mira_vento.levels[i].extraBackstabPct ?? 0) > (SKILLS.olho_altitude.levels[i].extraBackstabPct ?? 0),
      `Mira dos Ventos Lv${lv} must beat Olho da Altitude backstab bonus`
    );
    // Swordsman T1 vs Knight & Berserk T2 actives
    const est = SKILLS.estocada.levels[i].dmg ?? 0;
    const haste = SKILLS.investida_lanca.levels[i].dmg ?? 0;
    const perf = SKILLS.estocada_perfurante.levels[i].dmg ?? 0;
    const sang = SKILLS.golpe_sangrento.levels[i].dmg ?? 0;
    assert.ok(haste > est, `Golpe de Haste Lv${lv} (1 PA) must outdamage Estocada Real (1 PA)`);
    assert.ok(sang > est, `Corte Sangrento Lv${lv} (1 PA) must outdamage Estocada Real (1 PA)`);
    assert.ok(perf >= est * 1.8, `Lança Perfurante Lv${lv} (2 PA AoE line) must stay competitive vs 2× Estocada Real`);
    // Draco ultimate stays aligned with other Tier 2 ultimates (<= 55 dmg at Lv3)
    const dracoUlt = SKILLS.chama_altos_ceus.levels[i].dmg ?? 0;
    const corsairUlt = SKILLS.salva_canhao.levels[i].dmg ?? 0;
    assert.ok(dracoUlt <= corsairUlt, `Chama dos Altos Céus Lv${lv} must not exceed Salva de Canhão`);
  }
  assert.equal(SKILLS.investida_lanca.name, 'Golpe de Haste');
});

test('getEnemyThreatTiles computes move + attack threat zone and excludes defeated enemies', () => {
  const save = createDefaultSave();
  const st = createInitialState(makeFlatStage(8, false), save, [{ heroId: 'h1', x: 0, y: 0 }]);
  const e1 = st.units.find((u) => u.id === 'e1')!;
  const e2 = st.units.find((u) => u.id === 'e2')!;
  const e3 = st.units.find((u) => u.id === 'e3')!;
  e2.alive = false;
  e3.alive = false;
  e1.x = 4; e1.y = 4;
  e1.pm = 0; e1.maxPm = 2;
  e1.skills = ['estocada']; // 1-range melee skill

  const threats = getEnemyThreatTiles(st, SKILLS);
  assert.ok(threats.length > 0, 'Alive enemy with melee skill must project threat tiles');
  // Max Manhattan distance from (4,4) with maxPm 2 + range 1 is 3
  assert.ok(threats.some((t) => t.x === 7 && t.y === 4), 'Tile at distance maxPm+range (7,4) must be threatened');
  assert.ok(!threats.some((t) => t.x === 0 && t.y === 0), 'Distant hero tile (0,0) must not be threatened');

  e1.alive = false;
  assert.equal(getEnemyThreatTiles(st, SKILLS).length, 0, 'Defeated enemies must project no threat tiles');
});

test('AI prefers multi-hit Corte Gêmeo over Corte Furtivo and prioritizes Rugido do Guardião against active casts', () => {
  // 1) Assassin AI chooses Corte Gêmeo (16x2 = 32) over Corte Furtivo (12) when at 2 PA
  const saveA = createDefaultSave();
  saveA.heroes.h4.level = 5;
  assert.equal(evolveHeroClass(saveA, 'h4', 'assassin'), true);
  const stA = createInitialState(makeFlatStage(8, true), saveA, [{ heroId: 'h4', x: 3, y: 4 }]);
  const ass = stA.units.find((u) => u.id === 'h4')!;
  const foeA = stA.units.find((u) => u.id === 'e1')!;
  stA.units.find((u) => u.id === 'e2')!.alive = false;
  stA.units.find((u) => u.id === 'e3')!.alive = false;
  ass.pa = 2; ass.pm = 0; ass.skills = ['golpe_sombra', 'ataque_duplo'];
  ass.skillLevels = { ...ass.skillLevels, golpe_sombra: 1, ataque_duplo: 1 };
  foeA.x = 4; foeA.y = 4; foeA.hp = 200; foeA.maxHp = 200; foeA.def = 0;
  const decA = chooseBestAction(stA, ass, SKILLS);
  assert.equal(decA.skill?.id, 'ataque_duplo', 'AI must recognize Corte Gêmeo 2-hit total damage');

  // 2) Bastião AI prioritizes Rugido do Guardião when enemy is actively casting a telegraphed AoE
  const saveB = createDefaultSave();
  saveB.heroes.h6.level = 5;
  assert.equal(evolveHeroClass(saveB, 'h6', 'bastion'), true);
  const stB = createInitialState(makeFlatStage(8, true), saveB, [{ heroId: 'h6', x: 4, y: 4 }]);
  const bast = stB.units.find((u) => u.id === 'h6')!;
  const foeB = stB.units.find((u) => u.id === 'e1')!;
  stB.units.find((u) => u.id === 'e2')!.alive = false;
  stB.units.find((u) => u.id === 'e3')!.alive = false;
  bast.pa = 2; bast.pm = 0; bast.skills = ['corte_brasa', 'rugido_guardiao'];
  bast.skillLevels = { ...bast.skillLevels, corte_brasa: 1, rugido_guardiao: 1 };
  foeB.x = 5; foeB.y = 4; foeB.hp = 200; foeB.maxHp = 200; foeB.pa = 2;
  foeB.skills = ['terremoto_ymir'];
  executeSkill(stB, foeB, resolveSkill(SKILLS.terremoto_ymir, 1), { x: 5, y: 4 }, undefined, { rng: () => 0.99 });
  assert.equal(stB.pendingCasts.length, 1);
  const decB = chooseBestAction(stB, bast, SKILLS);
  assert.equal(decB.skill?.id, 'rugido_guardiao', 'AI must prioritize Rugido do Guardião to cancel active enemy cast');
});

test('MVP tracking (heroDamageMap, heroKillsMap), castsCanceledCount, and Interruptor rank badge', () => {
  const save = createDefaultSave();
  save.heroes.h6.level = 5;
  assert.equal(evolveHeroClass(save, 'h6', 'bastion'), true);
  const eng = new TacticalEngine(makeFlatStage(8, true), SKILLS, save, [
    { heroId: 'h1', x: 3, y: 4 },
    { heroId: 'h6', x: 4, y: 4 },
  ]);
  const st = eng.state;
  const h6 = st.units.find((u) => u.id === 'h6')!;
  const foe = st.units.find((u) => u.id === 'e1')!;
  st.units.find((u) => u.id === 'e2')!.alive = false;
  st.units.find((u) => u.id === 'e3')!.alive = false;
  foe.x = 5; foe.y = 4; foe.hp = 40; foe.maxHp = 40; foe.pa = 2; foe.def = 0;
  foe.skills = ['terremoto_ymir'];
  h6.pa = 3;

  executeSkill(st, foe, resolveSkill(SKILLS.terremoto_ymir, 1), { x: 5, y: 4 }, undefined, { rng: () => 0.99 });
  assert.equal(st.pendingCasts.length, 1);

  executeSkill(st, h6, resolveSkill(SKILLS.rugido_guardiao, 1), { x: 5, y: 4 }, save, { rng: () => 0.99 });
  assert.ok(st.castsCanceledCount >= 1, 'Canceling enemy cast must increment castsCanceledCount');
  assert.ok((st.heroDamageMap.h6 ?? 0) > 0, 'Hero damage map must track damage dealt by h6');

  const rank = computeBattleRank(st);
  assert.ok(rank.highlights.some((h) => /Interruptor/i.test(h)), 'Rank highlights must include Interruptor badge');

  // Finish the enemy with h6
  foe.hp = 10;
  executeSkill(st, h6, resolveSkill(SKILLS.corte_brasa, 1), { x: 5, y: 4 }, save, { rng: () => 0.99 });
  assert.equal(st.heroKillsMap.h6, 1, 'Hero kills map must credit h6');

  const mvp = eng.getBattleMvp();
  assert.ok(mvp && mvp.heroId === 'h6' && mvp.kills === 1 && mvp.damage > 0, 'MVP must select h6 with 1 kill and tracked damage');
});

test('v1.9.4 difficulty rebalance: Boss tanks keep startShield on Turn 1, regen, Juno II bottleneck & Shrine 8 HP / 3% Fury', () => {
  const save = createDefaultSave();
  const bridge = JUNO_STAGES.find((s) => s.id === 'broken-wind-bridge')!;
  const st = createInitialState(bridge, save);

  // Juno II tactical redesign: Sentinela Blindado on bridge, contested shrine at (4,3), Soberana Tempestade Nv 9
  const sentinela = st.units.find((u) => u.name === 'Sentinela Blindado')!;
  assert.ok(sentinela, 'Juno II must deploy Sentinela Blindado tank');
  assert.equal(sentinela.kbResist, 1);
  assert.equal(st.props['4,3'], 'shrine');
  assert.equal(st.props['4,9'], undefined);

  const soberana = st.units.find((u) => u.id === 'e6')!;
  assert.equal(soberana.isBoss, true);
  assert.equal(soberana.lvl, 9);
  assert.equal(soberana.kbResist, 1);
  assert.equal(soberana.statuses.shield, 135, 'Mini-Boss must spawn with startShield');
  assert.equal(soberana.skillLevels?.raio_borrasca, 3, 'Lv 9 boss unlocks Lv 3 enemy skills');

  // Boss preserves startShield through Turn 1 startActiveTurn!
  st.turnNumber = 1;
  st.activeIdx = st.turnOrder.indexOf(soberana.id);
  startActiveTurn(st, save);
  assert.equal(soberana.statuses.shield, 135, 'Boss startShield must survive Turn 1');

  // Act Boss (Matriarca Rainha) has kbResist 2, startShield 170, regenPerTurn 20
  const altar = JUNO_STAGES.find((s) => s.id === 'shattered-sky-altar')!;
  const stAltar = createInitialState(altar, save);
  const matriarca = stAltar.units.find((u) => u.isBoss)!;
  assert.equal(matriarca.kbResist, 2);
  assert.equal(matriarca.statuses.shield, 170);
  matriarca.hp = 500;
  stAltar.activeIdx = stAltar.turnOrder.indexOf(matriarca.id);
  const bossEvs = startActiveTurn(stAltar, save);
  assert.ok(bossEvs.some((e) => e.type === 'heal' && e.amount === 20), 'Act Boss regenerates HP per turn');
  assert.equal(matriarca.hp, 520);

  // Shrine heals 8 HP at turn start without granting extra Fury
  const h1 = st.units.find((u) => u.id === 'h1')!;
  h1.hp = 40;
  h1.x = 4; h1.y = 3;
  st.fury = 0;
  st.activeIdx = st.turnOrder.indexOf(h1.id);
  const heroEvs = startActiveTurn(st, save);
  assert.ok(heroEvs.some((e) => e.type === 'heal' && e.amount === 8));
  assert.equal(st.fury, 0);
});

test('v1.9.8 Bastion & Draco rework: revenge on Bastion only, Earth Drake Lv 2+ Vínculo de Escama, Draco 100% FOR + flying skill bar', () => {
  const save = createDefaultSave();
  save.heroes.h6.level = 5;
  evolveHeroClass(save, 'h6', 'bastion');
  save.heroes.h6.skills.carapaca_draconica = 2;
  save.heroes.h6.skills.invocar_draco_terra = 2;
  save.heroes.h6.skills.rugido_guardiao = 1;
  save.heroes.h6.equippedSkills = ['invocar_draco_terra', 'rugido_guardiao', 'carapaca_draconica'];

  const stage = makeFlatStage(8, true);
  const state = createInitialState(stage, save, [
    { heroId: 'h6', x: 2, y: 2 },
    { heroId: 'h1', x: 3, y: 2 },
  ]);
  const bastion = state.units.find((u) => u.id === 'h6')!;
  const ally = state.units.find((u) => u.id === 'h1')!;
  const foe = state.units.find((u) => u.team === 'enemy')!;
  bastion.x = 2; bastion.y = 2; bastion.pa = 3;
  ally.x = 3; ally.y = 2;
  foe.x = 2; foe.y = 3;

  // Lv 2 Earth Drake unlocks Vínculo de Escama
  executeSkill(state, bastion, resolveSkill(SKILLS.invocar_draco_terra, 2), { x: 3, y: 3 });
  const drake = state.units.find((u) => u.isSummon && u.ownerId === bastion.id)!;
  assert.ok(drake, 'Earth Drake should be summoned');
  assert.deepEqual(drake.skills, ['mordida_magma', 'vinculo_escama']);

  // Direct hit on Earth Drake does NOT charge Bastion's revenge
  const drakeEvs = executeSkill(state, foe, resolveSkill(SKILLS.estocada, 1), { x: drake.x, y: drake.y });
  assert.ok(drakeEvs.length > 0);
  assert.equal(bastion.revengeChargePct ?? 0, 0, 'Hits on the Drake must not charge Bastion revenge');

  // Direct hit on Bastion DOES charge revenge
  const baseDmg = calcSkillDamage(state, bastion, foe, resolveSkill(SKILLS.rugido_guardiao, 1)).dmg;
  applyDamage(state, bastion, 20, '#ef4444', [], 'GOLPE', foe);
  assert.equal(bastion.revengeChargePct, 15, 'Direct hit on Bastion charges +15% revenge');
  const chargedDmg = calcSkillDamage(state, bastion, foe, resolveSkill(SKILLS.rugido_guardiao, 1)).dmg;
  assert.ok(chargedDmg > baseDmg, 'Revenge charge must amplify Bastion next attack damage');

  // Using Rugido do Guardião consumes revenge charge
  bastion.pa = 3;
  executeSkill(state, bastion, resolveSkill(SKILLS.rugido_guardiao, 1), { x: bastion.x, y: bastion.y });
  assert.equal(bastion.revengeChargePct, 0, 'Revenge charge resets after hitting');

  // Earth Drake Lv 2 Vínculo de Escama absorbs part of direct damage on guarded ally
  drake.pa = 2;
  executeSkill(state, drake, resolveSkill(SKILLS.vinculo_escama, 2), { x: ally.x, y: ally.y });
  assert.equal(ally.guardByUnitId, drake.id);
  assert.equal(ally.guardSharePct, 40);
  const drakeHpBefore = drake.hp + drake.statuses.shield;
  const allyHpBefore = ally.hp + ally.statuses.shield;
  applyDamage(state, ally, 20, '#ef4444', [], 'GOLPE', foe);
  assert.ok(drake.hp + drake.statuses.shield < drakeHpBefore, 'Guarding Drake absorbs redirected damage');
  assert.equal(allyHpBefore - (ally.hp + ally.statuses.shield), 12, 'Guarded ally takes reduced damage (60%)');

  // Draco rework: 100% STR (atk) scaling + exclusive flying skill bar
  for (const sid of ['sopro_celeste', 'rasante_garras', 'rajada_asas', 'mergulho_garras', 'chama_altos_ceus']) {
    assert.equal(SKILLS[sid].statType, 'atk', `${sid} must scale with STR (atk)`);
  }
  const dracoSave = createDefaultSave();
  dracoSave.heroes.h6.level = 5;
  evolveHeroClass(dracoSave, 'h6', 'draco');
  dracoSave.heroes.h6.skills.forma_draco = 2;
  dracoSave.heroes.h6.skills.sopro_celeste = 1;
  dracoSave.heroes.h6.skills.rasante_garras = 1;
  dracoSave.heroes.h6.equippedSkills = ['forma_draco', 'sopro_celeste', 'rasante_garras'];
  const dracoState = createInitialState(makeFlatStage(8, true), dracoSave, [{ heroId: 'h6', x: 2, y: 2 }]);
  const draco = dracoState.units.find((u) => u.id === 'h6')!;
  draco.pa = 3;
  executeSkill(dracoState, draco, resolveSkill(SKILLS.forma_draco, 2), { x: draco.x, y: draco.y });
  assert.equal(draco.druidForm, 'draco');
  assert.equal(draco.flying, true);
  assert.equal(draco.immuneToRingout, true);
  assert.deepEqual(draco.skills, ['rajada_asas', 'mergulho_garras', 'sopro_celeste', 'forma_draco']);
  assert.equal(draco.skillLevels.rajada_asas, 2, 'Flying skills scale with forma_draco level');
  assert.equal(draco.skillLevels.mergulho_garras, 2);

  // Berserk risk-reward sustain: heals per enemy hit, net HP loss against a single enemy
  const bSave = createDefaultSave();
  bSave.heroes.h1.level = 5;
  evolveHeroClass(bSave, 'h1', 'templar');
  bSave.heroes.h1.skills.onda_colera = 1;
  const bState = createInitialState(makeFlatStage(8, true), bSave);
  const berserk = bState.units.find((u) => u.id === 'h1')!;
  const foes = bState.units.filter((u) => u.team === 'enemy');
  berserk.x = 3; berserk.y = 3; berserk.pa = 3;
  berserk.hp = berserk.maxHp;
  foes[0].x = 3; foes[0].y = 4;
  for (let i = 1; i < foes.length; i++) { foes[i].x = 7; foes[i].y = 7; }
  executeSkill(bState, berserk, resolveSkill(SKILLS.onda_colera, 1), { x: 3, y: 3 });
  const hpAfter1 = berserk.hp;
  assert.ok(hpAfter1 < berserk.maxHp, 'Hitting only 1 enemy must be a net HP loss (12% cost vs 4% heal)');

  berserk.hp = berserk.maxHp; berserk.pa = 3; berserk.skillCooldowns = {};
  foes[0].alive = true; foes[0].hp = 50; foes[0].x = 3; foes[0].y = 4;
  if (foes[1]) { foes[1].alive = true; foes[1].hp = 50; foes[1].x = 4; foes[1].y = 3; }
  if (foes[2]) { foes[2].alive = true; foes[2].hp = 50; foes[2].x = 2; foes[2].y = 3; }
  executeSkill(bState, berserk, resolveSkill(SKILLS.onda_colera, 1), { x: 3, y: 3 });
  assert.ok(berserk.hp > hpAfter1, 'Hitting multiple enemies heals more than hitting 1 enemy');
});







