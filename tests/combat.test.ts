import test from 'node:test';
import assert from 'node:assert/strict';
import { TacticalEngine } from '../src/core/engine.ts';
import { createDefaultSave, setHeroAIRole, upgradeHeroSkill } from '../src/core/progression.ts';
import { SKILLS, resolveSkill } from '../src/data/skills.ts';
import { STAGES } from '../src/data/stages.ts';
import { calcSkillDamage, getEffectiveMaxRange, getProp, getReachable, getTerrain, hasLineOfSight, isTileBlocked, predictKnockback } from '../src/core/rules.ts';
import { createInitialState, executeSkill, startActiveTurn } from '../src/core/combat.ts';
import {
  createBlankStage,
  createLayer,
  ensureStageLayers,
  parseStageJson,
  reindexLayersAsFloors,
  serializeStageToTS,
  syncElevMapFromLayers,
  validateStage,
} from '../src/core/customStages.ts';
import { chooseBestAction } from '../src/core/ai.ts';
import { getEffectiveZ, paintedProject, paintedTileCorners, getPaintedRect } from '../src/render/iso.ts';

test('stage 1 matches painted concept (10x10, 3 harpies) and stages 2-3 are 14x14', () => {
  assert.equal(STAGES.length, 3);
  const s1 = STAGES[0];
  assert.equal(s1.gridSize, 10);
  assert.ok(s1.paintedBackdrop, 'Stage 1 should use painted backdrop config');
  assert.equal(s1.spawns.filter((u) => u.team === 'enemy').length, 3, 'Stage 1 must have exactly 3 harpies');

  assert.equal(STAGES[1].gridSize, 14);
  assert.equal(STAGES[2].gridSize, 14);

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
  const eng = new TacticalEngine(STAGES[0], SKILLS, createDefaultSave());
  const archer = eng.getActive()!;
  assert.equal(archer.id, 'h2');
  const startPos = { x: archer.x, y: archer.y };

  // Pass turn without moving -> advances to next unit (e2 Harpia Garra, spd 15)
  const evPass = eng.endTurn();
  assert.ok(evPass.some((e) => e.type === 'turn-start'));
  assert.notEqual(eng.getActive()?.id, 'h2');

  // Fresh stage: cast skill without moving first
  eng.loadStage(STAGES[0]);
  const a2 = eng.getActive()!;
  const target = eng.state.units.find((u) => u.id === 'e1')!;
  target.x = a2.x - 2; // (0, 2) elev 2 — wide open empty tile!
  target.y = a2.y;
  const oldHp = target.hp;
  const evCast = eng.castSkill('tiro_repulsor', { x: target.x, y: target.y });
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
  assert.equal(upgradeHeroSkill(save, 'h1', 'impacto'), true);
  assert.equal(upgradeHeroSkill(save, 'h1', 'impacto'), true);
  assert.equal(save.heroes.h1.skills.impacto, 3);
  assert.equal(save.heroes.h1.skillPoints, 0);
  assert.equal(upgradeHeroSkill(save, 'h1', 'estocada'), false);

  const impactoLv3 = resolveSkill(SKILLS.impacto, 3);
  assert.equal(impactoLv3.kb, 2);
  assert.equal(impactoLv3.dmg, 38);

  save.heroes.h1.skillPoints = 5;
  assert.equal(upgradeHeroSkill(save, 'h1', 'impacto'), false);

  save.heroes.h1.skills.baluarte_juno = 3;
  const eng = new TacticalEngine(STAGES[0], SKILLS, save);
  eng.state.activeIdx = eng.state.turnOrder.indexOf('h1');
  const startEvs = startActiveTurn(eng.state, save);
  assert.ok(startEvs.some((e) => e.type === 'shield' && e.amount === 20));
});

test('archer passive Olho da Altitude boosts range & high-ground damage', () => {
  const save = createDefaultSave();
  save.heroes.h2.skills.olho_altitude = 3;
  const state = createInitialState(STAGES[0], save);
  const archer = state.units.find((u) => u.id === 'h2')!;
  const harpy = state.units.find((u) => u.id === 'e1')!;

  archer.x = 2; archer.y = 2; // elev 2 on painted Stage 1
  harpy.x = 5; harpy.y = 2; harpy.facing = 'E'; // elev 0 (diff 2, attacking from W = behind!)
  const sk = resolveSkill(SKILLS.flecha_alta, 1);
  assert.equal(getEffectiveMaxRange(state, archer, sk), 5); // 4 base + 1 passive Lv 3 at elev >= 2

  const calc = calcSkillDamage(state, archer, harpy, sk);
  assert.equal(calc.elevModPct, 60); // 30% base (2*15%) + 30% Olho da Altitude Lv 3
  assert.equal(calc.facingTag, 'backstab');
  assert.equal(calc.facingModPct, 48); // 30% backstab + 18% passive Lv 3
});

test('KB 2 triggers Ring-Out on painted Stage 1 cliff edge & awards XP/Level Up', () => {
  const save = createDefaultSave();
  save.heroes.h1.skills.impacto = 3; // KB 2
  const state = createInitialState(STAGES[0], save);
  const knight = state.units.find((u) => u.id === 'h1')!;
  const queen = state.units.find((u) => u.id === 'e3')!;

  // Painted Stage 1 row y=2: (7,2)=0, (8,2)=0, (9,2)=-1 (abyss!)
  knight.x = 6; knight.y = 2;
  queen.x = 7; queen.y = 2;
  queen.hp = 138;

  const sk = resolveSkill(SKILLS.impacto, 3);
  const pv = predictKnockback(state, knight, queen, sk.kb!, knight);
  assert.equal(pv.outcome, 'ringout');

  // Remove other harpies to trigger victory XP bonus too
  state.units.filter((u) => u.team === 'enemy' && u.id !== 'e3').forEach((u) => (u.alive = false));
  const events = executeSkill(state, knight, sk, { x: queen.x, y: queen.y }, save);
  assert.ok(events.some((e) => e.type === 'ringout'));
  assert.equal(queen.alive, false);
  assert.ok(save.heroes.h1.level >= 2);
  assert.ok(save.heroes.h1.skillPoints >= 3);
});

test('knockback into explosive barrel on Stage 1 detonates & deals collateral damage', () => {
  const save = createDefaultSave();
  const state = createInitialState(STAGES[0], save);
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
  assert.equal(getEffectiveMaxRange(state, archer, sk), 4);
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
  assert.equal(getEffectiveMaxRange(state, archer, sk), 5, 'Archer gains +1 range after dragging its layer to top!');
  assert.equal(calcSkillDamage(state, archer, foe, sk).elevModPct, 60, 'Archer gains full high-ground bonus!');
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
