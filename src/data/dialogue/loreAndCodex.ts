import type { MusicTrackId, SpriteId } from '../../core/types.ts';

export type NarrativeFaction = 'valhold' | 'skadiheim' | 'chains' | 'neutral' | 'monster';
export type DialogueEmote = '!' | '?' | '...' | 'angry' | 'spark';
export type DialogueSfx = 'boom' | 'chime' | 'critical' | 'levelup' | 'push';
export type DemoEndingId = 'pillars' | 'chains';

export interface HeroLoreMeta {
  canonicalName: string;
  faction: NarrativeFaction;
  epithet: string;
}

export const HERO_LORE: Record<string, HeroLoreMeta> = {
  h1: { canonicalName: 'Aldric', faction: 'valhold', epithet: 'Guarda de Valhold' },
  h2: { canonicalName: 'Talia', faction: 'neutral', epithet: 'Batedora dos Drenos' },
  h3: { canonicalName: 'Helena', faction: 'skadiheim', epithet: 'Noviça Desertora' },
  h4: { canonicalName: 'Dante', faction: 'chains', epithet: 'Quebrador de Correntes' },
  h5: { canonicalName: 'Bram', faction: 'skadiheim', epithet: 'Erudito Expulso' },
  h6: { canonicalName: 'Kael', faction: 'neutral', epithet: 'Filho das Escamas' },
};

export const FACTION_META: Record<NarrativeFaction, { label: string; color: string }> = {
  valhold: { label: 'Valhold', color: '#60a5fa' },
  skadiheim: { label: 'Skadiheim', color: '#38bdf8' },
  chains: { label: 'Correntes', color: '#fb923c' },
  neutral: { label: 'Juno', color: '#cbd5e1' },
  monster: { label: 'Ameaça', color: '#f87171' },
};

export interface PrologueSlide {
  id: string;
  eyebrow: string;
  title: string;
  motto: string;
  text: string;
  imageUrl: string;
  accent: string;
  faction: NarrativeFaction;
}

export const PROLOGUE_SLIDES: PrologueSlide[] = [
  {
    id: 'ymir',
    eyebrow: 'Prólogo · Ecos de Ymir',
    title: 'O Coração Partido',
    motto: '“Quando uma relíquia viva racha, nenhum império permanece inocente.”',
    text: 'Há séculos, a humanidade ergueu reinos sobre os fragmentos do Coração de Ymir — núcleos arcanos que sustentam cidades flutuantes e alimentam a magia. Hoje, uma fenda silenciosa cresce sob a capital de baixo, e três forças disputam o que restou.',
    imageUrl: './assets/bg/intro-ymir.webp',
    accent: '#f6d27a',
    faction: 'neutral',
  },
  {
    id: 'valhold',
    eyebrow: 'Facção I · Ordem Continental',
    title: 'A Coroa de Valhold',
    motto: '“Ordem acima da piedade. O trono recolherá cada fragmento.”',
    text: 'Fortaleza de pedra e bronze erguida sobre antigos aquedutos. A Coroa quer centralizar todos os Fragmentos de Ymir para manter a paz continental — mesmo silenciando cidades periféricas e enviando recrutas descartáveis aos esgotos para esconder as fissuras.',
    imageUrl: './assets/bg/intro-valhold.webp',
    accent: '#60a5fa',
    faction: 'valhold',
  },
  {
    id: 'skadiheim',
    eyebrow: 'Facção II · Ilhas Flutuantes',
    title: 'Os Eruditos de Skadiheim',
    motto: '“O céu cobra o seu tributo da terra abaixo.”',
    text: 'Governam os platôs celestes de Juno com torres de cristal e astrolábios de latão. Buscam fundir os fragmentos para elevar a humanidade — ainda que suas preces e turbinas suguem lentamente a energia vital da superfície.',
    imageUrl: './assets/bg/intro-skadiheim.webp',
    accent: '#38bdf8',
    faction: 'skadiheim',
  },
  {
    id: 'correntes',
    eyebrow: 'Facção III · Rebelião Subterrânea',
    title: 'Os Quebradores de Correntes',
    motto: '“Nenhuma coroa ou estrela merece escravizar o mundo.”',
    text: 'Escondidos nas abóbadas e fronteiras esquecidas, acreditam que os Fragmentos são uma maldição que acorrenta o continente. Querem estilhaçar cada núcleo — custe o que custar aos céus de Skadiheim.',
    imageUrl: './assets/bg/intro-correntes.webp',
    accent: '#fb923c',
    faction: 'chains',
  },
];

