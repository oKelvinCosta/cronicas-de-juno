export type Team = 'hero' | 'enemy';

export type Direction = 'N' | 'E' | 'S' | 'W';

export type TerrainType = 'abyss' | 'stone' | 'grass' | 'sand' | 'water' | 'bridge';

export type StageTheme = 'morning' | 'breezy' | 'sunset' | 'sewer';

export type MusicTrackId =
  | 'title'
  | 'worldmap'
  | 'morning'
  | 'breezy'
  | 'sunset'
  | 'battle_sewer'
  | 'battle_esgoto_1'
  | 'battle_esgoto_2'
  | 'battle_esgoto_3'
  | 'battle_esgoto_4'
  | 'battle_esgoto_5'
  | 'battle_esgoto_6'
  | 'battle_cliff'
  | 'battle_bridge'
  | 'battle_altar'
  | 'battle_cidadela'
  | 'battle_santuario'
  | 'battle_boss'
  | 'victory'
  | 'defeat';

export type PropType =
  | 'pillar'
  | 'pillar-broken'
  | 'crate'
  | 'barrel'
  | 'barrel-explosive'
  | 'grass-tuft'
  | 'boulder'
  | 'shrine';

export type SpriteId =
  | 'knight'
  | 'archer'
  | 'priestess'
  | 'swordsman'
  | 'archer-novice'
  | 'acolyte'
  | 'templar'
  | 'monk'
  | 'druid'
  | 'druid-wolf'
  | 'druid-bear'
  | 'thief'
  | 'assassin'
  | 'corsair'
  | 'mage'
  | 'wizard'
  | 'alchemist'
  | 'guardian'
  | 'bastion'
  | 'draco'
  | 'draco-wing'
  | 'earth-drake'
  | 'harpy-wind'
  | 'harpy-claw'
  | 'harpy-storm'
  | 'harpy-queen'
  | 'stone-golem'
  | 'cloud-mage'
  | 'shield-warden'
  | 'sewer-rat'
  | 'sludge-slime'
  | 'sewer-goblin'
  | 'rat-king';

export type HeroClassId =
  | 'swordsman'
  | 'knight'
  | 'templar'
  | 'archer_novice'
  | 'hunter'
  | 'druid'
  | 'acolyte'
  | 'priestess'
  | 'monk'
  | 'thief'
  | 'assassin'
  | 'corsair'
  | 'mage'
  | 'wizard'
  | 'alchemist'
  | 'guardian'
  | 'bastion'
  | 'draco';

export type DruidForm = 'human' | 'wolf' | 'bear' | 'draco';

export type ElementType = 'physical' | 'light' | 'dark' | 'water' | 'fire' | 'nature' | 'wind' | 'storm';

export type AoePattern = 'single' | 'cross' | 'cross2' | 'square3' | 'diamond3' | 'global' | 'line';

export type SkillKind = 'damage' | 'heal' | 'buff' | 'dash' | 'leap' | 'passive' | 'transform' | 'summon';

export interface Coord {
  x: number;
  y: number;
}

export interface TileRef extends Coord {
  layerId?: string;
}

export interface ResolvedTile {
  x: number;
  y: number;
  layerId: string;
  layerName: string;
  layerIdx: number;
  elev: number;
  offsetZ: number;
  score: number;
  blocked: boolean;
  terrain?: 'stone' | 'grass' | 'sand' | 'water';
  bridge?: { axis: 'x' | 'y'; style: 'wood' | 'stone' };
  stair?: Direction;
}

export interface StairDef {
  x: number;
  y: number;
  dir: Direction; // direction pointing UP the stairs (toward higher tile)
}

export interface BridgeDef {
  x: number;
  y: number;
  axis: 'x' | 'y';
  style: 'wood' | 'stone';
}

export interface WallDef {
  x: number;
  y: number;
  side: 'NW' | 'NE' | 'SW' | 'SE';
}

