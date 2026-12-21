import type { HeroClassId, SpriteId } from '../core/types.ts';

/**
 * Class evolution level tuning:
 * - Recommended for full campaign: Level 10 (classic Ragnarok Job Lv 10 pacing; Lv 15 for Tier 3!)
 * - Unlocked early in this 3-stage demo at Level 6 so players can experience evolution right after Stage 1.
 */
export const RECOMMENDED_EVOLUTION_LEVEL = 10;
export const DEMO_EVOLUTION_LEVEL = 6;

export interface HeroClassDef {
  id: HeroClassId;
  heroId: 'h1' | 'h2' | 'h3';
  tier: 1 | 2;
  name: string;
  shortName: string;
  role: string;
  emblem: string;
  emblemBg: string;
  sprite: SpriteId;
  portrait: SpriteId;
  tagline: string;
  bonusHp: number;
  bonusPm: number;
  bonusSpd: number;
  bonusJump: number;
  skills: string[];
  passiveId: string;
  ultimateId: string;
  evolvesTo?: [HeroClassId, HeroClassId];
  parentClassId?: HeroClassId;
  accent: string;
}

export const HERO_BASE_CLASS: Record<string, HeroClassId> = {
  h1: 'swordsman',
  h2: 'archer_novice',
  h3: 'acolyte',
};

