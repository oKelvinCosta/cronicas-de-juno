import type { GameState } from './types.ts';

export type BattleRank = 'S' | 'A' | 'B';

export interface RankResult {
  rank: BattleRank;
  score: number;
  label: string;
  highlights: string[];
}

interface BadgeCandidate {
  text: string;
  priority: number;
}

export function computeBattleRank(state: GameState): RankResult {
  const heroes = state.units.filter((u) => u.team === 'hero');
  const totalHeroes = Math.max(1, heroes.length);
  const survivingHeroes = heroes.filter((u) => u.alive && !u.falling).length;
  const fallenHeroes = totalHeroes - survivingHeroes;
  const turnLimit = Math.max(1, state.stage.turnLimit);
  const turnsSaved = turnLimit - state.turnNumber;

  let rawScore = 100;

  // Pace relative to stage turnLimit
  if (turnsSaved >= 0) {
    rawScore += Math.min(36, turnsSaved * 6);
  } else {
    rawScore += Math.max(-70, turnsSaved * 14);
  }

  // Hero survival bonus / penalty
  if (fallenHeroes === 0) {
    rawScore += 25;
  } else {
    rawScore -= fallenHeroes * 18;
  }

  // Tactical mastery bonuses
  rawScore += state.fallKills * 22;
  rawScore += state.barrelExplosions * 14;
  rawScore += state.backstabsCount * 10;
  rawScore += (state.castsCanceledCount ?? 0) * 18;
  rawScore += state.ultimatesUsed * 16;
  rawScore += Math.min(28, Math.floor(state.collisionDamageTotal / 14) * 7);

  if (state.winner === 'enemy') {
    const score = Math.max(0, Math.round(rawScore - 60));
    const defeatBadges = pickHighlights(state, survivingHeroes, totalHeroes, fallenHeroes, turnLimit, true);
    return {
      rank: 'B',
      score,
      label: 'Reagrupar e Avançar',
      highlights: defeatBadges,
    };
  }

  const score = Math.max(0, Math.round(rawScore));
  let rank: BattleRank;
  let label: string;

  if (score >= 165) {
    rank = 'S';
    label = score >= 200 ? 'Lenda de Juno' : 'Mestre de Juno';
  } else if (score >= 110) {
    rank = 'A';
    label = 'Estrategista Celeste';
  } else {
    rank = 'B';
    label = score >= 70 ? 'Vitória Honrosa' : 'Triunfo Resiliente';
  }

  const highlights = pickHighlights(state, survivingHeroes, totalHeroes, fallenHeroes, turnLimit, false);
  return { rank, score, label, highlights };
}

function pickHighlights(
  state: GameState,
  survivingHeroes: number,
  totalHeroes: number,
  fallenHeroes: number,
  turnLimit: number,
  isDefeat: boolean
): string[] {
  const candidates: BadgeCandidate[] = [];

  if (state.fallKills > 0) {
    candidates.push({
      text: state.fallKills > 1 ? `Ring-Out x${state.fallKills}` : 'Ring-Out',
      priority: 100 + state.fallKills * 5,
    });
  }

  if (!isDefeat && fallenHeroes === 0 && survivingHeroes > 0) {
    candidates.push({ text: 'Sem Baixas', priority: 95 });
  }

  if ((state.castsCanceledCount ?? 0) > 0) {
    candidates.push({
      text: state.castsCanceledCount > 1 ? `Interruptor x${state.castsCanceledCount}` : 'Interruptor!',
      priority: 92 + state.castsCanceledCount * 3,
    });
  }

  if (state.ultimatesUsed > 0) {
    candidates.push({
      text: state.ultimatesUsed > 1 ? `Fúria de Juno x${state.ultimatesUsed}` : 'Fúria de Juno',
      priority: 90 + state.ultimatesUsed * 3,
    });
  }

  if (state.barrelExplosions > 0) {
    candidates.push({
      text: state.barrelExplosions > 1 ? `Mestre dos Barris x${state.barrelExplosions}` : 'Mestre dos Barris',
      priority: 85 + state.barrelExplosions * 2,
    });
  }

  if (state.backstabsCount > 0) {
    candidates.push({
      text: state.backstabsCount > 1 ? `Emboscada x${state.backstabsCount}` : 'Ataque pelas Costas',
      priority: 80 + state.backstabsCount * 2,
    });
  }

  if (state.collisionDamageTotal >= 14) {
    candidates.push({
      text: `Impacto Bruto (${state.collisionDamageTotal})`,
      priority: 75,
    });
  }

  if (!isDefeat && state.turnNumber <= Math.ceil(turnLimit * 0.6)) {
    candidates.push({ text: 'Ritmo Relâmpago', priority: 72 });
  } else if (!isDefeat && state.turnNumber <= turnLimit) {
    candidates.push({ text: 'No Limite Certo', priority: 45 });
  }

  candidates.sort((a, b) => b.priority - a.priority);
  const picked = candidates.slice(0, 3).map((c) => c.text);

  if (picked.length < 2) {
    if (!picked.includes(`Turnos: ${state.turnNumber}/${turnLimit}`)) {
      picked.push(`Turnos: ${state.turnNumber}/${turnLimit}`);
    }
  }
  if (picked.length < 2) {
    picked.push(
      isDefeat
        ? 'Espírito Indomável'
        : `${survivingHeroes}/${totalHeroes} Heróis de Pé`
    );
  }

  return picked;
}