export interface StatusEffects {
  burn: number;       // turns left: deals 8 fire dmg at turn start
  vulnerable: number; // turns left: +25% incoming dmg
  shield: number;     // flat HP barrier absorbed before HP
  bonusPm: number;    // extra PM granted this turn
}

export interface BannerSpec {
  name: string;
  hp: number;
  radius: number;
  dmgBonusPct: number;
  shieldPerTurn: number;
  turnsLeft: number;
}

export interface FieldBanner {
  id: string;
  name: string;
  team: Team;
  ownerId: string;
  x: number;
  y: number;
  layerId?: string;
  hp: number;
  maxHp: number;
  radius: number;
  dmgBonusPct: number;
  shieldPerTurn: number;
  turnsLeft: number;
}

export interface SkillLevelSpec {
  pa: number;
  cooldown?: number;         // turns before skill can be cast again
  minRange: number;
  maxRange: number;
  dmg?: number;
  hits?: number;
  heal?: number;
  shield?: number;
  grantPm?: number;
  kb?: number;
  pull?: number;
  aoe?: AoePattern;
  lineLength?: number;       // length of piercing line when aoe === 'line'
  hpCostPct?: number;        // % of caster maxHp sacrificed (leaves at least 1 HP)
  hpCostFlat?: number;       // flat HP sacrificed (leaves at least 1 HP)
  healPerHitMaxHpPct?: number; // % of caster maxHp healed per distinct enemy hit (risk-reward AoE sustain)
  healPerHitCapPct?: number;   // optional max % of caster maxHp healed per cast
  lowHpMaxBonusPct?: number; // passive: max bonus % damage scaled by missing HP
  revengeMaxBonusPct?: number; // Bastion passive: max bonus % dmg charged from direct hits taken on Bastion itself
  guardSharePct?: number;    // Earth Drake Lv 2+ buff: % of direct dmg redirected from guarded ally to the Drake
  guardTurns?: number;       // turns left for ally damage absorption link
  cleanseBurn?: boolean;
  appliesVulnerable?: number;
  appliesBurn?: number;
  summonProp?: PropType;
  bannerSpec?: BannerSpec;   // summon a destructible buff banner on map
  swapWithTarget?: boolean;  // swap positions with target unit
  arcExtendedBonus?: number; // override extra bow cells (default 2 when arcShot)
  bonusVsFlying?: number; // multiplier e.g. 0.25
  extraElevPct?: number;  // archer passive extra high-ground %
  extraBackstabPct?: number;
  extraRangeHigh?: number;
  dmgReductionPct?: number; // knight passive damage reduction %
  turnStartShield?: number;
  collisionBonusPct?: number;
  auraHeal?: number;        // priestess passive aura heal
  auraShield?: number;
  auraVsFlyingPct?: number;
  transformsTo?: DruidForm;
  summonUnit?: 'earth-drake';
  cancelsCasts?: boolean; // druid shapeshift target form
  beastBonusDmgPct?: number;
  castTurns?: number;          // turns telegraphed before detonation (e.g. 1 = hits on caster's next turn)
  blockedByObstacles?: boolean; // LOS from epicenter/caster shields units behind tall props/pillars
  ignoreObstacles?: boolean;   // earthquake-style blast ignores cover
  splitDamage?: boolean;       // total damage divided across all enemy targets inside danger zone
  castLabel?: string;          // short badge shown on map while casting
  summary: string;
}

export type RoAttrKey = 'str' | 'agi' | 'vit' | 'int' | 'dex' | 'luk';

export interface RoStats {
  str: number;
  agi: number;
  vit: number;
  int: number;
  dex: number;
  luk: number;
}

export type EquipRarity = 'common' | 'uncommon' | 'rare' | 'epic';

export type EquipSlot = 'mainHand' | 'offHand' | 'armor';

export type ItemKind = 'weapon1h' | 'weapon2h' | 'shield' | 'armor';

