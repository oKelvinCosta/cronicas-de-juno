# 04 — Campanha, Fases & Editor

> **Código principal:** `src/data/stages.ts`, `src/data/dialogue.ts`, `src/core/campaignGraph.ts`, `src/core/customStages.ts`, `src/core/campaignStorage.ts`, `src/core/stageStorage.ts`
> **Editor:** `editor.html`, `src/editor/editor.ts`, `src/editor/stageEditorShell.ts`

## Fases da Campanha
| Fase | Nome / Tema | Status | Destaques / Objetivo |
|---|---|---|---|
| **Fase 1** | Penhasco das Harpias | `[FEITO]` | Manhã dourada, riacho com cachoeira, barris, introdução a elevação/KB/Ring-Out, **Harpia Rainha**. |
| **Fase 2** | Ponte dos Ventos Quebrados | `[FEITO]` | Ventos nublados, platôs gêmeos + ponte estreita, foco em Ring-Out e barris. |
| **Fase 3** | Altar do Céu Partido | `[FEITO]` | Pôr do sol, zigurate escalonado, dois Santuários Solares, guarda real + Matriarca Rainha. |
| **Fase 4** | `[REVISAR]` preencher título/tema | `[FEITO]` | Adicionada no merge de `feat/rebalance-ui-audio-stages`. |
| **Fase 5** | `[REVISAR]` preencher título/tema | `[FEITO]` | Adicionada no merge de `feat/rebalance-ui-audio-stages`. |

## Sistemas Relacionados
- **Grafo de campanha / fluxograma:** `[FEITO]` (`src/core/campaignGraph.ts`, `src/ui/campaignFlowScreen.ts`).
- **Diálogos com retratos:** `[FEITO]` (`src/data/dialogue.ts`), puláveis com clique/`Espaço`/`Enter`.
- **Editor de fases:** `[FEITO]` (`editor.html`, `src/editor/`), com presets e salvamento em disco via `npm run dev` (e suporte mobile).

## Padrão para Criar uma Nova Fase
- **Identidade espacial:** ter pelo menos 1 gancho tático claro (ponte de Ring-Out, altitude disputada, barris em cadeia, Santuário central).
- **Tamanho legível:** manter o tabuleiro fácil de ler tanto no desktop quanto no celular.
- **Ritmo de encontro:** misturar ameaças (alcance, mobilidade/KB, chefe/mini-chefe) e variar a iluminação/céu.
- **Narrativa curta:** 2–6 falas rápidas de abertura (e opcionalmente vitória) em `src/data/dialogue.ts`.

## Fora de Escopo
- Mundo aberto livre fora do mapa de fases.
- Cutscenes longas em vídeo.
