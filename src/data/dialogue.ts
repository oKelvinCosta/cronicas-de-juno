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
};

export const FACTION_META: Record<NarrativeFaction, { label: string; color: string }> = {
  valhold: { label: 'Valhold', color: '#60a5fa' },
  skadiheim: { label: 'Skadiheim', color: '#38bdf8' },
  chains: { label: 'Correntes', color: '#fb923c' },
  neutral: { label: 'Juno', color: '#cbd5e1' },
  monster: { label: 'Ameaça', color: '#f87171' },
};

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
  id: DemoEndingId;
  eyebrow: string;
  title: string;
  faction: NarrativeFaction;
  summary: string;
  accent: string;
  lines: DialogueLine[];
  epilogueTitle: string;
  epilogueText: string;
}

export interface StageNarrative {
  chapter: string;
  title: string;
  objective: string;
  lines: DialogueLine[];
  outro?: DialogueLine[];
  choice?: {
    prompt: string;
    options: [EndingOption, EndingOption];
  };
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
        text: 'A ressonância do núcleo despertou a força oculta de vocês! Agora podemos usar o elevador arcano até os platôs de Juno.',
      },
      {
        heroId: 'h4',
        speaker: 'Dante',
        role: 'Gatuno · Quebradores',
        sprite: 'thief',
        side: 'left',
        faction: 'chains',
        text: 'Ótimo. Está na hora de cobrar a conta direto de quem olha o mundo de cima das nuvens.',
      },
    ],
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
};
