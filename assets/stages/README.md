# Fases Salvas do Projeto (`assets/stages/`)

Esta pasta guarda as fases salvas pelo **Editor de Fases** (`editor.html`).

## Como salvar direto na pasta do projeto

1. Rode o servidor local com suporte a gravação em disco:
   ```bash
   npm run dev
   ```
   *(No Windows PowerShell, use `npm.cmd run dev`.)*
2. Abra **http://127.0.0.1:4173/editor.html** (ou entre pelo menu **⚙ Admin → Editor de Fases** no jogo).
   - O indicador no topo ficará **`● Projeto`** (verde).
3. Clique em **`💾 Salvar`** (ou pressione **`Ctrl+S`**):
   - A fase será gravada diretamente em `assets/stages/<id>.json`.
   - O arquivo `assets/stages/index.json` é atualizado automaticamente para que o menu no topo do editor e a tela inicial do jogo carreguem todas as fases salvas automaticamente.
   - O editor lembra a última fase selecionada e a reabre automaticamente na próxima visita.

## Modo sem servidor (`localStorage` / Exportar)

Se você abrir `editor.html` sem `npm run dev` (o indicador mostra **`● Local`**), o botão **Salvar** grava no navegador (`localStorage`) e **Exportar** baixa o arquivo `.json` para você colocar aqui manualmente ou importar em **⚙ Admin → Importar Fase (JSON)**.

## Layers independentes

Cada fase salva inclui `layers` (camadas independentes onde tiles de layers diferentes podem sobrepor e elevar sobre os outros sem se apagar) e um `elevMap` sincronizado automaticamente para compatibilidade total com o motor de combate.
