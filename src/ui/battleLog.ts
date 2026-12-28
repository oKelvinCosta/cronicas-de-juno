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
  private unreadCount = 0;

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
      if (this.open) {
        this.unreadCount = 0;
        this.syncToggleLabel();
        this.scrollToBottom();
      }
    };

    this.wrap.append(this.panel, this.toggleBtn);
    document.body.appendChild(this.wrap);
    this.render();
  }

  private syncToggleLabel(): void {
    if (this.unreadCount > 0 && !this.open) {
      const cap = this.unreadCount > 9 ? '9+' : String(this.unreadCount);
      this.toggleBtn.textContent = `📜 Log (${cap})`;
      this.toggleBtn.classList.add('has-unread');
    } else {
      this.toggleBtn.textContent = '📜 Log';
      this.toggleBtn.classList.remove('has-unread');
    }
  }

  setVisible(visible: boolean): void {
    this.wrap.classList.toggle('hidden', !visible);
    if (!visible) {
      this.open = false;
      this.panel.classList.add('hidden');
      this.syncToggleLabel();
    }
  }

  clear(): void {
    this.entries = [];
    this.unreadCount = 0;
    this.syncToggleLabel();
    this.render();
  }

  recordEvents(state: GameState, events: CombatEvent[]): void {
    const unitName = (id: string): string =>
      state.units.find((u) => u.id === id)?.name ?? id;

    let added = 0;
    for (const ev of events) {
      switch (ev.type) {
        case 'turn-start':
          this.push(`── Turno ${ev.turnNumber}: ${unitName(ev.unitId)} ──`, 'turn');
          added++;
          break;
        case 'damage': {
          const tName = unitName(ev.unitId);
          if (ev.tag?.includes('ERROU') || ev.tag?.includes('ESQUIVA')) {
            this.push(`${tName}: ${ev.tag}`, 'warn');
          } else {
            const tag = ev.tag ? ` (${ev.tag})` : '';
            this.push(`${tName} sofreu ${ev.amount} de dano${tag}`, 'dmg');
          }
          added++;
          break;
        }
        case 'self-damage':
          this.push(`${unitName(ev.unitId)} sacrificou ${ev.amount} HP`, 'dmg');
          added++;
          break;
        case 'heal':
          this.push(`${unitName(ev.unitId)} recuperou +${ev.amount} HP`, 'heal');
          added++;
          break;
        case 'shield':
          this.push(`${unitName(ev.unitId)} ganhou +${ev.amount} Escudo`, 'shield');
          added++;
          break;
        case 'swap':
          this.push(`⇄ TROCA: ${unitName(ev.unitId)} ⇄ ${unitName(ev.targetId)}`, 'swap');
          added++;
          break;
        case 'transform': {
          const formTxt =
            ev.form === 'wolf'
              ? '🐺 Lobo'
              : ev.form === 'bear'
              ? '🐻 Urso'
              : ev.form === 'draco'
              ? '🪽 Draco Voador'
              : '🌿 Humana';
          this.push(`${unitName(ev.unitId)} assumiu Forma ${formTxt}`, 'swap');
          added++;
          break;
        }
        case 'cast-start': {
          const tip = ev.splitDamage ? ' (dividir!)' : ev.blockedByObstacles ? ' (usar cobertura!)' : '';
          this.push(`⏳ ${unitName(ev.casterId)} conjurando ${ev.skillName}${tip}`, 'warn');
          added++;
          break;
        }
        case 'cast-detonate':
          this.push(`🌋 ${ev.skillName} detonou (${ev.targetCount} alvo${ev.targetCount === 1 ? '' : 's'})`, 'dmg');
          added++;
          break;
        case 'cast-cancel':
          this.push(`⚡ Conjuração de ${ev.skillName} (${unitName(ev.casterId)}) interrompida!`, 'shield');
          added++;
          break;
        case 'banner':
          if (ev.action === 'place') this.push(`⚑ ${ev.name} erguida!`, 'shield');
          else if (ev.action === 'buff') this.push(`⚑ ${ev.name}: ${ev.label ?? 'buff'}`, 'shield');
          else if (ev.action === 'hit') this.push(`⚑ ${ev.name} atingida (${ev.label ?? ''})`, 'warn');
          else if (ev.action === 'destroy') this.push(`⚑ ${ev.name} destruída!`, 'dmg');
          added++;
          break;
        case 'ringout':
          this.push(`💀 RING-OUT! ${unitName(ev.unitId)} caiu no abismo!`, 'warn');
          added++;
          break;
        case 'barrel-explode':
          this.push('💥 Barril explosivo detonado!', 'warn');
          added++;
          break;
        case 'combo':
          this.push(`⚡ ${ev.label}${ev.sub ? ` — ${ev.sub}` : ''}`, 'warn');
          added++;
          break;
        case 'end':
          this.push(ev.winner === 'hero' ? '🏆 Vitória!' : '☠ Derrota.', 'turn');
          added++;
          break;
      }
    }
    if (added > 0) {
      this.render();
      if (this.open) {
        this.scrollToBottom();
      } else {
        this.unreadCount += added;
        this.syncToggleLabel();
      }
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
