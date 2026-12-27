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

## Destaques Atuais (`v1.4.0-mobile`)
- **Campanha Completa — Hub Geral + 2 Regiões (11 fases):**
  - **Esgoto da Capital de Baixo (6 fases, Lv 1→5):** inclui 2 fases tutoriais, 4 novos inimigos em pixel art (`Rato de Esgoto`, `Lodo Tóxico`, `Goblin Catador`, `Rei dos Esgotos`) e **6 cenários HD-2D 16:9 pintados** com `paintedBackdrop` calibrado.
  - **Reino de Juno (5 fases, Lv 5→9):** escalonamento progressivo de esquadrão (`3 → 4 → 5` heróis) e foco em elevação, pontes e Ring-Out.
- **Progressão, Equipe & Skills:**
  - Classes base começam com **`2 PA`**, classes evoluídas (Tier 2, **Lv 5**) possuem **`3 PA`**.
  - `+3 AP` e `+1 SP` por nível; **5 slots numerados de skills** com barra fixa, **↺ Resetar Skills** e preview top-down 7×7 simplificado.
  - **Tela Equipe** em pedestais grandes com sprite inteiro, Nível, Poder (`⚡`) e **badges vermelhos** para pontos/evoluções pendentes.
- **Combate Tático:**
  - Seta direcional no pé da unidade; **segure `Passar`** para abrir o pad de 4 setas e girar a direção.
  - Caixas de diálogo compactas com inimigos entrando pela esquerda, cooldowns (`CD`), Fúria/Suprema e **Log de Combate** recolhível (`📜 Log`).
- **Trilha Sonora Orquestral Real (PeriTune • CC BY 4.0):**
  - **16 faixas MP3 locais (96 kbps)** em `assets/audio/` cobrindo capa, Hub/mapa, todas as 11 fases, vitória, derrota e boss clássico — pré-carregamento no Preview e fallback Web Audio synth automático. Créditos em `assets/audio/CREDITS.md` e nas Opções/Créditos do jogo.
- **Modo Sandbox, Loja & Ferreiro, Mobile/PWA:**
  - **`🧪 Teste (Sandbox)`** dentro do menu hambúrguer (`☰`) do Hub (com scroll), save isolado, **Arena de Treino**, **Loja & Ferreiro** (`Comum → Incomum → Raro`) e suporte completo a toque/PWA.

## Atalhos de Batalha
- `A` — Abrir/fechar habilidades
- `1–5` — Selecionar skill rápida
- `U` — Arte Suprema (quando Fúria = 100%)
- `Z` — Desfazer movimento
- `Q / E` — Girar câmera
- `R` — Centralizar câmera
- `Espaço / Enter` — Passar turno ou avançar diálogo (**segure `Passar`** para girar direção)
- `H / ?` — Guia Tático
- `Esc` — Voltar / Fechar modal
