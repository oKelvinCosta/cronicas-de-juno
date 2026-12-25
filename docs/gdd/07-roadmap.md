# 07 — Roadmap & Estado Atual

> **Objetivo:** dar visibilidade rápida do que já está pronto para evitar retrabalho e orientar tarefas pequenas (baixo custo de cota).

## Concluído `[FEITO]`
- [x] Arquitetura desacoplada (`src/core/`, `src/data/`, `src/render/`, `src/ui/`, `src/audio/`).
- [x] Build `iife` compatível com `file://` e `http://` + testes com `node --test`.
- [x] Combate tático completo (PA/PM, elevação, facing, knockback, colisão, barris, Ring-Out, Santuário, Fúria/Suprema, IA).
- [x] Rebalanceamento de classes/equipamentos, sinergias, classes H4/H5 e novos monstros.
- [x] Fases 1–5 e editor de fases com fluxograma e presets.
- [x] UI de ficha (Conceitos A+B), retratos, VFX, animações e trilha/SFX procedurais.
- [x] Suporte mobile/PWA (`v1.2.0-mobile`): toque, gestos, HUD compacto, zoom/pan, editor mobile.

## Tarefas Leves (boas para fazer com modelo econômico / Helium Low) `[PLANEJADO]`
- [ ] Preencher os detalhes `[REVISAR]` das Fases 4–5 em [04-campanha-fases.md](./04-campanha-fases.md).
- [ ] Preencher os nomes/papéis das classes H4/H5 e novos monstros em [02-classes-skills.md](./02-classes-skills.md).
- [ ] Atualizar `README.md` para refletir Fases 4–5 e `v1.2.0-mobile`.
- [ ] Revisar/arquivar `HANDOFF.md.txt` (ainda aponta para a fase inicial de protótipo).
- [ ] Revisar diálogos das fases e tooltips PT-BR (`src/data/dialogue.ts`, `src/ui/skillTooltip.ts`).
- [ ] Adicionar testes unitários pontuais para edge cases em `tests/combat.test.ts` e `tests/systems.test.ts`.

## Tarefas Maiores (melhor fazer com cota cheia) `[PLANEJADO]`
- [ ] Novas mecânicas complexas que cruzem `combat.ts`, `ai.ts`, `renderer.ts` e `hud.ts`.
- [ ] Refatoração/modularização de arquivos grandes (`src/main.ts`, `src/ui/characterSheet.ts`, `src/core/combat.ts`).
- [ ] Novos sistemas de meta-jogo (ex.: loja, craft, modo desafio/endless).

## Histórico Rápido de Decisões
- **GDD modular:** substituímos um único documento gigante por `docs/GDD.md` + `docs/gdd/*.md` para facilitar leitura humana e reduzir uso de tokens da IA.