export interface HeroEquipmentSlots {
  mainHand: string | null;
  offHand: string | null;
  armor: string | null;
}

export interface OwnedEquipment {
  instanceId: string;
  defId: string;
  rarity: EquipRarity;
}

export interface HeroStatBonuses {
  maxHp?: number;
  atk?: number;
  matk?: number;
  rangedAtk?: number;
  def?: number;
  mdef?: number;
  spd?: number;
  jump?: number;
  maxPa?: number;
  maxPm?: number;
  critPct?: number;
  evasionPct?: number;
  collisionBonusPct?: number;
  vsFlyingBonusPct?: number;
  elemDmgPct?: number;
  healBonusPct?: number;
  furyGainPct?: number;
  startShield?: number;
  regenPerTurn?: number;
  kbBonus?: number;
  kbResist?: number;
  backstabBonusPct?: number;
  highGroundBonusPct?: number;
  collisionDmgRedPct?: number;
  turn1BonusPm?: number;
}

export interface EquipmentDef {
  id: string;
  name: string;
  icon: string;
  kind: ItemKind;
  slot: EquipSlot;
  allowedClasses: HeroClassId[];
  desc: string;
  price: number;
  baseStats: HeroStatBonuses;
  specialStats?: HeroStatBonuses;
}

export interface CardDef {
  id: string;
  name: string;
  subtitle: string;
  icon: string;
  rarity: EquipRarity;
  accent: string;
  desc: string;
  effects: HeroStatBonuses;
}

export interface BattleLoot {
  gold: number;
  equipment: OwnedEquipment[];
  cards: string[];
}

export interface DeploymentEntry {
  heroId: string;
  x: number;
  y: number;
  layerId?: string;
}

export interface DerivedHeroStats {
  maxHp: number;
  atk: number;
  matk: number;
  rangedAtk: number;
  def: number;
  mdef: number;
  spd: number;
  jump: number;
  bonusPa: number;
  maxPm: number;
  critPct: number;
  evasionPct: number;
  collisionBonusPct: number;
  vsFlyingBonusPct: number;
  elemDmgPct: number;
  healBonusPct: number;
  furyGainPct: number;
  startShield: number;
  regenPerTurn: number;
  kbBonus: number;
  kbResist: number;
  backstabBonusPct: number;
  highGroundBonusPct: number;
  collisionDmgRedPct: number;
  turn1BonusPm: number;
}

export interface RoStatsDeltaPreview {
  current: DerivedHeroStats;
  next: DerivedHeroStats;
  deltas: Record<keyof DerivedHeroStats, number>;
  pointsCost: number;
  remainingPoints: number;
  valid: boolean;
}

export type SkillStatType = 'atk' | 'matk' | 'rangedAtk' | 'hybrid' | 'adaptive';

export interface SkillDef {
  id: string;
  name: string;
  icon: string;
  kind: SkillKind;
  element: ElementType;
  statType?: SkillStatType;
  isPassive?: boolean;
  isUltimate?: boolean;
  requiresLine?: boolean;
  requiresLoS?: boolean;
  arcShot?: boolean;
  selfCastOnly?: boolean;
  swapWithTarget?: boolean;
  arcExtendedBonus?: number;
  color: string;
  desc: string;
  levels: [SkillLevelSpec, SkillLevelSpec, SkillLevelSpec];
}

