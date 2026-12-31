# 02 — Classes, Monstros & Skills

> **Código principal:** `src/data/classes.ts`, `src/data/skills.ts`
> **Regras e tipos:** `src/core/stats.ts`, `src/core/types.ts`

## Elenco de Heróis
> **Regras gerais (v1.9.4):**
> - **PA:** classes base começam com **`2 PA`**; ao evoluir para **Tier 2**, **todas** ficam com **`3 PA`**.
> - **Evolução:** desbloqueada no **Nível 3** (`DEMO_EVOLUTION_LEVEL = 3`), na transição do Ato I (Esgoto) para o Ato II (Juno).
> - **Progressão por nível:** Lv 1 começa com **0 AP**, **0 SP extras** e as 2 skills base já em Lv 1. Todo nível `>= 2` concede **`+6 AP`** e **`+2 SP`** (curva `~30% XP/fase`, upando ~1 nível a cada 3 fases).
> - **Supremas (Tier 2):** custam **`0 PA`** + `100% Fúria` (dano/cura rebalanceados em `~-25%` na `v1.9.4`).
> - **Arcos (`arcShot`):** atingem até **`+2 células` extras** além do alcance normal com chance de erro (`25%` na +1, `45%` na +2), exibidas em cor âmbar distinta.
> - **Vulnerável + Costas:** alvo `Vulnerável` sofre `+25%` dano normal e **`+25%` extra em ataques pelas costas (`backstab`)**.

| Linha | Base (Tier 1) | Evolução A (Tier 2) | Evolução B (Tier 2) | Status |
|---|---|---|---|---|
| **H1 Marcial** | **Espadachim** | **Lanceiro** (`knight`): linha reta perfurante (`aoe: 'line'`) + *Bandeira de Guerra* destrutível com área de buff (`+dano`/`+Esc`) | **Berserk** (`templar`): sacrifica HP (mín. 1 HP) por dano alto + passiva *Sangue Feroz* escalando com HP perdido | `[FEITO]` |
| **H2 Floresta** | **Arqueiro** | **Caçador Real** (`hunter`): arco estendido +2 células com chance de erro | **Druida** (`druid`): formas Humano/Lobo/Urso (conversão 50% DIST) | `[FEITO]` |
| **H3 Devota** | **Noviça** | **Sacerdotisa** (`priestess`): cura/escudo equilibrados + *Hálito do Sol* (`+20/+26/+32 HP + 8/11/14 Esc`) | **Monge Sagrado** (`monk`): rebalanceado (conversão 40% MATK, danos e stats reduzidos) | `[FEITO]` |
| **H4 Sombras** | **Gatuno** | **Assassino** (`assassin`): **Corte Gêmeo** (`hits: 2` reais, `16/20/24 × 2` + `Vuln`), *Troca Sombria* (troca posição com inimigo + Vuln), *Olho Letal* | **Corsário** (`corsair`): puxão (*Arpão dos Céus*), pólvora e colisões | `[FEITO]` |
| **H5 Arcana** | **Mago** | **Arcanista** (`wizard`): dano elemental em área linearizado | **Alquimista** (`alchemist`): barris explosivos e elixires | `[FEITO]` |
| **H6 Dracônica** | **Guardião** (`guardian`) | **Bastião** (`bastion`): tank + invocação de **Draco Terrestre** (cobertura móvel `🛡`) + *Rugido do Guardião* (cancela conjurações) | **Draco** (`draco`): transforma-se em **Draco Voador** (atravessa abismos, imune a Ring-Out) + *Chama dos Altos Céus* (`26/33/40`, Raio 3) | `[FEITO]` |

