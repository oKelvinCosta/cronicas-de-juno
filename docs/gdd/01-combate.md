# 01 — Combate

> **Código principal:** `src/core/combat.ts`, `src/core/rules.ts`, `src/core/ai.ts`, `src/core/engine.ts`, `src/core/types.ts`
> **Testes:** `tests/combat.test.ts`

## Mecânicas Base
| Mecânica | Status | Regra / Intenção | Notas / Números-alvo |
|---|---|---|---|
| **PA / PM** | `[FEITO]` | Heróis agem por pontos de ação e movimento fracionáveis (mover → atacar → mover). | **Classes base começam com `2 PA`**; ao evoluir para **classe 2**, ganham `+1 PA` (total **`3 PA`**). `3–4 PM` por turno (`[REVISAR]` valores em `src/data/classes.ts`). |
| **Desfazer movimento (Undo)** | `[FEITO]` | Permite voltar à posição inicial se nenhum PA tiver sido gasto no turno. | Atalho `Z` (ver `05-ui-ux-mobile.md` sobre botão dedicado separado de Passar). |
| **Ordem de turnos (CT)** | `[FEITO]` | Iniciativa baseada em velocidade da unidade. | Fita CT no topo |
| **Elevação** | `[FEITO]` | Altura do tile altera mobilidade, dano e alcance à distância. | Terrestre `Δ ≤ 1`, voador `Δ ≤ 2`; cima `+15%`/nível (máx `+30%`), baixo `-10%`, alc `+1` em `Δ ≥ 2` |
| **Direção (Facing)** | `[FEITO]` | Unidades encaram N/E/S/O; posicionamento lateral/traseiro dá bônus. | Flanco `+15%`, costas `+30%` |
| **Knockback & Colisão** | `[FEITO]` | Empurrar contra obstáculo/unidade gera dano de colisão; caixa pode quebrar. | Demo: `14` dano de colisão; queda `Δ ≥ 2` causa `10 × Δ` |
| **Ring-Out (Abismo)** | `[FEITO]` | Empurrar para fora da ilha (`elev < 0`) causa eliminação imediata. | Vale inclusive para chefes; gera bônus de Fúria |
| **Barris Explosivos** | `[FEITO]` | Explodem em cruz (raio 1) ao serem atingidos ou por colisão de empurrão. | Demo: `28` dano de fogo + `Queimadura` + empurrão radial 1 tile |
| **Santuário Solar** | `[FEITO]` | Terminar turno sobre/adjacente ao `shrine` recupera vida. | Demo: `+8 HP` (reduzido de `12 -> 8 HP` na `v1.9.4`). |
| **Fúria de Juno & Suprema** | `[FEITO]` | Medidor compartilhado `0–100%`; em `100%` libera Arte Suprema por `0 PA`. **Duplo nerf (`v1.9.4`):** inicia em `0%`, ganhos reduzidos ~55% (`dano recebido +2`, `golpe +2..+5`, `barril +5`, `colisão/queda +3`, `ringout +8`, `suporte/metamorfose/alquimia +1`, `SOR +floor(LUK/2)%`) e Supremas `~-25%` menos poderosas. | Atalho `U`. |
| **Bosses Tanks & Curva +4 Lvs** | `[FEITO]` | Chefes (`isBoss`) possuem `2.4x–3.8x EHP`, `startShield` inicial (~18% HP preservado no Turno 1), `regenPerTurn` (chefes Nv 7+), `kbResist 1–2` e conjurações escalando com `ATK/MATK × 0.35`. Tropas escalam `+4 Lvs` a partir da Fase 3. | `src/core/combat/stateAndTurns.ts` |
| **Sistema Elemental** | `[FEITO]` | **Luz ↔ Trevas** (`+25%` mútuo) e triângulo **Água > Fogo > Natureza > Água** (vantagem `+25%`, desvantagem `-15%`). **Luz NÃO tem vantagem contra Voador.** | `getElementalModPct()` em `src/core/rules.ts`. |
| **Auto-seleção de alvo (UX)** | `[FEITO]` | Na vez do personagem, ao clicar em uma skill ofensiva/alvo, seleciona automaticamente o **inimigo mais próximo** válido. | `selectSkill()` em `src/main.ts`. |
| **Sinergias** | `[FEITO]` | Interações entre classes/skills/status. | `[REVISAR]` listar sinergias ativas aqui |
| **IA Tática** | `[FEITO]` | Prioriza Ring-Out, altitude, cura/Santuário, flanco e Suprema. **Regra obrigatória:** inimigos **não** focam/atacam obstáculos sozinhos nem tentam andar na mesma célula. | `src/core/ai.ts` |
| **Velocidade 1× / 2×** | `[FEITO]` | Acelera animações e turnos sem alterar regras. | — |

## Regras para Alterações
- Toda regra pura de combate deve ficar em `src/core/` (sem dependência de DOM/Canvas).
- Ao mudar fórmula de dano, alcance, knockback ou Ring-Out, adicionar/atualizar teste em `tests/combat.test.ts`.
- Sempre manter o preview de alvo/empurrão coerente com o cálculo real.
- **Vantagem Luz > Voador:** `[CORTADO]` — não reintroduzir.

## Fora de Escopo
- Combate em tempo real / ação direta.
- Fogo amigo acidental em habilidades normais de herói (exceto barris/efeitos ambientais definidos).
