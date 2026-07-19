import { Level } from '../types/game';

// Par times (seconds) per difficulty — the time budget for an *untimed* level.
// Timed levels use their own `timeLimit` as the budget instead (see below).
const PAR_TIME: Record<string, number> = {
  EASY: 25,
  MEDIUM: 45,
  HARD: 65,
};

// To earn 3 stars you must finish having used no more than this fraction of the
// time budget — i.e. with at least (1 - this) of the clock still to spare.
// Nailing it at the buzzer is a 2-star finish, not a 3-star one.
const THREE_STAR_TIME_USE = 0.75;

// Minimum possible move count for a level. Every playable (non-locked) segment
// must be traced twice, so the optimal route length is 2 × playable segments.
function optimalMovesFor(level: Level): number {
  const locked = new Set(level.lockedSegments ?? []);
  const playable = level.segments.filter((s) => !locked.has(s.id)).length;
  return playable * 2;
}

// The time budget a level is scored against: its own countdown if it has one,
// otherwise the difficulty par. This is what makes "1 second left" score badly
// on a timed level — it's measured against the actual clock, not a generic par.
function timeBudgetFor(level: Level): number {
  return level.timeLimit ?? PAR_TIME[level.difficulty] ?? 60;
}

// Unified star rating (0–3), shared by the in-game victory modal and the level
// grid, driven by two factors: route quality (moves vs the optimal route) and
// speed (time used vs the level's budget).
//   3★ = flawless route AND finished with time to spare (≤75% of the budget)
//   2★ = solid route (≤25% extra moves) AND finished within the budget
//   1★ = completed
//   0  = no recorded score
export function computeStars(
  moves: number,
  timeSeconds: number,
  level: Level
): number {
  if (moves <= 0) return 0;

  const efficiency = optimalMovesFor(level) / moves; // 1.0 = perfect, no wasted moves
  const budget = timeBudgetFor(level);
  const timeUsed = timeSeconds > 0 ? timeSeconds / budget : 1; // 1.0 = used the whole budget

  const flawlessRoute = efficiency >= 1;
  const solidRoute = efficiency >= 0.8;

  if (flawlessRoute && timeUsed <= THREE_STAR_TIME_USE) return 3;
  if (solidRoute && timeUsed <= 1) return 2;
  return 1;
}
