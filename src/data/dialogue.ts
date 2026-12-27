import type { MusicTrackId, SpriteId } from '../core/types.ts';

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

export const STAGE_NARRATIVES: Record<string, StageNarrative> = {
  // ── ATO I: OS AQUEDUTOS DE VALHOLD ──────────────────────────────────────────
  'esgoto-1-grade': {
    chapter: 'Ato I · Aquedutos de Valhold',
    title: 'Grade de Entrada',
    objective: 'Contenha a praga no Dreno Sul e investigue a água',
    lines: [
      {
        heroId: 'h1',
        speaker: 'Aldric',
        role: 'Espadachim · Valhold',
        sprite: 'swordsman',
        side: 'left',
        faction: 'valhold',
        focus: 'h1',
        text: 'Ordem selada do Emissário Varek: “limpem o Dreno Sul e não voltem com perguntas”. Recrutas descartáveis não têm direito a curiosidade.',
      },
      {
        heroId: 'h2',
        speaker: 'Talia',
        role: 'Arqueira · Fronteira',
        sprite: 'archer-novice',
        side: 'left',
        faction: 'neutral',
        focus: 'h2',
        emote: '?',
        text: 'Essa neblina cheira a ozônio arcano, Aldric. Rato comum não brilha no escuro nem fica desse tamanho.',
      },
      {
        heroId: 'h3',
        speaker: 'Helena',
        role: 'Noviça · Skadiheim',
        sprite: 'acolyte',
        side: 'left',
        faction: 'skadiheim',
        focus: 'e1',
        emote: '!',
        text: 'A água escorre morna desde as comportas superiores... O mesmo calor que os Eruditos juram trancar lá em cima.',
      },
      {
        speaker: 'Rato de Esgoto',
        role: 'Corrompido · Dreno Sul',
        sprite: 'sewer-rat',
        side: 'right',
        faction: 'monster',
        focus: 'e1',
        emote: 'angry',
        shake: true,
        text: 'Kiiii-ssshh!!',
      },
    ],
    outro: [
      {
        heroId: 'h2',
        speaker: 'Talia',
        role: 'Arqueira · Fronteira',
        sprite: 'archer-novice',
        side: 'left',
        faction: 'neutral',
        focus: 'h2',
        emote: 'spark',
        sfx: 'chime',
        text: 'Achei isto cravado na grade... uma lasca âmbar ainda quente. E tem o selo de Skadiheim gravado no metal.',
      },
      {
        heroId: 'h1',
        speaker: 'Aldric',
        role: 'Espadachim · Valhold',
        sprite: 'swordsman',
        side: 'left',
        faction: 'valhold',
        emote: '...',
        text: 'Um Fragmento do Coração de Ymir... rachado. Se isso vazar nos aquedutos, a capital de baixo seca antes do inverno.',
      },
    ],
  },

  'esgoto-2-canal': {
    chapter: 'Ato I · Fase 2',
    title: 'Canal Submerso',
    objective: 'Atravesse o canal e intercepte o bando dos goblins',
    lines: [
      {
        heroId: 'h3',
        speaker: 'Helena',
        role: 'Noviça · Skadiheim',
        sprite: 'acolyte',
        side: 'left',
        faction: 'skadiheim',
        focus: 'h3',
        text: 'Nos altares, rezávamos para manter as ilhas no ar. Nunca nos disseram que a água da superfície pagava a conta.',
      },
      {
        speaker: 'Goblin Catador',
        role: 'Catador · Ponte Norte',
        sprite: 'sewer-goblin',
        side: 'right',
        faction: 'neutral',
        focus: 'e4',
        emote: '!',
        text: 'Soldadinhos da Coroa! Chegaram tarde — o veneno desceu dos de cima e agora a sucata rúnica é nossa!',
      },
      {
        heroId: 'h1',
        speaker: 'Aldric',
        role: 'Espadachim · Valhold',
        sprite: 'swordsman',
        side: 'left',
        faction: 'valhold',
        focus: 'h1',
        text: 'Não viemos por ouro. Segurem as pontes e abram passagem até as Comportas!',
      },
    ],
  },

  'esgoto-3-comportas': {
    chapter: 'Ato I · Fase 3',
    title: 'Comportas de Bronze',
    objective: 'Rompa as comportas e descubra quem abriu a passagem',
    lines: [
      {
        heroId: 'h4',
        speaker: 'Dante',
        role: 'Gatuno · Quebradores',
        sprite: 'thief',
        side: 'left',
        faction: 'chains',
        focus: 'h4',
        emote: 'spark',
        sfx: 'chime',
        text: 'Ei, farda azul! Se querem sobreviver às bombas da comporta, parem de marchar feito alvo de madeira.',
      },
      {
        heroId: 'h1',
        speaker: 'Aldric',
        role: 'Espadachim · Valhold',
        sprite: 'swordsman',
        side: 'left',
        faction: 'valhold',
        focus: 'h1',
        emote: '?',
        text: 'Quem é você? Nenhuma patrulha de Valhold foi enviada para cá.',
      },
      {
        heroId: 'h4',
        speaker: 'Dante',
        role: 'Gatuno · Quebradores',
        sprite: 'thief',
        side: 'left',
        faction: 'chains',
        text: 'Chame de Dante. Digamos que eu tenho amigos que querem essas correntes quebradas antes que o céu engula tudo. Vamos?',
      },
    ],
  },

  'esgoto-4-passarela': {
    chapter: 'Ato I · Fase 4',
    title: 'Passarela das Sombras',
    objective: 'Cruze as passarelas suspensas e sobreviva à emboscada',
    lines: [
      {
        heroId: 'h2',
        speaker: 'Talia',
        role: 'Arqueira · Fronteira',
        sprite: 'archer-novice',
        side: 'left',
        faction: 'neutral',
        focus: { x: 6, y: 6 },
        emote: '!',
        text: 'Olhem os caixotes selados com cera real... foram despejados de propósito aqui embaixo.',
      },
      {
        heroId: 'h4',
        speaker: 'Dante',
        role: 'Gatuno · Quebradores',
        sprite: 'thief',
        side: 'left',
        faction: 'chains',
        focus: 'h4',
        text: 'Surpresa? A Coroa de Valhold esconde as fissuras jogando o lixo radioativo no próprio povo.',
      },
      {
        heroId: 'h1',
        speaker: 'Aldric',
        role: 'Espadachim · Valhold',
        sprite: 'swordsman',
        side: 'left',
        faction: 'valhold',
        emote: '...',
        text: 'Se Varek assinou isto... então meu juramento não vale mais a tinta do pergaminho.',
      },
    ],
    outro: [
      {
        heroId: 'h2',
        speaker: 'Talia',
        role: 'Arqueira · Fronteira',
        sprite: 'archer-novice',
        side: 'left',
        faction: 'neutral',
        focus: 'h2',
        emote: '!',
        shake: true,
        sfx: 'boom',
        text: 'Cuidado! Um dos caixotes reais se rompeu — a pedra lá dentro está rachando a passarela inteira!',
      },
      {
        heroId: 'h3',
        speaker: 'Helena',
        role: 'Noviça · Skadiheim',
        sprite: 'acolyte',
        side: 'left',
        faction: 'skadiheim',
        emote: 'spark',
        sfx: 'chime',
        text: 'É um Fragmento Vivo do Coração de Ymir... ele está nos chamando. Se não canalizarmos esse eco agora, vamos cair no abismo!',
      },
      {
        heroId: 'h1',
        speaker: 'Aldric',
        role: 'Espadachim · Valhold',
        sprite: 'swordsman',
        side: 'left',
        faction: 'valhold',
        emote: 'spark',
        sfx: 'levelup',
        shake: true,
        text: 'Segurem firme! O poder atravessou meu sangue — não somos mais recrutas descartáveis. As segundas classes despertaram!',
      },
    ],
    choice: {
      saveKey: 'esgoto4',
      kicker: '✦ Escolha Moral — Fragmento de Ymir ✦',
      ctaLabel: 'Assumir escolha →',
      prompt: 'O Fragmento partido pulsa sobre a passarela em colapso. Como o esquadrão vai lidar com esse eco?',
      options: [
        {
          id: 'absorb',
          eyebrow: 'Força · Sobrevivência',
          title: 'Absorver por Completo',
          faction: 'chains',
          summary: 'Puxar toda a energia do Fragmento para dentro do grupo — mais poder para sobreviver, mesmo queimando a alma.',
          effectHint: 'Efeito: +6% de dano nas habilidades',
          accent: '#f97316',
          lines: [
            {
              heroId: 'h4',
              speaker: 'Dante',
              role: 'Gatuno · Quebradores',
              sprite: 'thief',
              side: 'left',
              faction: 'chains',
              emote: 'spark',
              shake: true,
              text: 'Então que queime! Se Valhold e Skadiheim usam isso contra nós, agora a lâmina está na nossa mão.',
            },
            {
              heroId: 'h3',
              speaker: 'Helena',
              role: 'Noviça · Skadiheim',
              sprite: 'acolyte',
              side: 'left',
              faction: 'skadiheim',
              emote: '...',
              text: 'Meu peito gela... a água do canal secou em volta da lasca. Rezemos para não nos tornarmos iguais a eles.',
            },
          ],
        },
        {
          id: 'share',
          eyebrow: 'Proteção · Compaixão',
          title: 'Conter e Repartir',
          faction: 'skadiheim',
          summary: 'Selar parte da fenda e devolver o eco suave às águas de baixo — menos fúria bruta, mais fôlego para proteger.',
          effectHint: 'Efeito: +12 de Escudo no Turno 1',
          accent: '#38bdf8',
          lines: [
            {
              heroId: 'h3',
              speaker: 'Helena',
              role: 'Noviça · Skadiheim',
              sprite: 'acolyte',
              side: 'left',
              faction: 'skadiheim',
              emote: 'spark',
              sfx: 'chime',
              text: 'Respirem fundo... devolvam o excesso à correnteza. Quem vive acima deste esgoto merece ao menos água viva.',
            },
            {
              heroId: 'h1',
              speaker: 'Aldric',
              role: 'Espadachim · Valhold',
              sprite: 'swordsman',
              side: 'left',
              faction: 'valhold',
              text: 'A fenda se fechou... mas a nossa marca ficou. Vamos usar essa proteção até o fundo da cisterna.',
            },
          ],
        },
      ],
    },
  },

  'esgoto-5-cisterna': {
    chapter: 'Ato I · Fase 5',
    title: 'Cisterna dos Ratos',
    objective: 'Confronte o Capataz Ferrugem no anel central',
    lines: [
      {
        speaker: 'Capataz Ferrugem',
        role: 'Contrabandista · Valhold',
        sprite: 'sewer-goblin',
        side: 'right',
        faction: 'valhold',
        focus: 'e6',
        emote: 'angry',
        shake: true,
        text: 'Ouro adiantado do Emissário Varek pra lacrar a cisterna! Ele avisou que três recrutas metidos a heróis iam descer.',
      },
      {
        heroId: 'h1',
        speaker: 'Aldric',
        role: 'Espadachim · Valhold',
        sprite: 'swordsman',
        side: 'left',
        faction: 'valhold',
        focus: 'h1',
        emote: 'angry',
        text: 'Varek nos mandou morrer aqui pra enterrar o vazamento?!',
      },
      {
        speaker: 'Capataz Ferrugem',
        role: 'Contrabandista · Valhold',
        sprite: 'sewer-goblin',
        side: 'right',
        faction: 'valhold',
        text: 'Nada pessoal! Só acender os pavios e deixar o fosso engolir as testemunhas!',
      },
    ],
  },

  'esgoto-6-fosso-hidra': {
    chapter: 'Ato I · Clímax',
    title: 'Fosso do Rei dos Esgotos',
    objective: 'Derrote o Coroa-de-Cinza e abra o elevador arcano',
    lines: [
      {
        heroId: 'h5',
        speaker: 'Bram',
        role: 'Mago · Erudito Expulso',
        sprite: 'mage',
        side: 'left',
        faction: 'skadiheim',
        focus: 'h5',
        emote: 'spark',
        sfx: 'chime',
        text: 'Cheguei a tempo! Sou Bram — fui expulso de Skadiheim quando provei que a fenda sob Valhold foi aberta de propósito.',
      },
      {
        heroId: 'h3',
        speaker: 'Helena',
        role: 'Noviça · Skadiheim',
        sprite: 'acolyte',
        side: 'left',
        faction: 'skadiheim',
        focus: 'h3',
        emote: '!',
        text: 'Os Eruditos provocaram a rachadura?! Então esta criatura...',
      },
      {
        speaker: 'Rei dos Esgotos',
        role: 'Coroa-de-Cinza · Boss',
        sprite: 'rat-king',
        side: 'right',
        faction: 'monster',
        focus: 'e6',
        emote: 'angry',
        shake: true,
        sfx: 'boom',
        text: 'O coração partido me deu olhos... e fome! Ratos, lodo e homens — todos se ajoelham diante da Coroa-de-Cinza!',
      },
    ],
    outro: [
      {
        heroId: 'h5',
        speaker: 'Bram',
        role: 'Mago · Erudito Expulso',
        sprite: 'mage',
        side: 'left',
        faction: 'skadiheim',
        sfx: 'levelup',
        emote: 'spark',
        text: 'O selo real de Varek estava mesmo no covil da besta... isso prova que Valhold e Skadiheim despejaram o Fragmento aqui de propósito.',
      },
      {
        heroId: 'h4',
        speaker: 'Dante',
        role: 'Gatuno · Quebradores',
        sprite: 'thief',
        side: 'left',
        faction: 'chains',
        emote: '!',
        text: 'Se jogarmos essa prova na rua agora, a cidade vira de cabeça pra baixo — e a Coroa vai caçar nossas cabeças. Ou guardamos em segredo pra cobrar lá em cima?',
      },
    ],
    choice: {
      saveKey: 'esgoto6',
      kicker: '✦ Escolha Moral — A Prova de Varek ✦',
      ctaLabel: 'Assumir escolha →',
      prompt: 'O elevador arcano até Juno está aberto. O que o esquadrão faz com a prova da traição de Valhold?',
      options: [
        {
          id: 'leak',
          eyebrow: 'Ruptura · Quebradores',
          title: 'Vazar a Prova',
          faction: 'chains',
          summary: 'Entregar o selo às guildas do subsolo para o povo saber a verdade. Vocês sobem a Juno já como procurados pela Coroa.',
          effectHint: 'Efeito: +20 Fúria inicial + reação em Juno I',
          accent: '#fb923c',
          lines: [
            {
              heroId: 'h4',
              speaker: 'Dante',
              role: 'Gatuno · Quebradores',
              sprite: 'thief',
              side: 'left',
              faction: 'chains',
              emote: 'spark',
              text: 'Feito! O mensageiro leva as cópias pra praça central antes do amanhecer. Não existe mais volta — nem pra nós, nem pra Varek.',
            },
            {
              heroId: 'h1',
              speaker: 'Aldric',
              role: 'Espadachim · Desertor',
              sprite: 'swordsman',
              side: 'left',
              faction: 'neutral',
              text: 'Então subimos como fugitivos. Que seja — pelo menos não escondemos o sangue de quem ficou embaixo.',
            },
          ],
        },
        {
          id: 'hold',
          eyebrow: 'Ordem · Pragmatismo',
          title: 'Guardar a Prova',
          faction: 'valhold',
          summary: 'Evitar pânico imediato em Valhold e levar o dossiê direto aos Eruditos de Skadiheim — adiando a justiça pelo povo de baixo.',
          effectHint: 'Efeito: +18 Escudo no Turno 1 + reação em Juno I',
          accent: '#60a5fa',
          lines: [
            {
              heroId: 'h5',
              speaker: 'Bram',
              role: 'Mago · Erudito Expulso',
              sprite: 'mage',
              side: 'left',
              faction: 'skadiheim',
              text: 'Sábio — ou covarde. A cidade dorme tranquila hoje, mas o preço de segurar esse dossiê recai inteiro sobre nós em Juno.',
            },
            {
              heroId: 'h1',
              speaker: 'Aldric',
              role: 'Espadachim · Valhold',
              sprite: 'swordsman',
              side: 'left',
              faction: 'valhold',
              text: 'Sem sangue inocente nas ruas. Vamos confrontar quem abriu a rachadura — e depois o povo vai ouvir tudo.',
            },
          ],
        },
      ],
    },
  },

  // ── ATO II: A ASCENSÃO A SKADIHEIM (PLATÔS DE JUNO) ─────────────────────────
  'cliff-of-harpies': {
    chapter: 'Ato II · Skadiheim',
    title: 'Penhasco das Harpias',
    objective: 'Enfrente Veyra e conquiste a borda das ilhas flutuantes',
    lines: [
      {
        heroId: 'h2',
        speaker: 'Talia',
        role: 'Caçadora · Fronteira',
        sprite: 'archer',
        side: 'left',
        faction: 'neutral',
        focus: 'h2',
        text: 'Lá embaixo Valhold sufoca... e aqui o ar é tão puro que dói respirar. O vento inteiro vibra como uma corda tensa.',
      },
      {
        speaker: 'Veyra, Rainha do Vento',
        role: 'Guardiã · Juno',
        sprite: 'harpy-queen',
        side: 'right',
        faction: 'neutral',
        focus: 'e3',
        emote: 'angry',
        shake: true,
        text: 'Rastros do Coração partido em humanos de baixo?! Desçam antes que o vendaval rasgue suas armaduras!',
      },
      {
        heroId: 'h3',
        speaker: 'Helena',
        role: 'Sacerdotisa · Skadiheim',
        sprite: 'priestess',
        side: 'left',
        faction: 'skadiheim',
        focus: 'h3',
        text: 'Ela não serve aos Eruditos... está tentando impedir que qualquer um toque no núcleo! Fiquem firmes!',
      },
    ],
    outro: [
      {
        heroId: 'h5',
        speaker: 'Bram',
        role: 'Mago · Erudito Expulso',
        sprite: 'mage',
        side: 'left',
        faction: 'skadiheim',
        emote: '?',
        text: 'A coroa de penas dela ressoou com o Fragmento. As antigas guardiãs enlouqueceram porque estão ouvindo o núcleo rachar.',
      },
    ],
  },

  'broken-wind-bridge': {
    chapter: 'Ato II · Fase 2',
    title: 'Ponte dos Ventos',
    objective: 'Atravesse as pontes partidas e vença Thalassa',
    lines: [
      {
        heroId: 'h5',
        speaker: 'Bram',
        role: 'Mago · Erudito Expulso',
        sprite: 'mage',
        side: 'left',
        faction: 'skadiheim',
        focus: 'h5',
        text: 'Aqueles relâmpagos não são naturais. Skadiheim transforma a própria tempestade em energia para sustentar as torres.',
      },
      {
        speaker: 'Thalassa, Soberana Tempestade',
        role: 'Guardiã · Juno',
        sprite: 'harpy-storm',
        side: 'right',
        faction: 'neutral',
        focus: 'e6',
        emote: 'angry',
        shake: true,
        sfx: 'critical',
        text: 'Vocês sobem com o cheiro da Coroa e da rebelião no mesmo passo. Ninguém cruza as pontes de Veyra!',
      },
      {
        heroId: 'h1',
        speaker: 'Aldric',
        role: 'Guardião · Valhold',
        sprite: 'knight',
        side: 'left',
        faction: 'valhold',
        focus: 'h1',
        text: 'Não servimos a Varek nem a essa elite. Só queremos parar a rachadura antes que tudo caia!',
      },
    ],
  },

  'shattered-sky-altar': {
    chapter: 'Ato II · Fase 3',
    title: 'Altar do Céu Partido',
    objective: 'Escale o zigurate e derrote a Matriarca Vaelis',
    lines: [
      {
        heroId: 'h3',
        speaker: 'Helena',
        role: 'Sacerdotisa · Skadiheim',
        sprite: 'priestess',
        side: 'left',
        faction: 'skadiheim',
        focus: 'h3',
        text: 'O Altar do Céu Partido... Quando era criança, diziam que aqui os anjos selaram o primeiro Fragmento de Ymir.',
      },
      {
        speaker: 'Matriarca Vaelis',
        role: 'Soberana · Juno',
        sprite: 'harpy-queen',
        side: 'right',
        faction: 'neutral',
        focus: 'e7',
        emote: '...',
        shake: true,
        text: 'Pobres filhos da superfície... Vocês abrem o caminho para o homem que quer arrancar a alma destas ilhas.',
      },
      {
        heroId: 'h4',
        speaker: 'Dante',
        role: 'Corsário · Quebradores',
        sprite: 'thief',
        side: 'left',
        faction: 'chains',
        focus: 'h4',
        emote: '?',
        text: 'Então sai da frente e deixa a gente falar com esse homem pessoalmente.',
      },
    ],
    outro: [
      {
        speaker: 'Matriarca Vaelis',
        role: 'Soberana · Juno',
        sprite: 'harpy-queen',
        side: 'right',
        faction: 'neutral',
        emote: '...',
        text: 'A Cidadela... já acordou seus golens. Lorde Kaelen espera no disco solar... não deixem... o coração... devorar tudo.',
      },
    ],
  },

  'stage4-cidadela': {
    chapter: 'Ato II · Fase 4',
    title: 'Cidadela das Nuvens',
    objective: 'Quebre o selo de Orpheus e rompa os golens de calcário',
    lines: [
      {
        speaker: 'Arquimago Orpheus',
        role: 'Erudito · Skadiheim',
        sprite: 'cloud-mage',
        side: 'right',
        faction: 'skadiheim',
        focus: 'e6',
        emote: 'angry',
        shake: true,
        sfx: 'boom',
        text: 'Um desertor de Valhold, uma noviça traidora, um rebelde e um aprendiz expulso... Que piada patética diante da elevação!',
      },
      {
        heroId: 'h5',
        speaker: 'Bram',
        role: 'Mago · Erudito Expulso',
        sprite: 'mage',
        side: 'left',
        faction: 'skadiheim',
        focus: 'h5',
        emote: 'angry',
        text: 'Você rasgou o selo sob Valhold sabendo que milhares iam adoecer! Chamar isso de “elevação” é covardia!',
      },
      {
        speaker: 'Arquimago Orpheus',
        role: 'Erudito · Skadiheim',
        sprite: 'cloud-mage',
        side: 'right',
        faction: 'skadiheim',
        text: 'A superfície sempre foi solo fértil para sustentar as estrelas. Golens — esmaguem os intrusos!',
      },
    ],
  },

  'stage5-santuario': {
    chapter: 'Ato II · Final da Demo',
    title: 'Santuário do Crepúsculo',
    objective: 'Derrote Lorde Kaelen e decida o destino de Skadiheim',
    lines: [
      {
        heroId: 'h3',
        speaker: 'Helena',
        role: 'Sacerdotisa · Skadiheim',
        sprite: 'priestess',
        side: 'left',
        faction: 'skadiheim',
        focus: 'h3',
        text: 'O núcleo está aberto bem diante de nós... Dá para ouvir o Coração de Ymir chorando sob o ouro.',
      },
      {
        speaker: 'Lorde Kaelen',
        role: 'Soberano · Skadiheim',
        sprite: 'cloud-mage',
        side: 'right',
        faction: 'skadiheim',
        focus: 'e5',
        emote: 'spark',
        shake: true,
        sfx: 'critical',
        text: 'Chegaram ao fim da escada. A Coroa quer trancar este poder em cofres; os rebeldes querem derrubar o céu sobre inocentes.',
      },
      {
        heroId: 'h1',
        speaker: 'Aldric',
        role: 'Guardião · Valhold',
        sprite: 'knight',
        side: 'left',
        faction: 'valhold',
        focus: 'h1',
        text: 'E vocês querem beber a vida de quem vive lá embaixo. Nenhum de nós vai sair daqui igual!',
      },
    ],
    outro: [
      {
        speaker: 'Lorde Kaelen',
        role: 'Soberano · Skadiheim',
        sprite: 'cloud-mage',
        side: 'right',
        faction: 'skadiheim',
        emote: '...',
        text: 'Então escolham... Sem a fusão, Skadiheim cai sobre as nuvens. Com ela, a superfície paga mais um século.',
      },
      {
        heroId: 'h4',
        speaker: 'Dante',
        role: 'Corsário · Quebradores',
        sprite: 'thief',
        side: 'left',
        faction: 'chains',
        emote: '!',
        text: 'Aldric, o selo está instável! Ou canalizamos o núcleo agora... ou estilhaçamos essa maldição de uma vez!',
      },
    ],
    choice: {
      prompt: 'O Coração de Ymir pulsa diante do esquadrão. Qual destino vocês escolhem?',
      options: [
        {
          id: 'pillars',
          eyebrow: 'Final A · Ordem / Skadiheim',
          title: 'Os Novos Pilares',
          faction: 'skadiheim',
          summary: 'Canalizar a fusão para estabilizar a ilha flutuante — salvando Skadiheim ao preço de servir à elite arcana.',
          accent: '#38bdf8',
          lines: [
            {
              heroId: 'h1',
              speaker: 'Aldric',
              role: 'Guardião · Novo Pilar',
              sprite: 'knight',
              side: 'left',
              faction: 'skadiheim',
              emote: 'spark',
              sfx: 'chime',
              text: 'Eu não vou deixar uma cidade inteira cair sobre Valhold. Segurem as mãos — nós seremos a âncora!',
            },
            {
              heroId: 'h3',
              speaker: 'Helena',
              role: 'Sacerdotisa · Novo Pilar',
              sprite: 'priestess',
              side: 'left',
              faction: 'skadiheim',
              text: 'A ilha se estabilizou... mas o preço ficou marcado no nosso sangue. Não somos mais livres.',
            },
            {
              heroId: 'h4',
              speaker: 'Dante',
              role: 'Corsário · Sob Vigilância',
              sprite: 'thief',
              side: 'left',
              faction: 'chains',
              emote: '...',
              text: 'Então que a elite aproveite enquanto dura. Se um dia essas correntes apertarem demais, a gente muda a história.',
            },
          ],
          epilogueTitle: 'Final A — Os Novos Pilares',
          epilogueText:
            'Skadiheim permanece erguida sobre as nuvens graças ao sacrifício silencioso do esquadrão. Agora marcados como armas vivas da ordem arcana, Aldric, Talia, Helena, Dante e Bram recebem uma nova ordem selada: descer ao continente e recolher o próximo Fragmento de Ymir.',
        },
        {
          id: 'chains',
          eyebrow: 'Final B · Ruptura / Rebelião',
          title: 'A Queda das Correntes',
          faction: 'chains',
          summary: 'Sobrecarregar o núcleo para estilhaçar o selo — libertando a superfície e tornando o grupo inimigo público.',
          accent: '#fb923c',
          lines: [
            {
              heroId: 'h4',
              speaker: 'Dante',
              role: 'Corsário · Quebradores',
              sprite: 'thief',
              side: 'left',
              faction: 'chains',
              emote: 'spark',
              shake: true,
              sfx: 'boom',
              text: 'Ninguém mais vai drenar a terra pra comprar o céu! Quebrem o selo agora!',
            },
            {
              heroId: 'h5',
              speaker: 'Bram',
              role: 'Mago · Renegado',
              sprite: 'mage',
              side: 'left',
              faction: 'chains',
              text: 'A drenagem parou! Sinto a energia voltando devagar para os aquedutos lá embaixo...',
            },
            {
              heroId: 'h2',
              speaker: 'Talia',
              role: 'Caçadora · Foragida',
              sprite: 'archer',
              side: 'left',
              faction: 'neutral',
              text: 'A Coroa e os Eruditos vão caçar nossos nomes até o fim do mundo. Ainda bem que sabemos correr rápido.',
            },
          ],
          epilogueTitle: 'Final B — A Queda das Correntes',
          epilogueText:
            'O selo se desfaz em uma chuva dourada e Skadiheim perde o poder de sugar a superfície. Declarados inimigos públicos pelas grandes potências, os cinco fogem pelo horizonte — decididos a encontrar outros portadores de Fragmentos nas terras industriais, florestas antigas e ruínas submersas.',
        },
      ],
    },
  },
};

