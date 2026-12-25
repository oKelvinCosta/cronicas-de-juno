# Database Editável — Itens & Cartas

> **Como usar:** edite as tabelas abaixo diretamente. Quando pedir para a IA atualizar o jogo, diga: *"sincronize `docs/gdd/db-itens-cartas.md` com `src/data/equipment.ts`, `src/data/cards.ts` e `src/data/drops.ts`"*.
>
> **Organização:** todas as tabelas são separadas por **região macro**. Todo o conteúdo atual pertence à região de **Juno**.
>
> **Regra visual das cartas:** **todas as cartas usam o mesmo ícone genérico de carta** (não criar ícones únicos por carta).
>
> **Como ler a chance de drop:** a tabela mostra `chance de equip do inimigo` ÷ `itens no pool` (ex.: `30% ÷ 3 = 10%`).

---

## Região Macro: Juno

### Equipamentos — Armas de 1 Mão (`weapon1h`)
| ID | Nome | Classes Permitidas | Preço | Base Stats | Special Stats | Drop (Inimigo / Chance) | Status |
|---|---|---|---|---|---|---|---|
| `espada_curta` | Espada Curta de Ferro | `swordsman`, `knight`, `templar` | 70 | `atk: 3, def: 1` | — | — | `[FEITO]` |
| `sabre_vento` | Sabre dos Ventos | `swordsman`, `knight`, `hunter`, `monk`, `thief`, `corsair` | 115 | `atk: 3, spd: 1` | `evasionPct: 2` | `harpy-wind` (`10%`, pool 30%) | `[FEITO]` |
| `adaga_falcao` | Adaga do Falcão | `swordsman`, `knight`, `hunter`, `monk`, `thief`, `assassin`, `corsair` | 120 | `atk: 2, rangedAtk: 2` | `critPct: 3` | `harpy-claw` (`10.7%`, pool 32%) | `[FEITO]` |
| `adaga_sombra` | Adaga das Sombras | `thief`, `assassin`, `corsair` | 90 | `atk: 3, rangedAtk: 2` | `critPct: 2` | `shield-warden` (`16%`, pool 48%) | `[FEITO]` |
| `katar_carmesim` | Katar Carmesim | `thief`, `assassin` | 165 | `atk: 4, spd: 1` | `critPct: 3, backstabBonusPct: 5` | `shield-warden` (`16%`, pool 48%) | `[FEITO]` |
| `orbe_alquimico` | Orbe Arcano | `mage`, `wizard`, `alchemist`, `acolyte`, `priestess` | 85 | `matk: 3` | `elemDmgPct: 3` | `cloud-mage` (`16.7%`, pool 50%) | `[FEITO]` |
| `clava_sol` | Maça Solar | `swordsman`, `knight`, `templar`, `acolyte`, `priestess`, `monk` | 140 | `atk: 3, matk: 3` | — *(removido `vsFlyingBonusPct`)* | `harpy-storm` (`15%`, pool 45%) | `[FEITO]` |
| `cetro_juno` | Cetro da Alvorada | `acolyte`, `priestess`, `druid`, `mage`, `wizard`, `alchemist` | 85 | `matk: 3` | `healBonusPct: 3` | — | `[FEITO]` |
| `punho_bronze` | Manopla do Vendaval | `monk`, `swordsman`, `knight` | 135 | `atk: 3` | `collisionBonusPct: 5` | `harpy-claw` (`10.7%`, pool 32%) | `[FEITO]` |

### Equipamentos — Armas de 2 Mãos (`weapon2h`)
| ID | Nome | Classes Permitidas | Preço | Base Stats | Special Stats | Drop (Inimigo / Chance) | Status |
|---|---|---|---|---|---|---|---|
| `arco_caca` | Arco de Caça | `archer_novice`, `hunter`, `druid` | 80 | `rangedAtk: 3` | `critPct: 2` | — | `[FEITO]` |
| `arco_vento` | Arco Recurvo dos Penhascos | `archer_novice`, `hunter` | 155 | `rangedAtk: 4` | `critPct: 3, vsFlyingBonusPct: 5` | `harpy-storm` (`15%`, pool 45%) | `[FEITO]` |
| `lanca_aurora` | Lança da Aurora | `swordsman`, `knight`, `templar` | 165 | `atk: 4, matk: 2` | `vsFlyingBonusPct: 5` | `harpy-queen` (`21.3%`, pool 85%) | `[FEITO]` |
| `montante_calcario` | Montante de Calcário | `swordsman`, `knight`, `templar` | 160 | `atk: 4, maxHp: 4` | `collisionBonusPct: 5` | `harpy-queen` (`21.3%`, pool 85%), `stone-golem` (`18.3%`, pool 55%) | `[FEITO]` |
| `cajado_ancestral` | Cajado Ancestral de Juno | `acolyte`, `priestess`, `druid`, `mage`, `wizard`, `alchemist` | 170 | `matk: 4` | `elemDmgPct: 4, healBonusPct: 4` | `harpy-queen` (`21.3%`, pool 85%) | `[FEITO]` |
| `cajado_brasas` | Cajado das Brasas | `mage`, `wizard`, `alchemist` | 110 | `matk: 4` | `elemDmgPct: 4` | `cloud-mage` (`16.7%`, pool 50%) | `[FEITO]` |

