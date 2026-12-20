# Plano de Jogo Tático — Crônicas de Juno (HD-2D)

> **Referência principal:** *Sword of Convallaria* (estética HD-2D diorama, iluminação solar dourada, empurrão/Ring-Out, barris explosivos, elevação e HUD de vidro escuro com borda dourada).
> **Referências complementares:** *Ragnarok Tactics (PSP)* (identidade de classes, linha do tempo CT de turnos, Barra de Fúria/Overdrive, progressão de fases e mini-bosses) e *Dofus* (economia de PA/PM fracionável, dano de colisão/DoPou, linha de visão, posicionamento e desfazer movimento).

---

## 1. Visão & Pilares de Design

1. **Tabuleiro Vivo & Letalidade Ambiental (*Sword of Convallaria*):** O terreno é uma arma. Empurrar inimigos contra pilares, caixas ou outros alvos causa dano de colisão; derrubar de platôs altos causa dano de queda; arremessar no abismo causa **Queda no Abismo (Ring-Out)** instantânea.
2. **Economia Tática Granular (*Dofus*):** Cada unidade recebe **PA** (Pontos de Ação) e **PM** (Pontos de Movimento) por turno. O jogador pode **mover → atacar → mover de volta**, desviar por flancos, e usar **Retornar** para desfazer movimento antes de atacar.
3. **Ritmo & Fantasia de Esquadrão (*Ragnarok Tactics PSP*):** Ordem de turnos por iniciativa (velocidade), vantagem de classe/elemento (Luz > Voador/Sombra), **Fúria de Juno** (medidor compartilhado 0–100% carregado por combos, altitude, colisões e Ring-Outs) que libera **Artes Supremas**, e campanha com **3 fases artesanais**.
4. **Clareza Instantânea (Zero Caixas no Centro):** HUD inspirado em *Sword of Convallaria* — vidro azul-ardósia com filete dourado, retratos no canto inferior direito, barra de chefe no topo central apenas ao focar/enfrentar inimigos, e botões em losango (`Ação`, `Suprema`, `Retornar/Passar`).

---

## 2. Arquitetura Técnica (Desacoplada)

```
src/
├── core/
│   ├── types.ts        # Tipos puros (Grid, Unit, Skill, Status, Stage, CombatEvent)
│   ├── rules.ts        # Pathfinding, alcance, elevação, LoS, direção/flanco/costas, preview
│   ├── combat.ts       # Execução pura de ações, knockback, colisão, barril explosivo, status, turnos
│   ├── ai.ts           # IA tática (prioriza Ring-Out, altitude, cura, flanco e barris)
│   └── engine.ts       # Estado imutável/gerenciável + histórico de Undo + eventos para FX/áudio
├── data/
│   ├── skills.ts       # Habilidades, custos de PA, empurrão, AoE, status e Artes Supremas
│   └── stages.ts       # 3 fases artesanais (Penhasco das Harpias, Ponte dos Ventos, Altar do Céu)
├── audio/
│   └── sfx.ts          # Sintetizador Web Audio (efeitos táticos + ambiência de vento/harpa)
├── render/
│   ├── assets.ts       # Preloader seguro para file:// e http:// (PNG/JPG em ./assets/)
│   ├── iso.ts          # Projeção isométrica, rotação 90° (Q/E), zoom, pan e picking exato
│   └── renderer.ts     # Renderizador Canvas HD-2D (texturas afins, cachoeiras, sombras, FX, previews)
├── ui/
│   └── hud.ts          # HUD SoC PT-BR (CT ribbon, target/boss bar, card do herói, botões losango)
└── main.ts             # Orquestração core ↔ renderer ↔ audio ↔ UI + input
tests/
└── combat.test.ts      # Testes puros (node --test) de movimento, elevação, knockback, Ring-Out, undo e IA
```

- **Compatibilidade total:** `esbuild` gera `dist/game.js` em formato `iife`, carregado via `<script src="./dist/game.js">` em `index.html`. Funciona tanto abrindo `index.html` diretamente (`file://`) quanto via servidor local (`http://localhost`).
- **Zero dependência de CDN em runtime:** CSS artesanal completo (sem depender de Tailwind CDN externo).

