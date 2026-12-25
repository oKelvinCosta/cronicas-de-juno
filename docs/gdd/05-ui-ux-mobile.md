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

## Diretrizes de UI
- **Estilo:** vidro escuro azul-ardósia + borda dourada, zero caixas grandes tapando o centro do tabuleiro.
- **Linguagem:** PT-BR direto, números e ícones legíveis antes de texto longo.
- **Feedback claro:** sempre mostrar preview de movimento, alcance, dano/empurrão e alerta de **Ring-Out** antes de confirmar.
- **Botões de ação (Batalha):**
  - `[PLANEJADO]` **Separar `Voltar` e `Passar`:** quando o personagem apenas anda, o botão de passar não deve sumir/virar `Voltar` — manter um botão extra dedicado.
  - `[PLANEJADO]` **Botão único `Skill / Confirmar`:** o botão de confirmar skill deve ser o mesmo botão de `Skill`, trocando de rótulo/função conforme o estado atual.
- **Ficha de personagem:** segue os conceitos visuais A+B já integrados em `src/ui/characterSheet.ts`.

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
- **HUD compacto:** áreas de toque confortáveis, mapa compacto e controles de zoom/câmera visíveis.
- **Instalação/offline:** `manifest.webmanifest` + `sw.js` (`src/platform/pwa.ts`).

## Fora de Escopo
- Suporte a controle gamepad nativo (não priorizado agora).
- Bibliotecas de UI externas (React/Tailwind CDN) em runtime.
