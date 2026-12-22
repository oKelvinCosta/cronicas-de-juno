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

const SKY_DEFAULT_URL = './assets/bg/sky-clouds-juno.jpg';

const TITLE_BG_PATHS: readonly string[] = [
  './assets/bg/title-mural-juno.jpg',
  './assets/bg/world-map-juno.jpg',
];

const STAGE_BG_PATHS: readonly string[] = [
  './assets/bg/stage1-penhasco-clean.jpg',
  './assets/bg/stage2-ponte-clean.jpg',
  './assets/bg/stage3-altar-clean.jpg',
  './assets/bg/stage4-cidadela-clean.jpg',
  './assets/bg/stage5-santuario-clean.jpg',
];

const TEXTURE_PATHS: Record<TextureKey, string> = {
  stone: './assets/textures/stone-top.png',
  grass: './assets/textures/grass-top.png',
  sand: './assets/textures/sand-top.png',
  water: './assets/textures/water-top.png',
  cliff: './assets/textures/cliff-side.png',
};

const ESSENTIAL_TEXTURES: readonly TextureKey[] = ['stone', 'grass', 'cliff'];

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
  thief: './assets/sprites/thief.png',
  assassin: './assets/sprites/assassin.png',
  corsair: './assets/sprites/corsair.png',
  mage: './assets/sprites/mage.png',
  wizard: './assets/sprites/wizard.png',
  alchemist: './assets/sprites/alchemist.png',
  'harpy-wind': './assets/sprites/harpy-wind.png',
  'harpy-claw': './assets/sprites/harpy-claw.png',
  'harpy-storm': './assets/sprites/harpy-storm.png',
  'harpy-queen': './assets/sprites/harpy-queen.png',
  'stone-golem': './assets/sprites/stone-golem.png',
  'cloud-mage': './assets/sprites/cloud-mage.png',
  'shield-warden': './assets/sprites/shield-warden.png',
};

const SPRITE_PATHS: Record<SpriteId, string> = SPRITE_URLS;

const ESSENTIAL_SPRITES: readonly SpriteId[] = ['swordsman', 'archer-novice', 'acolyte', 'thief', 'mage'];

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

const ESSENTIAL_PROPS: readonly PropType[] = ['crate', 'barrel', 'barrel-explosive', 'shrine'];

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
  thief: './assets/portraits/thief.png',
  assassin: './assets/portraits/assassin.png',
  corsair: './assets/portraits/corsair.png',
  mage: './assets/portraits/mage.png',
  wizard: './assets/portraits/wizard.png',
  alchemist: './assets/portraits/alchemist.png',
  'harpy-wind': './assets/portraits/harpy-wind.png',
  'harpy-claw': './assets/portraits/harpy-claw.png',
  'harpy-storm': './assets/portraits/harpy-storm.png',
  'harpy-queen': './assets/portraits/harpy-queen.png',
  'stone-golem': './assets/portraits/stone-golem.png',
  'cloud-mage': './assets/portraits/cloud-mage.png',
  'shield-warden': './assets/portraits/shield-warden.png',
};

interface BankCacheState {
  stageInFlight: Map<string, Promise<HTMLImageElement>>;
  spriteInFlight: Map<SpriteId, Promise<HTMLImageElement>>;
  textureInFlight: Map<TextureKey, Promise<HTMLImageElement>>;
  propInFlight: Map<PropType, Promise<HTMLImageElement>>;
  essentialInFlight: Promise<AssetBank> | null;
  remainingInFlight: Promise<void> | null;
  attemptedStages: Set<string>;
  attemptedSprites: Set<SpriteId>;
  attemptedTextures: Set<TextureKey>;
  attemptedProps: Set<PropType>;
  countedKeys: Set<string>;
}

const bankCaches = new WeakMap<AssetBank, BankCacheState>();

