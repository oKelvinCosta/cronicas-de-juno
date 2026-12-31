import type {
  BattleLoot,
  EquipRarity,
  HeroClassId,
  RoAttrKey,
  SaveData,
  SpriteId,
  StageDef,
  StageUnitSpawn,
} from './types.ts';
import { STAGES } from '../data/stages.ts';
import {
  evolveHeroClass,
  isSandboxMode,
  persistSave,
  setHeroLevel,
  upgradeHeroSkill,
} from './progression.ts';
import { createEquipmentInstance } from './drops.ts';

export type TowerFloorKind = 'normal' | 'miniboss' | 'boss';

export const TOWER_RECOMMENDED_LEVEL = 5;
export const TOWER_HEAL_BETWEEN_FLOORS_PCT = 0.25;

/** Arena pool rotated per floor (reuses rich multi-elevation & ring-out maps). */
const TOWER_ARENA_IDS = [
  'cliff-of-harpies',
  'esgoto-4-passarela',
  'broken-wind-bridge',
  'esgoto-5-cisterna',
  'shattered-sky-altar',
  'esgoto-6-fosso-hidra',
  'stage4-cidadela',
  'stage5-santuario',
] as const;

interface EnemyTemplate {
  name: string;
  role: string;
  emblem: string;
  emblemBg: string;
  sprite: SpriteId;
  flying: boolean;
  spd: number;
  jump: number;
  maxPm: number;
  skills: string[];
  hpBase: number;
  atkBase: number;
  matkBase: number;
  defBase: number;
  mdefBase: number;
  kbResist?: number;
}

const NORMAL_POOL: EnemyTemplate[] = [
  {
    name: 'Rato de Esgoto',
    role: 'Terrestre • Veloz',
    emblem: '🐀',
    emblemBg: '#57534e',
    sprite: 'sewer-rat',
    flying: false,
    spd: 14,
    jump: 2,
    maxPm: 4,
    skills: ['mordida_infecta'],
    hpBase: 140,
    atkBase: 22,
    matkBase: 10,
    defBase: 9,
    mdefBase: 7,
  },
  {
    name: 'Goblin Catador',
    role: 'Terrestre • Empurrão',
    emblem: '🪓',
    emblemBg: '#9a3412',
    sprite: 'sewer-goblin',
    flying: false,
    spd: 13,
    jump: 2,
    maxPm: 3,
    skills: ['empurrao_cano', 'mordida_infecta'],
    hpBase: 165,
    atkBase: 24,
    matkBase: 12,
    defBase: 11,
    mdefBase: 8,
  },
  {
    name: 'Lodo Tóxico',
    role: 'Terrestre • Ácido',
    emblem: '🧪',
    emblemBg: '#15803d',
    sprite: 'sludge-slime',
    flying: false,
    spd: 10,
    jump: 1,
    maxPm: 2,
    skills: ['jato_acido', 'mordida_infecta'],
    hpBase: 195,
    atkBase: 12,
    matkBase: 25,
    defBase: 12,
    mdefBase: 12,
  },
  {
    name: 'Harpia Vento',
    role: 'Voador • Vento',
    emblem: '🪶',
    emblemBg: '#7e22ce',
    sprite: 'harpy-wind',
    flying: true,
    spd: 15,
    jump: 2,
    maxPm: 3,
    skills: ['rasante_garras', 'rajada_vento'],
    hpBase: 160,
    atkBase: 22,
    matkBase: 20,
    defBase: 10,
    mdefBase: 10,
  },
  {
    name: 'Harpia Garra',
    role: 'Voador • Fera',
    emblem: '🪶',
    emblemBg: '#9a3412',
    sprite: 'harpy-claw',
    flying: true,
    spd: 16,
    jump: 2,
    maxPm: 3,
    skills: ['rasante_garras'],
    hpBase: 175,
    atkBase: 26,
    matkBase: 14,
    defBase: 11,
    mdefBase: 9,
  },
  {
    name: 'Harpia Tempestade',
    role: 'Voador • Raio',
    emblem: '⚡',
    emblemBg: '#0369a1',
    sprite: 'harpy-storm',
    flying: true,
    spd: 14,
    jump: 2,
    maxPm: 3,
    skills: ['relampago_nuvem', 'rasante_garras'],
    hpBase: 190,
    atkBase: 18,
    matkBase: 27,
    defBase: 12,
    mdefBase: 14,
  },
  {
    name: 'Sentinela Blindado',
    role: 'Tanque • Escudo',
    emblem: '🛡',
    emblemBg: '#334155',
    sprite: 'shield-warden',
    flying: false,
    spd: 11,
    jump: 1,
    maxPm: 3,
    skills: ['investida_escudo', 'esmagamento_sismico'],
    hpBase: 245,
    atkBase: 26,
    matkBase: 12,
    defBase: 18,
    mdefBase: 13,
    kbResist: 1,
  },
];

