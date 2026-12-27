import './stageEditorShell.css';
import type { StageDef } from '../core/types.ts';
import { ensureSharedUiStyles } from '../ui/sharedStyles.ts';

export interface StageEditorMountOptions {
  root: HTMLElement;
  hostId?: string;
  initialStageId?: string;
  startBlank?: boolean;
  onBack?: () => void;
  onStageSaved?: (stage: StageDef, savedToDisk: boolean) => void;
  onStageDeleted?: (stageId: string) => void;
  onOpenCampaignFlow?: (stage: StageDef) => void;
  onTestStage?: (stage: StageDef, withFury: boolean) => void;
}

export interface StageEditorController {
  loadStageById: (stageId: string) => Promise<void>;
  createBlankStageNow: () => Promise<void>;
  setVisible: (visible: boolean) => void;
  resizeCanvas: () => void;
  dispose: () => void;
}

export function ensureStageEditorStyles(hostId: string): void {
  ensureSharedUiStyles();
  const host = typeof document !== 'undefined' ? document.getElementById(hostId) : null;
  if (host) host.classList.add('jse-host');
}

export function renderStageEditorMarkup(embeddedInGame: boolean): string {
  const backHtml = embeddedInGame
    ? '<button id="editorBackBtn" type="button" class="btn btn-sm" title="Voltar ao Jogo" aria-label="Voltar ao Jogo">← <span class="tb-label">Jogo</span></button>'
    : '<a id="editorBackLink" href="./index.html" class="btn btn-sm" aria-label="Voltar ao Jogo">← <span class="tb-label">Jogo</span></a>';

  const flowBtnHtml = embeddedInGame
    ? '<button id="sendToFlowBtn" type="button" class="btn btn-flow btn-sm" title="Salvar fase e posicionar no Fluxograma / Mapa">◈ Fluxo</button>'
    : '';

  const mFlowBtnHtml = embeddedInGame
    ? '<button id="mSendToFlowBtn" type="button" class="btn btn-flow btn-sm">◈ Fluxo</button>'
    : '';

  return `
  <div class="app">
    <header class="topbar">
      <div class="tb-group tb-group-left">
        ${backHtml}
        <button id="drawerToggleBtn" type="button" class="btn btn-sm" aria-label="Abrir painel de ferramentas" aria-expanded="false" title="Painel">☰</button>
        <div class="brand">
          <span class="brand-mark">J</span>
          <h1>Editor de Fases</h1>
        </div>
        <select id="stagePicker" class="sel-inp" title="Carregar fase" aria-label="Selecionar fase" style="max-width:155px;min-width:110px"></select>
        <button id="newStageBtn" type="button" class="btn btn-sm">+ Nova</button>
        <button id="delStageBtn" type="button" class="btn btn-sm btn-danger hidden" title="Excluir fase salva selecionada">🗑</button>
      </div>

      <div class="tb-group">
        <button id="undoBtn" type="button" class="btn btn-sm" title="Desfazer (Ctrl+Z)" aria-label="Desfazer">↶</button>
        <button id="redoBtn" type="button" class="btn btn-sm" title="Refazer (Ctrl+Y)" aria-label="Refazer">↷</button>
        <div id="cursorCoord" class="coord-pill">—</div>
        <span id="diskBadge" class="disk-pill local">● Local</span>
      </div>

      <div class="tb-group">
        <button id="saveStageBtn" type="button" class="btn btn-gold btn-sm" title="Salvar na pasta assets/stages/ (Ctrl+S)" aria-label="Salvar fase">💾 <span class="tb-label">Salvar</span></button>
        <button id="fullscreenBtn" type="button" class="btn btn-sm" title="Tela cheia" aria-label="Alternar tela cheia">⛶</button>
        ${flowBtnHtml}
        <button id="importJsonBtn" type="button" class="btn btn-sm">Importar</button>
        <input id="importJsonInput" type="file" accept=".json,application/json" class="hidden" />
        <button id="exportJsonBtn" type="button" class="btn btn-sm">Exportar</button>
        <button id="copyTsBtn" type="button" class="btn btn-sm">TS</button>
        <button id="saveAndTestBtn" type="button" class="btn btn-sm" style="border-color:#fef08a;color:#fef08a">▶ Testar</button>
        <button id="saveAndTestFuryBtn" type="button" class="btn btn-sm" style="border-color:#fb923c;color:#fed7aa" title="Testar com Fúria 100%">⚡ Fúria</button>
      </div>
    </header>

    <div id="drawerBackdrop" class="drawer-backdrop" aria-hidden="true"></div>

    <aside id="editorSidebar" class="sidebar">
      <div class="mobile-drawer-head">
        <strong>Painel do Editor</strong>
        <button id="drawerCloseBtn" type="button" class="btn btn-sm" aria-label="Fechar painel">✕</button>
      </div>
      <div class="mobile-drawer-actions">
        <span id="mDiskBadge" class="disk-pill local">● Local</span>
        <button id="mNewStageBtn" type="button" class="btn btn-sm">+ Nova</button>
        <button id="mDelStageBtn" type="button" class="btn btn-sm btn-danger hidden" aria-label="Excluir fase">🗑</button>
        <button id="mImportJsonBtn" type="button" class="btn btn-sm">Importar</button>
        <button id="mExportJsonBtn" type="button" class="btn btn-sm">Exportar</button>
        <button id="mSaveAndTestBtn" type="button" class="btn btn-sm" style="border-color:#fef08a;color:#fef08a">▶ Testar</button>
        <button id="mSaveAndTestFuryBtn" type="button" class="btn btn-sm" style="border-color:#fb923c;color:#fed7aa">⚡ Fúria</button>
        <button id="mCopyTsBtn" type="button" class="btn btn-sm">TS</button>
        ${mFlowBtnHtml}
      </div>
      <nav class="tabs" role="tablist">
        <button type="button" class="tab-btn active" data-tab="images" role="tab"><span class="t-ico">🖼</span>Imagens</button>
        <button type="button" class="tab-btn" data-tab="calibrate" role="tab"><span class="t-ico">📐</span>Calibrar</button>
        <button type="button" class="tab-btn" data-tab="tiles" role="tab"><span class="t-ico">🧱</span>Tiles</button>
        <button type="button" class="tab-btn" data-tab="terrain" role="tab"><span class="t-ico">⛰</span>Terreno</button>
        <button type="button" class="tab-btn" data-tab="entities" role="tab"><span class="t-ico">⚔</span>Entidades</button>
      </nav>

      <!-- TAB 1: IMAGENS & CONFIG -->
      <div id="panel-images" class="tab-scroll tab-panel">
        <div class="card">
          <h3>Metadados da Fase</h3>
          <div class="field"><label>Nome</label><input id="metaName" type="text" class="txt-inp" /></div>
          <div class="field"><label>Subtítulo</label><input id="metaSub" type="text" class="txt-inp" /></div>
          <div class="row">
            <div class="field"><label>ID do Arquivo (.json)</label><input id="metaId" type="text" class="txt-inp" /></div>
            <div class="field" style="flex:0 0 112px">
              <label>Tema</label>
              <select id="metaTheme" class="sel-inp">
                <option value="morning">Manhã</option>
                <option value="breezy">Vento</option>
                <option value="sunset">Ocaso</option>
                <option value="sewer">Esgoto</option>
              </select>
            </div>
          </div>
          <div class="row">
            <div class="field"><label>Turnos Limite</label><input id="metaTurnLimit" type="number" min="5" max="40" value="14" class="num-inp" /></div>
            <div class="field"><label>Máx. Heróis (Deploy)</label><input id="metaMaxDeploy" type="number" min="1" max="6" value="3" class="num-inp" /></div>
          </div>
          <div class="field">
            <label>Música de Batalha</label>
            <select id="metaMusicTrack" class="sel-inp">
              <option value="">Automática pelo Tema</option>
              <option value="battle_esgoto_1">Esgoto 1 — Grade de Entrada (108 BPM)</option>
              <option value="battle_esgoto_2">Esgoto 2 — Canal Submerso (114 BPM)</option>
              <option value="battle_esgoto_3">Esgoto 3 — Comportas de Bronze (122 BPM)</option>
              <option value="battle_esgoto_4">Esgoto 4 — Passarela das Sombras (128 BPM)</option>
              <option value="battle_esgoto_5">Esgoto 5 — Cisterna dos Ratos (134 BPM)</option>
              <option value="battle_esgoto_6">Esgoto 6 — Rei dos Esgotos (142 BPM)</option>
              <option value="battle_cliff">Juno 1 — Penhasco (128 BPM)</option>
              <option value="battle_bridge">Juno 2 — Ponte (134 BPM)</option>
              <option value="battle_altar">Juno 3 — Altar (138 BPM)</option>
              <option value="battle_cidadela">Juno 4 — Cidadela (132 BPM)</option>
              <option value="battle_santuario">Juno 5 — Santuário (146 BPM)</option>
              <option value="battle_boss">Batalha — Boss Clássico (144 BPM)</option>
              <option value="morning">Ambiente — Manhã</option>
              <option value="breezy">Ambiente — Vento</option>
              <option value="sunset">Ambiente — Ocaso</option>
            </select>
          </div>
        </div>

        <div class="card">
          <h3>Camada 1 — Fundo (Tela Inteira)</h3>
          <div class="thumb-wrap"><img id="bgThumb" alt="Fundo" /></div>
          <div class="row">
            <button id="bgUploadBtn" type="button" class="btn btn-gold btn-sm" style="flex:1">Subir Fundo</button>
            <button id="bgPresetBtn" type="button" class="btn btn-sm">Céu Juno</button>
            <input id="bgFileInput" type="file" accept="image/*" class="hidden" />
          </div>
          <div class="field"><label>Caminho / URL</label><input id="bgUrlInp" type="text" class="txt-inp" /></div>
        </div>

        <div class="card">
          <h3>Camada 2 — Chão / Ilha</h3>
          <div class="thumb-wrap"><img id="floorThumb" alt="Chão" /></div>
          <div class="row">
            <button id="floorUploadBtn" type="button" class="btn btn-gold btn-sm" style="flex:1">Subir PNG/JPG</button>
            <button id="floorPresetBtn" type="button" class="btn btn-sm">Fases 1–5</button>
            <button id="floorClearBtn" type="button" class="btn btn-sm btn-danger">Limpar</button>
            <input id="floorFileInput" type="file" accept="image/*" class="hidden" />
          </div>
          <div style="font-size:10.5px;color:var(--muted);margin-top:-2px">Tamanho padrão: <b>2688×1512 (16:9)</b> — trava zoom e câmera dentro da imagem.</div>
          <div class="field"><label>Caminho / URL</label><input id="floorUrlInp" type="text" class="txt-inp" /></div>
          <div class="row">
            <div class="field">
              <label>Encaixe</label>
              <select id="floorFit" class="sel-inp">
                <option value="contain">Contain (PNG ilha)</option>
                <option value="cover">Cover (16:9 cheio)</option>
              </select>
            </div>
            <div class="field" style="flex:0 0 120px">
              <label>Opacidade (%)</label>
              <div class="row"><input id="floorOpacity" type="range" min="0.1" max="1" step="0.05" value="1" /><input id="floorOpacityNum" type="number" class="num-inp" style="width:52px" /></div>
            </div>
          </div>
          <div class="row">
            <div class="field"><label>Escala (%)</label><div class="row"><input id="floorScale" type="range" min="0.2" max="2.2" step="0.01" value="1" /><input id="floorScaleNum" type="number" class="num-inp" style="width:56px" /></div></div>
          </div>
          <div class="row">
            <div class="field"><label>Offset X</label><div class="row"><input id="floorOffX" type="range" min="-0.5" max="0.5" step="0.002" value="0" /><input id="floorOffXNum" type="number" step="0.005" class="num-inp" style="width:58px" /></div></div>
            <div class="field"><label>Offset Y</label><div class="row"><input id="floorOffY" type="range" min="-0.5" max="0.5" step="0.002" value="0" /><input id="floorOffYNum" type="number" step="0.005" class="num-inp" style="width:58px" /></div></div>
          </div>
        </div>
      </div>

      <!-- TAB 2: CALIBRAR -->
      <div id="panel-calibrate" class="tab-scroll tab-panel hidden">
        <div class="card">
          <div class="card-head">
            <h3>Calibração 3D dos Eixos</h3>
            <button id="snapIsoBtn" type="button" class="btn btn-xs">Iso 2:1 Exato</button>
          </div>
          <div class="ro-grid" style="margin-bottom:6px">
            <div><span>Tile W</span><strong id="roTileW">—</strong></div>
            <div><span>Tile H</span><strong id="roTileH">—</strong></div>
            <div><span>Elev H</span><strong id="roElevH">—</strong></div>
            <div><span>Proporção</span><strong id="roRatio">—</strong></div>
          </div>
          <div class="row">
            <div class="field"><label>Passo</label><select id="calStepSel" class="sel-inp"><option value="0.0002">Ultra Fino (0.0002)</option><option value="0.001" selected>Fino (0.001)</option><option value="0.005">Médio (0.005)</option><option value="0.02">Rápido (0.02)</option></select></div>
            <div class="field"><label>Eixos</label><select id="axisSpanSel" class="sel-inp"><option value="2">2 tiles</option><option value="4" selected>4 tiles</option><option value="8">8 tiles</option></select></div>
          </div>
          <div id="calControlsContainer" style="display:flex;flex-direction:column;gap:5px"></div>
          <div class="row" style="margin-top:4px">
            <button id="copyCalBtn" type="button" class="btn btn-xs btn-gold" style="flex:1">📋 Copiar Perspectiva</button>
            <button id="pasteCalBtn" type="button" class="btn btn-xs" style="flex:1">📥 Colar Perspectiva</button>
            <button id="resetCalBtn" type="button" class="btn btn-xs btn-danger">↺</button>
          </div>
          <div class="row" style="margin-top:4px;align-items:center">
            <span style="font-size:10px;color:var(--muted);white-space:nowrap">Copiar de:</span>
            <button type="button" class="btn btn-xs" data-persp-preset="cliff-of-harpies" style="flex:1">Fase 1</button>
            <button type="button" class="btn btn-xs" data-persp-preset="broken-wind-bridge" style="flex:1">Fase 2</button>
            <button type="button" class="btn btn-xs" data-persp-preset="shattered-sky-altar" style="flex:1">Fase 3</button>
          </div>
        </div>

        <div class="card">
          <div class="card-head">
            <h3>Ajuste Fino por Andar</h3>
            <button id="resetAllElevOffBtn" type="button" class="btn btn-xs">Zerar</button>
          </div>
          <div id="elevOffsetsContainer" style="display:flex;flex-direction:column;gap:5px"></div>
        </div>

        <div id="calSelectedTileBox" class="card">
          <div class="card-head">
            <h3>Tile Selecionado</h3>
            <button id="clearAllTileOffBtn" type="button" class="btn btn-xs">Zerar Todos</button>
          </div>
          <div id="calSelTileTitle" class="hint">Nenhum tile selecionado</div>
          <div class="row">
            <input id="calSelTileOff" type="range" min="-0.3" max="0.3" step="0.001" value="0" disabled />
            <input id="calSelTileOffNum" type="number" step="0.001" value="0" class="num-inp" style="width:72px" disabled />
            <button id="calSelTileReset" type="button" class="btn btn-xs" disabled>0</button>
          </div>
        </div>
      </div>

      <!-- TAB 3: TILES & LAYERS -->
      <div id="panel-tiles" class="tab-scroll tab-panel hidden">
        <div class="card">
          <div class="card-head"><h3>Malha (Grid)</h3><div class="row"><button type="button" class="btn btn-xs" data-grid-preset="8">8</button><button type="button" class="btn btn-xs" data-grid-preset="10">10</button><button type="button" class="btn btn-xs" data-grid-preset="12">12</button><button type="button" class="btn btn-xs" data-grid-preset="16">16</button></div></div>
          <div class="row">
            <input id="gridSizeInput" type="number" min="4" max="24" value="10" class="num-inp" style="width:62px" />
            <button id="applyGridSizeBtn" type="button" class="btn btn-xs">Aplicar</button>
            <button id="makeIslandBtn" type="button" class="btn btn-xs">Ilha Base</button>
            <button id="clearAllTilesBtn" type="button" class="btn btn-xs btn-danger">Limpar Tudo</button>
          </div>
        </div>

        <div class="card">
          <div class="card-head"><h3>Pincel</h3><span id="brushBadge" style="font-size:10px;color:#fde68a;font-weight:700">1×1</span></div>
          <div class="row">
            <div class="brush-chips"><button type="button" class="chip-btn active" data-brush-size="1">1×1</button><button type="button" class="chip-btn" data-brush-size="2">2×2</button><button type="button" class="chip-btn" data-brush-size="3">3×3</button><button type="button" class="chip-btn" data-brush-size="5">5×5</button></div>
            <button type="button" class="chip-btn active" data-brush-shape="square" title="Quadrado">□</button>
            <button type="button" class="chip-btn" data-brush-shape="diamond" title="Losango">◆</button>
          </div>
          <div class="tool-grid">
            <button type="button" class="tool-btn active" data-tool="tile-add">＋ Tile</button>
            <button type="button" class="tool-btn" data-tool="tile-erase">✕ Apagar</button>
            <button type="button" class="tool-btn" data-tool="tile-fill">🪣 Balde</button>
            <button type="button" class="tool-btn" data-tool="elev-up">▲ Subir Z</button>
            <button type="button" class="tool-btn" data-tool="elev-down">▼ Descer Z</button>
            <button type="button" class="tool-btn" data-tool="tile-select">⌖ Selecionar</button>
            <button type="button" class="tool-btn" data-tool="pan">✋ Mover Câmera</button>
          </div>
          <div class="row-between">
            <label class="toggle-inline"><input id="togGhostGrid" type="checkbox" checked /> Grade Fantasma</label>
            <label class="toggle-inline"><input id="togSoloFloor" type="checkbox" /> Solo</label>
            <label class="toggle-inline"><input id="togDimInactive" type="checkbox" checked /> Esmaecer</label>
          </div>
        </div>

        <div class="card">
          <div class="card-head">
            <h3>Andares (Layers)</h3>
            <div class="row">
              <button id="addFloorBtn" type="button" class="btn btn-xs btn-gold">+ Layer</button>
              <button id="showAllFloorsBtn" type="button" class="btn btn-xs">👁 All</button>
              <button id="unlockAllFloorsBtn" type="button" class="btn btn-xs">🔓 All</button>
            </div>
          </div>
          <div id="layersList" class="layers-list"></div>
          <div class="active-layer-bar">
            <div class="row-between">
              <strong id="activeLayerTitle" style="font-size:10.8px;color:#fef08a">Layer 0 ativa</strong>
              <div class="row" style="gap:5px">
                <span style="font-size:9.8px;color:var(--muted)">Base Z</span>
                <input id="activeLayerElevNum" type="number" step="1" min="0" max="15" class="num-inp" style="width:42px;padding:2px 4px" />
                <span style="font-size:9.8px;color:var(--muted)">Off Z</span>
                <input id="activeLayerZNum" type="number" step="0.002" min="-0.5" max="0.5" class="num-inp" style="width:62px;padding:2px 4px" />
              </div>
            </div>
            <div class="row">
              <button id="fillActiveFloorBtn" type="button" class="btn btn-xs" style="flex:1">Preencher</button>
              <button id="clearActiveFloorBtn" type="button" class="btn btn-xs btn-danger" style="flex:1">Limpar Layer</button>
            </div>
          </div>
        </div>

        <div id="tileInspectorCard" class="card">
          <h3>Inspetor do Tile</h3>
          <div id="tileInspTitle" style="font-weight:700;color:#fef08a">Clique com "⌖ Selecionar" no mapa</div>
          <div id="tileInspBody" class="hidden" style="display:flex;flex-direction:column;gap:6px">
            <div class="row-between" style="font-size:10.4px;color:#bae6fd">
              <span id="inspLayerBadge">Layer: —</span>
              <button id="inspActivateLayerBtn" type="button" class="btn btn-xs hidden">Ativar Layer</button>
            </div>
            <div class="row">
              <button id="inspElevDown" type="button" class="btn btn-sm" style="flex:1">▼ -1</button>
              <button id="inspElevUp" type="button" class="btn btn-sm" style="flex:1">▲ +1</button>
              <button id="inspAbyss" type="button" class="btn btn-sm btn-danger">Remover</button>
            </div>
            <div class="field">
              <label>Altura Individual (Offset Z)</label>
              <div class="row">
                <input id="inspOffRange" type="range" min="-0.4" max="0.4" step="0.001" value="0" />
                <input id="inspOffNum" type="number" min="-0.8" max="0.8" step="0.001" value="0" class="num-inp" style="width:74px" />
              </div>
            </div>
            <div class="row-between">
              <label class="toggle-inline"><input id="inspBlocked" type="checkbox" /> Tile Bloqueado</label>
              <button id="inspResetOff" type="button" class="btn btn-xs">Zerar Z</button>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB 4: TERRENO -->
      <div id="panel-terrain" class="tab-scroll tab-panel hidden">
        <div class="card">
          <div class="card-head">
            <h3>Brush de Terreno</h3>
            <span id="terrainBrushBadge" style="font-size:10px;color:#fde68a;font-weight:700">1×1</span>
          </div>
          <div class="row">
            <div class="brush-chips">
              <button type="button" class="chip-btn active" data-brush-size="1">1×1</button>
              <button type="button" class="chip-btn" data-brush-size="2">2×2</button>
              <button type="button" class="chip-btn" data-brush-size="3">3×3</button>
              <button type="button" class="chip-btn" data-brush-size="5">5×5</button>
            </div>
            <button type="button" class="tool-btn btn-xs" data-tool="pan">✋</button>
          </div>
        </div>
        <div class="card">
          <h3>Superfície</h3>
          <div class="tool-grid-2">
            <button type="button" class="tool-btn" data-tool="terr-stone">Calcário</button>
            <button type="button" class="tool-btn" data-tool="terr-grass">Grama Dourada</button>
            <button type="button" class="tool-btn" data-tool="terr-sand">Lajota Antiga</button>
            <button type="button" class="tool-btn" data-tool="terr-water">Água (2 PM)</button>
          </div>
        </div>
        <div class="card">
          <h3>Pontes, Escadas &amp; Bloqueios</h3>
          <div class="tool-grid-2">
            <button type="button" class="tool-btn" data-tool="bridge-wood">Ponte Madeira</button>
            <button type="button" class="tool-btn" data-tool="bridge-stone">Ponte Pedra</button>
            <button type="button" class="tool-btn" data-tool="blocked">⛔ Bloqueado</button>
            <button type="button" class="tool-btn" data-tool="clear-meta">Limpar Marca</button>
          </div>
          <div class="row" style="margin-top:4px;align-items:center">
            <span style="font-size:10px;color:var(--muted);white-space:nowrap">Eixo Ponte:</span>
            <select id="bridgeAxis" class="sel-inp" style="flex:1"><option value="y">N–S (Y)</option><option value="x">L–O (X)</option></select>
          </div>
          <div class="row" style="margin-top:4px">
            <button type="button" class="tool-btn" data-tool="stair" style="flex:1">↕ Escada</button>
            <select id="stairDir" class="sel-inp"><option value="N">Sobe N</option><option value="E">Sobe E</option><option value="S">Sobe S</option><option value="W">Sobe O</option></select>
          </div>
        </div>
      </div>

      <!-- TAB 5: ENTIDADES -->
      <div id="panel-entities" class="tab-scroll tab-panel hidden">
        <div class="card highlight">
          <h3>Alvo de Posicionamento</h3>
          <div class="row">
            <div class="field">
              <label>Modo de Clique no Mapa</label>
              <select id="entPlacementMode" class="sel-inp">
                <option value="exact">Exato sob o mouse (Qualquer andar)</option>
                <option value="active-layer">Somente na Layer Ativa</option>
              </select>
            </div>
          </div>
          <div id="entActiveLayerInfo" class="hint">Colocando no tile exato sob o mouse.</div>
        </div>

        <div class="card">
          <div class="card-head">
            <h3>Área de Respawn dos Heróis</h3>
            <button id="clearDeployTilesBtn" type="button" class="btn btn-xs btn-danger">Limpar Azuis</button>
          </div>
          <div class="tool-grid-2">
            <button type="button" class="tool-btn" data-tool="deploy-tile">🔵 Tile Respawn</button>
            <button type="button" class="tool-btn" data-tool="deploy-erase">✕ Apagar Respawn</button>
          </div>
          <div class="hint">Se não marcar tiles azuis, os heróis poderão entrar nos spawns iniciais definidos abaixo.</div>
        </div>

        <div class="card">
          <h3>Objetos / Props</h3>
          <div class="tool-grid">
            <button type="button" class="tool-btn" data-tool="prop-crate">Caixa</button>
            <button type="button" class="tool-btn" data-tool="prop-barrel">Barril</button>
            <button type="button" class="tool-btn" data-tool="prop-barrel-explosive">🔥 Explosivo</button>
            <button type="button" class="tool-btn" data-tool="prop-shrine">Santuário</button>
            <button type="button" class="tool-btn" data-tool="prop-pillar">Pilar</button>
            <button type="button" class="tool-btn" data-tool="prop-pillar-broken">Pilar Queb.</button>
            <button type="button" class="tool-btn" data-tool="prop-boulder">Pedra</button>
            <button type="button" class="tool-btn" data-tool="prop-grass-tuft">Tufo Grama</button>
            <button type="button" class="tool-btn" data-tool="prop-erase">Apagar Prop</button>
          </div>
        </div>

        <div class="card">
          <h3>Heróis &amp; Inimigos</h3>
          <div class="ent-search-row">
            <input id="entSearchInp" type="search" class="ent-search-inp" placeholder="🔍 Filtrar nome, papel ou classe..." />
            <button id="entSearchClear" type="button" class="icon-btn" title="Limpar filtro">✕</button>
          </div>
          <div class="ent-filter-bar">
            <button type="button" class="ent-chip active" data-ent-filter="all">Todos</button>
            <button type="button" class="ent-chip" data-ent-filter="hero">Heróis</button>
            <button type="button" class="ent-chip" data-ent-filter="enemy">Inimigos</button>
            <button type="button" class="ent-chip" data-ent-filter="ground">Terrestres</button>
            <button type="button" class="ent-chip" data-ent-filter="flying">Voadores</button>
            <button type="button" class="ent-chip" data-ent-filter="boss">Boss/Elite</button>
          </div>
          <div id="entToolGrid" class="tool-grid">
            <button type="button" class="tool-btn" data-tool="spawn-h1" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="cavaleiro sagrado paladino guardiao espada luz h1">🛡 Cavaleiro</button>
            <button type="button" class="tool-btn" data-tool="spawn-h2" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="arqueiro real cacador druida arco fera vento h2">🏹 Arqueiro</button>
            <button type="button" class="tool-btn" data-tool="spawn-h3" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="sacerdotisa cleriga monge cura luz celeste h3">✚ Sacerdotisa</button>
            <button type="button" class="tool-btn" data-tool="spawn-h4" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="gatuno assassino corsario ladino adaga arpão puxe h4">🗡 Gatuno</button>
            <button type="button" class="tool-btn" data-tool="spawn-h5" data-spawn-team="hero" data-spawn-move="ground" data-spawn-keywords="mago arcanista alquimista cajado fogo barril h5">🔮 Mago</button>
            <button type="button" class="tool-btn" data-tool="spawn-harpy-wind" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-keywords="harpia vento voador agil inimigo">H. Vento</button>
            <button type="button" class="tool-btn" data-tool="spawn-harpy-claw" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-keywords="harpia garra voador fera inimigo">H. Garra</button>
            <button type="button" class="tool-btn" data-tool="spawn-harpy-storm" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-boss="elite" data-spawn-keywords="harpia tempestade elite raio voador inimigo">H. Tempest.</button>
            <button type="button" class="tool-btn" data-tool="spawn-harpy-queen" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-boss="boss" data-spawn-keywords="harpia rainha boss chefe voador inimigo">👑 H. Rainha</button>
            <button type="button" class="tool-btn" data-tool="spawn-stone-golem" data-spawn-team="enemy" data-spawn-move="ground" data-spawn-keywords="golem pedra tanque def resistencia kb sismo terrestre inimigo">🪨 Golem Pedra</button>
            <button type="button" class="tool-btn" data-tool="spawn-cloud-mage" data-spawn-team="enemy" data-spawn-move="flying" data-spawn-keywords="mago nuvens flutuante voador raio alcance inimigo">⚡ Mago Nuvens</button>
            <button type="button" class="tool-btn" data-tool="spawn-shield-warden" data-spawn-team="enemy" data-spawn-move="ground" data-spawn-boss="elite" data-spawn-keywords="sentinela blindado escudo elite kb guarda terrestre inimigo">🛡 Sentinela</button>
            <button type="button" class="tool-btn" data-tool="spawn-sewer-rat" data-spawn-team="enemy" data-spawn-move="ground" data-spawn-keywords="rato esgoto veloz mordida terrestre inimigo">🐀 Rato Esgoto</button>
            <button type="button" class="tool-btn" data-tool="spawn-sludge-slime" data-spawn-team="enemy" data-spawn-move="ground" data-spawn-keywords="lodo slime acido veneno esgoto terrestre inimigo">🧪 Lodo Tóxico</button>
            <button type="button" class="tool-btn" data-tool="spawn-sewer-goblin" data-spawn-team="enemy" data-spawn-move="ground" data-spawn-keywords="goblin catador bomba kb esgoto terrestre inimigo">💣 Goblin Cat.</button>
            <button type="button" class="tool-btn" data-tool="spawn-rat-king" data-spawn-team="enemy" data-spawn-move="ground" data-spawn-boss="boss" data-spawn-keywords="rei ratos esgoto boss chefe terrestre inimigo">👑 Rei Esgoto</button>
            <button type="button" class="tool-btn" data-tool="spawn-erase" data-spawn-keep="1">Apagar Unid.</button>
          </div>
          <p id="entFilterEmpty" class="ent-filter-empty hidden">Nenhuma entidade encontrada para este filtro.</p>
          <div class="row">
            <div class="field">
              <label>Direção</label>
              <select id="spawnFacing" class="sel-inp"><option value="W">Oeste (←)</option><option value="E">Leste (→)</option><option value="N">Norte (↑)</option><option value="S">Sul (↓)</option></select>
            </div>
            <div class="field"><label>Nível</label><input id="spawnLvl" type="number" min="1" max="20" value="2" class="num-inp" /></div>
            <div class="field"><label>Salto</label><input id="spawnJump" type="number" min="1" max="6" value="2" class="num-inp" /></div>
            <label class="toggle-inline" style="margin-top:15px"><input id="spawnBoss" type="checkbox" />Boss</label>
          </div>
        </div>

        <div class="card">
          <h3>Unidades na Fase</h3>
          <div id="spawnsList" class="spawns-list"></div>
        </div>
      </div>
    </aside>

    <main id="canvasWrap" class="canvas-wrap">
      <canvas id="editorCanvas"></canvas>
      <div id="canvasModeBadge" class="canvas-badge">🖼 Modo Imagens</div>
      <div id="mobileCoordPill">—</div>
      <div id="editorToast" class="hidden"></div>
      <button id="viewToggleBtn" type="button" class="btn btn-sm" aria-label="Opções de visualização" aria-expanded="false" title="Visualização">👁</button>
      <div id="editorViewBar" class="view-bar">
        <label><input id="togWire" type="checkbox" checked /> Wireframe</label>
        <label><input id="togColors" type="checkbox" checked /> Cores</label>
        <label><input id="togSkirts" type="checkbox" checked /> 3D</label>
        <label><input id="togBg" type="checkbox" checked /> Fundo</label>
        <label><input id="togEnt" type="checkbox" checked /> Entidades</label>
        <label><input id="togHandles" type="checkbox" /> Alças</label>
        <label>Opac. <input id="gridOpacity" type="range" min="0.15" max="1" step="0.05" value="0.78" style="width:62px" /></label>
        <button id="resetCamBtn" type="button" class="btn btn-xs">Centralizar</button>
      </div>
      <div id="mobileToolbar" class="mobile-toolbar" role="toolbar" aria-label="Ferramentas rápidas">
        <button type="button" class="tool-btn mt-btn active" data-tool="tile-add" aria-label="Pincel / Adicionar tile" title="Pincel">＋</button>
        <button type="button" class="tool-btn mt-btn" data-tool="tile-erase" aria-label="Borracha / Apagar tile" title="Borracha">✕</button>
        <button type="button" class="tool-btn mt-btn" data-tool="tile-fill" aria-label="Balde / Preencher" title="Balde">🪣</button>
        <button type="button" class="tool-btn mt-btn" data-tool="tile-select" aria-label="Selecionar tile" title="Selecionar">⌖</button>
        <button type="button" class="tool-btn mt-btn" data-tool="pan" aria-label="Mover câmera" title="Mover câmera">✋</button>
        <button type="button" class="tool-btn mt-btn" data-tool="elev-up" aria-label="Elevar tile (+1)" title="Subir Z">▲</button>
        <button type="button" class="tool-btn mt-btn" data-tool="elev-down" aria-label="Rebaixar tile (-1)" title="Descer Z">▼</button>
        <span class="mt-sep" aria-hidden="true"></span>
        <button type="button" class="chip-btn mt-size active" data-brush-size="1" aria-label="Pincel 1 por 1">1×</button>
        <button type="button" class="chip-btn mt-size" data-brush-size="2" aria-label="Pincel 2 por 2">2×</button>
        <button type="button" class="chip-btn mt-size" data-brush-size="3" aria-label="Pincel 3 por 3">3×</button>
        <button type="button" class="chip-btn mt-size" data-brush-size="5" aria-label="Pincel 5 por 5">5×</button>
        <span class="mt-sep" aria-hidden="true"></span>
        <button id="mobileUndoBtn" type="button" class="btn mt-btn" aria-label="Desfazer" title="Desfazer">↶</button>
        <button id="mobileRedoBtn" type="button" class="btn mt-btn" aria-label="Refazer" title="Refazer">↷</button>
      </div>
    </main>

    <footer class="footer">
      <div class="val-pills">
        <span id="valTiles" class="val-pill">0 tiles</span>
        <span id="valFloors" class="val-pill">0 andares</span>
        <span id="valRing" class="val-pill">0 bordas</span>
        <span id="valHeroes" class="val-pill">0 heróis</span>
        <span id="valEnemies" class="val-pill">0 inimigos</span>
        <span id="valBarrels" class="val-pill">0 barris</span>
        <span id="valStatus" class="val-pill ok">✓ Mapa válido</span>
      </div>
      <div style="color:var(--muted);display:flex;gap:12px;white-space:nowrap">
        <span>B: Pincel • E: Borracha • G: Balde • [ ]: Brush</span>
        <span id="autosaveStatus" style="color:#a7f3d0">Rascunho pronto</span>
      </div>
    </footer>
  </div>
  `;
}
