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
- [x] Hub de Mapa Geral + Esgoto da Capital de Baixo (6 fases, Lv 1→5, squad `3 → 4 → 5`), 4 inimigos pixel art, rebalanceamento de Juno (5 fases) (`v1.3.0`–`v1.3.1-mobile`).
- [x] Scroll e slots numerados de skills, reset SP, preview top-down, menu Teste no hambúrguer do Hub, seta de direção + segurar `Passar` p/ girar, diálogo compacto, Equipe em pedestais grandes com badges vermelhos (`v1.3.2`–`v1.3.4-mobile`).
- [x] Trilha orquestral real do **PeriTune** (CC BY 4.0) em `assets/audio/` comprimida a 96 kbps: capa, hub/mapa, 11 fases, vitória, derrota e boss clássico, com pré-load no preview e créditos no jogo (`v1.3.5`–`v1.4.0-mobile`).
- [x] Seis **ilustrações 16:9 pintadas** do Esgoto da Capital de Baixo (`assets/bg/esgoto-*-clean.webp`) + versões mobile e alinhamento dos grids/layouts (`v1.4.0`–`v1.4.1-mobile`).
- [x] **Narrativa *Ecos de Ymir*** ([08-narrativa-lore.md](./08-narrativa-lore.md)), cenas pós-Preview com câmera/emotes/letterbox, diálogos das 11 fases, cenas pós-vitória e **2 Finais da Demo** (`v1.4.2-mobile`).
- [x] **Prólogo dos 3 Impérios** (`intro-ymir/valhold/skadiheim/correntes.webp`) com Ken Burns, **Códice Crônicas** no Hub (Facções + Elenco revelável) e rastreio `unlockedEndings` `0/2`–`2/2` (`v1.4.3-mobile`).
- [x] **Conjurações telegráficas em área (estilo *Terremoto* RO)**: 4 skills para inimigos fortes/mini-bosses/bosses (`terremoto_ymir`, `sopro_tempestade`, `meteoro_convergente`, `detonacao_sucata`) com aviso de 1 turno, cobertura por obstáculos (`🛡`), divisão de dano no grupo (`÷N`), interrupção ao derrotar o conjurador, IA ciente das áreas e VFX dedicado (`v1.4.4-mobile`).
- [x] **Escolhas morais do Ato I, XP igualitário e balanceamento (`v1.4.5-mobile`)**: despertar dramático do Fragmento na **Fase 4** (evolução Nv 5 + `absorb`/`share`), **A Prova de Varek** na **Fase 6** (`leak`/`hold` + eco em Juno I + bônus leves), registro no Códice, XP de fase igual para todos os heróis (+bônus de abate), empurrão inimigo reduzido (`55%` + `CD 2t`) e curva de dificuldade +2 níveis da Fase 3 em diante.
- [x] **Novo herói `h6` Kael — linha Dracônica (`v1.4.6-mobile`)**: classe base **Guardião** (`2 PA`), evoluções **Bastião** (tank + invocação de **Draco Terrestre** com cobertura real `🛡` + `Rugido` que cancela conjurações) e **Draco** (transformação em **Draco Voador** imune a Ring-Out no abismo), com 5 sprites, 5 retratos e 3 ilustrações gerados na referência do Mago.
- [x] **UI de Skills, Confirmação Rápida & Rebalanceamento H4 (`v1.4.7`–`v1.4.9`)**: página de skills em 3 passos didáticos sem sticky bloqueante, confirmação de skills/suprema por 2º toque no alvo ou na skill, multi-hit real no **Corte Gêmeo** (`16×2`) e rebalanceamento de Gatuno/Assassino.
- [x] **Tática & Polimento Completo (`v1.5.0`–`v1.5.3`)**: rebalanceamento global Tier 1 vs Tier 2 (**Arqueiro/Caçador**, **Espadachim/Lanceiro/Berserk**, Suprema **Draco** e correção *Golpe de Haste*), preview de combate com **multi-hit (`-16×2`)**, **`💀ABATE!`**, **`⚡CANCELA`** e **barra de HP fantasma**, **Zona de Ameaça Inimiga** (botão `⚠` / tecla `T`), tooltips PT-BR completos, **VFX/SFX exclusivos** para **Kael** e **Corte Gêmeo**, badges de conjuração/voo/cobertura no **Turn Ribbon**, **IA multi-hit + cancela-cast**, Loja/Ferreiro com diff real, Log com conjurações/badge e correções do smoke test ao vivo (`Log` e espaçamento `Escudo/PM`).
- [x] **Game Feel, MVP & Equipamento Inteligente (`v1.6.0`–`v1.6.1`)**: **MVP da Batalha** (coroa, retrato, abates e dano total), badge **`NOVO RECORDE!`** e aviso de **evolução disponível (Nv 5)** na tela de Vitória, bônus de Rank **`Interruptor!`** ao cancelar conjurações, **floats multi-hit escalonados** + runa de crítico, **tether animado** ligando conjurador ao epicentro AoE, atalho **`F`** (foca conjurador/ativo), **Target HUD turbinado**, progresso global **`X/Y Fases • Rank S`** no Mapa Mundi, comparação de equipamentos **verde/vermelho completa (`▲ UP` / `▼`)**, aviso de conjuração e rank no **Preview** e cache do `/api/health`.
- [x] **Rebalanceamento Tático & Curva Tactics Ogre/FFT (`v1.9.4-mobile`)**: equipe/equipamento/loja liberados livremente entre batalhas (`isCampOpen`), progressão `~30% XP/fase` (~1 nível a cada 3 fases, Campanha `Lv 1→5`, Torre `Lv 5+`), Tier 2 no **Nível 3**, inimigos **`+4 Lvs`** (Elites `+5`, Bosses `+6/+7`) com skills Nv 1/2/3 desbloqueadas por nível, Bosses tanks (`2.4x–3.8x EHP`, `startShield`, `regenPerTurn`, `kbResist 1–2`), redesenho tático de **Juno II (`broken-wind-bridge`)**, Santuário `8 HP`, Fúria inicial `0%` com ganho `~-55%` e Supremas `~-25%`.