const MINIBOSS_POOL: EnemyTemplate[] = [
  {
    name: 'Golem de Ymir',
    role: 'Mini-Boss • Tectônico',
    emblem: '🪨',
    emblemBg: '#78350f',
    sprite: 'stone-golem',
    flying: false,
    spd: 11,
    jump: 1,
    maxPm: 2,
    skills: ['terremoto_ymir', 'esmagamento_sismico'],
    hpBase: 320,
    atkBase: 32,
    matkBase: 20,
    defBase: 21,
    mdefBase: 14,
    kbResist: 2,
  },
  {
    name: 'Arquimago da Torre',
    role: 'Mini-Boss • Arcano',
    emblem: '🔮',
    emblemBg: '#4c1d95',
    sprite: 'cloud-mage',
    flying: false,
    spd: 13,
    jump: 1,
    maxPm: 3,
    skills: ['meteoro_convergente', 'relampago_nuvem'],
    hpBase: 280,
    atkBase: 16,
    matkBase: 35,
    defBase: 14,
    mdefBase: 20,
    kbResist: 1,
  },
  {
    name: 'Capataz de Ferro',
    role: 'Mini-Boss • Demolição',
    emblem: '💣',
    emblemBg: '#991b1b',
    sprite: 'sewer-goblin',
    flying: false,
    spd: 14,
    jump: 2,
    maxPm: 3,
    skills: ['detonacao_sucata', 'bomba_pressao', 'empurrao_cano'],
    hpBase: 300,
    atkBase: 30,
    matkBase: 22,
    defBase: 16,
    mdefBase: 13,
    kbResist: 1,
  },
];

const BOSS_POOL: EnemyTemplate[] = [
  {
    name: 'Soberana da Torre',
    role: 'Boss • Tempestade',
    emblem: '👑',
    emblemBg: '#991b1b',
    sprite: 'harpy-queen',
    flying: true,
    spd: 15,
    jump: 2,
    maxPm: 3,
    skills: ['sopro_tempestade', 'rajada_real', 'relampago_nuvem'],
    hpBase: 410,
    atkBase: 30,
    matkBase: 36,
    defBase: 18,
    mdefBase: 19,
    kbResist: 2,
  },
  {
    name: 'Monarca dos Abismos',
    role: 'Boss • Subsolo',
    emblem: '👑',
    emblemBg: '#14532d',
    sprite: 'rat-king',
    flying: false,
    spd: 14,
    jump: 2,
    maxPm: 3,
    skills: ['terremoto_ymir', 'detonacao_sucata', 'empurrao_cano'],
    hpBase: 430,
    atkBase: 34,
    matkBase: 30,
    defBase: 20,
    mdefBase: 17,
    kbResist: 2,
  },
  {
    name: 'Arconte do Crepúsculo',
    role: 'Boss • Eco de Ymir',
    emblem: '👑',
    emblemBg: '#581c87',
    sprite: 'cloud-mage',
    flying: true,
    spd: 15,
    jump: 2,
    maxPm: 3,
    skills: ['meteoro_convergente', 'terremoto_ymir', 'relampago_nuvem'],
    hpBase: 420,
    atkBase: 24,
    matkBase: 40,
    defBase: 18,
    mdefBase: 22,
    kbResist: 2,
  },
];