---

## 3. Regras de Combate

| Mecânica | Regra | Origem |
|---|---|---|
| **PA / PM** | Heróis: `3 PA` / `3–4 PM` por turno. Movimento fracionável antes e depois de agir. | *Dofus* |
| **Desfazer (Undo)** | Botão `Retornar` desfaz o movimento atual se nenhum PA tiver sido gasto no turno. | *SoC / Dofus* |
| **Elevação** | Subir/descer `Δ ≤ 1` para terrestres (`Δ ≤ 2` para voadores). Ataque de cima: `+15%`/nível (máx `+30%`). De baixo: `-10%`. Alcance à distância: `+1` quando `Δ ≥ 2`. | *SoC / RT* |
| **Direção (Facing)** | Unidades encaram N/E/S/O. Flanco: `+15%`. Costas (*Backstab*): `+30%` + faísca crítica. | *SoC / RT* |
| **Knockback & Colisão** | Empurrar contra obstáculo/unidade causa **Colisão** (`14` de dano em ambos; caixa quebra!). Queda de `Δ ≥ 2` tiles causa **Dano de Queda** (`10 × Δ`). | *Dofus / SoC* |
| **Ring-Out (Abismo)** | Empurrar para fora da ilha (`elev < 0`) = **morte instantânea**, mesmo para chefes! (Boss ganha aura de resistência leve se não houver alinhamento? Não — no verdadeiro *SoC*, empurrar no abismo é a recompensa máxima!) | *SoC* |
| **Barris Explosivos** | Atingidos ou atingidos por unidade empurrada, explodem em cruz (raio 1): `28` dano de fogo + `Queimadura` + empurrão radial de 1 tile! | *SoC / Dofus* |
| **Santuário Solar (`shrine`)** | Terminar o turno adjacente ou sobre o raio sagrado restaura `+10 HP` e `+6% Fúria`. | *Juno* |
| **Fúria de Juno** | Medidor compartilhado `0–100%` (sobe com dano, altitude, colisão, barril, backstab e Ring-Out). Em `100%`, libera **Arte Suprema** gratuita! | *RT PSP* |
| **Vantagem Elemental** | `Luz` (Sacerdotisa / Investida Solar) causa `+25%` contra `Voador` (Harpias). | *RT PSP* |

---

## 4. Elenco & Habilidades

### Heróis
1. **Cavaleiro Sagrado** (*Guardião — Espada/Escudo • 140 HP, 3 PA, 3 PM, Vel 13*)
   - **Estocada Real** (`1 PA`, alc 1): Corte preciso de aço (`28` dano).
   - **Impacto de Escudo** (`2 PA`, alc 1, **KB 1**): Empurrão pesado (`24` dano + `Vulnerável`).
   - **Investida Solar** (`2 PA`, alc 2–3, linha reta): Avança até o alvo, golpeia (`26`, Luz) + **KB 1**!
   - **Bastião Sagrado** (`1 PA`, alc 0): `+24 Escudo` até o próximo turno.
   - **Suprema — Égide da Aurora** (`100% Fúria`, alc 2 em cruz): Impacto solar em área + **KB 1** em todos os inimigos ao redor + escudo nos aliados!
2. **Arqueiro Real** (*Atirador — Arco/Vento • 100 HP, 3 PA, 4 PM, Vel 16*)
   - **Flecha Celeste** (`2 PA`, alc 2–4, arco): Disparo de altitude (`32` dano, `+1` alcance em `Δ ≥ 2`).
   - **Tiro Repulsor** (`1 PA`, alc 1–3, **KB 1**): Flecha de impacto (`18` dano + empurra 1!).
   - **Chuva de Flechas** (`2 PA`, alc 2–4, AoE `+`): Saraivada em cruz (`22` dano).
   - **Salto Acrobático** (`1 PA`, alc 2): Salta livremente para tile vazio (ignora desnível `Δ ≤ 2`).
   - **Suprema — Tempestade de Plumas** (`100% Fúria`, alc 5, AoE `+`): Disparo supremo perfurante (`48` dano + **KB 1**!).