export interface CodexCharacterEntry {
  id: string;
  name: string;
  role: string;
  sprite: SpriteId;
  faction: NarrativeFaction;
  group: 'hero' | 'npc';
  bio: string;
  /** Optional stage ID required to reveal this character (heroes h1-h3 always visible). */
  revealStageId?: string;
}

export const CODEX_CHARACTERS: CodexCharacterEntry[] = [
  {
    id: 'h1',
    name: 'Aldric',
    role: 'Espadachim · Guarda de Baixa Patente',
    sprite: 'swordsman',
    faction: 'valhold',
    group: 'hero',
    bio: 'Órfão de um vilarejo drenado pela elevação de Skadiheim. Alistou-se por dívida na Guarda de Valhold para proteger a irmã, até descobrir as ordens seladas nos aquedutos.',
  },
  {
    id: 'h2',
    name: 'Talia',
    role: 'Arqueira · Batedora dos Drenos',
    sprite: 'archer-novice',
    faction: 'neutral',
    group: 'hero',
    bio: 'Ex-batedora da borda dos canais. Sente os ecos do vento e da terra, sendo a primeira a notar o calor arcano estranho nas fendas de Ymir.',
  },
  {
    id: 'h3',
    name: 'Helena',
    role: 'Noviça · Desertora do Clero',
    sprite: 'acolyte',
    faction: 'skadiheim',
    group: 'hero',
    bio: 'Criada nos altares superiores de Juno, desceu à superfície após descobrir que as preces de sustentação drenam o vigor de quem vive abaixo das nuvens.',
  },
  {
    id: 'h4',
    name: 'Dante',
    role: 'Gatuno · Quebradores de Correntes',
    sprite: 'thief',
    faction: 'chains',
    group: 'hero',
    bio: 'Infiltrado rebelde que se une nas Comportas de Bronze fingindo ser saqueador. Ágil e sarcástico, guarda um ódio pessoal pela elite que aprisiona os fragmentos.',
    revealStageId: 'esgoto-3-comportas',
  },
  {
    id: 'h5',
    name: 'Bram',
    role: 'Mago · Erudito Expulso',
    sprite: 'mage',
    faction: 'skadiheim',
    group: 'hero',
    bio: 'Ex-aprendiz expulso de Skadiheim ao provar que a rachadura sob Valhold foi aberta de propósito. Carrega a chave do elevador arcano até os platôs celestes.',
    revealStageId: 'esgoto-6-fosso-hidra',
  },
  {
    id: 'h6',
    name: 'Kael',
    role: 'Guardião · Filho das Escamas',
    sprite: 'guardian',
    faction: 'neutral',
    group: 'hero',
    bio: 'Guardião criado nas escarpas além de Juno, vinculado a lascas antigas de Ymir. Pode evoluir para Bastião (invoca Draco Terrestre) ou Draco (voo imune ao abismo).',
  },
  {
    id: 'npc_ferrugem',
    name: 'Capataz Ferrugem',
    role: 'Contrabandista · Cisterna dos Ratos',
    sprite: 'sewer-goblin',
    faction: 'valhold',
    group: 'npc',
    bio: 'Líder goblin pago pelo Emissário Varek para lacrar a cisterna e eliminar qualquer recruta curioso.',
    revealStageId: 'esgoto-5-cisterna',
  },
  {
    id: 'npc_ratking',
    name: 'Rei dos Esgotos (Coroa-de-Cinza)',
    role: 'Boss · Fosso do Rei',
    sprite: 'rat-king',
    faction: 'monster',
    group: 'npc',
    bio: 'Besta mutada pelas lascas vazadas do Coração de Ymir. Ganhou inteligência sombria e governa o subsolo faminto por energia.',
    revealStageId: 'esgoto-6-fosso-hidra',
  },
  {
    id: 'npc_veyra',
    name: 'Veyra, Rainha do Vento',
    role: 'Guardiã · Penhasco das Harpias',
    sprite: 'harpy-queen',
    faction: 'neutral',
    group: 'npc',
    bio: 'Defende a borda das ilhas de Juno contra invasores da superfície. Enlouqueceu ao ouvir o núcleo rachar sob seus pés.',
    revealStageId: 'cliff-of-harpies',
  },
  {
    id: 'npc_thalassa',
    name: 'Thalassa, Soberana Tempestade',
    role: 'Guardiã · Ponte dos Ventos',
    sprite: 'harpy-storm',
    faction: 'neutral',
    group: 'npc',
    bio: 'Tenente de Veyra que controla as travessias elétricas usadas para alimentar as turbinas celestes de Skadiheim.',
    revealStageId: 'broken-wind-bridge',
  },
  {
    id: 'npc_vaelis',
    name: 'Matriarca Vaelis',
    role: 'Soberana · Altar do Céu Partido',
    sprite: 'harpy-queen',
    faction: 'neutral',
    group: 'npc',
    bio: 'Última matriarca alada. Lutava para impedir que os Eruditos arrancassem o altar que contém a drenagem sobre a superfície.',
    revealStageId: 'shattered-sky-altar',
  },
  {
    id: 'npc_orpheus',
    name: 'Arquimago Orpheus',
    role: 'Erudito · Cidadela das Nuvens',
    sprite: 'cloud-mage',
    faction: 'skadiheim',
    group: 'npc',
    bio: 'Despertou os golens de calcário para manter o caminho selado até o ritual de fusão do núcleo.',
    revealStageId: 'stage4-cidadela',
  },
  {
    id: 'npc_kaelen',
    name: 'Lorde Kaelen',
    role: 'Soberano · Santuário do Crepúsculo',
    sprite: 'cloud-mage',
    faction: 'skadiheim',
    group: 'npc',
    bio: 'Emissário de elite diante do Fragmento exposto. Sua derrota força o esquadrão a selar o destino de Skadiheim e da superfície.',
    revealStageId: 'stage5-santuario',
  },
];