export function getTowerFloorKind(floor: number): TowerFloorKind {
  const f = Math.max(1, Math.floor(floor));
  if (f % 6 === 0) return 'boss';
  if (f % 3 === 0) return 'miniboss';
  return 'normal';
}

export function isTowerUnlocked(save: SaveData): boolean {
  if (isSandboxMode()) return true;
  if (save.demoEnding) return true;
  if (Array.isArray(save.unlockedEndings) && save.unlockedEndings.length > 0) return true;
  if (save.completedStages?.includes('stage5-santuario')) return true;
  return false;
}

export function recordTowerFloor(save: SaveData, floor: number): boolean {
  const f = Math.max(1, Math.floor(floor));
  const prev = save.bestTowerFloor ?? 0;
  if (f > prev) {
    save.bestTowerFloor = f;
    persistSave(save);
    return true;
  }
  return false;
}

export function buildTowerFloorStage(floor: number, allStages: StageDef[] = STAGES): StageDef {
  const f = Math.max(1, Math.floor(floor));
  const kind = getTowerFloorKind(f);
  const arenaId = TOWER_ARENA_IDS[(f - 1) % TOWER_ARENA_IDS.length];
  const baseStage =
    allStages.find((s) => s.id === arenaId) ??
    STAGES.find((s) => s.id === arenaId) ??
    STAGES[0];

  const baseEnemySlots = baseStage.spawns.filter((s) => s.team === 'enemy');
  const heroSlots = baseStage.spawns.filter((s) => s.team === 'hero');
  const maxEnemies = Math.min(baseEnemySlots.length, f >= 7 ? 6 : f >= 4 ? 5 : 4);
  const expectedHeroLv = TOWER_RECOMMENDED_LEVEL + Math.floor((f - 1) / 3);
  const lvl = expectedHeroLv + 4;
  // Stronger accelerating scaling per floor so builds matter deeply
  const hpMult = 1.25 + (f - 1) * 0.15;
  const offAdd = 6 + Math.floor((f - 1) * 3.5);
  const defAdd = 4 + Math.floor((f - 1) * 1.8);

  const enemySpawns: StageUnitSpawn[] = [];
  for (let i = 0; i < Math.max(1, maxEnemies); i++) {
    const slot = baseEnemySlots[i];
    const isLeaderSlot = i === 0;
    let tpl: EnemyTemplate;
    let isBoss = false;

    if (isLeaderSlot && kind === 'boss') {
      tpl = BOSS_POOL[(Math.floor(f / 6) - 1) % BOSS_POOL.length];
      isBoss = true;
    } else if (isLeaderSlot && kind === 'miniboss') {
      tpl = MINIBOSS_POOL[(Math.floor(f / 3) - 1) % MINIBOSS_POOL.length];
      isBoss = true;
    } else {
      tpl = NORMAL_POOL[(f * 3 + i * 2) % NORMAL_POOL.length];
    }

    const scale = isBoss ? hpMult * (kind === 'boss' ? 2.65 : 1.85) : hpMult;
    const maxHp = Math.round(tpl.hpBase * scale);
    const kbResist = isBoss
      ? Math.max(tpl.kbResist ?? 0, kind === 'boss' ? 2 : 1)
      : tpl.kbResist;
    enemySpawns.push({
      id: `te${i + 1}`,
      name: tpl.name,
      lvl: isBoss ? lvl + (kind === 'boss' ? 2 : 1) : lvl,
      team: 'enemy',
      role: tpl.role,
      emblem: tpl.emblem,
      emblemBg: tpl.emblemBg,
      sprite: tpl.sprite,
      x: slot.x,
      y: slot.y,
      layerId: slot.layerId,
      facing: slot.facing ?? 'W',
      maxHp,
      maxPa: isBoss && kind === 'boss' ? 3 : 2,
      maxPm: tpl.maxPm,
      spd: tpl.spd + Math.min(4, Math.floor(f / 6)),
      jump: tpl.jump,
      flying: tpl.flying,
      isBoss,
      atk: tpl.atkBase + offAdd + (isBoss ? 5 : 0),
      matk: tpl.matkBase + offAdd + (isBoss ? 5 : 0),
      def: tpl.defBase + defAdd + (isBoss ? 4 : 0),
      mdef: tpl.mdefBase + defAdd + (isBoss ? 4 : 0),
      ...(kbResist ? { kbResist } : {}),
      ...(isBoss ? { startShield: Math.round(maxHp * 0.18) } : {}),
      ...(isBoss && kind === 'boss' ? { regenPerTurn: Math.round(maxHp * 0.025) } : {}),
      skills: [...tpl.skills],
    });
  }

  const kindTag = kind === 'boss' ? 'BOSS' : kind === 'miniboss' ? 'MINI-BOSS' : `Nvl ${lvl}`;
  return {
    ...baseStage,
    id: `tower-floor-${f}`,
    number: 99,
    name: `Torre de Ymir — Andar ${f}`,
    subtitle: `${kindTag} • ${baseStage.name}`,
    turnLimit: kind === 'boss' ? 24 : 20,
    maxDeploy: f >= 4 ? 4 : 3,
    spawns: [...heroSlots.map((h) => ({ ...h })), ...enemySpawns],
  };
}

