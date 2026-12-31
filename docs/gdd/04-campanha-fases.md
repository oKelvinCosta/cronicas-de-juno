# 04 — Campanha, Fases & Editor

> **Código principal:** `src/data/stages.ts`, `src/data/dialogue.ts`, `src/core/campaignGraph.ts`, `src/core/customStages.ts`, `src/core/campaignStorage.ts`, `src/core/stageStorage.ts`
> **Editor:** `editor.html`, `src/editor/editor.ts`, `src/editor/stageEditorShell.ts`

## Fases da Campanha
| Fase | Nome / Tema | Status | Destaques / Objetivo |
|---|---|---|---|
| **Juno I (`cliff-of-harpies`)** | Penhasco das Harpias | `[FEITO]` | Manhã dourada, riacho com cachoeira, barris, elevação/KB/Ring-Out, **Harpia Rainha** (Mini-Boss Nv 8 + escudo inicial). |
| **Juno II (`broken-wind-bridge`)** | Ponte dos Ventos | `[FEITO]` | Ventos nublados, gargalo guardado por **Sentinela Blindado**, Santuário contestado no centro (`4,3`), harpias avançadas + **Soberana Tempestade** (Mini-Boss Nv 9). |
| **Juno III (`shattered-sky-altar`)** | Altar do Céu Partido | `[FEITO]` | Pôr do sol, zigurate escalonado, Santuário Solar, guarda real + **Matriarca Rainha** (Boss Nv 9, regen + escudo inicial). |
| **Juno IV (`stage4-cidadela`)** | Cidadela das Nuvens | `[FEITO]` | Muralha em altitude com 3 **Golens de Pedra** Nv 8, **Magos das Nuvens** Nv 9 e **Arquimago das Nuvens** (Boss Nv 10). |
| **Juno V (`stage5-santuario`)** | Santuário do Crepúsculo | `[FEITO]` | Disco solar final contra **Sentinela**, **Golem**, **Harpia Tempestade**, **Mago** e **Soberano do Crepúsculo** (Final Boss Nv 11). |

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
