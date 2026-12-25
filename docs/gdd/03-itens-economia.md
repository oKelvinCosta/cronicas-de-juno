# 03 — Itens, Cartas, Drops & Progressão

> **Código principal:** `src/data/equipment.ts`, `src/data/cards.ts`, `src/data/drops.ts`
> **Database editável (fonte de design):** [db-itens-cartas.md](./db-itens-cartas.md)
> **Lógica:** `src/core/stats.ts`, `src/core/drops.ts`, `src/core/progression.ts`, `src/core/ranks.ts`
> **Testes:** `tests/systems.test.ts`

## Sistemas Atuais
| Sistema | Status | Descrição |
|---|---|---|
| **Atributos (estilo RO)** | `[FEITO]` | Distribuição e cálculo derivado de atributos de personagem. |
| **Equipamentos** | `[FEITO]` | Peças equipáveis que alteram atributos/efeitos do herói. Editáveis em [db-itens-cartas.md](./db-itens-cartas.md). |
| **Cartas de monstro** | `[FEITO]` | Cartas coletáveis para equipar/customizar builds. **Todas as cartas usam o mesmo ícone de carta.** |
| **Drops por fase/inimigo** | `[FEITO]` | Tabela de loot e chances de queda após combate. |
| **Rank de fase (`S / A / B`)** | `[FEITO]` | Medalha/avaliação ao concluir cada batalha. |
| **Progressão & XP** | `[FEITO]` | Evolução de nível e recompensas entre fases. |
| **Loja / Craft / Economia de ouro** | `[PLANEJADO]` | `[REVISAR]` definir se entra no escopo pós-demo. |

## Princípios de Balanceamento
- **Equipamento ≠ só número maior:** sempre que possível, priorizar escolhas interessantes (ex.: `+PM` vs `+Escudo`, `+dano de KB` vs `+crítico`).
- **Raridade legível:** poucos tiers claros e taxas de drop generosas o suficiente para testar builds em poucas batalhas.
- **Compatibilidade de save:** evitar quebrar saves existentes ao renomear IDs de itens/cartas; se precisar mudar ID, prever fallback.

## Checklist ao Adicionar Item ou Carta
- [ ] ID único e estável em `src/data/equipment.ts` ou `src/data/cards.ts`
- [ ] Nome e descrição curtos em PT-BR
- [ ] Fonte de drop definida em `src/data/drops.ts`
- [ ] Teste simples em `tests/systems.test.ts` se introduzir regra nova

## Fora de Escopo
- Microtransações, gacha pago ou economia online.
- Inventário com centenas de itens redundantes.
