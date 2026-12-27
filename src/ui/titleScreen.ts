import './titleScreen.css';
import { enableDialogLightDismiss, ensureSharedUiStyles } from './sharedStyles.ts';
import { APP_VERSION, enterImmersiveLandscape } from '../platform/device.ts';
import { createQualityCycleButton } from './qualityToggle.ts';

export interface TitleScreenCallbacks {
  onContinue: () => void;
  onNewGame: () => void;
  onToggleMusic: () => void;
  onToggleMute: () => void;
  onToggleSpeed: () => void;
  onMusicVolumeChange?: (volume: number) => void;
  onSfxVolumeChange?: (volume: number) => void;
  onOpenGuide: () => void;
  onOpenEditor?: () => void;
  onOpenCampaignFlow?: () => void;
  onImportStageJson: (file: File) => void;
  onClearCustomStages: () => void;
}

export interface TitleScreenShowOptions {
  hasSave: boolean;
  muted: boolean;
  musicMuted: boolean;
  fastMode: boolean;
  musicVolume?: number;
  sfxVolume?: number;
}

export interface TitleScreenAudioOptions {
  muted: boolean;
  musicMuted: boolean;
  fastMode: boolean;
  musicVolume?: number;
  sfxVolume?: number;
}

type MenuActionId = 'continue' | 'newgame' | 'options' | 'credits';

const OVERLAY_ID = 'titleScreenOverlay';

const PARTICLES: Array<{ left: string; top: string; size: number; delay: string; dur: string; dx: string }> = [
  { left: '12%', top: '76%', size: 4, delay: '0s', dur: '7.5s', dx: '18px' },
  { left: '22%', top: '84%', size: 3, delay: '1.2s', dur: '8.8s', dx: '-14px' },
  { left: '31%', top: '70%', size: 5, delay: '2.6s', dur: '7.2s', dx: '22px' },
  { left: '39%', top: '88%', size: 3, delay: '0.7s', dur: '9.4s', dx: '-10px' },
  { left: '46%', top: '78%', size: 4, delay: '3.1s', dur: '8.1s', dx: '16px' },
  { left: '54%', top: '82%', size: 3, delay: '1.8s', dur: '7.9s', dx: '-18px' },
  { left: '61%', top: '73%', size: 5, delay: '0.4s', dur: '8.5s', dx: '14px' },
  { left: '68%', top: '86%', size: 4, delay: '2.9s', dur: '9.1s', dx: '-20px' },
  { left: '77%', top: '74%', size: 3, delay: '1.5s', dur: '7.6s', dx: '12px' },
  { left: '85%', top: '82%', size: 4, delay: '3.7s', dur: '8.4s', dx: '-16px' },
  { left: '18%', top: '52%', size: 3, delay: '4.1s', dur: '9.6s', dx: '14px' },
  { left: '73%', top: '54%', size: 3, delay: '2.2s', dur: '8.9s', dx: '-12px' },
];

export class TitleScreenUI {
  private cb: TitleScreenCallbacks;
  private overlay: HTMLElement;
  private visible = false;
  private hasSave = false;
  private audioOpts: TitleScreenAudioOptions = {
    muted: false,
    musicMuted: false,
    fastMode: false,
    musicVolume: 0.78,
    sfxVolume: 0.85,
  };
  private optMusicRange!: HTMLInputElement;
  private optMusicPct!: HTMLElement;
  private optSfxRange!: HTMLInputElement;
  private optSfxPct!: HTMLElement;
  private focusedIdx = 0;
  private confirmOpen = false;
  private adminOpen = false;

  private menuButtons = new Map<MenuActionId, HTMLButtonElement>();
  private confirmBox!: HTMLElement;
  private cancelConfirmBtn!: HTMLButtonElement;
  private doConfirmBtn!: HTMLButtonElement;

  private adminBtn!: HTMLButtonElement;
  private adminDrop!: HTMLElement;
  private importInput!: HTMLInputElement;

