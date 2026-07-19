import homeIconUrl from '../assets/Home_icon.svg';
import settingsIconUrl from '../assets/Settingsicon.svg';
import starInactiveUrl from '../assets/star_failed.svg';
import restartIconUrl from '../assets/restart.svg';
import { useTranslation } from '../lib/i18n';

interface LevelFailedModalProps {
  onRetry: () => void;
  onHome: () => void;
  onSettings: () => void;
}

export function LevelFailedModal({ onRetry, onHome, onSettings }: LevelFailedModalProps) {
  const { t } = useTranslation();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease-out]">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <section
        className="relative flex flex-col w-full max-w-[471px] items-center gap-8 p-8 sm:p-10 bg-[#0f1d34] rounded-3xl overflow-hidden border border-solid border-[#28334c] shadow-2xl animate-[modalSlideUp_0.3s_cubic-bezier(0.34,1.56,0.64,1)]"
        aria-labelledby="level-failed-title"
      >
        <header className="inline-flex flex-col items-center gap-8 flex-[0_0_auto]">
          <h1
            id="level-failed-title"
            className="relative w-fit font-bold text-white text-2xl sm:text-[32px] tracking-[-0.35px] leading-tight whitespace-nowrap"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            {t('levelFailed.title')}
          </h1>
          <div className="flex items-center justify-center gap-3" aria-label="No stars earned">
            {[0, 1, 2].map((i) => (
              <img
                key={i}
                src={starInactiveUrl}
                alt="Unearned star"
                className="w-16 h-16 sm:w-[70px] sm:h-[70px]"
                style={{
                  animation: 'starFadeIn 0.5s ease-out both',
                  animationDelay: `${0.25 + i * 0.22}s`,
                }}
              />
            ))}
          </div>
        </header>

        <div className="flex w-full flex-[0_0_auto] flex-col items-start gap-6 self-stretch">
          <button
            type="button"
            onClick={onRetry}
            className="flex items-center justify-center gap-4 px-8 py-5 relative self-stretch w-full flex-[0_0_auto] bg-cyan-400 rounded-[100px] overflow-hidden border-b-[6px] border-solid border-[#179db1] cursor-pointer hover:brightness-110 transition-all active:translate-y-px active:border-b-[2px]"
            aria-label="Restart level"
          >
            <img src={restartIconUrl} alt="" aria-hidden="true" className="w-6 h-6" />
            <span className="font-extrabold text-slate-900 text-xl sm:text-2xl tracking-[-0.26px] leading-[26.4px] whitespace-nowrap">
              {t('levelFailed.restartLevel')}
            </span>
          </button>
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