export interface ResolvedSkill {
  id: string;
  name: string;
  icon: string;
  kind: SkillKind;
  element: ElementType;
  statType?: SkillStatType;
  isPassive: boolean;
  isUltimate?: boolean;
  level: number; // 1..3
  pa: number;
  cooldown?: number;
  minRange: number;
  maxRange: number;
  dmg?: number;
  hits?: number;
  heal?: number;
  shield?: number;
  grantPm?: number;
  kb?: number;
  pull?: number;
  aoe?: AoePattern;
  lineLength?: number;
  hpCostPct?: number;
  hpCostFlat?: number;
  healPerHitMaxHpPct?: number;
  healPerHitCapPct?: number;
  cleanseBurn?: boolean;
  appliesVulnerable?: number;
  appliesBurn?: number;
  summonProp?: PropType;
  bannerSpec?: BannerSpec;
  swapWithTarget?: boolean;
  requiresLine?: boolean;
  requiresLoS?: boolean;
  arcShot?: boolean;
  arcExtendedBonus?: number;
  selfCastOnly?: boolean;
  bonusVsFlying?: number;
  transformsTo?: DruidForm;
  summonUnit?: 'earth-drake';
  cancelsCasts?: boolean;
  castTurns?: number;
  blockedByObstacles?: boolean;
  ignoreObstacles?: boolean;
  splitDamage?: boolean;
  guardSharePct?: number;
  guardTurns?: number;
  castLabel?: string;
  color: string;
  desc: string;
  summary: string;
}

export type HeroAIRole = 'aggressive' | 'tactical' | 'guardian' | 'support';

export interface HeroProgress {
  level: number;
  xp: number;
  statPoints: number;
  roStats: RoStats;
  skillPoints: number;
  skills: Record<string, number>; // skillId -> 0..3
  equippedSkills: string[]; // up to 5 free slots (active + passive mixed)
  equipped: HeroEquipmentSlots;
  equippedCards: [string | null, string | null, string | null];
  aiRole?: HeroAIRole;
  classId?: HeroClassId;
}

export interface SaveData {
  version: number;
  gold: number;
  unlockedStages: string[];
  completedStages: string[];
  bestRanks?: Record<string, 'S' | 'A' | 'B'>;
  ownedEquipment: OwnedEquipment[];
  ownedCards: Record<string, number>;
  heroes: Record<string, HeroProgress>;
  lastDeployment?: DeploymentEntry[];
  seenIntros?: string[];
  seenOutros?: string[];
  seenPrologue?: boolean;
  demoEnding?: 'pillars' | 'chains';
  unlockedEndings?: Array<'pillars' | 'chains'>;
  moralChoices?: {
    esgoto4?: Act1ShardChoice;
    esgoto6?: Act1ProofChoice;
  };
  bestTowerFloor?: number;
  campOpen?: boolean;
}

export type Act1ShardChoice = 'absorb' | 'share';
export type Act1ProofChoice = 'leak' | 'hold';

export interface Unit {
  id: string;
  name: string;
  lvl: number;
  xp: number;
  team: Team;
  role: string;
  emblem: string;
  emblemBg: string;
  sprite: SpriteId;
  x: number;
  y: number;
  layerId?: string;
  facing: Direction;
  hp: number;
  maxHp: number;
  pa: number;
  maxPa: number;
  pm: number;
  maxPm: number;
  spd: number;
  jump: number;
  flying: boolean;
  immuneToRingout?: boolean; // Draco Voador hovers back onto the edge instead of falling
  isSummon?: boolean;        // Allied summoned unit (e.g. Earth Drake); does not block victory/defeat or receive XP
  ownerId?: string;
  providesCover?: boolean;   // Blocks telegraphed LOS (🛡 COBRIR) like a pillar/obstacle
  revengeChargePct?: number; // Bonus % dmg charged from direct hits taken on Bastion itself (not the Drake)
  guardByUnitId?: string;    // Earth Drake unit ID currently absorbing part of this ally's direct damage
  guardSharePct?: number;    // % of direct damage redirected to guardByUnitId
  guardTurns?: number;       // Remaining turns of ally damage absorption link
  element?: ElementType;
  isBoss?: boolean;
  aiRole?: HeroAIRole;
  skills: string[];          // active skills currently equipped (Lv >= 1)
  equippedPassives: string[]; // passive skills currently equipped (Lv >= 1)
  passiveId?: string;        // primary passive skill id (for visual/compat)
  ultimateId?: string;       // Fury 100% ultimate skill id (Tier 2 only)
  classId?: HeroClassId;     // Hero class id (Tier 1 or evolved Tier 2)
  druidForm?: DruidForm;     // Active shapeshift form for Druid
  transformedThisTurn?: boolean; // Cap Druid shapeshift to 1 per turn
  baseSkills?: string[];     // Saved human skills while transformed
  skillLevels: Record<string, number>; // skillId -> 0..3
  skillCooldowns?: Record<string, number>; // skillId -> turns remaining
  atk?: number;
  matk?: number;
  rangedAtk?: number;
  def?: number;
  mdef?: number;
  critPct?: number;
  evasionPct?: number;
  collisionBonusPct?: number;
  vsFlyingBonusPct?: number;
  elemDmgPct?: number;
  healBonusPct?: number;
  furyGainPct?: number;
  startShield?: number;
  regenPerTurn?: number;
  kbBonus?: number;
  kbResist?: number;
  backstabBonusPct?: number;
  highGroundBonusPct?: number;
  collisionDmgRedPct?: number;
  turn1BonusPm?: number;
  alive: boolean;
  falling: boolean;
  statuses: StatusEffects;
}

