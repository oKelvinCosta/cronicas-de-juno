# 02 — Classes, Monstros & Skills

> **Código principal:** `src/data/classes.ts`, `src/data/skills.ts`
> **Regras e tipos:** `src/core/stats.ts`, `src/core/types.ts`

## Elenco de Heróis
> **Regra geral:** classes base começam com **`2 PA`** por turno. Ao evoluir para a **classe 2**, ganham **`+1 PA`**, totalizando **`3 PA`**. (Bônus extras de PA podem vir de equipamentos, cartas ou buffs.)
> *Nota: após o rebalanceamento, conferir valores exatos em `src/data/classes.ts` e `src/data/skills.ts` antes de alterar.*

| Classe | Papel | Elemento / Foco | Arte Suprema (0 PA, 100% Fúria) | Status |
|---|---|---|---|---|
| **Cavaleiro Sagrado** | Guardião / Tank / Knockback | Aço / Luz | *Égide da Aurora* (`cross2`, dano solar, empurrão, escudo em aliados) | `[FEITO]` |
| **Arqueiro Real** | Atirador / Altitude / Mobilidade | Arco / Vento | *Tempestade de Plumas* (`arcShot`, alcance longo, cruz, KB, Vulnerável) | `[FEITO]` |
| **Sacerdotisa de Juno** | Suporte / Cura / Luz anti-voador | Cajado / Luz | *Hálito do Sol* (cura + escudo global, purifica queimadura, repele adjacentes) | `[FEITO]` |
| **Classes H4 / H5** | Novas classes adicionadas recentemente | `[REVISAR]` | `[REVISAR]` preencher nome e papel | `[WIP]` |

## Inimigos / Monstros
| Unidade | Sprite / Tipo | Stats Base (`editor.ts` / Fases) | Skills (`src/data/skills.ts`) | Comportamento / Papel | Status |
|---|---|---|---|---|---|
| **Harpia Vento** | `harpy-wind` • Voador / Vento | HP `82–96`, `2 PA`, `3–4 PM` | `garras`, `rajada_vento` | Ágil, flanqueia e empurra (KB). | `[FEITO]` |
| **Harpia Garra** | `harpy-claw` • Voador / Fera | HP `88–102`, `2 PA`, `3–4 PM` | `garras`, `rajada_vento` | Agressiva, *Rasante* e debuff. | `[FEITO]` |
| **Harpia Tempestade** | `harpy-storm` • Voador / Raio | HP `116–118`, `2 PA`, `3 PM` | `raio_borrasca`, `garras` | Elite à distância com KB. | `[FEITO]` |
| **Harpia Rainha** | `harpy-queen` • Boss / Voador | HP `138–196`, `2–3 PA`, `3–4 PM` | `rajada_real`, `raio_borrasca`, `garras` | Alta mobilidade, AoE + KB, barra de chefe. | `[FEITO]` |
| **Golem de Pedra** | `stone-golem` • Terrestre / Tanque | HP `175`, `2 PM`, `spd 8`, `ATK 24`, `DEF 16`, `DEFM 8`, `kbResist 1` | `esmagamento_sismico` (*Golpe Sísmico*: `2 PA`, alc `1`, `26/32/38` dano físico, `KB 1/1/2` + `Vulnerável`) | Tanque lento e resistente a empurrão. Aparece nas **Fases 4–5** (`stage4-cidadela`, `stage5-santuario`). Dropa `card_stone_sentinel` (`35%`). | `[FEITO]` |
| **Mago das Nuvens** | `cloud-mage` • Flutuante / Raio | HP `96`, `3 PM`, `spd 14`, `MATK 26`, `DEF 7`, `DEFM 14` | `relampago_nuvem` (*Raio das Nuvens*: `2 PA`, alc `2–4/5`, arco, `20/25` Raio AoE cruz + `Vulnerável`), `rajada_vento` | Conjurador voador de longo alcance. Aparece nas **Fases 4–5** (`stage4-cidadela`, `stage5-santuario`). Dropa `card_harpy_storm` (`30%`). | `[FEITO]` |
| **Sentinela Blindado** | `shield-warden` • Terrestre / Elite | HP `148`, `3 PM`, `spd 10`, `ATK 22`, `DEF 15`, `DEFM 10`, `kbResist 1` | `investida_escudo` (*Ariete Blindado*: `1 PA`, alc `1`, `18/23/28` dano físico), `garras` | Elite blindada resistente a empurrão. Aparece na **Fase 5** (`stage5-santuario`). Dropa `card_stone_sentinel` (`30%`). | `[FEITO]` |

## Padrão para Criar/Editar uma Skill
- **Identidade clara:** cada skill deve ter um propósito tático distinto (dano, reposicionamento, KB, escudo, cura, status ou sinergia).
- **Custo × impacto:** `1 PA` (rápida/utilitária), `2 PA` (impacto/AoE/KB forte), `0 PA` (Suprema).
- **Descrição curta em PT-BR:** informar efeito, alcance, AoE, KB e status sem texto inchado.
- **Zero desperdício:** evitar skills redundantes que fazem a mesma coisa com números piores.

## Fora de Escopo
- Árvores gigantes de habilidades por classe nesta etapa.
- Skills que exijam novas dependências externas ou shaders complexos.