export function computeTowerClearReward(
  floor: number,
  save: SaveData,
  rng: () => number = Math.random
): BattleLoot {
  const f = Math.max(1, Math.floor(floor));
  const kind = getTowerFloorKind(f);
  const gold =
    (kind === 'boss' ? 210 : kind === 'miniboss' ? 130 : 75) + f * 22;

  const equipPool = [
    'lanca_aurora',
    'montante_calcario',
    'arco_vento',
    'katar_carmesim',
    'cajado_ancestral',
    'egide_solar',
    'cota_alvorada',
    'veste_oraculo',
    'manto_penhasco',
  ];
  const equipment = [];
  if (kind !== 'normal' || rng() < 0.55) {
    const defId = equipPool[Math.floor(rng() * equipPool.length) % equipPool.length];
    const epicChance = kind === 'boss' ? Math.min(0.65, 0.3 + f * 0.02) : kind === 'miniboss' ? 0.2 : 0.08;
    const rarity: EquipRarity = rng() < epicChance ? 'epic' : rng() < 0.72 ? 'rare' : 'uncommon';
    equipment.push(createEquipmentInstance(defId, rarity, save.ownedEquipment));
  }

  const cards: string[] = [];
  if (kind === 'boss') {
    const bossCards = ['card_harpy_queen', 'card_golem_core', 'card_ymir_echo', 'card_rat_king'];
    cards.push(bossCards[Math.floor(rng() * bossCards.length) % bossCards.length]);
  } else if (kind === 'miniboss' && rng() < 0.55) {
    const midCards = ['card_rat_king', 'card_iron_warden', 'card_cloud_archmage', 'card_wind_strider'];
    cards.push(midCards[Math.floor(rng() * midCards.length) % midCards.length]);
  }

  return { gold, equipment, cards };
}

/**
 * Sets all heroes to the recommended Tower start level (Lv 5), Tier 2 classes,
 * balanced RO attributes, upgraded skills, Rare/Epic equipment and Boss cards.
 */