export interface StageUnitSpawn {
  id: string;
  name: string;
  lvl: number;
  team: Team;
  role: string;
  emblem: string;
  emblemBg: string;
  sprite: SpriteId;
  x: number;
  y: number;
  facing: Direction;
  maxHp: number;
  maxPa: number;
  maxPm: number;
  spd: number;
  jump: number;
  flying: boolean;
  element?: ElementType;
  atk?: number;
  matk?: number;
  rangedAtk?: number;
  def?: number;
  mdef?: number;
  kbResist?: number;
  startShield?: number;
  regenPerTurn?: number;
  isBoss?: boolean;
  layerId?: string;          // optional editor layer reference for exact visual placement
  skills: string[];
  passiveId?: string;
  ultimateId?: string;
}

export interface PaintedBackdropConfig {
  imageUrl: string;
  imageAspect: number; // width / height
  originU: number;     // normalized u of tile (0,0) center at elev 0
  originV: number;     // normalized v of tile (0,0) center at elev 0
  vxU: number;         // step along +x in normalized u
  vxV: number;         // step along +x in normalized v
  vyU: number;         // step along +y in normalized u
  vyV: number;         // step along +y in normalized v
  dzV: number;         // default uniform vertical lift per elevation level in normalized v (negative = up)
  fitMode?: 'cover' | 'contain'; // 'contain' recommended for transparent cutout islands
  floorScale?: number;           // multiplier on floor layer size (default 1.0)
  floorOffsetX?: number;         // pan offset in fraction of viewport width (default 0)
  floorOffsetY?: number;         // pan offset in fraction of viewport height (default 0)
  floorOpacity?: number;         // 0..1 (default 1.0)
  elevOffsets?: Record<number, number>;       // optional per-level delta in normalized v
  tileHeightOffsets?: Record<string, number>; // optional per-tile "x,y" delta in normalized v
  waterfallSpot?: { u: number; v: number; widthU: number };
}

export interface StageLayerTile {
  x: number;
  y: number;
  elev?: number;     // optional per-tile elevation override inside this layer (defaults to layer.elev)
  offsetZ?: number;  // optional fine visual height offset in normalized v (negative = up)
  blocked?: boolean; // optional impassable flag strictly for this layer tile
  terrain?: 'stone' | 'grass' | 'sand' | 'water'; // optional terrain strictly for this layer tile
  bridge?: { axis: 'x' | 'y'; style: 'wood' | 'stone' }; // optional bridge strictly for this layer tile
  stair?: Direction; // optional stair direction strictly for this layer tile
}

export interface StageLayerDef {
  id: string;
  name: string;
  elev: number;                          // base elevation level for this layer
  offsetZ?: number;                      // base vertical offset in normalized v (negative = up)
  color?: string;                        // optional custom tint color
  visible?: boolean;                     // editor visibility toggle (default true)
  locked?: boolean;                      // editor lock toggle (default false)
  tiles: Record<string, StageLayerTile>; // keyed by "x,y" — independent per layer
}

