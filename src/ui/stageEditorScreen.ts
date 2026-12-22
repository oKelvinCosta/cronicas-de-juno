import type { StageDef } from '../core/types.ts';
import type { StageEditorController } from '../editor/stageEditorShell.ts';
import { mountStageEditor } from '../editor/editor.ts';

export interface StageEditorScreenCallbacks {
  onBack: () => void;
  onStageSaved: (stage: StageDef, savedToDisk: boolean) => void;
  onStageDeleted: (stageId: string) => void;
  onOpenCampaignFlow: (stage: StageDef) => void;
  onTestStage: (stage: StageDef, withFury: boolean) => void;
}

const STYLE_ID = 'juno-stage-editor-overlay-css';
const OVERLAY_ID = 'stageEditorOverlay';

export class StageEditorScreenUI {
  private cb: StageEditorScreenCallbacks;
  private overlay: HTMLElement;
  private controller: StageEditorController | null = null;
  private mountingPromise: Promise<StageEditorController> | null = null;
  private visible = false;

  constructor(cb: StageEditorScreenCallbacks) {
    this.cb = cb;
    this.ensureStyles();
    this.overlay = this.buildOverlay();
    document.body.appendChild(this.overlay);
  }

  private ensureStyles(): void {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      #${OVERLAY_ID} {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100vh;
        height: 100dvh;
        height: var(--app-h, 100dvh);
        z-index: 66;
        overflow: hidden;
        background: #0b0f1b;
        pointer-events: auto;
        overscroll-behavior: none;
      }
      #${OVERLAY_ID}.hidden {
        display: none !important;
      }
    `;
    document.head.appendChild(style);
  }

  private buildOverlay(): HTMLElement {
    const existing = document.getElementById(OVERLAY_ID);
    if (existing) existing.remove();
    const el = document.createElement('div');
    el.id = OVERLAY_ID;
    el.className = 'hidden';
    return el;
  }

  async show(opts?: { stageId?: string; startBlank?: boolean }): Promise<void> {
    this.visible = true;
    this.overlay.classList.remove('hidden');

    if (!this.controller) {
      if (!this.mountingPromise) {
        this.mountingPromise = mountStageEditor({
          root: this.overlay,
          hostId: OVERLAY_ID,
          initialStageId: opts?.stageId,
          startBlank: opts?.startBlank,
          onBack: () => this.cb.onBack(),
          onStageSaved: (st, disk) => this.cb.onStageSaved(st, disk),
          onStageDeleted: (id) => this.cb.onStageDeleted(id),
          onOpenCampaignFlow: (st) => this.cb.onOpenCampaignFlow(st),
          onTestStage: (st, fury) => this.cb.onTestStage(st, fury),
        });
      }
      this.controller = await this.mountingPromise;
      this.mountingPromise = null;
      this.controller.setVisible(this.visible);
      return;
    }

    this.controller.setVisible(true);
    if (opts?.startBlank) {
      await this.controller.createBlankStageNow();
    } else if (opts?.stageId) {
      await this.controller.loadStageById(opts.stageId);
    } else {
      this.controller.resizeCanvas();
    }
  }

  hide(): void {
    this.visible = false;
    this.overlay.classList.add('hidden');
    this.controller?.setVisible(false);
  }

  isVisible(): boolean {
    return this.visible;
  }
}