export const ULTIMATE_QUOTES: Record<
  string,
  { title: string; quote: string; accent: string }
> = {
  egide_aurora: {
    title: 'Égide da Aurora',
    quote: 'Pelo juramento que escolhi — nenhum golpe cruzará meu escudo!',
    accent: '#fde047',
  },
  tempestade_plumas: {
    title: 'Tempestade de Plumas',
    quote: 'O vento responde ao eco — caiam com o vendaval!',
    accent: '#6ee7b7',
  },
  halito_sol: {
    title: 'Hálito do Sol',
    quote: 'Que a luz cure quem sangra embaixo das nuvens!',
    accent: '#fef08a',
  },
  juizo_egide: {
    title: 'Juízo da Égide',
    quote: 'Muralha viva de Juno — firmem a linha!',
    accent: '#f59e0b',
  },
  furia_fauna: {
    title: 'Fúria da Fauna',
    quote: 'Os ecos da mata não perdoam quem drena a terra!',
    accent: '#34d399',
  },
  cem_sois: {
    title: 'Fúria dos Cem Sóis',
    quote: 'Cem golpes pela superfície — sintam a palma celeste!',
    accent: '#fb923c',
  },
  execucao_sombria: {
    title: 'Dança das Sombras',
    quote: 'Um piscar de olhos — e mais uma corrente cai!',
    accent: '#c084fc',
  },
  salva_canhao: {
    title: 'Rajada de Canhões',
    quote: 'Fogo nos pavios! Que a pólvora abra a passagem!',
    accent: '#fb923c',
  },
  cataclismo_juno: {
    title: 'Juízo dos Céus',
    quote: 'Trovão e brasa obedecem à verdade de Ymir!',
    accent: '#a78bfa',
  },
  grande_transmutacao: {
    title: 'Grande Transmutação',
    quote: 'Reação completa! O ouro da alquimia ilumina o campo!',
    accent: '#10b981',
  },
  bastiao_obsidiana: {
    title: 'Bastião de Obsidiana',
    quote: 'Fiquem atrás das minhas escamas — nenhum abalo vai nos derrubar!',
    accent: '#f59e0b',
  },
  chama_altos_ceus: {
    title: 'Chama dos Altos Céus',
    quote: 'Abram as asas! Do alto, nenhuma corrente nos alcança!',
    accent: '#ef4444',
  },
};

export const JUNO1_PROOF_ECHO: Record<'leak' | 'hold', DialogueLine> = {
  leak: {
    heroId: 'h4',
    speaker: 'Dante',
    role: 'Gatuno · Procurado',
    sprite: 'thief',
    side: 'left',
    faction: 'chains',
    emote: '!',
    text: 'As sirenes de Valhold ainda ecoam lá embaixo... agora a Coroa inteira sabe o nosso rosto. Melhor não olhar pra trás.',
  },
  hold: {
    heroId: 'h1',
    speaker: 'Aldric',
    role: 'Espadachim · Valhold',
    sprite: 'swordsman',
    side: 'left',
    faction: 'valhold',
    emote: '...',
    text: 'Os papéis selados de Varek pesam mais que aço. Se os Eruditos recusarem ouvir, ninguém lá embaixo vai saber a verdade.',
  },
};

