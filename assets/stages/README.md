# Fases Customizadas (`assets/stages/`)

Guarde aqui os arquivos `.json` exportados pelo **Editor de Fases** (`editor.html`).

## Como usar

1. Abra o jogo (`index.html`), clique em **⚙ Admin → Editor de Fases** (ou abra `editor.html` diretamente).
2. Configure:
   - **Camada 1 — Fundo em tela inteira** (ex.: `./assets/bg/sky-clouds-juno.jpg`).
   - **Camada 2 — PNG transparente do chão/ilha** (ex.: `./assets/stages/minha-ilha.png` ou upload direto).
   - **Calibração** dos eixos `O / X / Y / Z`, elevação uniforme ou **individual por tile**.
   - **Pintura** de elevação, terreno, pontes, escadas e tiles bloqueados.
   - **Entidades** (heróis, harpias, caixas e barris explosivos).
3. Clique em **Testar no Jogo** (abre `index.html?stage=draft`) ou em **Exportar JSON**.
4. Salve o `.json` nesta pasta (`assets/stages/`) para versionar no repositório.
5. Para carregar no jogo a qualquer momento, clique em **⚙ Admin → Importar Fase (JSON)** na tela inicial.
6. Para integrar definitivamente como fase oficial da campanha, use **Copiar TS** no editor e cole o objeto em `STAGES` dentro de `src/data/stages.ts`.

> **Dica:** O `localStorage` do navegador tem limite aproximado de **5 MB**. Para imagens grandes em alta resolução, prefira salvar os arquivos `.png`/`.jpg` em `assets/bg/` ou `assets/stages/` e referenciá-los pelo caminho relativo no editor.
