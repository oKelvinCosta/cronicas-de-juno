import './cutin.css';
import type { SpriteId } from '../core/types.ts';
import { FACTION_META, type DialogueLine, type EndingOption } from '../data/dialogue.ts';
import { isTouchMode } from '../platform/device.ts';

export interface DialogueOptions {
  cinematic?: boolean;
  lastLabel?: string;
  onLineStart?: (line: DialogueLine, idx: number) => void;
}

const TYPE_INTERVAL_MS = 26;
const CHAPTER_DURATION_MS = 2600;
const TURN_DURATION_MS = 1000;
const CUTIN_DURATION_MS = 1250;
const BOSS_KILL_DURATION_MS = 1700;

function portraitUrl(sprite: SpriteId): string {
  return `./assets/portraits/${sprite}.webp`;
}

function sanitizeColor(color: string, fallback = '#fde047'): string {
  const trimmed = color.trim();
  if (/^#[0-9a-fA-F]{3,8}$/.test(trimmed)) return trimmed;
  if (/^(rgba?|hsla?)\(\s*[\d.,\s/%+-]+\)$/.test(trimmed)) return trimmed;
  return fallback;
}

interface HelpEntry {
  icon: string;
  title: string;
  desc: string;
}

const HELP_ENTRIES: HelpEntry[] = [
  {
    icon: '⛰',
    title: 'Elevação',
    desc: 'Atacar do alto concede +15% de dano por nível (até +30%). De baixo, o dano cai 10%.',
  },
  {
    icon: '⚔',
    title: 'Costas e Flanco',
    desc: 'Golpear pelas costas dá +30% de dano e mais Fúria; pelo flanco, +15% bônus.',
  },
  {
    icon: '💥',
    title: 'Barril Explosivo',
    desc: 'Detona em cruz causando 28 de dano, Queimadura (2 turnos), empurrão e reação em cadeia.',
  },
  {
    icon: '🌀',
    title: 'Ring-Out no Abismo',
    desc: 'Empurrar qualquer inimigo para fora da borda causa abate imediato — inclusive Bosses!',
  },
  {
    icon: '🔥',
    title: 'Fúria & Arte Suprema',
    desc: 'Combates e jogadas táticas enchem a Fúria. Em 100%, libere a Suprema sem gastar PA.',
  },
  {
    icon: '✦',
    title: 'Luz vs Voadores',
    desc: 'Habilidades de Luz causam dano bônus contra Harpias e quebram a resistência aérea.',
  },
];

const HOTKEYS: Array<{ key: string; label: string }> = [
  { key: 'A', label: 'Ações' },
  { key: '1–5', label: 'Skills' },
  { key: 'U', label: 'Suprema (100%)' },
  { key: 'T', label: 'Zona de ameaça' },
  { key: 'Z', label: 'Desfazer' },
  { key: 'Q / E', label: 'Girar câmera' },
  { key: 'R', label: 'Centralizar' },
  { key: 'F', label: 'Focar conjurador / ativo' },
  { key: 'Espaço / Enter', label: 'Passar turno / Avançar (segure Passar p/ girar)' },
  { key: 'H / ?', label: 'Guia Tático' },
  { key: 'Esc', label: 'Voltar / Fechar' },
];

const TOUCH_CONTROLS: Array<{ action: string; desc: string }> = [
  { action: 'Tocar numa casa', desc: 'pré-visualizar movimento/alvo; tocar de novo na mesma casa = confirmar.' },
  { action: 'Tocar no herói ativo', desc: 'abrir/fechar habilidades.' },
  { action: 'Arrastar com 1 dedo', desc: 'mover a câmera.' },
  { action: 'Pinça com 2 dedos', desc: 'zoom.' },
  { action: 'Toque longo numa unidade', desc: 'ver detalhes.' },
  { action: 'Botões na tela', desc: 'Ação, Suprema, Desfazer/Passar (segure Passar p/ girar), Girar câmera ⟲ ⟳, Centralizar, Menu (☰).' },
];

export class CinematicUI {
  private chapterEl: HTMLElement | null = null;
  private chapterTimer: number | null = null;

  private turnEl: HTMLElement | null = null;
  private turnTimer: number | null = null;

  private bossEl: HTMLElement | null = null;
  private bossTimer: number | null = null;

  private cutinEl: HTMLElement | null = null;
  private cutinTimer: number | null = null;
  private cutinResolve: (() => void) | null = null;

  private dialogueEl: HTMLElement | null = null;
  private typeTimer: number | null = null;
  private dialogueLines: DialogueLine[] = [];
  private dialogueIdx = 0;
  private dialogueChars = 0;
  private dialogueDoneCb: (() => void) | null = null;
  private dialogueBlipCb: (() => void) | undefined;
  private dialogueLineStartCb: ((line: DialogueLine, idx: number) => void) | undefined;
  private dialogueLastLabel = 'Iniciar';
  private dialogueTextEl: HTMLElement | null = null;
  private dialogueNextEl: HTMLElement | null = null;
  private dialogueFullText = '';

  private choiceEl: HTMLElement | null = null;
  private helpEl: HTMLElement | null = null;
  private keyListenerAttached = false;

  private readonly onKeyDown = (e: KeyboardEvent): void => {
    if (this.helpEl) {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        this.toggleHelpModal(false);
      }
      return;
    }
    if (this.dialogueEl) {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        this.advanceDialogue();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        this.finishDialogue();
      }
    }
  };

  constructor() {
    this.ensureStyles();
  }

  private ensureStyles(): void {
    // Styles are statically bundled via ./cutin.css.
  }

  private syncKeyListener(): void {
    const need = Boolean(this.dialogueEl || this.helpEl);
    if (need && !this.keyListenerAttached) {
      window.addEventListener('keydown', this.onKeyDown, true);
      this.keyListenerAttached = true;
    } else if (!need && this.keyListenerAttached) {
      window.removeEventListener('keydown', this.onKeyDown, true);
      this.keyListenerAttached = false;
    }
  }

  showChapterBanner(chapter: string, title: string, objective: string): void {
    this.ensureStyles();
    this.clearChapterBanner();

    const wrap = document.createElement('div');
    wrap.className = 'jc-chapter-wrap';
    wrap.setAttribute('role', 'status');

    const band = document.createElement('div');
    band.className = 'jc-chapter-band';

    const sheen = document.createElement('div');
    sheen.className = 'jc-chapter-sheen';
    band.appendChild(sheen);

    const eyebrow = document.createElement('div');
    eyebrow.className = 'jc-chapter-eyebrow';
    eyebrow.textContent = chapter;
    band.appendChild(eyebrow);

    const h = document.createElement('h2');
    h.className = 'jc-chapter-title';
    h.textContent = title;
    band.appendChild(h);

    const ornament = document.createElement('div');
    ornament.className = 'jc-chapter-ornament';
    ornament.append(
      document.createElement('span'),
      document.createElement('i'),
      document.createElement('span')
    );
    band.appendChild(ornament);

    const obj = document.createElement('div');
    obj.className = 'jc-chapter-obj';
    obj.textContent = objective;
    band.appendChild(obj);

    wrap.appendChild(band);
    wrap.addEventListener('click', () => this.clearChapterBanner());
    document.body.appendChild(wrap);

    this.chapterEl = wrap;
    this.chapterTimer = window.setTimeout(() => this.clearChapterBanner(), CHAPTER_DURATION_MS);
  }

  showTurnBanner(label: string, isEnemy: boolean): void {
    this.ensureStyles();
    this.clearTurnBanner();

    const wrap = document.createElement('div');
    wrap.className = 'jc-turn-wrap';
    wrap.setAttribute('aria-live', 'polite');

    const ribbon = document.createElement('div');
    ribbon.className = isEnemy ? 'jc-turn-ribbon enemy' : 'jc-turn-ribbon';

    const gemL = document.createElement('span');
    gemL.className = 'jc-turn-gem';
    const text = document.createElement('span');
    text.textContent = label;
    const gemR = document.createElement('span');
    gemR.className = 'jc-turn-gem';

    ribbon.append(gemL, text, gemR);
    wrap.appendChild(ribbon);
    document.body.appendChild(wrap);

    this.turnEl = wrap;
    this.turnTimer = window.setTimeout(() => this.clearTurnBanner(), TURN_DURATION_MS);
  }

  playSceneFade(): void {
    const fade = document.createElement('div');
    fade.className = 'jc-scene-fade';
    document.body.appendChild(fade);
    window.setTimeout(() => fade.remove(), 720);
  }

  showDialogue(
    lines: DialogueLine[],
    onDone: () => void,
    onBlip?: () => void,
    options?: DialogueOptions
  ): void {
    this.ensureStyles();
    this.clearDialogueOnly();

    if (lines.length === 0) {
      onDone();
      return;
    }

    this.dialogueLines = lines;
    this.dialogueIdx = 0;
    this.dialogueDoneCb = onDone;
    this.dialogueBlipCb = onBlip;
    this.dialogueLineStartCb = options?.onLineStart;
    this.dialogueLastLabel = options?.lastLabel ?? 'Iniciar';

    const scrim = document.createElement('div');
    scrim.className = options?.cinematic ? 'jc-dialogue-scrim cinematic' : 'jc-dialogue-scrim';
    scrim.addEventListener('click', (e) => {
      if (e.target === scrim) this.advanceDialogue();
    });
    document.body.appendChild(scrim);
    this.dialogueEl = scrim;
    this.syncKeyListener();

    this.renderDialogueLine();
  }

  private renderDialogueLine(): void {
    if (!this.dialogueEl) return;
    this.clearTypeTimer();

    const line = this.dialogueLines[this.dialogueIdx];
    if (!line) {
      this.finishDialogue();
      return;
    }

    this.dialogueLineStartCb?.(line, this.dialogueIdx);

    this.dialogueEl.textContent = '';

    const box = document.createElement('div');
    box.className = `jc-dialogue-box ${line.side === 'right' ? 'side-right' : 'side-left'}`;
    if (line.faction) box.dataset.faction = line.faction;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', line.speaker);

    const skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.className = 'jc-dialogue-skip';
    skipBtn.textContent = 'Pular';
    skipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.finishDialogue();
    });
    box.appendChild(skipBtn);

    const portrait = document.createElement('div');
    portrait.className = 'jc-dialogue-portrait';
    const img = document.createElement('img');
    img.src = portraitUrl(line.sprite);
    img.alt = line.speaker;
    img.draggable = false;
    portrait.appendChild(img);
    box.appendChild(portrait);

    const body = document.createElement('div');
    body.className = 'jc-dialogue-body';

    const head = document.createElement('div');
    head.className = 'jc-dialogue-head';
    const speaker = document.createElement('span');
    speaker.className = 'jc-dialogue-speaker';
    speaker.textContent = line.speaker;
    const role = document.createElement('span');
    role.className = 'jc-dialogue-role';
    role.textContent = line.role;
    head.append(speaker, role);
    if (line.faction) {
      const meta = FACTION_META[line.faction];
      const fBadge = document.createElement('span');
      fBadge.className = 'jc-dialogue-faction';
      fBadge.style.setProperty('--jc-faction', meta.color);
      fBadge.textContent = meta.label;
      head.appendChild(fBadge);
    }

    const textEl = document.createElement('p');
    textEl.className = 'jc-dialogue-text';
    textEl.textContent = '';

    const foot = document.createElement('div');
    foot.className = 'jc-dialogue-foot';
    const prog = document.createElement('span');
    prog.className = 'jc-dialogue-progress';
    prog.textContent = `${this.dialogueIdx + 1}/${this.dialogueLines.length}`;
    const next = document.createElement('span');
    next.className = 'jc-dialogue-next';
    const hint = document.createElement('span');
    hint.textContent =
      this.dialogueIdx < this.dialogueLines.length - 1 ? 'Avançar' : this.dialogueLastLabel;
    const gem = document.createElement('span');
    gem.className = 'jc-dialogue-next-gem';
    next.append(hint, gem);
    foot.append(prog, next);

    body.append(head, textEl, foot);
    box.appendChild(body);

    box.addEventListener('click', () => this.advanceDialogue());
    this.dialogueEl.appendChild(box);

    this.dialogueTextEl = textEl;
    this.dialogueNextEl = next;
    this.dialogueFullText = line.text;
    this.dialogueChars = 0;

    this.typeTimer = window.setInterval(() => {
      if (!this.dialogueTextEl) {
        this.clearTypeTimer();
        return;
      }
      this.dialogueChars++;
      const ch = this.dialogueFullText[this.dialogueChars - 1];
      this.dialogueTextEl.textContent = this.dialogueFullText.slice(0, this.dialogueChars);

      if (ch && ch.trim().length > 0 && this.dialogueChars % 3 === 1) {
        this.dialogueBlipCb?.();
      }

      if (this.dialogueChars >= this.dialogueFullText.length) {
        this.completeCurrentLine();
      }
    }, TYPE_INTERVAL_MS);
  }

  private completeCurrentLine(): void {
    this.clearTypeTimer();
    this.dialogueChars = this.dialogueFullText.length;
    if (this.dialogueTextEl) {
      this.dialogueTextEl.textContent = this.dialogueFullText;
    }
    this.dialogueNextEl?.classList.add('ready');
  }

  private advanceDialogue(): void {
    if (!this.dialogueEl) return;
    if (this.dialogueChars < this.dialogueFullText.length) {
      this.completeCurrentLine();
      return;
    }
    this.dialogueIdx++;
    if (this.dialogueIdx >= this.dialogueLines.length) {
      this.finishDialogue();
    } else {
      this.renderDialogueLine();
    }
  }

  private finishDialogue(): void {
    const cb = this.dialogueDoneCb;
    this.clearDialogueOnly();
    cb?.();
  }

  playUltimateCutIn(
    sprite: SpriteId,
    heroName: string,
    skillName: string,
    quote: string,
    accentColor: string
  ): Promise<void> {
    this.ensureStyles();
    this.clearCutIn();

    const safeAccent = sanitizeColor(accentColor);

    const root = document.createElement('div');
    root.className = 'jc-cutin-root';
    root.style.setProperty('--jc-accent', safeAccent);
    root.setAttribute('aria-live', 'assertive');

    const backdrop = document.createElement('div');
    backdrop.className = 'jc-cutin-backdrop';
    root.appendChild(backdrop);

    const flash = document.createElement('div');
    flash.className = 'jc-cutin-flash';
    root.appendChild(flash);

    const band = document.createElement('div');
    band.className = 'jc-cutin-band';

    const tint = document.createElement('div');
    tint.className = 'jc-cutin-tint';
    const lines = document.createElement('div');
    lines.className = 'jc-cutin-speedlines';
    const burst = document.createElement('div');
    burst.className = 'jc-cutin-burst';
    const sweep = document.createElement('div');
    sweep.className = 'jc-cutin-sweep';

    const content = document.createElement('div');
    content.className = 'jc-cutin-content';

    const shell = document.createElement('div');
    shell.className = 'jc-cutin-portrait-shell';
    const inner = document.createElement('div');
    inner.className = 'jc-cutin-portrait-inner';
    const img = document.createElement('img');
    img.src = portraitUrl(sprite);
    img.alt = heroName;
    img.draggable = false;
    inner.appendChild(img);
    shell.appendChild(inner);

    const textWrap = document.createElement('div');
    textWrap.className = 'jc-cutin-text';

    const eyebrow = document.createElement('div');
    eyebrow.className = 'jc-cutin-eyebrow';
    eyebrow.textContent = `Arte Suprema • ${heroName}`;

    const skillEl = document.createElement('h2');
    skillEl.className = 'jc-cutin-skill';
    skillEl.textContent = skillName;

    const quoteEl = document.createElement('p');
    quoteEl.className = 'jc-cutin-quote';
    quoteEl.textContent = `“${quote}”`;

    textWrap.append(eyebrow, skillEl, quoteEl);
    content.append(shell, textWrap);
    band.append(tint, lines, burst, content, sweep);
    root.appendChild(band);

    document.body.appendChild(root);
    this.cutinEl = root;

    return new Promise<void>((resolve) => {
      this.cutinResolve = resolve;
      this.cutinTimer = window.setTimeout(() => {
        this.clearCutIn();
      }, CUTIN_DURATION_MS);
    });
  }

  showBossKillBanner(bossName: string, ringout: boolean): void {
    this.ensureStyles();
    this.clearBossKillBanner();

    const wrap = document.createElement('div');
    wrap.className = 'jc-boss-wrap';
    wrap.setAttribute('aria-live', 'assertive');

    const banner = document.createElement('div');
    banner.className = ringout ? 'jc-boss-banner ringout' : 'jc-boss-banner';

    const kicker = document.createElement('div');
    kicker.className = 'jc-boss-kicker';
    kicker.textContent = ringout ? '✦ Golpe de Mestre ✦' : '✦ Vitória Decisiva ✦';

    const title = document.createElement('h2');
    title.className = 'jc-boss-title';
    title.textContent = ringout ? 'QUEDA REAL NO ABISMO!' : 'BOSS ABATIDO!';

    const sub = document.createElement('div');
    sub.className = 'jc-boss-name';
    sub.textContent = bossName;

    banner.append(kicker, title, sub);
    wrap.appendChild(banner);
    document.body.appendChild(wrap);

    this.bossEl = wrap;
    this.bossTimer = window.setTimeout(() => this.clearBossKillBanner(), BOSS_KILL_DURATION_MS);
  }

  toggleHelpModal(show?: boolean): void {
    this.ensureStyles();
    const shouldOpen = show ?? !this.helpEl;
    if (!shouldOpen) {
      this.clearHelpModal();
      return;
    }
    if (this.helpEl) return;

    const backdrop = document.createElement('div');
    backdrop.className = 'jc-help-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Guia Tático');
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) this.toggleHelpModal(false);
    });

    const card = document.createElement('div');
    card.className = 'jc-help-card';

    const head = document.createElement('div');
    head.className = 'jc-help-head';
    const title = document.createElement('h3');
    title.className = 'jc-help-title';
    title.textContent = 'Guia Tático — Crônicas de Juno';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'jc-help-close';
    closeBtn.setAttribute('aria-label', 'Fechar guia');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => this.toggleHelpModal(false));
    head.append(title, closeBtn);

    const grid = document.createElement('div');
    grid.className = 'jc-help-grid';
    for (const entry of HELP_ENTRIES) {
      const item = document.createElement('div');
      item.className = 'jc-help-item';
      const iHead = document.createElement('div');
      iHead.className = 'jc-help-item-head';
      const icon = document.createElement('span');
      icon.textContent = entry.icon;
      const label = document.createElement('span');
      label.textContent = entry.title;
      iHead.append(icon, label);
      const p = document.createElement('p');
      p.textContent = entry.desc;
      item.append(iHead, p);
      grid.appendChild(item);
    }

    const keysWrap = document.createElement('div');
    keysWrap.className = 'jc-help-keys-wrap';
    const keysTitle = document.createElement('div');
    keysTitle.className = 'jc-help-keys-title';
    keysTitle.textContent = 'Atalhos de Batalha';
    const keysList = document.createElement('div');
    keysList.className = 'jc-help-keys';
    for (const hk of HOTKEYS) {
      const wrapKey = document.createElement('span');
      wrapKey.className = 'jc-help-key';
      const kbd = document.createElement('kbd');
      kbd.textContent = hk.key;
      const label = document.createElement('span');
      label.textContent = hk.label;
      wrapKey.append(kbd, label);
      keysList.appendChild(wrapKey);
    }
    keysWrap.append(keysTitle, keysList);

    const foot = document.createElement('div');
    foot.className = 'jc-help-foot';
    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'jc-help-ok';
    okBtn.textContent = 'Entendi';
    okBtn.addEventListener('click', () => this.toggleHelpModal(false));
    foot.appendChild(okBtn);

    if (isTouchMode()) {
      const touchWrap = document.createElement('div');
      touchWrap.className = 'jc-help-touch-wrap';
      const touchTitle = document.createElement('div');
      touchTitle.className = 'jc-help-touch-title';
      touchTitle.textContent = 'Controles de Toque';
      const touchList = document.createElement('ul');
      touchList.className = 'jc-help-touch-list';
      for (const tc of TOUCH_CONTROLS) {
        const li = document.createElement('li');
        const strong = document.createElement('strong');
        strong.textContent = tc.action;
        li.append(strong, document.createTextNode(` = ${tc.desc}`));
        touchList.appendChild(li);
      }
      touchWrap.append(touchTitle, touchList);

      const kbdDetails = document.createElement('details');
      kbdDetails.className = 'jc-help-kbd-details';
      const summary = document.createElement('summary');
      summary.textContent = 'Atalhos de teclado (opcional)';
      kbdDetails.append(summary, keysWrap);

      card.append(head, touchWrap, grid, kbdDetails, foot);
    } else {
      card.append(head, grid, keysWrap, foot);
    }
    backdrop.appendChild(card);
    document.body.appendChild(backdrop);

    this.helpEl = backdrop;
    this.syncKeyListener();
  }

  showEndingChoice(
    prompt: string,
    options: [EndingOption, EndingOption],
    onChoose: (opt: EndingOption) => void,
    meta?: { kicker?: string; ctaLabel?: string; ariaLabel?: string }
  ): void {
    this.clearChoiceModal();
    const backdrop = document.createElement('div');
    backdrop.className = 'jc-choice-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', meta?.ariaLabel ?? 'Escolha o destino');

    const panel = document.createElement('div');
    panel.className = 'jc-choice-panel';

    const kicker = document.createElement('div');
    kicker.className = 'jc-choice-kicker';
    kicker.textContent = meta?.kicker ?? '✦ Decisão Final — Ecos de Ymir ✦';

    const promptEl = document.createElement('h2');
    promptEl.className = 'jc-choice-prompt';
    promptEl.textContent = prompt;

    const grid = document.createElement('div');
    grid.className = 'jc-choice-grid';

    for (const opt of options) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'jc-choice-card';
      card.style.setProperty('--jc-opt-accent', sanitizeColor(opt.accent));

      const ey = document.createElement('span');
      ey.className = 'jc-choice-eyebrow';
      ey.textContent = opt.eyebrow;

      const ti = document.createElement('span');
      ti.className = 'jc-choice-title';
      ti.textContent = opt.title;

      const su = document.createElement('p');
      su.className = 'jc-choice-summary';
      su.textContent = opt.summary;

      card.append(ey, ti, su);

      if (opt.effectHint) {
        const eff = document.createElement('span');
        eff.className = 'jc-choice-eyebrow';
        eff.style.opacity = '0.92';
        eff.textContent = opt.effectHint;
        card.appendChild(eff);
      }

      const cta = document.createElement('span');
      cta.className = 'jc-choice-cta';
      cta.textContent = meta?.ctaLabel ?? 'Selar destino →';

      card.appendChild(cta);
      card.addEventListener('click', () => {
        this.clearChoiceModal();
        onChoose(opt);
      });
      grid.appendChild(card);
    }

    panel.append(kicker, promptEl, grid);
    backdrop.appendChild(panel);
    document.body.appendChild(backdrop);
    this.choiceEl = backdrop;
    this.syncKeyListener();
  }

  showEpilogue(
    eyebrow: string,
    title: string,
    text: string,
    accent: string,
    onDone: () => void
  ): void {
    this.clearChoiceModal();
    const backdrop = document.createElement('div');
    backdrop.className = 'jc-choice-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', title);

    const card = document.createElement('div');
    card.className = 'jc-epilogue-card';
    card.style.setProperty('--jc-epi-accent', sanitizeColor(accent));

    const ey = document.createElement('div');
    ey.className = 'jc-choice-kicker';
    ey.textContent = eyebrow;

    const h = document.createElement('h2');
    h.className = 'jc-epilogue-title';
    h.textContent = title;

    const p = document.createElement('p');
    p.className = 'jc-epilogue-text';
    p.textContent = text;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'jc-epilogue-btn';
    btn.textContent = 'Concluir Demo';
    btn.addEventListener('click', () => {
      this.clearChoiceModal();
      onDone();
    });

    card.append(ey, h, p, btn);
    backdrop.appendChild(card);
    document.body.appendChild(backdrop);
    this.choiceEl = backdrop;
    this.syncKeyListener();
  }

  isBlocking(): boolean {
    return Boolean(this.dialogueEl || this.choiceEl || this.helpEl);
  }

  dismissAll(): void {
    this.clearChapterBanner();
    this.clearTurnBanner();
    this.clearBossKillBanner();
    this.clearCutIn();
    this.clearDialogueOnly();
    this.clearChoiceModal();
    this.clearHelpModal();
  }

  private clearTypeTimer(): void {
    if (this.typeTimer !== null) {
      window.clearInterval(this.typeTimer);
      this.typeTimer = null;
    }
  }

  private clearChapterBanner(): void {
    if (this.chapterTimer !== null) {
      window.clearTimeout(this.chapterTimer);
      this.chapterTimer = null;
    }
    this.chapterEl?.remove();
    this.chapterEl = null;
  }

  private clearTurnBanner(): void {
    if (this.turnTimer !== null) {
      window.clearTimeout(this.turnTimer);
      this.turnTimer = null;
    }
    this.turnEl?.remove();
    this.turnEl = null;
  }

  private clearBossKillBanner(): void {
    if (this.bossTimer !== null) {
      window.clearTimeout(this.bossTimer);
      this.bossTimer = null;
    }
    this.bossEl?.remove();
    this.bossEl = null;
  }

  private clearCutIn(): void {
    if (this.cutinTimer !== null) {
      window.clearTimeout(this.cutinTimer);
      this.cutinTimer = null;
    }
    this.cutinEl?.remove();
    this.cutinEl = null;
    if (this.cutinResolve) {
      const done = this.cutinResolve;
      this.cutinResolve = null;
      done();
    }
  }

  private clearDialogueOnly(): void {
    this.clearTypeTimer();
    this.dialogueEl?.remove();
    this.dialogueEl = null;
    this.dialogueLines = [];
    this.dialogueIdx = 0;
    this.dialogueChars = 0;
    this.dialogueDoneCb = null;
    this.dialogueBlipCb = undefined;
    this.dialogueLineStartCb = undefined;
    this.dialogueTextEl = null;
    this.dialogueNextEl = null;
    this.dialogueFullText = '';
    this.syncKeyListener();
  }

  private clearChoiceModal(): void {
    this.choiceEl?.remove();
    this.choiceEl = null;
    this.syncKeyListener();
  }

  private clearHelpModal(): void {
    this.helpEl?.remove();
    this.helpEl = null;
    this.syncKeyListener();
  }
}
