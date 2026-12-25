# Padrão de Imagens WebP — Crônicas de Juno

Regras oficiais de otimização e padronização das imagens do jogo para **PC, telas OLED 3× (ex.: Galaxy S26) e celular/4G**.

> **Regra geral:** todas as imagens usadas em runtime pelo jogo devem ser **WebP**.
> **Exceção obrigatória:** `assets/icons/` permanece em **PNG** por compatibilidade com `manifest.webmanifest` (PWA) e `apple-touch-icon.png` (iOS).
> **Fora do runtime:** `assets/concept/` guarda apenas referências de arte e não é carregada pelo jogo.

---

## 1. Perfis de Qualidade e Estrutura de Pastas

| Perfil | Pasta | Quando é usado |
|---|---|---|
| **Desktop / Alta (`high`)** | `assets/<categoria>/<nome>.webp` | PC, Wi-Fi e celulares potentes no 4G/5G (ex.: Galaxy S26) |
| **Mobile / 4G (`low`)** | `assets-mobile/<categoria>/<nome>.webp` | Conexão `2g`/`3g`, economia de dados (`saveData`) ou hardware limitado (≤ 4 GB RAM / ≤ 4 cores) |

O modo **`Automático` (`auto`)** detecta automaticamente entre `high` e `low`. O jogador também pode forçar `Auto / Alta / 4G` diretamente na **Tela de Capa**, no **Mapa Principal** ou no menu de batalha.

> Como o `sw.js` faz cache local das imagens, no modo **Alta** o jogador baixa os arquivos WebP **uma única vez** (~3,5–5 MB no total) e depois não gasta mais dados até o `CACHE_NAME` mudar.

---

## 2. Padrões por Categoria

| Categoria | Pasta | **Desktop (`assets/`)** | **Mobile / 4G (`assets-mobile/`)** | Qualidade WebP | Meta de peso (Desktop / 4G) |
|---|---|---|---|---|---|
| **Tabuleiros (fases)** | `assets/bg/stage*.webp` | `2688×1512` (16:9) | `1280×720` (16:9) | q82 / q74 | ~300–500 KB / ~90–160 KB |
| **Fundos (capa, mapa, céus)** | `assets/bg/*.webp` | `1920×1080` (16:9) | `1280×720` (16:9) | q80 / q72 | ~150–350 KB / ~60–130 KB |
| **Sprites (personagens/monstros)** | `assets/sprites/*.webp` | `1000×1000` (1:1, RGBA) | `512×512` (1:1, RGBA) | q88 / q80 | ~90–180 KB / ~35–75 KB |
| **Retratos** | `assets/portraits/*.webp` | `512×512` (1:1, RGBA) | `256×256` (1:1, RGBA) | q82 / q75 | ~25–60 KB / ~10–25 KB |
| **Props** | `assets/props/*.webp` | máx. `512×512` (RGBA) | máx. `256×256` (RGBA) | q84 / q76 | ~15–45 KB / ~8–20 KB |
| **Texturas de tile** | `assets/textures/*.webp` | máx. `512×512` | máx. `256×256` | q84 / q76 | ~15–45 KB / ~8–20 KB |

### Regras de enquadramento para Sprites (`assets/sprites/`)
- **Proporção obrigatória: `1:1`** — o renderizador (`src/render/renderer.ts`) desenha cada sprite em um quadrado (`size × size`). Nunca salve em `3:4` ou `16:9`.
- Personagem ocupando **~90%** da altura útil, centralizado horizontalmente.
- **Base dos pés em `y = 95%`** da altura (`bottom anchor`), para todos pisarem na mesma altura no tabuleiro.
- **Fundo transparente (RGBA)** — evite JPG (perde transparência e cria halo nos contornos).
- **Sem sombra pintada** no arquivo (o jogo já desenha sombra dinâmica).

### Regras para Tabuleiros (`assets/bg/stage*.webp`)
- **Proporção obrigatória: `16:9`** (`2688×1512` padrão oficial em `src/render/iso.ts`) para a trava de câmera funcionar igualmente em todas as fases.
- Sempre suba imagens originais **direto pelo GitHub** (uploads de chat costumam recomprimir para `1024×576`).

---

## 3. Como Otimizar (sob demanda)

O script **não** roda no `npm run build`; execute apenas quando adicionar ou substituir imagens:

```bash
# Ver o que seria alterado sem modificar arquivos
python3 scripts/optimize-assets.py --dry-run

# Converter para WebP, padronizar sprites e gerar variantes mobile (assets-mobile/)
npm run optimize:assets

# Se adicionou sprites .jpg com fundo preto puro, pode usar:
python3 scripts/optimize-assets.py --strip-black

# Atualizar automaticamente o CACHE_NAME no sw.js (ex.: juno-v8 -> juno-v9)
python3 scripts/optimize-assets.py --bump-sw
```

Requisitos: Python 3 + Pillow (`python3 -c "from PIL import Image"`).

---

## 4. Checklist ao Subir Novas Artes

1. Suba o arquivo direto pelo GitHub na pasta correta (`assets/bg/`, `assets/sprites/`, etc.).
2. Execute `npm run optimize:assets` (ou peça para rodar).
3. Atualize o `CACHE_NAME` em `sw.js` (ou rode com `--bump-sw`) para invalidar o cache no GitHub Pages.
4. Se algum arquivo novo mudar de nome/extensão, atualize as referências em `src/` e rode `npm run typecheck && npm run build`.
