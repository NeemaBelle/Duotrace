import nextLevelIconUrl from '../assets/nextlevel.svg';
import homeIconUrl from '../assets/Home_icon.svg';
import settingsIconUrl from '../assets/Settingsicon.svg';
import starActiveUrl from '../assets/Star_active.png';
import starInactiveUrl from '../assets/star_failed.svg';
import { useTranslation } from '../lib/i18n';

interface VictoryModalProps {
  moves: number;
  time: string;
  stars: number;
  hasNextLevel: boolean;
  onNextLevel: () => void;
  onHome: () => void;
  onSettings: () => void;
}

export function VictoryModal({ moves, time, stars, hasNextLevel, onNextLevel, onHome, onSettings }: VictoryModalProps) {
  const { t } = useTranslation();
  const stats = [
    { label: t('gameStats.moves'), value: moves.toString() },
    { label: t('gameStats.time'), value: time },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease-out]">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <section
        className="relative flex flex-col w-full max-w-[471px] items-center gap-8 p-8 sm:p-10 bg-[#0f1d34] rounded-3xl overflow-hidden border border-solid border-[#28334c] shadow-2xl animate-[modalSlideUp_0.3s_cubic-bezier(0.34,1.56,0.64,1)]"
        aria-labelledby="level-completed-title"
      >
        <header className="inline-flex flex-col items-center gap-8 flex-[0_0_auto]">
          <h1
            id="level-completed-title"
            className="relative w-fit font-bold text-white text-2xl sm:text-[32px] tracking-[-0.35px] leading-tight whitespace-nowrap"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            {t('victory.title')}
          </h1>
          <div className="flex items-center justify-center gap-3" aria-label={`Earned ${stars} of 3 stars`}>
            {[0, 1, 2].map((i) => (
              <img
                key={i}
                src={i < stars ? starActiveUrl : starInactiveUrl}
                alt={i < stars ? 'Earned star' : 'Unearned star'}
                className="w-16 h-16 sm:w-[70px] sm:h-[70px] drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
                style={{
                  animation: `${i < stars ? 'starPop' : 'starFadeIn'} 0.5s cubic-bezier(0.34,1.56,0.64,1) both`,
                  animationDelay: `${0.25 + i * 0.22}s`,
                }}
              />
            ))}
          </div>
        </header>

        <div className="flex flex-col items-start gap-6 relative self-stretch w-full flex-[0_0_auto]">
          <dl className="flex items-center justify-between px-6 sm:px-10 py-5 relative self-stretch w-full flex-[0_0_auto] bg-[#08101d] rounded-2xl overflow-hidden border border-solid border-[#252d3f]">
            <div className="flex flex-col items-center gap-3 relative">
              <dt className="font-medium text-white/50 text-sm tracking-[-0.15px] leading-[15.4px] whitespace-nowrap">
                {stats[0].label}
              </dt>
              <dd className="m-0 font-bold text-white text-2xl sm:text-[32px] tracking-[-0.35px] leading-[35.2px] whitespace-nowrap">
                {stats[0].value}
              </dd>
            </div>
            <div className="self-stretch w-px bg-[#252d3f]" aria-hidden="true" />
            <div className="inline-flex flex-col items-center gap-3 relative flex-[0_0_auto]">
              <dt className="font-medium text-white/50 text-sm tracking-[-0.15px] leading-[15.4px] whitespace-nowrap">
                {stats[1].label}
              </dt>
              <dd className="m-0 font-bold text-white text-2xl sm:text-[32px] tracking-[-0.35px] leading-[35.2px] whitespace-nowrap">
                {stats[1].value}
              </dd>
            </div>
          </dl>

          {hasNextLevel && (
            <button
              type="button"
              onClick={onNextLevel}
              className="flex items-center justify-center gap-3 px-8 py-5 relative self-stretch w-full flex-[0_0_auto] bg-cyan-400 rounded-[100px] overflow-hidden border-b-[6px] border-solid border-[#179db1] cursor-pointer hover:brightness-110 transition-all active:translate-y-px active:border-b-[2px]"
              aria-label="Go to next level"
            >
              <img src={nextLevelIconUrl} alt="" aria-hidden="true" className="w-6 h-6" />
              <span className="font-extrabold text-slate-900 text-xl sm:text-2xl tracking-[-0.26px] leading-[26.4px] whitespace-nowrap">
                {t('victory.nextLevel')}
              </span>
            </button>
          )}
        </div>

        <div className="flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={onHome}
            aria-label="Go to home"
            className="w-12 h-12 sm:w-[56px] sm:h-[56px] flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
          >
            <img src={homeIconUrl} alt="Home" className="w-full h-full" />
          </button>
          <button
            type="button"
            onClick={onSettings}
            aria-label="Settings"
            className="w-12 h-12 sm:w-[56px] sm:h-[56px] flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
          >
            <img src={settingsIconUrl} alt="Settings" className="w-full h-full" />
          </button>
        </div>
      </section>
    </div>
  );
}
