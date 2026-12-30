import type { CombatEvent } from '../core/types.ts';
import type { TacticalEngine } from '../core/engine.ts';
import { persistSave } from '../core/progression.ts';
import { HERO_LORE, STAGE_NARRATIVES, type DialogueLine } from '../data/dialogue.ts';
import type { SoundEngine } from '../audio/sfx.ts';
import type { MusicEngine } from '../audio/music.ts';
import type { HD2DRenderer } from '../render/renderer.ts';
import type { GameHUD, HudState } from '../ui/hud.ts';
import type { CinematicUI } from '../ui/cutin.ts';

export interface BattleEventsContext {
  engine: TacticalEngine;
  renderer: HD2DRenderer;
  hud: GameHUD;
  cinematic: CinematicUI;
  sfx: SoundEngine;
  music: MusicEngine;
  ui: HudState;
  getStageIdx: () => number;
  getTotalStages: () => number;
  isCustomStageIdx: (idx: number) => boolean;
}

export function playBattleEventsAudio(ctx: BattleEventsContext, events: CombatEvent[]): void {
  const { engine, hud, cinematic, sfx, music } = ctx;
    for (const ev of events) {
      switch (ev.type) {
        case 'move': sfx.step(); break;
        case 'undo': sfx.undo(); break;
        case 'attack': {
          const sk = engine.getSkillDef(ev.skillId);
          if (sk?.id === 'tiro_pistol' || sk?.id === 'salva_canhao') sfx.pistolShot();
          else if (sk?.id === 'frasco_corrosivo' || sk?.id === 'elixir_vital') sfx.vialSplash();
          else if (sk?.id.includes('flecha') || sk?.id.includes('tiro') || sk?.id.includes('chuva')) sfx.arrow();
          else if (sk?.id === 'raio_borrasca' || sk?.id === 'relampago_nuvem' || sk?.id === 'relampago_cadeia') sfx.thunder();
          else if (sk?.id === 'rajada_real') { sfx.windGust(); sfx.bossRoar(); }
          else if (sk?.id === 'ataque_duplo') { sfx.slash(); setTimeout(() => sfx.slash(), 95); }
          else if (sk?.id === 'rugido_guardiao') { sfx.bossRoar(); sfx.shieldSlam(); }
          else if (sk?.id === 'invocar_draco_terra') { sfx.shieldSlam(); sfx.bossRoar(); }
          else if (sk?.id === 'sopro_celeste' || sk?.id === 'chama_altos_ceus') { sfx.fireCast(); sfx.windGust(); }
          else if (sk?.id === 'rasante_garras') { sfx.windGust(); sfx.slash(); }
          else if (sk?.id === 'muralha_escama' || sk?.id === 'escama_runica' || sk?.id === 'bastiao_obsidiana') { sfx.shield(); }
          else if (sk?.element === 'fire' && sk.kind === 'damage') sfx.fireCast();
          else if (sk?.element === 'light' && sk.kind === 'damage') sfx.solar();
          else if (sk?.id.includes('impacto') || sk?.id === 'investida_escudo' || sk?.id === 'esmagamento_sismico') sfx.shieldSlam();
          else if (sk?.element === 'wind' || sk?.element === 'storm') sfx.windGust();
          else if (sk?.kind === 'damage' || sk?.kind === 'dash') sfx.slash();
          break;
        }
        case 'damage':
          if (ev.tag?.includes('ESQUIVA')) sfx.dodge();
          else if (ev.tag?.includes('CRÍTICO') || ev.tag?.includes('COSTAS')) sfx.critical();
          break;
        case 'heal': sfx.heal(); break;
        case 'shield': sfx.shield(); break;
        case 'collision': sfx.collision(); break;
        case 'prop-destroy':
          if (ev.prop !== 'barrel-explosive') sfx.crateBreak();
          break;
        case 'barrel-explode': sfx.explosion(); break;
        case 'ringout':
          sfx.fall();
          music.duckFor(1.1, 0.35);
          break;
        case 'fury':
          if (ev.ready) {
            sfx.furyReady();
            hud.toast('☀ FÚRIA DE JUNO 100%! Aperte U para Suprema!', 2800);
          } else if (ev.amount > 0) {
            sfx.furyGain(ev.total);
          }
          break;
        case 'ultimate':
          sfx.ultimate();
          break;
        case 'xp':
          if (ev.leveledUp) sfx.levelUp();
          break;
        case 'transform':
          sfx.heal();
          hud.toast(
            ev.form === 'wolf'
              ? '🐺 Forma de Lobo ativada!'
              : ev.form === 'bear'
              ? '🐻 Forma de Urso ativada!'
              : ev.form === 'draco'
              ? '🪽 Forma de Draco Voador ativada! (Imune ao abismo)'
              : '🌿 Forma Humana restaurada!',
            1800
          );
          break;
        case 'combo':
          sfx.critical();
          hud.toast(`⚡ ${ev.label}${ev.sub ? ' — ' + ev.sub : ''}`, 2400);
          break;
        case 'cast-start':
          sfx.turnChime();
          hud.toast(
            ev.splitDamage
              ? `☄ ${ev.skillName}: agrupem-se na área dourada p/ DIVIDIR o dano!`
              : ev.blockedByObstacles
              ? `🛡 ${ev.skillName}: proteja-se atrás de um obstáculo!`
              : `🌋 ${ev.skillName}: saia da área vermelha antes do próximo turno!`,
            3200
          );
          break;
        case 'cast-detonate':
          sfx.explosion();
          sfx.thunder();
          break;
        case 'cast-cancel':
          sfx.undo();
          hud.toast(`✦ Conjuração de ${ev.skillName} interrompida!`, 2200);
          break;
        case 'passive-trigger':
          break;
        case 'death': {
          const dead = engine.state.units.find((u) => u.id === ev.unitId);
          if (dead?.isBoss) {
            cinematic.showBossKillBanner(dead.name, ev.ringout);
            music.duckFor(1.8, 0.25);
          }
          break;
        }
        case 'end':
          if (ev.winner === 'hero') {
            music.play('victory');
          } else {
            music.play('defeat');
          }
          break;
      }
    }
}

