import './battleLog.css';
import type { CombatEvent, GameState } from '../core/types.ts';

type EntryTone = 'info' | 'dmg' | 'heal' | 'shield' | 'warn' | 'swap' | 'turn';

interface LogEntry {
  text: string;
  tone: EntryTone;
}

const MAX_ENTRIES = 25;

export class BattleLogUI {
  private wrap: HTMLDivElement;
  private toggleBtn: HTMLButtonElement;
  private panel: HTMLDivElement;
  private list: HTMLUListElement;
  private entries: LogEntry[] = [];
  private open = false;

  constructor() {
    this.wrap = document.createElement('div');
    this.wrap.className = 'jlog-wrap hidden';

    this.panel = document.createElement('div');
    this.panel.className = 'jlog-panel hidden';
    this.panel.setAttribute('aria-live', 'polite');

    const head = document.createElement('div');
    head.className = 'jlog-head';
    head.innerHTML = '<span>📜 Registro de Combate</span>';
    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'jlog-clear';
    clearBtn.textContent = 'Limpar';
    clearBtn.onclick = () => this.clear();
    head.appendChild(clearBtn);

    this.list = document.createElement('ul');
    this.list.className = 'jlog-list juno-scroll';
    this.panel.append(head, this.list);

    this.toggleBtn = document.createElement('button');
    this.toggleBtn.type = 'button';
    this.toggleBtn.className = 'jlog-toggle';
    this.toggleBtn.textContent = '📜 Log';
    this.toggleBtn.title = 'Abrir/fechar registro de combate';
    this.toggleBtn.onclick = () => {
      this.open = !this.open;
      this.panel.classList.toggle('hidden', !this.open);
      if (this.open) this.scrollToBottom();
    };

    this.wrap.append(this.panel, this.toggleBtn);
    document.body.appendChild(this.wrap);
    this.render();
  }

  setVisible(visible: boolean): void {
    this.wrap.classList.toggle('hidden', !visible);
    if (!visible) {
      this.open = false;
      this.panel.classList.add('hidden');
    }
  }

  clear(): void {
    this.entries = [];
    this.render();
  }

  recordEvents(state: GameState, events: CombatEvent[]): void {
    const unitName = (id: string): string =>
      state.units.find((u) => u.id === id)?.name ?? id;

    let added = false;
    for (const ev of events) {
      switch (ev.type) {
        case 'turn-start':
          this.push(`── Turno ${ev.turnNumber}: ${unitName(ev.unitId)} ──`, 'turn');
          added = true;
          break;
        case 'damage': {
          const tName = unitName(ev.unitId);
          if (ev.tag?.includes('ERROU') || ev.tag?.includes('ESQUIVA')) {
            this.push(`${tName}: ${ev.tag}`, 'warn');
          } else {
            const tag = ev.tag ? ` (${ev.tag})` : '';
            this.push(`${tName} sofreu ${ev.amount} de dano${tag}`, 'dmg');
          }
          added = true;
          break;
        }
        case 'self-damage':
          this.push(`${unitName(ev.unitId)} sacrificou ${ev.amount} HP`, 'dmg');
          added = true;
          break;
        case 'heal':
          this.push(`${unitName(ev.unitId)} recuperou +${ev.amount} HP`, 'heal');
          added = true;
          break;
        case 'shield':
          this.push(`${unitName(ev.unitId)} ganhou +${ev.amount} Escudo`, 'shield');
          added = true;
          break;
        case 'swap':
          this.push(`⇄ TROCA: ${unitName(ev.unitId)} ⇄ ${unitName(ev.targetId)}`, 'swap');
          added = true;
          break;
        case 'banner':
          if (ev.action === 'place') this.push(`⚑ ${ev.name} erguida!`, 'shield');
          else if (ev.action === 'buff') this.push(`⚑ ${ev.name}: ${ev.label ?? 'buff'}`, 'shield');
          else if (ev.action === 'hit') this.push(`⚑ ${ev.name} atingida (${ev.label ?? ''})`, 'warn');
          else if (ev.action === 'destroy') this.push(`⚑ ${ev.name} destruída!`, 'dmg');
          added = true;
          break;
        case 'ringout':
          this.push(`💀 RING-OUT! ${unitName(ev.unitId)} caiu no abismo!`, 'warn');
          added = true;
          break;
        case 'barrel-explode':
          this.push('💥 Barril explosivo detonado!', 'warn');
          added = true;
          break;
        case 'combo':
          this.push(`⚡ ${ev.label}${ev.sub ? ` — ${ev.sub}` : ''}`, 'warn');
          added = true;
          break;
        case 'end':
          this.push(ev.winner === 'hero' ? '🏆 Vitória!' : '☠ Derrota.', 'turn');
          added = true;
          break;
      }
    }
    if (added) {
      this.render();
      if (this.open) this.scrollToBottom();
    }
  }

  private push(text: string, tone: EntryTone): void {
    this.entries.push({ text, tone });
    if (this.entries.length > MAX_ENTRIES) {
      this.entries.splice(0, this.entries.length - MAX_ENTRIES);
    }
  }

  private render(): void {
    this.list.textContent = '';
    if (this.entries.length === 0) {
      const li = document.createElement('li');
      li.className = 'jlog-empty';
      li.textContent = 'Nenhum evento recente.';
      this.list.appendChild(li);
      return;
    }
    for (const e of this.entries) {
      const li = document.createElement('li');
      li.className = `jlog-entry ${e.tone}`;
      li.textContent = e.text;
      this.list.appendChild(li);
    }
  }

  private scrollToBottom(): void {
    this.list.scrollTop = this.list.scrollHeight;
  }
}