  private optionsDialog!: HTMLDialogElement;
  private optMusicBtn!: HTMLButtonElement;
  private optSfxBtn!: HTMLButtonElement;
  private optSpeedBtn!: HTMLButtonElement;
  private creditsDialog!: HTMLDialogElement;

  private readonly orderedActions: MenuActionId[] = ['continue', 'newgame', 'options', 'credits'];
  private keyBound = false;

  private readonly onWindowKeyDown = (e: KeyboardEvent): void => {
    if (!this.visible) return;
    if (document.querySelector('.jc-help-backdrop')) return;

    if (this.adminOpen && e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.setAdminOpen(false);
      this.adminBtn.focus();
      return;
    }

    if (this.optionsDialog.open || this.creditsDialog.open) {
      return;
    }

    if (this.confirmOpen) {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        this.closeNewGameConfirm();
      }
      return;
    }

    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      e.stopPropagation();
      const enabled = this.getEnabledActions();
      if (enabled.length === 0) return;
      const curAction = this.orderedActions[this.focusedIdx];
      let pos = enabled.indexOf(curAction);
      if (pos === -1) pos = 0;
      else if (e.key === 'Home') pos = 0;
      else if (e.key === 'End') pos = enabled.length - 1;
      else if (e.key === 'ArrowDown') pos = (pos + 1) % enabled.length;
      else pos = (pos - 1 + enabled.length) % enabled.length;