export const HERO_CLASSES: Record<HeroClassId, HeroClassDef> = {
  // ── H1: LINHA MARCIAL (ESPADACHIM → CAVALEIRO / TEMPLÁRIO) ──────────────
  swordsman: {
    id: 'swordsman',
    heroId: 'h1',
    tier: 1,
    name: 'Espadachim',
    shortName: 'Espadachim',
    role: 'Recruta • Aço',
    emblem: '⚔',
    emblemBg: '#1e40af',
    sprite: 'swordsman',
    portrait: 'swordsman',
    tagline: 'Versátil e corajoso. Espada curta, broquel e golpes de empurrão.',
    bonusHp: 0,
    bonusPm: 0,
    bonusSpd: 0,
    bonusJump: 0,
    skills: ['estocada', 'impacto', 'investida_solar', 'bastiao'],
    passiveId: 'baluarte_juno',
    ultimateId: 'egide_aurora',
    evolvesTo: ['knight', 'templar'],
    accent: '#60a5fa',
  },
  knight: {
    id: 'knight',
    heroId: 'h1',
    tier: 2,
    name: 'Cavaleiro Sagrado',
    shortName: 'Cavaleiro',
    role: 'Guardião • Lança & Luz',
    emblem: '🛡',
    emblemBg: '#0369a1',
    sprite: 'knight',
    portrait: 'knight',
    tagline: 'Vanguarda móvel de armadura alada. Alcance, investidas e Ring-Outs precisos.',
    bonusHp: 28,
    bonusPm: 1,
    bonusSpd: 1,
    bonusJump: 0,
    skills: ['lanca_celeste', 'impacto', 'investida_solar', 'bastiao'],
    passiveId: 'baluarte_juno',
    ultimateId: 'egide_aurora',
    parentClassId: 'swordsman',
    accent: '#38bdf8',
  },
  templar: {
    id: 'templar',
    heroId: 'h1',
    tier: 2,
    name: 'Templário',
    shortName: 'Templário',
    role: 'Paladino • Égide Solar',
    emblem: '⛨',
    emblemBg: '#991b1b',
    sprite: 'templar',
    portrait: 'templar',
    tagline: 'Bastião dourado com escudo-torre. Protege o esquadrão e consagra o terreno.',
    bonusHp: 46,
    bonusPm: 0,
    bonusSpd: 0,
    bonusJump: 0,
    skills: ['escudo_juizo', 'consagracao', 'protecao_real', 'bastiao'],
    passiveId: 'egide_divina',
    ultimateId: 'juizo_egide',
    parentClassId: 'swordsman',
    accent: '#f59e0b',
  },

  // ── H2: LINHA DA FLORESTA (ARQUEIRO → CAÇADOR / DRUIDA) ────────────────
  archer_novice: {
    id: 'archer_novice',
    heroId: 'h2',
    tier: 1,
    name: 'Arqueiro',
    shortName: 'Arqueiro',
    role: 'Recruta • Arco',
    emblem: '🏹',
    emblemBg: '#166534',
    sprite: 'archer-novice',
    portrait: 'archer-novice',
    tagline: 'Atirador ágil com arco de caça simples e bom controle de distância.',
    bonusHp: 0,
    bonusPm: 0,
    bonusSpd: 0,
    bonusJump: 0,
    skills: ['flecha_alta', 'tiro_repulsor', 'chuva_flechas', 'salto_acrobatico'],
    passiveId: 'olho_altitude',
    ultimateId: 'tempestade_plumas',
    evolvesTo: ['hunter', 'druid'],
    accent: '#4ade80',
  },
  hunter: {
    id: 'hunter',
    heroId: 'h2',
    tier: 2,
    name: 'Caçador Real',
    shortName: 'Caçador',
    role: 'Atirador • Vento',
    emblem: '🏹',
    emblemBg: '#15803d',
    sprite: 'archer',
    portrait: 'archer',
    tagline: 'Mestre da altitude e de disparos perfurantes com grande mobilidade vertical.',
    bonusHp: 18,
    bonusPm: 0,
    bonusSpd: 2,
    bonusJump: 1,
    skills: ['flecha_alta', 'tiro_repulsor', 'chuva_flechas', 'salto_acrobatico'],
    passiveId: 'olho_altitude',
    ultimateId: 'tempestade_plumas',
    parentClassId: 'archer_novice',
    accent: '#86efac',
  },
  druid: {
    id: 'druid',
    heroId: 'h2',
    tier: 2,
    name: 'Druida',
    shortName: 'Druida',
    role: 'Xamã • Metamorfose',
    emblem: '🐺',
    emblemBg: '#065f46',
    sprite: 'druid',
    portrait: 'druid',
    tagline: 'Alterna livremente entre Forma Humana, Lobo Espiritual e Urso Guardião!',
    bonusHp: 32,
    bonusPm: 0,
    bonusSpd: 1,
    bonusJump: 1,
    skills: ['forma_lobo', 'forma_urso', 'espinhos_juno', 'vigor_selvagem'],
    passiveId: 'instinto_selvagem',
    ultimateId: 'furia_fauna',
    parentClassId: 'archer_novice',
    accent: '#34d399',
  },

  // ── H3: LINHA DEVOTA (NOVIÇA → SACERDOTISA / MONGE) ────────────────────
  acolyte: {
    id: 'acolyte',
    heroId: 'h3',
    tier: 1,
    name: 'Noviça',
    shortName: 'Noviça',
    role: 'Recruta • Fé',
    emblem: '✚',
    emblemBg: '#0284c7',
    sprite: 'acolyte',
    portrait: 'acolyte',
    tagline: 'Devota de luz simples que sustenta a equipe com curas e ondas sagradas.',
    bonusHp: 0,
    bonusPm: 0,
    bonusSpd: 0,
    bonusJump: 0,
    skills: ['onda_solar', 'luz_curativa', 'julgamento_juno', 'bencao_celeste'],
    passiveId: 'aura_celestial',
    ultimateId: 'halito_sol',
    evolvesTo: ['priestess', 'monk'],
    accent: '#7dd3fc',
  },
  priestess: {
    id: 'priestess',
    heroId: 'h3',
    tier: 2,
    name: 'Sacerdotisa',
    shortName: 'Sacerdotisa',
    role: 'Celeste • Luz',
    emblem: '✦',
    emblemBg: '#a16207',
    sprite: 'priestess',
    portrait: 'priestess',
    tagline: 'Oráculo de Juno. Cura global, purificação e feixes sagrados contra Harpias.',
    bonusHp: 20,
    bonusPm: 0,
    bonusSpd: 1,
    bonusJump: 0,
    skills: ['onda_solar', 'luz_curativa', 'julgamento_juno', 'bencao_celeste'],
    passiveId: 'aura_celestial',
    ultimateId: 'halito_sol',
    parentClassId: 'acolyte',
    accent: '#fde047',
  },
  monk: {
    id: 'monk',
    heroId: 'h3',
    tier: 2,
    name: 'Monge Sagrado',
    shortName: 'Monge',
    role: 'Punho Sagrado • Combo',
    emblem: '✊',
    emblemBg: '#b45309',
    sprite: 'monk',
    portrait: 'monk',
    tagline: 'Artista marcial veloz que atravessa o mapa e arremessa inimigos com palmas de luz.',
    bonusHp: 38,
    bonusPm: 1,
    bonusSpd: 3,
    bonusJump: 1,
    skills: ['punho_vendaval', 'palma_espiritual', 'passo_relampago', 'meditacao_solar'],
    passiveId: 'punho_zen',
    ultimateId: 'cem_sois',
    parentClassId: 'acolyte',
    accent: '#fb923c',
  },
};

export function getHeroClassDef(heroId: string, classId?: HeroClassId): HeroClassDef {
  if (classId && HERO_CLASSES[classId] && HERO_CLASSES[classId].heroId === heroId) {
    return HERO_CLASSES[classId];
  }
  const baseId = HERO_BASE_CLASS[heroId] ?? 'swordsman';
  return HERO_CLASSES[baseId];
}

export function getClassChoicesForHero(heroId: string): [HeroClassDef, HeroClassDef] {
  const base = HERO_CLASSES[HERO_BASE_CLASS[heroId] ?? 'swordsman'];
  const [c1, c2] = base.evolvesTo!;
  return [HERO_CLASSES[c1], HERO_CLASSES[c2]];
}
