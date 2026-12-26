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

## Destaques Atuais (`v1.2.11-mobile`)
- **Progressão & Balanceamento Linear (`v1.2.9+`):**
  - Classes base começam com **`2 PA`**, classes evoluídas (Tier 2, **Lv 5**) possuem **`3 PA`**.
  - `+3 AP` e `+1 SP` por nível (Lv 1 inicia com 2 skills base Lv 1 e `0` pontos extras).
  - **Espadachim → Lanceiro / Berserk:** Lanceiro com ataques perfurantes em linha (`aoe: 'line'`) e **Bandeira de Guerra** destrutível; Berserk com sacrifício de HP e passiva escalando com vida perdida.
  - **Assassino:** nova habilidade *Troca Sombria* (troca de posição + Vulnerável); `Vulnerável` concede `+25%` extra pelas costas.
  - **Arco (`arcShot`):** `+2` células extras em âmbar com chance de erro (`25%` / `45%`).
  - **Cooldowns (`CD`)** integrados ao combate, IA, tooltips e HUD.
- **Modo Sandbox & Arena de Treino (`v1.2.10+`):**
  - Save isolado (`sandbox`, acessível pelo botão **`🧪 Teste`** ou `?test=1` / `?sandbox=1`).
  - Atalhos de nível (individual/equipe), **↺ Respec de SP**, troca rápida de classe Tier 2 (`Lv >= 5`), pacote de itens/ouro e **Arena de Treino** (`training-arena`) com bonecos táticos.
- **Loja & Ferreiro + Log de Combate (`v1.2.11`):**
  - **Loja & Ferreiro** no menu do Mapa Mundi: compre equipamentos, cartas (ícone genérico único) e aprimore raridades (`Comum → Incomum → Raro`) mantendo itens equipados.
  - **Log de Combate** compacto e recolhível (`📜 Log`) exibindo os últimos 25 eventos táticos em PT-BR.
- **Arte HD-2D, Efeitos, Áudio & Mobile/PWA:**
  - Sprites, retratos, céus temáticos, VFX em `src/render/vfx.ts`, animação em `src/render/unitAnimator.ts`, trilha/SFX procedurais (Web Audio API), IA tática aprimorada e suporte completo a toque/PWA.

## Atalhos de Batalha
- `A` — Abrir/fechar habilidades
- `1–5` — Selecionar skill rápida
- `U` — Arte Suprema (quando Fúria = 100%)
- `Z` — Desfazer movimento
- `Q / E` — Girar câmera
- `R` — Centralizar câmera
- `Espaço / Enter` — Passar turno (ou avançar diálogo)
- `H / ?` — Guia Tático
- `Esc` — Voltar / Fechar modal
