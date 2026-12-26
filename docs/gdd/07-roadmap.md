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
- [x] Rebalanceamento linear (`v1.2.9-mobile`): classes base `2 PA`, Tier 2 `3 PA` no Lv 5, Lanceiro/Berserk, Assassino (`Troca Sombria`), alcance estendido do arco e arco de movimento.
- [x] Modo Sandbox isolado & Arena de Treino (`v1.2.10-mobile`).
- [x] Cooldowns de skills, Respec SP, troca rápida Tier 2 no Sandbox, Loja & Ferreiro, Log de Combate recolhível, polish de preview/VFX e correções de mapas (`v1.2.11-mobile`).

## Tarefas Leves (boas para fazer com modelo econômico / Helium Low) `[PLANEJADO]`
- [ ] Preencher os detalhes `[REVISAR]` das Fases 4–5 em [04-campanha-fases.md](./04-campanha-fases.md).
- [ ] Preencher os nomes/papéis das classes H4/H5 e novos monstros em [02-classes-skills.md](./02-classes-skills.md).
- [x] Atualizar `README.md` para refletir estado atual (`v1.2.11-mobile`).
- [ ] Revisar/arquivar `HANDOFF.md.txt` (ainda aponta para a fase inicial de protótipo).
- [ ] Revisar diálogos das fases e tooltips PT-BR (`src/data/dialogue.ts`, `src/ui/skillTooltip.ts`).
- [x] Adicionar testes unitários para cooldown, respec SP, Sandbox e Loja/Ferreiro.

## Tarefas Maiores (melhor fazer com cota cheia) `[PLANEJADO]`
- [ ] Refatoração/modularização de arquivos grandes (`src/main.ts`, `src/ui/characterSheet.ts`, `src/core/combat.ts`).
- [ ] Modo desafio / endless e novos capítulos da campanha.

## Histórico Rápido de Decisões
- **GDD modular:** substituímos um único documento gigante por `docs/GDD.md` + `docs/gdd/*.md` para facilitar leitura humana e reduzir uso de tokens da IA.
- **Loja & Ferreiro (`v1.2.11`):** forja aprimora raridade `common → uncommon → rare` preservando `instanceId`, mantendo itens equipados intactos e épicos exclusivos de drops/bosses.
