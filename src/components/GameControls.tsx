import { Play } from 'lucide-react';
import pauseIcon from '../assets/Pause_icon.svg';
import resetIcon from '../assets/Reset_icon.svg';
import { useTranslation } from '../lib/i18n';

interface GameControlsProps {
  onReset: () => void;
  onHint: () => void;
  onTogglePause: () => void;
  hintsRemaining: number;
  canHint: boolean;
  isPaused: boolean;
  isActive: boolean;
}

export function GameControls({
  onReset,
  onHint,
  onTogglePause,
  hintsRemaining,
  canHint,
  isPaused,
  isActive,
}: GameControlsProps) {
  const { t } = useTranslation();
  return (
    <div
      className="flex h-[42px] items-center gap-2 relative w-full mt-6"
      role="group"
      aria-label="Action buttons"
    >
      <button
        type="button"
        onClick={onTogglePause}
        disabled={!isActive}
        aria-label={isPaused ? t('gameControls.resumeAria') : t('gameControls.pauseAria')}
        className="flex items-center justify-center gap-3 py-3 relative flex-1 bg-[#28334c] rounded-[100px] overflow-hidden border-b-[5px] border-[#344262] text-white text-xs font-bold tracking-[-0.15px] leading-[15.4px] whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#303f5a] transition-colors active:translate-y-px active:border-b-[2px]"
        style={{ fontFamily: 'Nunito, sans-serif' }}
      >
        {isPaused
          ? <Play className="w-[13px] h-[14px] fill-white shrink-0" />
          : <img className="w-[13px] h-[14px]" alt="" aria-hidden="true" src={pauseIcon} />}
        {isPaused ? t('gameControls.resume') : t('gameControls.pause')}
      </button>

      <button
        type="button"
        onClick={onReset}
        aria-label={t('gameControls.resetAria')}
        className="flex items-center justify-center gap-3 py-3 relative flex-1 bg-[#28334c] rounded-[100px] overflow-hidden border-b-[3px] border-[#344262] text-white text-xs font-bold tracking-[-0.15px] leading-[15.4px] whitespace-nowrap hover:bg-[#303f5a] transition-colors active:translate-y-px active:border-b-[1px]"
        style={{ fontFamily: 'Nunito, sans-serif' }}
      >
        <img className="w-[17.6px] h-4" alt="" aria-hidden="true" src={resetIcon} />
        {t('gameControls.reset')}
      </button>

      <button
        type="button"
        onClick={onHint}
        disabled={!canHint || hintsRemaining <= 0}
        aria-label={t('gameControls.hintAria', { count: hintsRemaining })}
        className="flex items-center justify-center gap-3 py-3 relative flex-1 bg-[#28334c] rounded-[100px] overflow-hidden border-b-[3px] border-[#344262] text-white text-xs font-bold tracking-[-0.15px] leading-[15.4px] whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#303f5a] transition-colors active:translate-y-px active:border-b-[1px]"
        style={{ fontFamily: 'Nunito, sans-serif' }}
      >
        {t('gameControls.hint')}
        <span
          aria-hidden="true"
          className="relative w-[18px] h-[18px] bg-white rounded-full overflow-hidden shrink-0"
        >
          <span
            className="absolute top-[calc(50%-7px)] left-[calc(50%-4px)] font-bold text-slate-900 text-sm tracking-[-0.15px] leading-[15.4px] whitespace-nowrap"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            {hintsRemaining}
          </span>
        </span>
      </button>
    </div>
  );
}