export interface DialogueLine {
  speaker: string;
  role: string;
  sprite: SpriteId;
  side: 'left' | 'right';
  text: string;
  /** Optional hero ID so the scene resolves the canonical name + current evolved class/portrait. */
  heroId?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5';
  faction?: NarrativeFaction;
  /** Unit ID ('h1', 'e6') or tile coordinate to glide the camera toward. */
  focus?: string | { x: number; y: number };
  emote?: DialogueEmote;
  shake?: boolean;
  sfx?: DialogueSfx;
  music?: MusicTrackId;
  /** Override music duck factor while this line is shown (default 0.36 during scenes). */
  duck?: number;
}

export interface EndingOption {
  id: DemoEndingId | 'absorb' | 'share' | 'leak' | 'hold';
  eyebrow: string;
  title: string;
  faction: NarrativeFaction;
  summary: string;
  effectHint?: string;
  accent: string;
  lines: DialogueLine[];
  epilogueTitle?: string;
  epilogueText?: string;
}

export interface StageChoiceDef {
  saveKey?: 'demoEnding' | 'esgoto4' | 'esgoto6';
  kicker?: string;
  ctaLabel?: string;
  prompt: string;
  options: [EndingOption, EndingOption];
}

export interface StageNarrative {
  chapter: string;
  title: string;
  objective: string;
  lines: DialogueLine[];
  outro?: DialogueLine[];
  choice?: StageChoiceDef;
}

