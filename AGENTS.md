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
| Combate, PA/PM, elevação, KB, Ring-Out, Fúria, elemental, IA | `docs/gdd/01-combate.md` | `src/core/combat/` (`effects.ts`, `stateAndTurns.ts`, `executeSkill.ts`), `src/core/rules.ts`, `src/core/ai.ts`, `src/core/engine.ts`, `tests/combat.test.ts` |
| Classes, monstros, skills, Supremas | `docs/gdd/02-classes-skills.md` | `src/data/classes.ts`, `src/data/skills/` (`vanguardSkills.ts`, `rangedSupportSkills.ts`, `rogueMageSkills.ts`, `enemySkills.ts`), `src/core/stats.ts` |
| Itens, cartas, Marcos, Acampamento, Loja, drops, rank | `docs/gdd/03-itens-economia.md`, `docs/gdd/db-itens-cartas.md` | `src/data/equipment.ts`, `src/data/cards.ts`, `src/data/shops.ts`, `src/data/drops.ts`, `src/core/progression/` (`saveStore.ts`, `loadout.ts`, `heroBuild.ts`, `milestonesAndCamp.ts`, `shopAndSandbox.ts`), `tests/systems.test.ts` |
| Campanha, fases, diálogos, Torre, editor | `docs/gdd/04-campanha-fases.md` | `src/data/stages.ts`, `src/data/esgotoStages.ts`, `src/data/dialogue/` (`loreAndCodex.ts`, `act1Narratives.ts`, `act2Narratives.ts`), `src/core/tower.ts`, `src/core/campaignGraph.ts`, `src/editor/` |
| Fluxo de telas, Ficha, Mapa, HUD, input, mobile/PWA | `docs/gdd/05-ui-ux-mobile.md` | `src/ui/characterSheet/` (`sheetHelpers.ts`, `attrsEquipDrawer.ts`, `skillsDrawer.ts`, `cardsAndModals.ts`), `src/ui/worldMap/` (`mapDialogs.ts`), `src/app/` (`battleCanvasInput.ts`, `battleEventsAndNarrative.ts`), `src/ui/hud.ts`, `src/ui/shopModal.ts`, `src/input/gestures.ts`, `src/platform/`, `tests/gestures.test.ts` |
| Cores por região, sprites, retratos, VFX, áudio | `docs/gdd/06-arte-audio.md`, `docs/gdd/db-regioes-arte.md`, `docs/assets-webp.md` | `src/render/` (`renderer.ts`, `vfx.ts`, `assets.ts`), `src/audio/` (`music.ts`, `musicSynthFallback.ts`, `sfx.ts`), `assets/` |
| Priorização / o que já está pronto | `docs/gdd/07-roadmap.md` | — |

## Arquivos Grandes (evitar ler inteiro sem necessidade)
- `src/render/vfx.ts` (~4.300 linhas — engine de partículas e efeitos canvas)
- `src/render/renderer.ts` (~3.600 linhas — renderizador HD-2D isométrico)
- `src/editor/editor.ts` (~3.250 linhas — editor de fases standalone)
- `src/audio/musicSynthFallback.ts` (~2.150 linhas — fallback synth WebAudio; músicas MP3 ficam em `src/audio/music.ts`)

Use buscas direcionadas (`rg`) e leituras por faixa de linhas nesses arquivos.
