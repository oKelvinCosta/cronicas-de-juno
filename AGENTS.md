# AGENTS.md — Crônicas de Juno

Instruções curtas para economizar tokens e ir direto ao ponto. **Leia apenas os arquivos do domínio da tarefa.**

## Regras Gerais
- Índice do GDD: `docs/GDD.md`. Não leia todos os módulos de uma vez.
- Idioma de UI e conteúdo: **PT-BR**.
- Compatibilidade: build `iife` (`dist/game.js`, `dist/game.css`, `dist/editor.js`, `dist/editor.css`) funcionando em `http://` e `file://`, sem CDN externa em runtime.
- Validação final (quando alterar código): `npm run typecheck && npm run build && npm test`.
- **Versionamento obrigatório:** toda vez que começar uma alteração no projeto, incremente `APP_VERSION` (`src/platform/device.ts`), `"version"` (`package.json`), `CACHE_NAME` (`sw.js`) e a query string `?v=X.Y.Z` dos arquivos `dist/*` em `index.html`, `editor.html` e `CORE_URLS` (`sw.js`).
- Não reintroduzir `Luz > Voador` (`[CORTADO]`). Classes base começam com **`2 PA`**. Todas as cartas usam o **mesmo ícone genérico de carta**.

## Roteamento (Assunto → Doc → Código)

| Assunto do prompt | Leia este doc | Arquivos principais |
|---|---|---|
| Combate, PA/PM, elevação, KB, Ring-Out, Fúria, elemental, IA | `docs/gdd/01-combate.md` | `src/core/combat.ts`, `src/core/rules.ts`, `src/core/ai.ts`, `src/core/engine.ts`, `tests/combat.test.ts` |
| Classes, monstros, skills, Supremas | `docs/gdd/02-classes-skills.md` | `src/data/classes.ts`, `src/data/skills.ts`, `src/core/stats.ts` |
| Itens, cartas, drops, progressão, rank | `docs/gdd/03-itens-economia.md`, `docs/gdd/db-itens-cartas.md` | `src/data/equipment.ts`, `src/data/cards.ts`, `src/data/drops.ts`, `tests/systems.test.ts` |
| Campanha, fases, diálogos, editor | `docs/gdd/04-campanha-fases.md` | `src/data/stages.ts`, `src/data/dialogue.ts`, `src/core/campaignGraph.ts`, `src/editor/` |
| Fluxo de telas, HUD, botões, atalhos, mobile/PWA | `docs/gdd/05-ui-ux-mobile.md` | `src/ui/` (`.ts` + `.css`), `src/styles/`, `src/input/gestures.ts`, `src/platform/`, `tests/gestures.test.ts` |
| Cores por região, sprites, retratos, VFX, áudio | `docs/gdd/06-arte-audio.md`, `docs/gdd/db-regioes-arte.md`, `docs/assets-webp.md` | `src/render/`, `src/audio/`, `assets/` |
| Priorização / o que já está pronto | `docs/gdd/07-roadmap.md` | — |

## Arquivos Grandes (evitar ler inteiro sem necessidade)
- `src/ui/characterSheet.ts` (~61 KB, estilos em `characterSheet.css`)
- `src/main.ts` (~62 KB)
- `src/data/skills.ts` (~59 KB)
- `src/core/combat.ts` (~46 KB)

Use buscas direcionadas (`rg`) e leituras por faixa de linhas nesses arquivos.