export function adaptDialogueLines(engine: TacticalEngine, lines: DialogueLine[]): DialogueLine[] {
    return lines.map((line) => {
      if (!line.heroId) return line;
      const cls = engine.getHeroClass(line.heroId);
      const lore = HERO_LORE[line.heroId];
      const speaker = lore?.canonicalName ?? cls.name;
      const role = cls.name;
      return { ...line, speaker, role, sprite: cls.portrait };
    });
}

export function playNarrativeLines(
  ctx: BattleEventsContext,
  rawLines: DialogueLine[],
  opts: { lastLabel?: string; duck?: number; onDone: () => void }
): void {
  const { engine, renderer, cinematic, sfx, music } = ctx;
  const lines = adaptDialogueLines(engine, rawLines);
    music.setDuck(opts.duck ?? 0.36, 0.35);
    cinematic.showDialogue(
      lines,
      () => {
        renderer.clearFocus(engine);
        renderer.clearEmotes();
        music.setDuck(1, 0.45);
        opts.onDone();
      },
      () => sfx.dialogueBlip(),
      {
        cinematic: true,
        lastLabel: opts.lastLabel ?? 'Iniciar',
        onLineStart: (line) => {
          if (line.music) music.play(line.music);
          if (typeof line.duck === 'number') music.setDuck(line.duck, 0.3);
          if (line.focus) renderer.focusOnTarget(engine, line.focus);
          if (line.emote && typeof line.focus === 'string') {
            renderer.setUnitEmote(line.focus, line.emote, 2.2);
          } else if (line.emote && line.heroId) {
            renderer.setUnitEmote(line.heroId, line.emote, 2.2);
          }
          if (line.shake) renderer.shake(8, 0.32);
          if (line.sfx === 'boom') sfx.explosion();
          else if (line.sfx === 'chime') sfx.turnChime();
          else if (line.sfx === 'critical') sfx.critical();
          else if (line.sfx === 'levelup') sfx.levelUp();
          else if (line.sfx === 'push') sfx.collision();
        },
      }
    );
}