## Tarefas Leves (boas para fazer com modelo econômico / Helium Low) `[PLANEJADO]`
- [x] Preencher os detalhes `[REVISAR]` das Fases 4–5 em [04-campanha-fases.md](./04-campanha-fases.md).
- [ ] Preencher os nomes/papéis das classes H4/H5/H6 e novos monstros em [02-classes-skills.md](./02-classes-skills.md).
- [x] Atualizar `README.md` para refletir estado atual (`v1.4.0-mobile`).
- [ ] Revisar/arquivar `HANDOFF.md.txt` (ainda aponta para a fase inicial de protótipo).
- [x] Revisar diálogos das fases (`src/data/dialogue.ts`) com a lore *Ecos de Ymir*.
- [x] Revisar tooltips PT-BR (`src/ui/skillTooltip.ts`) (restam apenas os tutoriais *spotlight* nas 2 primeiras fases).
- [x] Adicionar testes unitários para cooldown, respec SP, Sandbox e Loja/Ferreiro.

## Tarefas Maiores (melhor fazer com cota cheia) `[PLANEJADO]`
- [ ] Refatoração/modularização de arquivos grandes (`src/main.ts`, `src/ui/characterSheet.ts`, `src/core/combat.ts`).
- [ ] Modo desafio / endless e novos capítulos da campanha.

## Histórico Rápido de Decisões
- **GDD modular:** substituímos um único documento gigante por `docs/GDD.md` + `docs/gdd/*.md` para facilitar leitura humana e reduzir uso de tokens da IA.
- **Loja & Ferreiro (`v1.2.11`):** forja aprimora raridade `common → uncommon → rare` preservando `instanceId`, mantendo itens equipados intactos e épicos exclusivos de drops/bosses.
- **Trilha PeriTune (`v1.3.5`–`v1.4.0`):** 16 faixas orquestrais em `assets/audio/*.mp3` (96 kbps, CC BY 4.0) com música ativa desde o Hub Geral, pré-load na tela de Preview e fallback Web Audio synth automático.