      const nextAction = enabled[pos];
      this.setFocusedAction(nextAction, true);
      return;
    }

    if (e.key === 'Enter' || e.key === ' ') {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (!this.overlay.contains(target) ||
          target.closest('.jts-admin-wrap') ||
          target.closest('.jts-confirm-box'))
      ) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      const action = this.orderedActions[this.focusedIdx];
      this.activateAction(action);
    }
  };

  private readonly onDocumentClick = (e: MouseEvent): void => {
    if (!this.visible || !this.adminOpen) return;
    const t = e.target as Node | null;
    if (t && !this.adminDrop.contains(t) && !this.adminBtn.contains(t)) {
      this.setAdminOpen(false);
    }
  };

  constructor(cb: TitleScreenCallbacks) {
    this.cb = cb;
    this.ensureStyles();
    this.overlay = this.buildOverlay();
    document.body.appendChild(this.overlay);
  }

  private ensureStyles(): void {
    ensureSharedUiStyles();
  }

  private buildOverlay(): HTMLElement {
    const existing = document.getElementById(OVERLAY_ID);
    if (existing) existing.remove();

    const root = document.createElement('div');
    root.id = OVERLAY_ID;
    root.className = 'hidden';

    const bg = document.createElement('div');
    bg.className = 'jts-bg';
    const vignette = document.createElement('div');
    vignette.className = 'jts-vignette';
    const particles = document.createElement('div');
    particles.className = 'jts-particles';
    particles.setAttribute('aria-hidden', 'true');

    for (const p of PARTICLES) {
      const mote = document.createElement('span');
      mote.className = 'jts-mote';
      mote.style.left = p.left;
      mote.style.top = p.top;
      mote.style.width = `${p.size}px`;
      mote.style.height = `${p.size}px`;
      mote.style.setProperty('--jts-delay', p.delay);
      mote.style.setProperty('--jts-dur', p.dur);
      mote.style.setProperty('--jts-dx', p.dx);
      particles.appendChild(mote);
    }

    // Discreet Admin Menu (top-right)
    const adminWrap = document.createElement('div');
    adminWrap.className = 'jts-admin-wrap';

    this.adminBtn = document.createElement('button');
    this.adminBtn.type = 'button';
    this.adminBtn.className = 'jts-admin-btn';
    this.adminBtn.setAttribute('aria-haspopup', 'menu');
    this.adminBtn.setAttribute('aria-expanded', 'false');
    this.adminBtn.title = 'Ferramentas de Administração e Editor';
    this.adminBtn.innerHTML = '<span>⚙</span><span>Admin</span>';
    this.adminBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.setAdminOpen(!this.adminOpen);
    });

    this.adminDrop = document.createElement('div');
    this.adminDrop.className = 'jts-admin-drop hidden';
    this.adminDrop.setAttribute('role', 'menu');

    const adminMeta = document.createElement('div');
    adminMeta.className = 'jts-admin-meta';
    adminMeta.textContent = 'Ferramentas';

    const editorBtn = document.createElement(this.cb.onOpenEditor ? 'button' : 'a');
    if (editorBtn instanceof HTMLAnchorElement) {
      editorBtn.href = './editor.html';
    } else {
      editorBtn.type = 'button';
      editorBtn.addEventListener('click', () => {
        this.setAdminOpen(false);
        this.cb.onOpenEditor?.();
      });
    }
    editorBtn.className = 'jts-admin-item';
    editorBtn.setAttribute('role', 'menuitem');
    editorBtn.innerHTML = '<span>🛠</span><span>Editor de Fases</span>';

    const flowBtn = document.createElement('button');
    flowBtn.type = 'button';
    flowBtn.className = 'jts-admin-item';
    flowBtn.setAttribute('role', 'menuitem');
    flowBtn.innerHTML = '<span>◈</span><span>Fluxograma &amp; Mapa</span>';
    flowBtn.addEventListener('click', () => {
      this.setAdminOpen(false);
      this.cb.onOpenCampaignFlow?.();
    });

    const importBtn = document.createElement('button');
    importBtn.type = 'button';
    importBtn.className = 'jts-admin-item';
    importBtn.setAttribute('role', 'menuitem');
    importBtn.innerHTML = '<span>📂</span><span>Importar Fase (JSON)</span>';

    this.importInput = document.createElement('input');
    this.importInput.type = 'file';
    this.importInput.accept = '.json,application/json';
    this.importInput.className = 'hidden';
    this.importInput.style.display = 'none';

    importBtn.addEventListener('click', () => {
      this.setAdminOpen(false);
      this.importInput.value = '';
      this.importInput.click();
    });
    this.importInput.addEventListener('change', () => {
      const file = this.importInput.files?.[0];
      if (file) this.cb.onImportStageJson(file);
    });

    const sep = document.createElement('div');
    sep.className = 'jts-admin-sep';

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'jts-admin-item danger';
    clearBtn.setAttribute('role', 'menuitem');
    clearBtn.innerHTML = '<span>🗑</span><span>Limpar Fases Custom</span>';
    clearBtn.addEventListener('click', () => {
      this.setAdminOpen(false);
      this.cb.onClearCustomStages();
    });

    this.adminDrop.append(adminMeta, editorBtn, flowBtn, importBtn, this.importInput, sep, clearBtn);
    adminWrap.append(this.adminBtn, this.adminDrop);

    // High Crest + Open Mural Center + Lower Floating Menu
    const center = document.createElement('main');
    center.className = 'jts-center';

    const logoBlock = document.createElement('div');
    logoBlock.className = 'jts-logo-block';

    const h1 = document.createElement('h1');
    h1.className = 'jts-title font-title';
    h1.textContent = 'CRÔNICAS DE JUNO';

    const ornament = document.createElement('div');
    ornament.className = 'jts-ornament';
    ornament.setAttribute('aria-hidden', 'true');
    ornament.append(
      document.createElement('span'),
      document.createElement('i'),
      document.createElement('span')
    );

    const sub = document.createElement('p');
    sub.className = 'jts-subtitle font-title';
    sub.textContent = 'Arquipélago dos Ventos';

    logoBlock.append(h1, ornament, sub);

    const menuNav = document.createElement('nav');
    menuNav.className = 'jts-menu-nav';
    menuNav.setAttribute('aria-label', 'Menu Principal');

    const menuList = document.createElement('div');
    menuList.className = 'jts-menu-list';

    const defs: Array<{ id: MenuActionId; label: string }> = [
      { id: 'continue', label: 'Continuar' },
      { id: 'newgame', label: 'Novo Jogo' },
      { id: 'options', label: 'Opções' },
      { id: 'credits', label: 'Créditos' },
    ];

    for (const d of defs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'jts-menu-btn';
      btn.dataset.action = d.id;

      const inner = document.createElement('span');
      inner.className = 'jts-menu-inner';

      const cursor = document.createElement('span');
      cursor.className = 'jts-cursor';
      cursor.setAttribute('aria-hidden', 'true');
      cursor.textContent = '◈';

      const lbl = document.createElement('span');
      lbl.className = 'jts-menu-label';
      lbl.textContent = d.label;

      inner.append(cursor, lbl);
      btn.appendChild(inner);

      btn.addEventListener('mouseenter', () => {
        if (this.isActionDisabled(d.id)) return;
        this.setFocusedAction(d.id, false);
      });
      btn.addEventListener('focus', () => {
        if (this.isActionDisabled(d.id)) return;
        this.setFocusedAction(d.id, false);
      });
      btn.addEventListener('click', () => {
        if (this.isActionDisabled(d.id)) return;
        this.setFocusedAction(d.id, false);
        this.activateAction(d.id);
      });

      this.menuButtons.set(d.id, btn);
      menuList.appendChild(btn);
    }

    // Inline confirmation for New Game when save exists
    this.confirmBox = document.createElement('div');
    this.confirmBox.className = 'jts-confirm-box hidden';
    this.confirmBox.setAttribute('role', 'region');
    this.confirmBox.setAttribute('aria-label', 'Confirmar Novo Jogo');

    const confirmMsg = document.createElement('p');
    confirmMsg.className = 'jts-confirm-msg';
    confirmMsg.textContent = 'Há um progresso salvo. Iniciar um Novo Jogo apagará a campanha atual. Deseja continuar?';

    const confirmActions = document.createElement('div');
    confirmActions.className = 'jts-confirm-actions';

    this.cancelConfirmBtn = document.createElement('button');
    this.cancelConfirmBtn.type = 'button';
    this.cancelConfirmBtn.className = 'jts-inline-btn';
    this.cancelConfirmBtn.textContent = 'Cancelar';
    this.cancelConfirmBtn.addEventListener('click', () => this.closeNewGameConfirm());

    this.doConfirmBtn = document.createElement('button');
    this.doConfirmBtn.type = 'button';
    this.doConfirmBtn.className = 'jts-inline-btn danger';
    this.doConfirmBtn.textContent = 'Confirmar Novo Jogo';
    this.doConfirmBtn.addEventListener('click', () => {
      this.closeNewGameConfirm();
      this.cb.onNewGame();
    });

    confirmActions.append(this.cancelConfirmBtn, this.doConfirmBtn);
    this.confirmBox.append(confirmMsg, confirmActions);

    const installBtn = document.createElement('button');
    installBtn.id = 'installAppBtn';
    installBtn.type = 'button';
    installBtn.className = 'hidden';
    installBtn.hidden = true;
    installBtn.textContent = '📲 Instalar App';

    const orientHint = document.createElement('div');
    orientHint.className = 'jts-orient-hint';
    orientHint.setAttribute('role', 'note');
    orientHint.textContent = '↻ Melhor jogado com o celular deitado';

    const kbdTip = document.createElement('div');
    kbdTip.className = 'jts-kbd-tip';
    kbdTip.textContent = '↑ ↓ Navegar • Enter Confirmar';

    menuNav.append(menuList, this.confirmBox, installBtn, orientHint, kbdTip);
    center.append(logoBlock, menuNav);

    const fsBtn = document.createElement('button');
    fsBtn.type = 'button';
    fsBtn.className = 'jts-fs-btn';
    fsBtn.setAttribute('aria-label', 'Entrar em tela cheia');
    fsBtn.textContent = '⛶ Tela cheia';
    fsBtn.addEventListener('click', () => {
      void enterImmersiveLandscape();
    });

    const footerVer = document.createElement('div');
    footerVer.className = 'jts-footer-ver';
    footerVer.textContent = 'Crônicas de Juno • Edição HD-2D';

    const versionBadge = document.createElement('div');
    versionBadge.className = 'jts-version-badge';
    versionBadge.setAttribute('aria-label', `Versão ${APP_VERSION}`);
    versionBadge.textContent = APP_VERSION;

    this.optionsDialog = this.buildOptionsDialog();
    this.creditsDialog = this.buildCreditsDialog();

    root.append(bg, vignette, particles, fsBtn, adminWrap, center, versionBadge, footerVer, this.optionsDialog, this.creditsDialog);
    return root;
  }

  private buildOptionsDialog(): HTMLDialogElement {
    const dlg = document.createElement('dialog');
    dlg.className = 'jts-dialog';
    dlg.setAttribute('aria-labelledby', 'jtsOptionsTitle');

    const body = document.createElement('div');
    body.className = 'jts-dlg-body juno-scroll';

    const head = document.createElement('div');
    head.className = 'jts-dlg-head';
    const title = document.createElement('h1');
    title.id = 'jtsOptionsTitle';
    title.className = 'jts-dlg-title';
    title.textContent = 'Opções';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'jts-dlg-close';
    closeBtn.setAttribute('aria-label', 'Fechar opções');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => dlg.close());
    head.append(title, closeBtn);

    const list = document.createElement('div');
    list.className = 'jts-opt-list';

    const musicRow = document.createElement('div');
    musicRow.className = 'jts-opt-row';
    const musicInfo = document.createElement('div');
    musicInfo.className = 'jts-opt-info';
    musicInfo.innerHTML = '<strong>♫ Música</strong><span>Trilha orquestral por PeriTune (CC BY 4.0)</span>';
    const musicCtrl = document.createElement('div');
    musicCtrl.className = 'jts-opt-ctrl';
    const musicVolWrap = document.createElement('label');
    musicVolWrap.className = 'jts-opt-vol';
    this.optMusicRange = document.createElement('input');
    this.optMusicRange.type = 'range';
    this.optMusicRange.min = '0';
    this.optMusicRange.max = '100';
    this.optMusicRange.value = String(Math.round((this.audioOpts.musicVolume ?? 0.78) * 100));
    this.optMusicRange.setAttribute('aria-label', 'Volume da música');
    this.optMusicPct = document.createElement('span');
    this.optMusicPct.textContent = `${this.optMusicRange.value}%`;
    this.optMusicRange.addEventListener('input', () => {
      const pct = Number(this.optMusicRange.value);
      this.optMusicPct.textContent = `${pct}%`;
      this.audioOpts.musicVolume = pct / 100;
      this.cb.onMusicVolumeChange?.(pct / 100);
    });
    musicVolWrap.append(this.optMusicRange, this.optMusicPct);
    this.optMusicBtn = document.createElement('button');
    this.optMusicBtn.type = 'button';
    this.optMusicBtn.className = 'jts-dlg-btn';
    this.optMusicBtn.addEventListener('click', () => this.cb.onToggleMusic());
    musicCtrl.append(musicVolWrap, this.optMusicBtn);
    musicRow.append(musicInfo, musicCtrl);

    const sfxRow = document.createElement('div');
    sfxRow.className = 'jts-opt-row';
    const sfxInfo = document.createElement('div');
    sfxInfo.className = 'jts-opt-info';
    sfxInfo.innerHTML = '<strong>🔊 Efeitos Sonoros (SFX)</strong><span>Golpes, elevação, passos e UI tática</span>';
    const sfxCtrl = document.createElement('div');
    sfxCtrl.className = 'jts-opt-ctrl';
    const sfxVolWrap = document.createElement('label');
    sfxVolWrap.className = 'jts-opt-vol';
    this.optSfxRange = document.createElement('input');
    this.optSfxRange.type = 'range';
    this.optSfxRange.min = '0';
    this.optSfxRange.max = '100';
    this.optSfxRange.value = String(Math.round((this.audioOpts.sfxVolume ?? 0.85) * 100));
    this.optSfxRange.setAttribute('aria-label', 'Volume dos efeitos sonoros');
    this.optSfxPct = document.createElement('span');
    this.optSfxPct.textContent = `${this.optSfxRange.value}%`;
    this.optSfxRange.addEventListener('input', () => {
      const pct = Number(this.optSfxRange.value);
      this.optSfxPct.textContent = `${pct}%`;
      this.audioOpts.sfxVolume = pct / 100;
      this.cb.onSfxVolumeChange?.(pct / 100);
    });
    sfxVolWrap.append(this.optSfxRange, this.optSfxPct);
    this.optSfxBtn = document.createElement('button');
    this.optSfxBtn.type = 'button';
    this.optSfxBtn.className = 'jts-dlg-btn';
    this.optSfxBtn.addEventListener('click', () => this.cb.onToggleMute());
    sfxCtrl.append(sfxVolWrap, this.optSfxBtn);
    sfxRow.append(sfxInfo, sfxCtrl);

    const spdRow = document.createElement('div');
    spdRow.className = 'jts-opt-row';
    const spdInfo = document.createElement('div');
    spdInfo.className = 'jts-opt-info';
    spdInfo.innerHTML = '<strong>⚡ Velocidade de Batalha</strong><span>Ritmo das animações e turnos da IA</span>';
    this.optSpeedBtn = document.createElement('button');
    this.optSpeedBtn.type = 'button';
    this.optSpeedBtn.className = 'jts-dlg-btn';
    this.optSpeedBtn.addEventListener('click', () => this.cb.onToggleSpeed());
    spdRow.append(spdInfo, this.optSpeedBtn);

    const qualRow = document.createElement('div');
    qualRow.className = 'jts-opt-row';
    const qualInfo = document.createElement('div');
    qualInfo.className = 'jts-opt-info';
    qualInfo.innerHTML =
      '<strong>🖼 Qualidade de Imagem</strong><span>Auto (Alta no PC/S26), Alta ou 4G (econômica)</span>';
    const qualBtn = createQualityCycleButton('jts-dlg-btn');
    qualRow.append(qualInfo, qualBtn);

    const guideRow = document.createElement('div');
    guideRow.className = 'jts-opt-row';
    const guideInfo = document.createElement('div');
    guideInfo.className = 'jts-opt-info';
    guideInfo.innerHTML = '<strong>? Guia Tático & Atalhos</strong><span>Elevação, Ring-Out, Fúria e teclas de batalha</span>';
    const guideBtn = document.createElement('button');
    guideBtn.type = 'button';
    guideBtn.className = 'jts-dlg-btn';
    guideBtn.textContent = 'Abrir Guia';
    guideBtn.addEventListener('click', () => {
      dlg.close();
      this.cb.onOpenGuide();
    });
    guideRow.append(guideInfo, guideBtn);

    list.append(musicRow, sfxRow, spdRow, qualRow, guideRow);

    const foot = document.createElement('div');
    foot.className = 'jts-dlg-foot';
    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'jts-dlg-btn primary';
    okBtn.textContent = 'Fechar';
    okBtn.addEventListener('click', () => dlg.close());
    foot.appendChild(okBtn);

    body.append(head, list, foot);
    dlg.appendChild(body);
    enableDialogLightDismiss(dlg);
    return dlg;
  }

  private buildCreditsDialog(): HTMLDialogElement {
    const dlg = document.createElement('dialog');
    dlg.className = 'jts-dialog';
    dlg.setAttribute('aria-labelledby', 'jtsCreditsTitle');

    const body = document.createElement('div');
    body.className = 'jts-dlg-body juno-scroll';

    const head = document.createElement('div');
    head.className = 'jts-dlg-head';
    const title = document.createElement('h1');
    title.id = 'jtsCreditsTitle';
    title.className = 'jts-dlg-title';
    title.textContent = 'Créditos & Referências';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'jts-dlg-close';
    closeBtn.setAttribute('aria-label', 'Fechar créditos');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => dlg.close());
    head.append(title, closeBtn);

    const content = document.createElement('div');
    content.className = 'jts-credits-block';
    content.innerHTML = `
      <div class="jts-credits-card">
        <h2>Crônicas de Juno — Arquipélago dos Ventos</h2>
        <p>RPG Tático HD-2D isométrico construído em TypeScript puro, Canvas 2D artesanal e áudio Web Audio.</p>
      </div>
      <div class="jts-credits-card">
        <h2>Trilha Sonora</h2>
        <p><strong>PeriTune</strong> (<a href="https://peritune.com/" target="_blank" rel="noopener noreferrer" style="color:#fae3a2">peritune.com</a>) — faixas orquestrais sob licença gratuita CC BY 4.0 (capa, mapa, esgoto, Juno, vitória e derrota).</p>
      </div>
      <div class="jts-credits-card">
        <h2>Inspirações Táticas & Visuais</h2>
        <p><strong>Sword of Convallaria:</strong> estética diorama HD-2D, empurrão/Ring-Out, barris explosivos e HUD em vidro ardósia com filetes dourados.</p>
        <p style="margin-top:5px"><strong>Tactics Ogre: Reborn:</strong> apresentação épica de capa e fluxo clássico de campanha.</p>
        <p style="margin-top:5px"><strong>Ragnarok Tactics (PSP):</strong> linha do tempo de iniciativa, Fúria compartilhada, atributos e evolução de classes.</p>
        <p style="margin-top:5px"><strong>Dofus:</strong> economia granular de PA/PM, linha de visão, colisão e previews táticos precisos.</p>
      </div>
    `;

    const foot = document.createElement('div');
    foot.className = 'jts-dlg-foot';
    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'jts-dlg-btn primary';
    okBtn.textContent = 'Fechar';
    okBtn.addEventListener('click', () => dlg.close());
    foot.appendChild(okBtn);

    body.append(head, content, foot);
    dlg.appendChild(body);
    enableDialogLightDismiss(dlg);
    return dlg;
  }

  private setAdminOpen(open: boolean): void {
    this.adminOpen = open;
    this.adminDrop.classList.toggle('hidden', !open);
    this.adminBtn.classList.toggle('open', open);
    this.adminBtn.setAttribute('aria-expanded', String(open));
  }

  private isActionDisabled(id: MenuActionId): boolean {
    return id === 'continue' && !this.hasSave;
  }

  private getEnabledActions(): MenuActionId[] {
    return this.orderedActions.filter((id) => !this.isActionDisabled(id));
  }

  private setFocusedAction(id: MenuActionId, moveDomFocus: boolean): void {
    const idx = this.orderedActions.indexOf(id);
    if (idx < 0) return;
    this.focusedIdx = idx;
    this.orderedActions.forEach((act) => {
      const btn = this.menuButtons.get(act);
      if (!btn) return;
      btn.classList.toggle('focused', act === id);
    });
    if (moveDomFocus) {
      this.menuButtons.get(id)?.focus({ preventScroll: true });
    }
  }

  private openNewGameConfirm(): void {
    this.confirmOpen = true;
    this.confirmBox.classList.remove('hidden');
    this.cancelConfirmBtn.focus({ preventScroll: true });
  }

  private closeNewGameConfirm(): void {
    this.confirmOpen = false;
    this.confirmBox.classList.add('hidden');
    this.menuButtons.get('newgame')?.focus({ preventScroll: true });
  }

  private activateAction(id: MenuActionId): void {
    if (this.isActionDisabled(id)) return;
    switch (id) {
      case 'continue':
        this.cb.onContinue();
        break;
      case 'newgame':
        if (this.hasSave) {
          this.openNewGameConfirm();
        } else {
          this.cb.onNewGame();
        }
        break;
      case 'options':
        this.syncOptionsButtons();
        if (!this.optionsDialog.open) this.optionsDialog.showModal();
        break;
      case 'credits':
        if (!this.creditsDialog.open) this.creditsDialog.showModal();
        break;
    }
  }

  private syncOptionsButtons(): void {
    const musicOn = !this.audioOpts.musicMuted;
    const sfxOn = !this.audioOpts.muted;
    const fast = this.audioOpts.fastMode;

    this.optMusicBtn.textContent = musicOn ? '♫ Ligada' : '🔇 Desligada';
    this.optMusicBtn.classList.toggle('on', musicOn);
    this.optMusicBtn.setAttribute('aria-pressed', String(musicOn));

    this.optSfxBtn.textContent = sfxOn ? '🔊 Ligado' : '🔇 Mudo';
    this.optSfxBtn.classList.toggle('on', sfxOn);
    this.optSfxBtn.setAttribute('aria-pressed', String(sfxOn));

    this.optSpeedBtn.textContent = fast ? '2× Rápido' : '1× Normal';
    this.optSpeedBtn.classList.toggle('on', fast);
    this.optSpeedBtn.setAttribute('aria-pressed', String(fast));

    const mPct = Math.round((this.audioOpts.musicVolume ?? 0.78) * 100);
    if (this.optMusicRange) {
      this.optMusicRange.value = String(mPct);
      this.optMusicPct.textContent = `${mPct}%`;
    }
    const sPct = Math.round((this.audioOpts.sfxVolume ?? 0.85) * 100);
    if (this.optSfxRange) {
      this.optSfxRange.value = String(sPct);
      this.optSfxPct.textContent = `${sPct}%`;
    }
  }

  private bindListeners(bind: boolean): void {
    if (bind && !this.keyBound) {
      window.addEventListener('keydown', this.onWindowKeyDown, true);
      document.addEventListener('click', this.onDocumentClick);
      this.keyBound = true;
    } else if (!bind && this.keyBound) {
      window.removeEventListener('keydown', this.onWindowKeyDown, true);
      document.removeEventListener('click', this.onDocumentClick);
      this.keyBound = false;
    }
  }

  show(opts: TitleScreenShowOptions): void {
    this.hasSave = opts.hasSave;
    this.audioOpts = {
      muted: opts.muted,
      musicMuted: opts.musicMuted,
      fastMode: opts.fastMode,
      musicVolume: opts.musicVolume ?? this.audioOpts.musicVolume ?? 0.78,
      sfxVolume: opts.sfxVolume ?? this.audioOpts.sfxVolume ?? 0.85,
    };

    const contBtn = this.menuButtons.get('continue');
    if (contBtn) {
      contBtn.setAttribute('aria-disabled', String(!this.hasSave));
      contBtn.removeAttribute('title');
    }

    this.confirmOpen = false;
    this.confirmBox.classList.add('hidden');
    this.setAdminOpen(false);
    this.syncOptionsButtons();

    this.visible = true;
    this.overlay.classList.remove('hidden');
    this.bindListeners(true);

    const initialAction: MenuActionId = this.hasSave ? 'continue' : 'newgame';
    this.setFocusedAction(initialAction, false);
    requestAnimationFrame(() => {
      if (this.visible) {
        this.menuButtons.get(initialAction)?.focus({ preventScroll: true });
      }
    });
  }

  hide(): void {
    this.visible = false;
    this.confirmOpen = false;
    this.confirmBox.classList.add('hidden');
    this.setAdminOpen(false);
    if (this.optionsDialog.open) this.optionsDialog.close();
    if (this.creditsDialog.open) this.creditsDialog.close();
    this.overlay.classList.add('hidden');
    this.bindListeners(false);
  }

  updateOptionsState(opts: TitleScreenAudioOptions): void {
    this.audioOpts = {
      muted: opts.muted,
      musicMuted: opts.musicMuted,
      fastMode: opts.fastMode,
      musicVolume: opts.musicVolume ?? this.audioOpts.musicVolume ?? 0.78,
      sfxVolume: opts.sfxVolume ?? this.audioOpts.sfxVolume ?? 0.85,
    };
    this.syncOptionsButtons();
  }

  isVisible(): boolean {
    return this.visible;
  }
}