export type RegionId = 'esgoto' | 'juno';

export interface StageDef {
  id: string;
  number: number;
  name: string;
  subtitle: string;
  regionId?: RegionId;
  theme: StageTheme;
  musicTrack?: MusicTrackId;
  turnLimit: number;
  gridSize: number;
  skyBackgroundUrl?: string; // optional full-screen background layer behind island/diorama
  paintedBackdrop?: PaintedBackdropConfig;
  blockedTiles?: Coord[];    // impassable tiles (e.g., pillars painted into the floor image)
  floorNames?: Record<number, string>; // optional custom labels for editor floor layers (0, 1, 2, ...)
  layers?: StageLayerDef[];  // independent stacked tile layers (tiles may overlap across layers!)
  elevMap: number[][];
  waterTiles: Coord[];
  stoneTiles?: Coord[];
  grassTiles?: Coord[];
  sandTiles?: Coord[];
  stairs: StairDef[];
  bridges: BridgeDef[];
  walls: WallDef[];
  vines: Coord[];
  waterfallEdges: Array<{ x: number; y: number; side: 'left' | 'right' }>;
  props: Record<string, PropType>;
  spawns: StageUnitSpawn[];
  maxDeploy?: number;
  deployTiles?: TileRef[];
}

export interface CampaignNode {
  stageId: string;
  flowX: number;
  flowY: number;
  mapX: number;
  mapY: number;
  nextIds: string[];
  isStart?: boolean;
  region?: string;
  regionId?: RegionId;
}

export interface CampaignGraph {
  version: 1;
  nodes: CampaignNode[];
}

export interface MoveUndoSnapshot {
  x: number;
  y: number;
  layerId?: string;
  pm: number;
  facing: Direction;
}

export interface BattleXpSummary {
  unitId: string;
  name: string;
  sprite: SpriteId;
  xpGained: number;
  levelsGained: number;
  newLevel: number;
  skillPointsEarned: number;
}

export interface TelegraphedCast {
  id: string;
  casterId: string;
  team: Team;
  skillId: string;
  skillName: string;
  castLabel?: string;
  icon: string;
  element: ElementType;
  statType?: SkillStatType;
  color: string;
  origin: TileRef;
  target: TileRef;
  losOrigin: TileRef;
  tiles: TileRef[];
  dmg: number;
  kb?: number;
  appliesBurn?: number;
  appliesVulnerable?: number;
  blockedByObstacles?: boolean;
  ignoreObstacles?: boolean;
  splitDamage?: boolean;
  turnsLeft: number;
}

export interface GameState {
  stage: StageDef;
  gridSize: number;
  elevMap: number[][];
  props: Record<string, PropType>;
  banners: FieldBanner[];
  pendingCasts: TelegraphedCast[];
  units: Unit[];
  turnOrder: string[];
  activeIdx: number;
  turnNumber: number;
  fallKills: number;
  collisionDamageTotal: number;
  barrelExplosions: number;
  fury: number;              // Shared Juno Fury meter 0..100
  ultimatesUsed: number;
  backstabsCount: number;
  castsCanceledCount: number;
  heroDamageMap: Record<string, number>;
  heroKillsMap: Record<string, number>;
  previousBestRank?: 'S' | 'A' | 'B' | null;
  xpEarnedThisBattle: Record<string, number>;
  levelsGainedThisBattle: Record<string, number>;
  undoStack: MoveUndoSnapshot[];
  pendingLoot: BattleLoot;
  lastBattleLoot?: BattleLoot;
  lootApplied?: boolean;
  campaignGraph?: CampaignGraph;
  towerFloor?: number;
  ended: boolean;
  winner: Team | null;
}

