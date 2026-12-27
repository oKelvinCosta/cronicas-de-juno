# GDD — Crônicas de Juno (HD-2D Tactical RPG)

> **Guia de uso (para humanos e IA):** este é o índice modular do GDD.
> Leia **apenas o módulo** relevante para a tarefa atual — isso economiza contexto e mantém o foco.
> O código em `src/` é a fonte de verdade de implementação; este GDD registra **intenção, regras e limites**.

## Legenda de Status
- `[FEITO]` — implementado e presente no repositório
- `[WIP]` — existe parcialmente ou em refinamento
- `[PLANEJADO]` — decidido, ainda não implementado
- `[CORTADO]` — descartado (não implementar)
- `[REVISAR]` — precisa confirmação/atualização do autor

---

## 1. Visão & Pilares
- **Gênero:** RPG Tático isométrico em turnos (HD-2D diorama), PT-BR.
- **Referências:**
  - *Sword of Convallaria* — visual HD-2D, elevação, knockback/Ring-Out, barris explosivos, HUD vidro escuro + dourado.
  - *Ragnarok Tactics (PSP)* — classes, CT/iniciativa, Fúria/Suprema, atributos/cartas/equipamentos.
  - *Dofus* — PA/PM fracionáveis, dano de colisão, desfazer movimento.
- **Pilares:**
  1. **Tabuleiro letal:** terreno, altura, colisão, barris e abismo são armas.
  2. **Tática granular:** mover → agir → mover + `Desfazer` antes de gastar PA.
  3. **Ritmo e fantasia de esquadrão:** iniciativa, sinergias de classe, Fúria de Juno e Artes Supremas.
  4. **Clareza instantânea:** HUD leve sem caixas grandes no centro.

## 2. Loop Principal
1. Tela de título → Mapa da campanha / Editor de fases → Preparação de esquadrão & ficha.
2. Batalha tática em turnos (PA/PM, elevação, knockback, Ring-Out, Fúria/Suprema).
3. Resultado (Rank `S/A/B`, XP, drops, equipamentos/cartas) → próxima fase ou replay.

## 3. Restrições Técnicas
- **Build:** `esbuild` gera `dist/game.js` e `dist/editor.js` em formato `iife` (`npm run build`).
- **Compatibilidade:** funciona via `http://` e `file://` sem dependências externas em runtime.
- **Idioma:** toda UI e conteúdo voltados ao jogador em **PT-BR**.
- **Mobile/PWA:** suporte a toque, HUD compacto, zoom/pan e service worker (`manifest.webmanifest`, `sw.js`).
- **Validação:** `npm run typecheck`, `npm run build` e `npm test`.
- **Fora de escopo:** multiplayer, backend/login obrigatório, CDN externa em runtime.

## 4. Módulos do GDD
| Arquivo | Conteúdo | Quando ler |
|---|---|---|
| [01-combate.md](./gdd/01-combate.md) | PA/PM, elevação, facing, knockback, Ring-Out, barris, Fúria, IA | Regras de batalha, testes de combate, IA |
| [02-classes-skills.md](./gdd/02-classes-skills.md) | Classes de heróis, monstros, skills e Artes Supremas | Balanceamento, novas skills/classes |
| [03-itens-economia.md](./gdd/03-itens-economia.md) | Atributos, equipamentos, cartas, drops e progressão | Itens, loot, progressão, equilíbrio |
| [04-campanha-fases.md](./gdd/04-campanha-fases.md) | Campanha (Fases 1–5), editor de fases e diálogos | Fases, mapa, chefes, história |
| [05-ui-ux-mobile.md](./gdd/05-ui-ux-mobile.md) | Fluxo de telas, HUD, atalhos, gestos touch e PWA | UI, CSS, acessibilidade, mobile |
| [06-arte-audio.md](./gdd/06-arte-audio.md) | Paleta HD-2D por região, sprites/retratos, VFX, música e SFX | Arte, renderização, áudio |
| [07-roadmap.md](./gdd/07-roadmap.md) | Status atual, próximos passos e dívidas técnicas | Planejar tarefas e priorizar |
| [08-narrativa-lore.md](./gdd/08-narrativa-lore.md) | **Lore geral (*Ecos de Ymir*)**, 3 facções, elenco e 2 Finais | História, personagens, cenas, diálogos |
| [db-itens-cartas.md](./gdd/db-itens-cartas.md) | **Database editável** de itens e cartas | Criar/editar itens, cartas e drops |
| [db-regioes-arte.md](./gdd/db-regioes-arte.md) | **Database editável** de regiões, paletas e atmosferas | Criar/editar visual de novas regiões |

## 5. Documento Histórico
- [GAME_DESIGN_PLAN.md](./GAME_DESIGN_PLAN.md) — plano original da demo inicial (3 fases). Mantido apenas como referência histórica.
