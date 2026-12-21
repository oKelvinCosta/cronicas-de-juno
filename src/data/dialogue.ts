import type { SpriteId } from '../core/types.ts';

export interface DialogueLine {
  speaker: string;
  role: string;
  sprite: SpriteId;
  side: 'left' | 'right';
  text: string;
}

export interface StageNarrative {
  chapter: string;
  title: string;
  objective: string;
  lines: DialogueLine[];
}

export const STAGE_NARRATIVES: Record<string, StageNarrative> = {
  'cliff-of-harpies': {
    chapter: 'Capítulo I',
    title: 'Penhasco das Harpias',
    objective: 'Derrote a Harpia Rainha e sua revoada',
    lines: [
      {
        speaker: 'Espadachim',
        role: 'Recruta • Aço',
        sprite: 'swordsman',
        side: 'left',
        text: 'O vento do abismo corta fundo... Mantenham o broquel firme e empurrem as harpias para a borda!',
      },
      {
        speaker: 'Arqueiro',
        role: 'Recruta • Arco',
        sprite: 'archer-novice',
        side: 'left',
        text: 'Já tomei o platô elevado. De lá de cima, nenhuma asa escapa da minha mira.',
      },
      {
        speaker: 'Noviça',
        role: 'Recruta • Fé',
        sprite: 'acolyte',
        side: 'left',
        text: 'A luz de Juno brilha sobre o penhasco. Aqueles barris no flanco podem decidir o combate.',
      },
      {
        speaker: 'Harpia Rainha',
        role: 'Mini-Boss • Voador',
        sprite: 'harpy-queen',
        side: 'right',
        text: 'Invasores tolos! O céu pertence à minha coroa — hoje seus passos acabam no abismo!',
      },
    ],
  },
  'broken-wind-bridge': {
    chapter: 'Capítulo II',
    title: 'Ponte dos Ventos',
    objective: 'Atravesse as pontes e vença a Soberana Tempestade',
    lines: [
      {
        speaker: 'Arqueiro Real',
        role: 'Atirador • Vento',
        sprite: 'archer',
        side: 'left',
        text: 'Três pontes estreitas sobre o vazio... Um tiro bem dado e elas despencam antes de reagir.',
      },
      {
        speaker: 'Cavaleiro Sagrado',
        role: 'Guardião • Luz',
        sprite: 'knight',
        side: 'left',
        text: 'Atenção aos barris nas cabeceiras! O estrondo pode varrer toda a vanguarda inimiga.',
      },
      {
        speaker: 'Sacerdotisa',
        role: 'Celeste • Luz',
        sprite: 'priestess',
        side: 'left',
        text: 'Ouço trovões entre as nuvens. A Soberana Tempestade vigia cada passo do outro lado.',
      },
      {
        speaker: 'Soberana Tempestade',
        role: 'Mini-Boss • Raio',
        sprite: 'harpy-storm',
        side: 'right',
        text: 'Atravessam meus céus de pés presos à terra? Venham — o raio e o abismo os aguardam!',
      },
    ],
  },
  'shattered-sky-altar': {
    chapter: 'Capítulo III',
    title: 'Altar do Céu Partido',
    objective: 'Conquiste o zigurate e derrote a Matriarca Rainha',
    lines: [
      {
        speaker: 'Sacerdotisa',
        role: 'Celeste • Luz',
        sprite: 'priestess',
        side: 'left',
        text: 'O crepúsculo arde sobre o Altar de Juno... É aqui que a tirania das asas termina.',
      },
      {
        speaker: 'Cavaleiro Sagrado',
        role: 'Guardião • Luz',
        sprite: 'knight',
        side: 'left',
        text: 'Tomemos as escadarias degrau por degrau. Nenhuma rajada vai quebrar a nossa formação.',
      },
      {
        speaker: 'Arqueiro Real',
        role: 'Atirador • Vento',
        sprite: 'archer',
        side: 'left',
        text: 'Barris nas encostas e quedas nos flancos. Um disparo preciso no topo muda o destino de Juno.',
      },
      {
        speaker: 'Matriarca Rainha',
        role: 'BOSS • Soberana',
        sprite: 'harpy-queen',
        side: 'right',
        text: 'Ousaram escalar o trono do céu partido? Curvem-se à borrasca final — ou despenquem para sempre!',
      },
    ],
  },
};

export const ULTIMATE_QUOTES: Record<
  string,
  { title: string; quote: string; accent: string }
> = {
  egide_aurora: {
    title: 'Égide da Aurora',
    quote: 'Pela luz de Juno, nenhum mal cruzará meu escudo!',
    accent: '#fde047',
  },
  tempestade_plumas: {
    title: 'Tempestade de Plumas',
    quote: 'O céu responde ao arco — caiam com o vendaval!',
    accent: '#6ee7b7',
  },
  halito_sol: {
    title: 'Hálito do Sol',
    quote: 'Que a alvorada cure as feridas e varra as sombras!',
    accent: '#fef08a',
  },
  juizo_egide: {
    title: 'Juízo da Égide',
    quote: 'Muralha sagrada de Juno — que a luz proteja cada aliado!',
    accent: '#f59e0b',
  },
  furia_fauna: {
    title: 'Fúria da Fauna',
    quote: 'Espíritos da mata, atendam ao chamado da floresta!',
    accent: '#34d399',
  },
  cem_sois: {
    title: 'Fúria dos Cem Sóis',
    quote: 'Um centésimo golpe pela alvorada — sintam a palma celeste!',
    accent: '#fb923c',
  },
};
