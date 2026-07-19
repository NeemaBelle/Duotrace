import boltIconUrl from '../assets/solar_bolt-bold.svg';
import { useTranslation } from '../lib/i18n';

interface GameStatsProps {
  moves: number;
  time: string;
  tracedCount: number;
  totalSegments: number;
  countdown?: number | null;
}

export function GameStats({ moves, time, tracedCount, totalSegments, countdown }: GameStatsProps) {
  const { t } = useTranslation();
  const hasCountdown = countdown != null;

  const timeDisplay = hasCountdown
    ? `${Math.floor(countdown! / 60)}:${(countdown! % 60).toString().padStart(2, '0')}`
    : time;

  const stats = [
    { key: 'TIME', label: t('gameStats.time'), value: timeDisplay, isCountdown: hasCountdown },
    { key: 'MOVES', label: t('gameStats.moves'), value: moves.toString(), isCountdown: false },
    { key: 'SEGMENT', label: t('gameStats.segment'), value: `${tracedCount}/${totalSegments}`, isCountdown: false },
  ];

  return (
    <div
      className="flex items-start justify-between relative self-stretch w-full flex-[0_0_auto]"
      role="group"
      aria-label="Game stats"
    >
      {stats.map((stat) => (
        <div
          key={stat.key}
          className="inline-flex flex-col items-center gap-3 relative flex-[0_0_auto]"
        >
          <span
            style={{ fontFamily: 'Nunito, sans-serif', gap: '4px' }}
            className="relative w-fit font-medium text-white/50 text-sm tracking-[-0.15px] leading-[15.4px] whitespace-nowrap flex items-center"
          >
            {stat.label}
            {stat.key === 'TIME' && stat.isCountdown && (
              <img src={boltIconUrl} alt="" style={{ width: 18, height: 18 }} />
            )}
          </span>
          <span
            style={{
              fontFamily: 'Nunito, sans-serif',
              color: stat.isCountdown ? '#22D3EE' : undefined,
            }}
            className="relative w-fit font-bold text-white text-[32px] tracking-[-0.35px] leading-[35.2px] whitespace-nowrap"
          >
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  );
}
