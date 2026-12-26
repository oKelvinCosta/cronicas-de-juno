# 05 — UI, UX, Atalhos & Mobile/PWA

> **Código principal:** `src/ui/`, `src/input/gestures.ts`, `src/platform/`
> **Arquivos PWA:** `manifest.webmanifest`, `sw.js`, `index.html`, `editor.html`
> **Testes:** `tests/gestures.test.ts`

## Fluxo de Telas (Partida Normal)
1. **Capa** (`titleScreen.ts`)
2. **Mapa Mundi do continente** (`worldMap.ts`)
3. **Mapa da região** (fases dispostas em trilha)
4. **Tela de Preview da fase** — ver inimigos, **posicionar os personagens** e botão para acessar a **tela de Equipe** (`squadScreen.ts` / `characterSheet.ts`)
5. Clicar em **Jogar** → **Batalha** (`hud.ts`, `cutin.ts`, `skillTooltip.ts`, `skillTilePreview.ts`)
6. Ao finalizar a fase → **Modal de Loot e Experiência**

## Diretrizes de UI (Estilo Aprovado: Opção B — Obsidiana & Ouro Iluminado)
- **Identidade visual:** estética tática moderna inspirada em *Sword of Convallaria* e *Genshin Impact* — fundo obsidiana/grafite com brilho radial quente-dourado sutil, aro geométrico arcano de fundo, painéis translúcidos escuros e molduras finas em ouro champanhe (`#f3d78a` / `#d9b25e`).
- **Sistema de botões ornamentados:**
  - **Voltar circular:** seta fina com duplo anel dourado.
  - **Pill com losangos laterais (`◆`):** ações secundárias (`Evoluir`, `Limpar`, `Desfazer`, `Desequipar`).
  - **Primário chanfrado em ouro luminoso:** confirmações e ações principais (`Confirmar`, `Equipar`, `Jogar`).
  - **Chip utilitário com estrela (`✦`):** controles compactos (`IA`, `Opções`, filtros).
  - **Circular `+`:** alocação de pontos de atributo e evolução.
- **Inventário / Baú minimalista:** abas limpas (`Todos` | `Equipamentos` | `Cartas`), filtros curtos por ícone de tipo (`Arma`, `Armadura`, `Acessório`), grade de ícones sem descrições longas nas células (apenas borda de raridade, quantidade `×N` e marcador discreto se equipado) e **painel de detalhe único** para o item selecionado. **Todas as cartas usam o mesmo ícone genérico de carta.**
- **Hub do Mapa minimalista (mobile-first):** barra superior enxuta (apenas essenciais: Voltar, Ouro, Opções), dock inferior compacto com alvos de toque `>= 44px` e card da fase selecionada focado em nome, dificuldade e `Jogar`.
- **Tela de Personagem (Overview estilo *Sword of Convallaria*):**
  - **Topo limpo:** botão Voltar + listagem de personagens (sem abas de `Atributos`, `Skills` ou `Cartas` no menu superior).
  - **Overview direto em 3 colunas (landscape) / empilhado vertical (portrait):**
    - Esquerda: nome/classe/Tier, Nível/Rank com `+`, Poder Tático, Rank/Postura IA e grade 2×3 de atributos (toque abre drawer de alocação).
    - Centro: arte/retrato do herói em destaque, botão `Evoluir` e atalho de `Cartas`.
    - Direita: miniatura/XP (oculta no portrait para economizar espaço), 3 slots de equipamento (`Principal`, `Secundária`, `Armadura`) e dock de skills equipadas (`⇄` + orbes).
  - Drawers/modais abrem centralizados no *landscape* e como *bottom sheet* no *portrait*.
- **Linguagem:** PT-BR direto, números tabulares e ícones legíveis antes de texto longo.
- **Feedback claro:** sempre mostrar preview de movimento, alcance, dano/empurrão e alerta de **Ring-Out** antes de confirmar.
- **Botões de ação (Batalha):**
  - `[FEITO]` **Separar `Voltar` e `Passar`:** quando o personagem apenas anda ou abre skills, um botão dedicado **`#passBtn` (`Passar`)** permanece visível ao lado de `Voltar / Desfazer`.
  - `[PLANEJADO]` **Botão único `Skill / Confirmar`:** o botão de confirmar skill deve ser o mesmo botão de `Skill`, trocando de rótulo/função conforme o estado atual.

## Atalhos de Batalha (Desktop)
| Tecla | Ação |
|---|---|
| `A` | Abrir/fechar habilidades |
| `1–4` | Selecionar skill rápida |
| `U` | Arte Suprema (Fúria = 100%) |
| `Z` | Desfazer movimento |
| `Q / E` | Girar câmera |
| `R` | Centralizar câmera |
| `Espaço / Enter` | Passar turno / avançar diálogo |
| `H / ?` | Guia Tático |
| `Esc` | Voltar / fechar modal |

## Suporte Mobile & PWA `[FEITO]`
- **Dispositivo & qualidade:** detecção em `src/platform/device.ts` e ajuste de qualidade em `src/platform/quality.ts`.
- **Gestos touch:** toque, pan e zoom em `src/input/gestures.ts` (coberto por `tests/gestures.test.ts`).
- **HUD & Menus responsivos:** suporte a *portrait* (`em pé`) e *landscape* (`deitado` baixo `<= 500px`), `safe-area-inset` e áreas de toque `>= 44px`.
- **Instalação/offline:** `manifest.webmanifest` + `sw.js` (`src/platform/pwa.ts`).

## Fora de Escopo
- Suporte a controle gamepad nativo (não priorizado agora).
- Bibliotecas de UI externas (React/Tailwind CDN) em runtime.