## Inimigos / Monstros
| Unidade | Sprite / Tipo | Stats Base (`editor.ts` / Fases) | Skills (`src/data/skills.ts`) | Comportamento / Papel | Status |
|---|---|---|---|---|---|
| **Rato do Esgoto** | `sewer-rat` • Terrestre / Fera | Esgoto F1–F6, ágil | `mordida_esgoto` | Inimigo inicial do tutorial nos aquedutos. | `[FEITO]` |
| **Slime de Lodo** | `sludge-slime` • Terrestre / Lodo | Esgoto F1–F6 | `gosma_toxica` | Aplica pressão de área/lodo nos canais. | `[FEITO]` |
| **Goblin do Esgoto** | `sewer-goblin` • Terrestre / Fera | Esgoto F2–F6 | `bomba_sucata` (Alc `1–2/3`, `CD 2t`, sem KB), `empurrao_cano` (`CD 2t`, alvo único, KB `30%`) | Dano em área sem empurrão; apenas o chefe Goblin (`bomba_pressao`/`detonacao_sucata`) empurra em área. | `[FEITO]` |
| **Rei dos Esgotos** | `rat-king` • Boss / Esgoto | Esgoto F6 (Boss) | `rugido_esgoto`, `bomba_sucata`, `mordida_infecta`, `terremoto_ymir` | Chefe do Ato I; sua derrota ativa *A Prova de Varek*. | `[FEITO]` |
| **Harpia Vento** | `harpy-wind` • Voador / Vento | HP `82–96`, `2 PA`, `3–4 PM` | `garras`, `rajada_vento` (`CD 2t`, KB 30%) | Ágil, flanqueia e empurra (KB). | `[FEITO]` |
| **Harpia Garra** | `harpy-claw` • Voador / Fera | HP `88–102`, `2 PA`, `3–4 PM` | `garras`, `rajada_vento` (`CD 2t`, KB 30%) | Agressiva, *Rasante* e debuff. | `[FEITO]` |
| **Harpia Tempestade** | `harpy-storm` • Voador / Raio | HP `116–118`, `2 PA`, `3 PM` | `raio_borrasca`, `garras` | Elite à distância com KB. | `[FEITO]` |
| **Harpia Rainha** | `harpy-queen` • Boss / Voador | HP `138–196`, `2–3 PA`, `3–4 PM` | `rajada_real`, `raio_borrasca`, `garras`, `sopro_tempestade` / `meteoro_convergente` / `terremoto_ymir` | Alta mobilidade, AoE telegráfico (aviso de 1t) + barra de chefe. | `[FEITO]` |
| **Golem de Pedra** | `stone-golem` • Terrestre / Tanque | HP `175`, `2 PM`, `spd 8`, `ATK 24`, `DEF 16`, `DEFM 8`, `kbResist 1` | `esmagamento_sismico` (*Golpe Sísmico*: `2 PA`, alc `1`, `26/32/38` dano físico, `KB 1/1/2` + `Vulnerável`) | Tanque lento e resistente a empurrão. Aparece nas **Fases 4–5** de Juno. Dropa `card_stone_sentinel` (`35%`). | `[FEITO]` |
| **Mago das Nuvens** | `cloud-mage` • Flutuante / Raio | HP `96`, `3 PM`, `spd 14`, `MATK 26`, `DEF 7`, `DEFM 14` | `relampago_nuvem` (*Raio das Nuvens*: `2 PA`, alc `2–4/5`, arco, `20/25` Raio AoE cruz + `Vulnerável`), `rajada_vento` | Conjurador voador de longo alcance. Aparece nas **Fases 4–5** de Juno. Dropa `card_harpy_storm` (`30%`). | `[FEITO]` |
| **Sentinela Blindado** | `shield-warden` • Terrestre / Elite | HP `148`, `3 PM`, `spd 10`, `ATK 22`, `DEF 15`, `DEFM 10`, `kbResist 1` | `investida_escudo` (*Ariete Blindado*: `1 PA`, alc `1`, `18/23/28` dano físico), `garras` | Elite blindada resistente a empurrão. Aparece na **Fase 5** de Juno. Dropa `card_stone_sentinel` (`30%`). | `[FEITO]` |

## Conjurações Telegráficas (v1.4.4) e Rebalanceamento T1→T2 (v1.4.9–v1.5.0)
- **Conjurações em área (1 turno):** `terremoto_ymir` (ignora cobertura), `sopro_tempestade` (bloqueado por obstáculos `🛡`), `meteoro_convergente` (divide dano entre aliados na área `÷N`), `detonacao_sucata` (bloqueado por obstáculos `🛡`). Podem ser canceladas derrotando o conjurador ou com `Rugido do Guardião` (`cancelsCasts`).
- **Progressão T1 → T2 garantida por testes:**
  - *Gatuno* (`Corte Furtivo` `12/15/19`, `Instinto Ladino`) < *Assassino* (`Corte Gêmeo` `16/20/24 × 2 hits reais`, `Olho Letal`).
  - *Arqueiro* (`Olho da Altitude` `+6/10/14%` alto) < *Caçador Real* (`Mira dos Ventos` `+12/18/24%` alto).
  - *Espadachim* (`Estocada Real` `13/17/21`) < *Lanceiro* (`Golpe de Haste` `16/20/25`, `Lança Perfurante` `26/32/38`) e *Berserk* (`Corte Sangrento` `20/25/30`).


## Padrão para Criar/Editar uma Skill
- **Identidade clara:** cada skill deve ter um propósito tático distinto (dano, reposicionamento, KB, escudo, cura, status ou sinergia).
- **Custo × impacto:** `1 PA` (rápida/utilitária), `2 PA` (impacto/AoE/KB forte), `0 PA` (Suprema).
- **Descrição curta em PT-BR:** informar efeito, alcance, AoE, KB e status sem texto inchado.
- **Zero desperdício:** evitar skills redundantes que fazem a mesma coisa com números piores.

## Fora de Escopo
- Árvores gigantes de habilidades por classe nesta etapa.
- Skills que exijam novas dependências externas ou shaders complexos.
