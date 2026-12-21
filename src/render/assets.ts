import type { PropType, SpriteId } from '../core/types.ts';

export type TextureKey = 'stone' | 'grass' | 'sand' | 'water' | 'cliff';

export interface AssetBank {
  bg: HTMLImageElement;
  stageBgs: Record<string, HTMLImageElement>;
  textures: Record<TextureKey, HTMLImageElement>;
  sprites: Record<SpriteId, HTMLImageElement>;
  spriteFlashes: Record<SpriteId, HTMLCanvasElement>;
  props: Record<PropType, HTMLImageElement>;
  portraits: Record<SpriteId, string>;
  ready: boolean;
  loadedCount: number;
  totalCount: number;
}

const TEXTURE_PATHS: Record<TextureKey, string> = {
  stone: './assets/textures/stone-top.png',
  grass: './assets/textures/grass-top.png',
  sand: './assets/textures/sand-top.png',
  water: './assets/textures/water-top.png',
  cliff: './assets/textures/cliff-side.png',
};

export const SPRITE_URLS: Record<SpriteId, string> = {
  knight: './assets/sprites/knight.png',
  archer: './assets/sprites/archer.png',
  priestess: './assets/sprites/priestess.png',
  swordsman: './assets/sprites/swordsman.png',
  'archer-novice': './assets/sprites/archer-novice.png',
  acolyte: './assets/sprites/acolyte.png',
  templar: './assets/sprites/templar.png',
  monk: './assets/sprites/monk.png',
  druid: './assets/sprites/druid.png',
  'druid-wolf': './assets/sprites/druid-wolf.png',
  'druid-bear': './assets/sprites/druid-bear.png',
  'harpy-wind': './assets/sprites/harpy-wind.png',
  'harpy-claw': './assets/sprites/harpy-claw.png',
  'harpy-storm': './assets/sprites/harpy-storm.png',
  'harpy-queen': './assets/sprites/harpy-queen.png',
};

const SPRITE_PATHS: Record<SpriteId, string> = SPRITE_URLS;

const PROP_PATHS: Record<PropType, string> = {
  pillar: './assets/props/pillar.png',
  'pillar-broken': './assets/props/pillar-broken.png',
  crate: './assets/props/crate.png',
  barrel: './assets/props/barrel.png',
  'barrel-explosive': './assets/props/barrel-explosive.png',
  'grass-tuft': './assets/props/grass-tuft.png',
  boulder: './assets/props/boulder.png',
  shrine: './assets/props/shrine.png',
};

export const PORTRAIT_URLS: Record<SpriteId, string> = {
  knight: './assets/portraits/knight.png',
  archer: './assets/portraits/archer.png',
  priestess: './assets/portraits/priestess.png',
  swordsman: './assets/portraits/swordsman.png',
  'archer-novice': './assets/portraits/archer-novice.png',
  acolyte: './assets/portraits/acolyte.png',
  templar: './assets/portraits/templar.png',
  monk: './assets/portraits/monk.png',
  druid: './assets/portraits/druid.png',
  'druid-wolf': './assets/portraits/druid-wolf.png',
  'druid-bear': './assets/portraits/druid-bear.png',
  'harpy-wind': './assets/portraits/harpy-wind.png',
  'harpy-claw': './assets/portraits/harpy-claw.png',
  'harpy-storm': './assets/portraits/harpy-storm.png',
  'harpy-queen': './assets/portraits/harpy-queen.png',
};

function makeFlashCanvas(img: HTMLImageElement): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth || 256;
  c.height = img.naturalHeight || 256;
  const g = c.getContext('2d');
  if (!g) return c;
  g.drawImage(img, 0, 0);
  g.globalCompositeOperation = 'source-in';
  g.fillStyle = '#fff9eb';
  g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'source-over';
  return c;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(img); // Gracefully degrade if file missing
    img.src = src;
  });
}

export async function ensureStageImage(bank: AssetBank, url?: string): Promise<HTMLImageElement | null> {
  if (!url) return null;
  const cached = bank.stageBgs[url];
  if (cached && cached.complete && cached.naturalWidth > 0) return cached;
  const img = await loadImage(url);
  bank.stageBgs[url] = img;
  return img;
}

export async function loadAssetBank(onProgress?: (loaded: number, total: number) => void): Promise<AssetBank> {
  const bank: AssetBank = {
    bg: new Image(),
    stageBgs: {},
    textures: {} as Record<TextureKey, HTMLImageElement>,
    sprites: {} as Record<SpriteId, HTMLImageElement>,
    spriteFlashes: {} as Record<SpriteId, HTMLCanvasElement>,
    props: {} as Record<PropType, HTMLImageElement>,
    portraits: { ...PORTRAIT_URLS },
    ready: false,
    loadedCount: 0,
    totalCount: 4 + Object.keys(TEXTURE_PATHS).length + Object.keys(SPRITE_PATHS).length + Object.keys(PROP_PATHS).length,
  };

  const bump = () => {
    bank.loadedCount++;
    onProgress?.(bank.loadedCount, bank.totalCount);
  };

  const jobs: Promise<void>[] = [];

  jobs.push(
    loadImage('./assets/bg/sky-clouds-juno.jpg').then((img) => {
      bank.bg = img;
      bump();
    })
  );

  jobs.push(
    loadImage('./assets/bg/stage1-penhasco-clean.jpg').then((img) => {
      bank.stageBgs['./assets/bg/stage1-penhasco-clean.jpg'] = img;
      bump();
    })
  );
  jobs.push(
    loadImage('./assets/bg/stage2-ponte-clean.jpg').then((img) => {
      bank.stageBgs['./assets/bg/stage2-ponte-clean.jpg'] = img;
      bump();
    })
  );
  jobs.push(
    loadImage('./assets/bg/stage3-altar-clean.jpg').then((img) => {
      bank.stageBgs['./assets/bg/stage3-altar-clean.jpg'] = img;
      bump();
    })
  );

  (Object.keys(TEXTURE_PATHS) as TextureKey[]).forEach((k) => {
    jobs.push(
      loadImage(TEXTURE_PATHS[k]).then((img) => {
        bank.textures[k] = img;
        bump();
      })
    );
  });

  (Object.keys(SPRITE_PATHS) as SpriteId[]).forEach((k) => {
    jobs.push(
      loadImage(SPRITE_PATHS[k]).then((img) => {
        bank.sprites[k] = img;
        bank.spriteFlashes[k] = makeFlashCanvas(img);
        bump();
      })
    );
  });

  (Object.keys(PROP_PATHS) as PropType[]).forEach((k) => {
    jobs.push(
      loadImage(PROP_PATHS[k]).then((img) => {
        bank.props[k] = img;
        bump();
      })
    );
  });

  await Promise.all(jobs);
  bank.ready = true;
  return bank;
}