export function applyTowerRecommendedBuild(save: SaveData): void {
  const plan: Record<
    string,
    {
      classId: HeroClassId;
      attrs: Partial<Record<RoAttrKey, number>>;
      gear: Array<{ slot: 'mainHand' | 'offHand' | 'armor'; defId: string; rarity: EquipRarity }>;
      cards: [string, string, string];
    }
  > = {
    h1: {
      classId: 'knight',
      attrs: { str: 14, vit: 10, dex: 3 },
      gear: [
        { slot: 'mainHand', defId: 'lanca_aurora', rarity: 'rare' },
        { slot: 'armor', defId: 'cota_alvorada', rarity: 'rare' },
      ],
      cards: ['card_iron_warden', 'card_rat_king', 'card_stone_sentinel'],
    },
    h2: {
      classId: 'hunter',
      attrs: { dex: 15, agi: 8, luk: 4 },
      gear: [
        { slot: 'mainHand', defId: 'arco_vento', rarity: 'rare' },
        { slot: 'armor', defId: 'manto_penhasco', rarity: 'rare' },
      ],
      cards: ['card_harpy_queen', 'card_harpy_claw', 'card_wind_strider'],
    },
    h3: {
      classId: 'priestess',
      attrs: { int: 15, vit: 8, luk: 4 },
      gear: [
        { slot: 'mainHand', defId: 'cajado_ancestral', rarity: 'rare' },
        { slot: 'armor', defId: 'veste_oraculo', rarity: 'rare' },
      ],
      cards: ['card_cloud_archmage', 'card_harpy_storm', 'card_wind_strider'],
    },
    h4: {
      classId: 'assassin',
      attrs: { agi: 11, str: 9, luk: 7 },
      gear: [
        { slot: 'mainHand', defId: 'katar_carmesim', rarity: 'rare' },
        { slot: 'offHand', defId: 'adaga_falcao', rarity: 'rare' },
        { slot: 'armor', defId: 'manto_penhasco', rarity: 'rare' },
      ],
      cards: ['card_ymir_echo', 'card_harpy_claw', 'card_sewer_goblin'],
    },
    h5: {
      classId: 'wizard',
      attrs: { int: 17, vit: 6, agi: 4 },
      gear: [
        { slot: 'mainHand', defId: 'cajado_ancestral', rarity: 'epic' },
        { slot: 'armor', defId: 'veste_oraculo', rarity: 'rare' },
      ],
      cards: ['card_cloud_archmage', 'card_harpy_storm', 'card_sludge_slime'],
    },
    h6: {
      classId: 'bastion',
      attrs: { vit: 14, str: 9, int: 4 },
      gear: [
        { slot: 'mainHand', defId: 'espada_curta', rarity: 'rare' },
        { slot: 'offHand', defId: 'egide_solar', rarity: 'epic' },
        { slot: 'armor', defId: 'cota_alvorada', rarity: 'epic' },
      ],
      cards: ['card_golem_core', 'card_iron_warden', 'card_stone_sentinel'],
    },
  };

  save.gold = Math.max(save.gold ?? 0, 2500);
  if (!save.ownedCards) save.ownedCards = {};

  for (const [hid, cfg] of Object.entries(plan)) {
    const hp = save.heroes[hid];
    if (!hp) continue;

    setHeroLevel(save, hid, TOWER_RECOMMENDED_LEVEL);
    evolveHeroClass(save, hid, cfg.classId);

    // Spend available stat points cleanly following the recommended build
    for (const [attr, add] of Object.entries(cfg.attrs) as Array<[RoAttrKey, number]>) {
      const spend = Math.min(hp.statPoints ?? 0, add);
      if (spend > 0) {
        hp.roStats[attr] = (hp.roStats[attr] ?? 0) + spend;
        hp.statPoints = Math.max(0, (hp.statPoints ?? 0) - spend);
      }
    }

    // Upgrade equipped skills with remaining SP
    let guard = 0;
    while ((hp.skillPoints ?? 0) > 0 && guard++ < 15) {
      let upgradedAny = false;
      for (const sid of hp.equippedSkills ?? []) {
        if ((hp.skillPoints ?? 0) <= 0) break;
        if (upgradeHeroSkill(save, hid, sid)) upgradedAny = true;
      }
      if (!upgradedAny) break;
    }

    // Grant & equip recommended items
    hp.equipped = { mainHand: null, offHand: null, armor: null };
    for (const g of cfg.gear) {
      const instanceId = `${g.defId}__${g.rarity}__tower_${hid}`;
      if (!save.ownedEquipment.some((e) => e.instanceId === instanceId)) {
        save.ownedEquipment.push({ instanceId, defId: g.defId, rarity: g.rarity });
      }
      hp.equipped[g.slot] = instanceId;
    }

    // Ensure enough copies of each card exist and equip
    for (let i = 0; i < 3; i++) {
      const cid = cfg.cards[i];
      save.ownedCards[cid] = Math.max(save.ownedCards[cid] ?? 0, 3);
      hp.equippedCards[i] = cid;
    }
  }

  persistSave(save);
}
