# 06 — Arte, VFX & Áudio

> **Código principal:** `src/render/`, `src/audio/`
> **Database de regiões/paletas:** [db-regioes-arte.md](./db-regioes-arte.md)
> **Assets:** `assets/` (`bg/`, `concept/`, `icons/`, `portraits/`, `props/`, `sprites/`, `stages/`, `textures/`)

## Direção Visual (HD-2D)
- **Referência aprovada:** `assets/concept/juno-hd2d-concept.jpg` (diorama isométrico estilo *Sword of Convallaria*).
- **Regra de cores por região:** a paleta abaixo pertence **apenas à região/mapa atual** (Platôs de Juno). **Cada região terá seu próprio estilo visual e paleta** registrados em [db-regioes-arte.md](./db-regioes-arte.md).
- **Paleta exemplo — Região 1 (Platôs de Juno):**
  - Luz solar quente: `#F6E9C8` / `#E9C97B`
  - Calcário claro: `#E5DAC0`
  - Sombra azulada fria: `#5F6670`
  - Grama dourada/oliva: `#B2B565` / `#7F914A`
  - Água azul-esverdeada: `#7AD2DB` / `#3C8FA3`
  - Contorno espresso-índigo: `#261F28`
- **Padrão de assets:**
  - Sprites chibi/pixel-art com contorno consistente e fundo transparente.
  - Retratos estilo anime-JRPG em `assets/portraits/`.
  - Céus/atmosferas distintos por região/fase (registrados na database de regiões).

## Renderização, Animação & VFX `[FEITO]`
- `src/render/assets.ts` — preload compatível com `file://` e `http://`.
- `src/render/iso.ts` — projeção isométrica, rotação 90°, zoom, pan e picking.
- `src/render/renderer.ts` — composição do tabuleiro, texturas, props e sombras.
- `src/render/unitAnimator.ts` — respiração, *squash & stretch*, hit/recoil, *afterimages*, queda balística de Ring-Out, vitória e *breadcrumbs*.
- `src/render/vfx.ts` — glow aditivo, pool de partículas, queimadura, runas, relâmpagos, chuva de flechas, vórtices, explosões e efeitos de Suprema.
- `src/render/atmosphere.ts` — nuvens parallax, *god rays*, relâmpagos distantes, brasas, cáusticas e spray de cachoeira.

## Áudio Procedural (Web Audio API) `[FEITO]`
- `src/audio/music.ts` — trilha dinâmica por tela/clima (`title`, `morning`, `breezy`, `sunset`, `victory`, `defeat`) com *ducking* em Supremas e Ring-Outs.
- `src/audio/sfx.ts` — efeitos de combate, UI, Fúria, Suprema, trovão, vento, level-up, caixas e diálogos.

## Regras para Novos Assets / Áudio
- Manter nomes em `kebab-case` e registrar novos arquivos na pasta correta de `assets/`.
- Não adicionar arquivos de áudio/imagem gigantes que prejudiquem o carregamento no mobile/PWA.