3. **Sacerdotisa de Juno** (*Celeste — Cajado/Luz • 96 HP, 3 PA, 3 PM, Vel 14*)
   - **Onda Solar** (`2 PA`, alc 1–3, Luz, **KB 1**): Feixe sagrado contra voadores (`28` + empurra 1!).
   - **Luz Curativa** (`1 PA`, alc 0–3): Restaura `36 HP` de aliado.
   - **Julgamento de Juno** (`2 PA`, alc 2–4, AoE `+`, Luz): Dano sagrado (`22`) + aplica `Vulnerável` (2 turnos).
   - **Bênção Celeste** (`1 PA`, alc 0–3): `+18 Escudo` e `+1 PM` imediato ao aliado!
   - **Suprema — Hálito do Sol** (`100% Fúria`, global): Cura `+45 HP` + `+15 Escudo` em todos os heróis e repele inimigos adjacentes!

### Inimigos
- **Harpia Vento** (*Voador • Vento*): Ágil, busca flancos e usa *Rajada de Vento* (**KB 1**).
- **Harpia Garra** (*Voador • Fera*): Agressiva, causa *Rasante* e *Sangramento/Vulnerável*.
- **Harpia Tempestade** (*Voador • Raio — Fases 2–3*): Atiradora alada com *Raio da Borrasca* (alc 3, **KB 1**).
- **Harpia Rainha** (*Mini-Boss / Boss — Voador • Carmesim*): Alta mobilidade, *Rajada Real* (AoE **KB 1**!) e barra de chefe fixa no topo!

---

## 5. Campanha (3 Fases)

1. **Fase 1 — Penhasco das Harpias:** Releitura jogável fiel do concept art aprovado (`10×10`, elev `0–4`, riacho azul-esverdeado com cachoeira, pilares esculpidos, barris explosivos, 2 Harpias Vento/Garra + **Harpia Rainha**).
2. **Fase 2 — Ponte dos Ventos Quebrados:** Platôs gêmeos ligados por ponte estreita de calcário sobre o abismo (`10×10`, barris explosivos estratégicos, **Harpia Tempestade**, Vento e Garra). Ideal para combos de Ring-Out!
3. **Fase 3 — Altar do Céu Partido:** Zigurate celestial escalonado (`10×10`, elev `0–4`) com dois **Santuários Solares**, cachoeiras duplas, guarda real (**Harpia Tempestade**, Garra, Vento) e a **Matriarca Rainha**!

---

## 6. Direção Visual HD-2D & Manifesto de Assets (`assets/`)

- **Paleta:** Luz solar quente topo-esquerda (`#F6E9C8` / `#E9C97B`), calcário claro (`#E5DAC0`), sombra azulada fria (`#5F6670`), grama dourada/oliva (`#B2B565` / `#7F914A`), água azul-esverdeada (`#7AD2DB` / `#3C8FA3`), contorno espresso-índigo (`#261F28`).
- **Iluminação & Pós-processamento Canvas:** Texturas afins em cada face isométrica, chanfro solar nas arestas superiores-esquerdas, oclusão ambiente entre degraus, cachoeira animada com espuma caindo no abismo, sombras projetadas diagonais, feixes de sol diagonais (*god rays*), penas flutuantes, poeira dourada, hitstop, screen shake, números flutuantes com contorno escuro e seta curva laranja + triângulo/caveira pulsante no preview de **Ring-Out**.
- **Arquivos em `assets/`:**
  - `assets/bg/sky-clouds-juno.jpg` (céu, mar de nuvens e ilhas flutuantes)
  - `assets/textures/` (`stone-top.png`, `grass-top.png`, `sand-top.png`, `water-top.png`, `cliff-side.png`)
  - `assets/sprites/` (`knight.png`, `archer.png`, `priestess.png`, `harpy-wind.png`, `harpy-claw.png`, `harpy-storm.png`, `harpy-queen.png`)
  - `assets/portraits/` (`knight.png`, `archer.png`, `priestess.png`, `harpy-wind.png`, `harpy-claw.png`, `harpy-storm.png`, `harpy-queen.png`)
  - `assets/props/` (`pillar.png`, `pillar-broken.png`, `crate.png`, `barrel.png`, `barrel-explosive.png`, `grass-tuft.png`, `boulder.png`, `shrine.png`)