function getCache(bank: AssetBank): BankCacheState {
  let state = bankCaches.get(bank);
  if (!state) {
    state = {
      stageInFlight: new Map(),
      spriteInFlight: new Map(),
      textureInFlight: new Map(),
      propInFlight: new Map(),
      essentialInFlight: null,
      remainingInFlight: null,
      attemptedStages: new Set(),
      attemptedSprites: new Set(),
      attemptedTextures: new Set(),
      attemptedProps: new Set(),
      countedKeys: new Set(),
    };
    bankCaches.set(bank, state);
  }
  return state;
}

function isImageLoaded(img?: HTMLImageElement | null): img is HTMLImageElement {
  return Boolean(img && img.complete && img.naturalWidth > 0);
}

function makeFlashCanvas(img: HTMLImageElement): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth || 256;
  c.height = img.naturalHeight || 256;
  const g = c.getContext('2d');
  if (!g || img.naturalWidth === 0 || img.naturalHeight === 0) return c;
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

function bumpProgress(
  bank: AssetBank,
  cache: BankCacheState,
  key: string,
  onProgress?: (loaded: number, total: number) => void
): void {
  if (cache.countedKeys.has(key)) return;
  cache.countedKeys.add(key);
  bank.loadedCount++;
  if (bank.totalCount < bank.loadedCount) bank.totalCount = bank.loadedCount;
  onProgress?.(bank.loadedCount, bank.totalCount);
}

function ensureCachedImage<K extends string>(
  record: Record<string, HTMLImageElement>,
  inFlightMap: Map<K, Promise<HTMLImageElement>>,
  attemptedSet: Set<K>,
  key: K,
  url: string,
  onReady?: (img: HTMLImageElement, fromCache: boolean) => void
): Promise<HTMLImageElement> {
  const cached = record[key];
  if (isImageLoaded(cached)) {
    onReady?.(cached, true);
    return Promise.resolve(cached);
  }

  const inFlight = inFlightMap.get(key);
  if (inFlight) return inFlight;

  const promise = loadImage(url)
    .then((img) => {
      record[key] = img;
      onReady?.(img, false);
      attemptedSet.add(key);
      return img;
    })
    .finally(() => {
      inFlightMap.delete(key);
    });

  inFlightMap.set(key, promise);
  return promise;
}

function ensureTextureImage(bank: AssetBank, key: TextureKey): Promise<HTMLImageElement> {
  const cache = getCache(bank);
  return ensureCachedImage(bank.textures, cache.textureInFlight, cache.attemptedTextures, key, TEXTURE_PATHS[key]);
}

function ensurePropImage(bank: AssetBank, key: PropType): Promise<HTMLImageElement> {
  const cache = getCache(bank);
  return ensureCachedImage(bank.props, cache.propInFlight, cache.attemptedProps, key, PROP_PATHS[key]);
}

async function ensureSkyBg(bank: AssetBank): Promise<HTMLImageElement> {
  if (isImageLoaded(bank.bg)) return bank.bg;
  const img = await ensureStageImage(bank, SKY_DEFAULT_URL);
  if (img) bank.bg = img;
  return bank.bg;
}

/**
 * Cria um banco de assets vazio pronto para carregamento incremental em duas fases.
 */
export function createEmptyAssetBank(): AssetBank {
  return {
    bg: new Image(),
    stageBgs: {},
    textures: {} as Record<TextureKey, HTMLImageElement>,
    sprites: {} as Record<SpriteId, HTMLImageElement>,
    spriteFlashes: {} as Record<SpriteId, HTMLCanvasElement>,
    props: {} as Record<PropType, HTMLImageElement>,
    portraits: { ...PORTRAIT_URLS },
    ready: false,
    loadedCount: 0,
    totalCount: 0,
  };
}

/**
 * Garante sob demanda que o sprite e seu canvas de hit-flash estejam prontos no AssetBank.
 */