export function handleBattleEndSequence(ctx: BattleEventsContext, events: CombatEvent[]): void {
  const { engine, renderer, hud, cinematic, sfx, music, ui } = ctx;
  const stageIdx = ctx.getStageIdx();
  const totalStages = ctx.getTotalStages();
  const isCustomIndex = ctx.isCustomStageIdx;
    if (events.some((e) => e.type === 'end')) {
      ui.busy = true;
      const killedBoss = events.some((e) => {
        if (e.type !== 'death') return false;
        return Boolean(engine.state.units.find((u) => u.id === e.unitId)?.isBoss);
      });
      const stId = engine.state.stage.id;
      const win = engine.state.winner === 'hero';
      const narrative = win ? STAGE_NARRATIVES[stId] : undefined;
      window.setTimeout(() => {
        cinematic.dismissAll();
        const showFinalModal = () => {
          renderer.clearFocus(engine);
          renderer.clearEmotes();
          music.setDuck(1, 0.45);
          hud.setDialogueHidden(false);
          hud.showEndModal(engine, stageIdx, totalStages, isCustomIndex(stageIdx));
        };
        const choiceDef = narrative?.choice;
        const saveKey = choiceDef?.saveKey ?? 'demoEnding';
        const alreadyChosen =
          saveKey === 'esgoto4'
            ? Boolean(engine.save.moralChoices?.esgoto4)
            : saveKey === 'esgoto6'
            ? Boolean(engine.save.moralChoices?.esgoto6)
            : false;
        const maybeChoice = () => {
          if (choiceDef && !alreadyChosen) {
            music.setDuck(0.42, 0.35);
            cinematic.showEndingChoice(
              choiceDef.prompt,
              choiceDef.options,
              (opt) => {
                sfx.levelUp();
                if (saveKey === 'esgoto4' && (opt.id === 'absorb' || opt.id === 'share')) {
                  engine.save.moralChoices = { ...(engine.save.moralChoices ?? {}), esgoto4: opt.id };
                } else if (saveKey === 'esgoto6' && (opt.id === 'leak' || opt.id === 'hold')) {
                  engine.save.moralChoices = { ...(engine.save.moralChoices ?? {}), esgoto6: opt.id };
                } else if (opt.id === 'pillars' || opt.id === 'chains') {
                  engine.save.demoEnding = opt.id;
                  const unlockedSet = new Set<'pillars' | 'chains'>(engine.save.unlockedEndings ?? []);
                  unlockedSet.add(opt.id);
                  engine.save.unlockedEndings = Array.from(unlockedSet);
                }
                persistSave(engine.save);
                const hasEpilogue = Boolean(opt.epilogueTitle && opt.epilogueText);
                playNarrativeLines(ctx, opt.lines, {
                  lastLabel: hasEpilogue ? 'Epílogo' : 'Continuar',
                  duck: 0.4,
                  onDone: () => {
                    if (hasEpilogue && opt.epilogueTitle && opt.epilogueText) {
                      cinematic.showEpilogue(
                        opt.eyebrow,
                        opt.epilogueTitle,
                        opt.epilogueText,
                        opt.accent,
                        showFinalModal
                      );
                    } else {
                      showFinalModal();
                    }
                  },
                });
              },
              {
                kicker: choiceDef.kicker,
                ctaLabel: choiceDef.ctaLabel,
                ariaLabel: saveKey === 'demoEnding' ? 'Escolha o destino de Skadiheim' : 'Escolha moral',
              }
            );
          } else {
            showFinalModal();
          }
        };
        const seenOutros = new Set(engine.save.seenOutros ?? []);
        const shouldPlayOutro = Boolean(
          narrative?.outro?.length &&
            ((Boolean(choiceDef) && (saveKey === 'demoEnding' || !alreadyChosen)) || !seenOutros.has(stId))
        );
        if (shouldPlayOutro && narrative?.outro) {
          seenOutros.add(stId);
          engine.save.seenOutros = Array.from(seenOutros);
          persistSave(engine.save);
          hud.setDialogueHidden(true);
          playNarrativeLines(ctx, narrative.outro, {
            lastLabel: choiceDef && !alreadyChosen ? 'Escolher' : 'Continuar',
            duck: 0.45,
            onDone: maybeChoice,
          });
        } else {
          maybeChoice();
        }
      }, killedBoss ? 1550 : 920);
    }
}
