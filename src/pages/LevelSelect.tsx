import homeIconUrl from '../assets/Home_icon.svg';
import lockIconUrl from '../assets/Lock.svg';
import starActiveUrl from '../assets/Star_active.png';
import starInactiveUrl from '../assets/star_failed.svg';
import { LEVELS } from '../data/levels';
import { Level } from '../types/game';
import { computeStars } from '../utils/scoring';
import { useTranslation } from '../lib/i18n';

interface LevelScore {
  moves: number;
  timeSeconds: number;
}

interface LevelSelectProps {
  onSelectLevel: (levelId: number) => void;
  completedLevels: number[];
  levelScores: Record<number, LevelScore>;
  onHome: () => void;
}

function starsForLevel(level: Level, score: LevelScore | undefined): number {
  if (!score) return 0;
  return computeStars(score.moves, score.timeSeconds, level);
}

// Renders a mini SVG snapshot of the level graph
function LevelSnapshot({ level, size = 110 }: { level: Level; size?: number }) {
  const pad = 16;
  const allX = level.nodes.map((n) => n.x);
  const allY = level.nodes.map((n) => n.y);
  const minX = Math.min(...allX);
  const maxX = Math.max(...allX);
  const minY = Math.min(...allY);
  const maxY = Math.max(...allY);
  const rangeX = maxX - minX || 1;
  const rangeY = maxY - minY || 1;
  const scale = Math.min((size - pad * 2) / rangeX, (size - pad * 2) / rangeY);
  const offsetX = (size - rangeX * scale) / 2;
  const offsetY = (size - rangeY * scale) / 2;

  const sx = (x: number) => offsetX + (x - minX) * scale;
  const sy = (y: number) => offsetY + (y - minY) * scale;

  const nodeMap: Record<string, { x: number; y: number }> = {};
  level.nodes.forEach((n) => { nodeMap[n.id] = n; });

  const teal = '#22D3EE';

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {level.segments.map((seg) => {
        const a = nodeMap[seg.from];
        const b = nodeMap[seg.to];
        if (!a || !b) return null;
        return (
          <line
            key={seg.id}
            x1={sx(a.x)}
            y1={sy(a.y)}
            x2={sx(b.x)}
            y2={sy(b.y)}
            stroke={teal}
            strokeWidth={2.5}
            strokeLinecap="round"
            opacity={0.65}
          />
        );
      })}
      {level.nodes.map((node) => {
        const cx = sx(node.x);
        const cy = sy(node.y);
        const half = 3.5;
        const r = 1.5;
        return (
          <rect
            key={node.id}
            x={cx - half}
            y={cy - half}
            width={half * 2}
            height={half * 2}
            rx={r}
            ry={r}
            fill={teal}
            opacity={0.9}
          />
        );
      })}
    </svg>
  );
}

function LevelCard({
  level,
  isUnlocked,
  isCompleted,
  isCurrent,
  score,
  onClick,
}: {
  level: Level;
  isUnlocked: boolean;
  isCompleted: boolean;
  isCurrent: boolean;
  score: LevelScore | undefined;
  onClick: () => void;
}) {
  const { t } = useTranslation();
  const stars = isCompleted ? starsForLevel(level, score) : 0;

  return (
    <button
      onClick={onClick}
      disabled={!isUnlocked}
      aria-label={`Level ${level.id}`}
      className={`
        relative flex flex-col items-center justify-between
        w-full aspect-square
        px-2 py-4 sm:px-3 sm:py-5 md:px-2 md:py-4 rounded-[16px] sm:rounded-[24px] overflow-hidden
        transition-all duration-200
        ${
          isCurrent
            ? 'border-b-[4px] lg:border-b-[6px] border-cyan-400'
            : isUnlocked
            ? 'border border-[#28334c] hover:border-[#3a4d6b]'
            : 'border border-[#1a2235]'
        }
        ${
          isUnlocked
            ? 'bg-[#0b1120] hover:bg-[#0d1526] cursor-pointer active:scale-[0.97]'
            : 'bg-[#0b1120] opacity-55 cursor-not-allowed'
        }
      `}
    >
      {/* Level label */}
      <span
        className="self-stretch text-center text-white/45 text-[10px] sm:text-[14px] md:text-[12px] lg:text-[18px] tracking-widest leading-snug select-none"
        style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 500 }}
      >
        {t('levelSelect.levelLabel')}&nbsp;{level.id}
      </span>

      {/* Graph snapshot or lock */}
      <div className="flex items-center justify-center flex-1 w-full">
        {isUnlocked ? (
          <div className="w-[80px] h-[80px] sm:w-[90px] sm:h-[90px] md:w-[90px] md:h-[90px] lg:w-[120px] lg:h-[120px]">
            <LevelSnapshot level={level} size={100} />
          </div>
        ) : (
          <img
            src={lockIconUrl}
            alt="Locked"
            className="w-6 h-6 sm:w-9 sm:h-9 md:w-7 md:h-7 opacity-40"
          />
        )}
      </div>

      {/* Stars footer */}
      {isCompleted && (
        <div className="flex items-center justify-center gap-[3px] sm:gap-[5px]" aria-label={`${stars} of 3 stars`}>
          {Array.from({ length: 3 }).map((_, i) => (
            <img
              key={i}
              src={i < stars ? starActiveUrl : starInactiveUrl}
              alt={i < stars ? 'active star' : 'inactive star'}
              className="w-[16px] h-[16px] sm:w-[20px] sm:h-[20px] md:w-[16px] md:h-[16px] lg:w-[32px] lg:h-[32px]"
            />
          ))}
        </div>
      )}
      {!isCompleted && isUnlocked && <div className="h-[22px]" />}

    </button>
  );
}

export function LevelSelect({ onSelectLevel, completedLevels, levelScores, onHome }: LevelSelectProps) {
  const { t } = useTranslation();
  const maxUnlocked = completedLevels.length > 0
    ? Math.max(...completedLevels) + 1
    : 1;

  return (
    <div className="flex flex-col items-center py-8 lg:py-14 px-5 lg:px-10 min-h-full">
      <div className="w-full max-w-5xl">

        {/* Page header */}
        <div className="flex items-center justify-between mb-8 lg:mb-10">
          <h1
            className="text-white font-bold text-[32px] lg:text-[44px] tracking-tight leading-tight"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            {t('levelSelect.title')}
          </h1>
          <button
            onClick={onHome}
            aria-label="Go to home"
            className="flex items-center justify-center w-11 h-11 rounded-full hover:bg-white/10 transition-colors active:scale-95"
          >
            <img src={homeIconUrl} alt="Home" className="w-[74px] h-[74px]" />
          </button>
        </div>

        {/* Level grid: 2 cols mobile, 3 md/tablet, 5 lg */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 md:gap-4">
          {LEVELS.map((level) => {
            const isUnlocked = level.id <= maxUnlocked;
            const isCompleted = completedLevels.includes(level.id);
            const isCurrent = isUnlocked && !isCompleted && level.id === maxUnlocked;
            return (
              <LevelCard
                key={level.id}
                level={level}
                isUnlocked={isUnlocked}
                isCompleted={isCompleted}
                isCurrent={isCurrent}
                score={levelScores[level.id]}
                onClick={() => isUnlocked && onSelectLevel(level.id)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