export async function ensureSpriteImage(bank: AssetBank, spriteId: SpriteId): Promise<HTMLImageElement> {
  const url = SPRITE_PATHS[spriteId];
  if (!url) {
    const empty = new Image();
    bank.sprites[spriteId] = empty;
    bank.spriteFlashes[spriteId] = makeFlashCanvas(empty);
    return empty;
  }

  const cache = getCache(bank);
  return ensureCachedImage(
    bank.sprites,
    cache.spriteInFlight,
    cache.attemptedSprites,
    spriteId,
    url,
    (img, fromCache) => {
      if (!fromCache || !bank.spriteFlashes[spriteId]) {
        bank.spriteFlashes[spriteId] = makeFlashCanvas(img);
      }
    }
  );
}

/**
 * Garante sob demanda que um background de fase ou céu esteja carregado e cacheado.
 */
export async function ensureStageImage(bank: AssetBank, url?: string): Promise<HTMLImageElement | null> {
  if (!url) return null;
  const cache = getCache(bank);
  return ensureCachedImage(bank.stageBgs, cache.stageInFlight, cache.attemptedStages, url, url);
}

/**
 * Fase 1 do boot rápido: carrega apenas o mínimo imediato para Capa, Mapa, Equipe e heróis Tier 1,
 * sem bloquear nos backgrounds pesados das fases nem nos sprites Tier 2 / inimigos.
 */
export async function loadTitleEssentialAssets(
  bank?: AssetBank,
  onProgress?: (loaded: number, total: number) => void
): Promise<AssetBank> {
  const target = bank ?? createEmptyAssetBank();
  const cache = getCache(target);
  if (cache.essentialInFlight) return cache.essentialInFlight;

  const essentialTotal =
    TITLE_BG_PATHS.length +
    ESSENTIAL_SPRITES.length +
    ESSENTIAL_TEXTURES.length +
    ESSENTIAL_PROPS.length;

  target.totalCount = Math.max(target.totalCount, essentialTotal);

  const job = (async () => {
    const jobs: Promise<void>[] = [];

    for (const url of TITLE_BG_PATHS) {
      jobs.push(
        ensureStageImage(target, url).then(() => {
          bumpProgress(target, cache, `stage:${url}`, onProgress);
        })
      );
    }

    for (const spriteId of ESSENTIAL_SPRITES) {
      jobs.push(
        ensureSpriteImage(target, spriteId).then(() => {
          bumpProgress(target, cache, `sprite:${spriteId}`, onProgress);
        })
      );
    }

    for (const texKey of ESSENTIAL_TEXTURES) {
      jobs.push(
        ensureTextureImage(target, texKey).then(() => {
          bumpProgress(target, cache, `tex:${texKey}`, onProgress);
        })
      );
    }

    for (const propKey of ESSENTIAL_PROPS) {
      jobs.push(
        ensurePropImage(target, propKey).then(() => {
          bumpProgress(target, cache, `prop:${propKey}`, onProgress);
        })
      );
    }

    await Promise.all(jobs);
    target.ready = true;
    return target;
  })().finally(() => {
    cache.essentialInFlight = null;
  });

  cache.essentialInFlight = job;
  return job;
}

/**
 * Fase 2 em background (idempotente): carrega o restante dos sprites (Tier 2, inimigos e formas do druida),
 * props, texturas, spriteFlashes e cenários sem baixar novamente o que já estiver pronto.
 */