export interface KnockbackPreview {
  targetId: string;
  from: TileRef;
  to: TileRef;
  destElev: number;
  outcome: 'slide' | 'ringout' | 'collision-unit' | 'collision-prop' | 'barrel-boom' | 'fall-drop' | 'none';
  blockerId?: string;
  propType?: PropType;
  collisionDmg: number;
  fallDmg: number;
}

export interface SkillPreview {
  valid: boolean;
  reason?: string;
  affectedTiles: TileRef[];
  dmg?: number;
  heal?: number;
  shield?: number;
  hpCost?: number;
  missChancePct?: number;
  swapTarget?: boolean;
  elevModPct: number;
  facingTag: 'frontal' | 'flank' | 'backstab';
  facingModPct: number;
  lightBonus: boolean;
  knockbacks: KnockbackPreview[];
  triggersBarrel: boolean;
  chainBarrelTiles?: TileRef[];
  chainBlastTiles?: TileRef[];
  chainHitTargets?: Array<{ unitId: string; dmg: number; at: TileRef }>;
  bannerHits?: Array<{ bannerId: string; name: string; hp: number; maxHp: number; dmg: number; lethal: boolean; at: TileRef }>;
}

export type CombatEvent =
  | { type: 'move'; unitId: string; path: TileRef[]; facing: Direction }
  | { type: 'undo'; unitId: string; to: TileRef; facing: Direction }
  | { type: 'swap'; unitId: string; targetId: string; from: TileRef; to: TileRef }
  | { type: 'attack'; casterId: string; skillId: string; targetCoord: TileRef; color: string }
  | { type: 'damage'; unitId: string; amount: number; absorbed: number; at: TileRef; color: string; tag?: string }
  | { type: 'self-damage'; unitId: string; amount: number; at: TileRef; label?: string }
  | { type: 'heal'; unitId: string; amount: number; at: TileRef }
  | { type: 'shield'; unitId: string; amount: number; at: TileRef }
  | { type: 'status'; unitId: string; status: 'burn' | 'vulnerable' | 'pm' | 'cleanse'; label: string; at: TileRef }
  | { type: 'push'; unitId: string; from: TileRef; to: TileRef; kind: 'slide' | 'drop' }
  | { type: 'ringout'; unitId: string; at: TileRef }
  | { type: 'collision'; unitId: string; blockerId?: string; amount: number; at: TileRef }
  | { type: 'prop-destroy'; at: TileRef; prop: PropType }
  | { type: 'barrel-explode'; at: TileRef }
  | { type: 'banner'; action: 'place' | 'hit' | 'destroy' | 'buff'; bannerId: string; name: string; team: Team; at: TileRef; hp?: number; maxHp?: number; amount?: number; label?: string }
  | { type: 'death'; unitId: string; at: TileRef; ringout: boolean }
  | { type: 'xp'; unitId: string; amount: number; newLevel: number; leveledUp: boolean; at: TileRef }
  | { type: 'fury'; amount: number; total: number; ready: boolean; reason?: string }
  | { type: 'ultimate'; casterId: string; skillId: string; name: string; color: string }
  | { type: 'transform'; unitId: string; form: DruidForm; sprite: SpriteId; at: TileRef }
  | { type: 'passive-trigger'; unitId: string; name: string; label: string; at: TileRef }
  | { type: 'combo'; label: string; sub?: string; color: string; at: TileRef }
  | { type: 'cast-start'; castId: string; casterId: string; skillId: string; skillName: string; castLabel?: string; tiles: TileRef[]; splitDamage?: boolean; blockedByObstacles?: boolean; color: string; at: TileRef }
  | { type: 'cast-detonate'; castId: string; casterId: string; skillId: string; skillName: string; tiles: TileRef[]; splitDamage?: boolean; targetCount: number; color: string; at: TileRef }
  | { type: 'cast-cancel'; castId: string; casterId: string; skillName: string; at: TileRef }
  | { type: 'turn-start'; unitId: string; turnNumber: number }
  | { type: 'end'; winner: Team };