### Equipamentos — Escudos (`shield` / `offHand`)
| ID | Nome | Classes Permitidas | Preço | Base Stats | Special Stats | Drop (Inimigo / Chance) | Status |
|---|---|---|---|---|---|---|---|
| `broquel_recruta` | Broquel de Recruta | `swordsman`, `knight`, `templar`, `acolyte`, `priestess`, `mage`, `alchemist`, `corsair` | 65 | `def: 2` | — | — | `[FEITO]` |
| `escudo_calcario` | Escudo de Calcário | `swordsman`, `knight`, `templar`, `acolyte`, `priestess`, `mage`, `alchemist`, `corsair` | 110 | `def: 3, mdef: 2` | `collisionDmgRedPct: 5` | `harpy-claw` (`10.7%`, pool 32%), `stone-golem` (`18.3%`, pool 55%) | `[FEITO]` |
| `egide_solar` | Égide Solar | `knight`, `templar` | 160 | `def: 3, mdef: 2, maxHp: 4` | `collisionBonusPct: 5` | `harpy-queen` (`21.3%`, pool 85%) | `[FEITO]` |

### Equipamentos — Armaduras (`armor`)
| ID | Nome | Classes Permitidas | Preço | Base Stats | Special Stats | Drop (Inimigo / Chance) | Status |
|---|---|---|---|---|---|---|---|
| `brigantina_ferro` | Brigantina de Ferro | `swordsman`, `knight`, `templar` | 75 | `maxHp: 4, def: 2` | — | `stone-golem` (`18.3%`, pool 55%) | `[FEITO]` |
| `cota_alvorada` | Couraça da Alvorada | `swordsman`, `knight`, `templar` | 145 | `maxHp: 4, def: 3, mdef: 2` | — | `shield-warden` (`16%`, pool 48%) | `[FEITO]` |
| `gibao_explorador` | Gibão do Explorador | `archer_novice`, `hunter`, `druid`, `monk`, `thief`, `assassin`, `corsair` | 75 | `maxHp: 3, def: 1, spd: 1` | `evasionPct: 2` | `harpy-wind` (`10%`, pool 30%) | `[FEITO]` |
| `manto_penhasco` | Manto dos Ventos | `archer_novice`, `hunter`, `monk`, `thief`, `assassin`, `corsair` | 145 | `maxHp: 4, def: 2` | `highGroundBonusPct: 5` | `harpy-wind` (`10%`, pool 30%) | `[FEITO]` |
| `tunica_novica` | Túnica Devota | `acolyte`, `priestess`, `druid`, `monk`, `mage`, `wizard`, `alchemist` | 75 | `maxHp: 3, mdef: 2` | `healBonusPct: 3` | — | `[FEITO]` |
| `veste_oraculo` | Veste do Oráculo Solar | `acolyte`, `priestess`, `druid`, `mage`, `wizard`, `alchemist` | 150 | `maxHp: 4, mdef: 3, matk: 2` | `furyGainPct: 5` | `harpy-storm` (`15%`, pool 45%), `cloud-mage` (`16.7%`, pool 50%) | `[FEITO]` |

### Cartas de Monstro (`src/data/cards.ts`)
> **Ícone:** ícone único padrão de carta para todas as linhas.

| ID | Nome | Subtítulo | Raridade | Efeitos | Drop (Inimigo / Chance) | Status |
|---|---|---|---|---|---|---|
| `card_harpy_wind` | Carta Harpia Vento | Asas da Brisa | `uncommon` | `spd: 1, evasionPct: 3` | `harpy-wind` (`25%`) | `[FEITO]` |
| `card_harpy_claw` | Carta Harpia Garra | Corte Rasante | `uncommon` | `atk: 3, critPct: 2` | `harpy-claw` (`25%`) | `[FEITO]` |
| `card_harpy_storm` | Carta Harpia Tempestade | Centelha Celeste | `rare` | `matk: 3, elemDmgPct: 4` | `harpy-storm` (`30%`), `cloud-mage` (`30%`) | `[FEITO]` |
| `card_stone_sentinel` | Carta Sentinela de Calcário | Bastião Antigo | `common` | `maxHp: 4, def: 2` | `stone-golem` (`35%`), `shield-warden` (`30%`), Rank clear | `[FEITO]` |
| `card_harpy_queen` | Carta Harpia Rainha | Coroa do Abismo | `epic` | `atk: 3, matk: 3, vsFlyingBonusPct: 5` *(máx. 1 por herói)* | `harpy-queen` (`45%`) | `[FEITO]` |

---

## Região Macro: Próxima Região *(template)*

### Equipamentos
| ID | Nome | Slot / Kind | Classes Permitidas | Preço | Base Stats | Special Stats | Drop | Status |
|---|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |  | `[PLANEJADO]` |

### Cartas
| ID | Nome | Subtítulo | Raridade | Efeitos | Drop | Status |
|---|---|---|---|---|---|---|
|  |  |  |  |  |  | `[PLANEJADO]` |