export async function preloadRemainingGameAssets(
  bank: AssetBank,
  onProgress?: (loaded: number, total: number) => void
): Promise<void> {
  const cache = getCache(bank);
  if (cache.remainingInFlight) return cache.remainingInFlight;

  const job = (async () => {
    const allTextures = Object.keys(TEXTURE_PATHS) as TextureKey[];
    const allProps = Object.keys(PROP_PATHS) as PropType[];
    const allSprites = Object.keys(SPRITE_PATHS) as SpriteId[];

    const pendingTextures = allTextures.filter(
      (k) => !isImageLoaded(bank.textures[k]) && !cache.attemptedTextures.has(k)
    );
    const pendingProps = allProps.filter(
      (k) => !isImageLoaded(bank.props[k]) && !cache.attemptedProps.has(k)
    );
    const pendingSprites = allSprites.filter((k) => {
      const loaded = isImageLoaded(bank.sprites[k]);
      if (loaded && !bank.spriteFlashes[k]) {
        bank.spriteFlashes[k] = makeFlashCanvas(bank.sprites[k]);
      }
      return !loaded && !cache.attemptedSprites.has(k);
    });
    const needSky = !isImageLoaded(bank.bg) && !cache.attemptedStages.has(SKY_DEFAULT_URL);
    const pendingStageBgs = STAGE_BG_PATHS.filter(
      (url) => !isImageLoaded(bank.stageBgs[url]) && !cache.attemptedStages.has(url)
    );

    const pendingCount =
      pendingTextures.length +
      pendingProps.length +
      pendingSprites.length +
      (needSky ? 1 : 0) +
      pendingStageBgs.length;

    if (pendingCount === 0) {
      bank.ready = true;
      return;
    }

    bank.totalCount = Math.max(bank.totalCount, cache.countedKeys.size + pendingCount);

    // Prioriza sprites, flashes, texturas e props leves antes dos 3 stageBgs pesados
    const phase2a: Promise<void>[] = [];

    for (const k of pendingSprites) {
      phase2a.push(
        ensureSpriteImage(bank, k).then(() => {
          bumpProgress(bank, cache, `sprite:${k}`, onProgress);
        })
      );
    }

    for (const k of pendingTextures) {
      phase2a.push(
        ensureTextureImage(bank, k).then(() => {
          bumpProgress(bank, cache, `tex:${k}`, onProgress);
        })
      );
    }

    for (const k of pendingProps) {
      phase2a.push(
        ensurePropImage(bank, k).then(() => {
          bumpProgress(bank, cache, `prop:${k}`, onProgress);
        })
      );
    }

    if (needSky) {
      phase2a.push(
        ensureSkyBg(bank).then(() => {
          bumpProgress(bank, cache, `bg:${SKY_DEFAULT_URL}`, onProgress);
        })
      );
    }

    await Promise.all(phase2a);

    if (pendingStageBgs.length > 0) {
      await Promise.all(
        pendingStageBgs.map((url) =>
          ensureStageImage(bank, url).then(() => {
            bumpProgress(bank, cache, `stage:${url}`, onProgress);
          })
        )
      );
    }

    bank.ready = true;
  })().finally(() => {
    cache.remainingInFlight = null;
  });

  cache.remainingInFlight = job;
  return job;
}

export async function loadAssetBank(onProgress?: (loaded: number, total: number) => void): Promise<AssetBank> {
  const bank = createEmptyAssetBank();
  const textures = Object.keys(TEXTURE_PATHS) as TextureKey[];
  const sprites = Object.keys(SPRITE_PATHS) as SpriteId[];
  const props = Object.keys(PROP_PATHS) as PropType[];

  bank.totalCount = 1 + STAGE_BG_PATHS.length + textures.length + sprites.length + props.length;
  const cache = getCache(bank);
  const jobs: Promise<void>[] = [];

  jobs.push(
    ensureSkyBg(bank).then(() => {
      bumpProgress(bank, cache, `bg:${SKY_DEFAULT_URL}`, onProgress);
    })
  );

  for (const url of STAGE_BG_PATHS) {
    jobs.push(
      ensureStageImage(bank, url).then(() => {
        bumpProgress(bank, cache, `stage:${url}`, onProgress);
      })
    );
  }

  for (const k of textures) {
    jobs.push(
      ensureTextureImage(bank, k).then(() => {
        bumpProgress(bank, cache, `tex:${k}`, onProgress);
      })
    );
  }

  for (const k of sprites) {
    jobs.push(
      ensureSpriteImage(bank, k).then(() => {
        bumpProgress(bank, cache, `sprite:${k}`, onProgress);
      })
    );
  }

  for (const k of props) {
    jobs.push(
      ensurePropImage(bank, k).then(() => {
        bumpProgress(bank, cache, `prop:${k}`, onProgress);
      })
    );
  }

  await Promise.all(jobs);
  bank.ready = true;
  return bank;
}
