# Crônicas de Juno — Demo HD-2D Tactical RPG

Demo tática HD-2D isométrica inspirada em *Sword of Convallaria*, *Ragnarok Tactics (PSP)* e *Dofus*.

## Como executar
- **Servidor local (recomendado para Editor + salvamento em disco):**
  ```bash
  npm run dev
  ```
  - Jogo: `http://127.0.0.1:4173/index.html`
  - Editor de Fases: `http://127.0.0.1:4173/editor.html`
- **Build & verificação:**
  ```bash
  npm run typecheck
  npm run build
  npm test
  ```
- **Compatibilidade `file://`:** `dist/game.js` e `dist/editor.js` são gerados em formato `iife` sem dependências externas em runtime.

## Destaques desta Demo (`feat/hd2d-demo-spectacle`)
- **Arte HD-2D unificada:** Novo sprite da Sacerdotisa, Santuário Solar, Barril Explosivo, Rocha de calcário, Tufo de Grama dourada, **6 novos retratos** estilo anime-JRPG (Arqueiro, Sacerdotisa, Harpia Vento, Harpia Garra, Harpia Tempestade e Harpia Rainha) e céus temáticos distintos para as Fases 2 (*Ventos Nublados*) e 3 (*Pôr do Sol*).
- **Fúria de Juno (0–100%) & Artes Supremas (0 PA):**
  - **Cavaleiro Sagrado:** *Égide da Aurora* (`cross2`, dano solar + empurrão + escudo em aliados).
  - **Arqueiro Real:** *Tempestade de Plumas* (`arcShot`, alcance 1–6, cruz, `KB 2!`, Vulnerável).
  - **Sacerdotisa:** *Hálito do Sol* (cura + escudo global, purifica queimadura e repele inimigos próximos).
- **Direção Cinematográfica:** Tela de título aberta com cenário vivo, banners de capítulo, diálogo de abertura pulável com retratos, Cut-In diagonal de Arte Suprema, banner de turno e abate de Boss, medalha de Rank **S / A / B** e Guia Tático (`H` / `?`).
- **Efeitos Especiais, Animação & Atmosfera:**
  - `src/render/vfx.ts`: glow aditivo offscreen, pool de partículas, marcas de queimadura persistentes, runas giratórias, relâmpagos fractais, chuva de flechas em cascata, vórtices de vento, feixes solares, explosões de barril e efeitos full-screen de Suprema.
  - `src/render/unitAnimator.ts`: respiração, *squash & stretch*, antecipação/golpe/recuo, *afterimages*, auras de status, queda balística no abismo (*Ring-Out*), comemoração de vitória, *breadcrumbs* de movimento e arco de empurrão *marching-ants*.
  - `src/render/atmosphere.ts`: nuvens parallax multi-camada, *god rays* animados, relâmpagos distantes (Fase 2), brasas crepusculares (Fase 3), cáusticas nos riachos e spray da cachoeira.
- **Trilha Sonora & SFX Procedurais (Web Audio API):**
  - `src/audio/music.ts`: trilha dinâmica por tela/fase (`title`, `morning`, `breezy`, `sunset`, `victory`, `defeat`) com shimmer estéreo e *ducking* automático em Supremas/Ring-Outs.
  - `src/audio/sfx.ts`: efeito de sala/echo sutil, variação de pitch e novos SFX para Fúria, Suprema, trovão, vento, level-up, caixas e diálogos.
- **IA Tática Aprimorada & Velocidade `1× / 2×`:** Auto-battle usa Artes Supremas em momentos de alto valor, evita fogo amigo em barris explosivos e busca Santuários quando ferido.

## Atalhos de Batalha
- `A` — Abrir/fechar habilidades
- `1–4` — Selecionar skill rápida
- `U` — Arte Suprema (quando Fúria = 100%)
- `Z` — Desfazer movimento
- `Q / E` — Girar câmera (Fases 2 e 3)
- `R` — Centralizar câmera
- `Espaço / Enter` — Passar turno (ou avançar diálogo)
- `H / ?` — Guia Tático
- `Esc` — Voltar / Fechar modal
