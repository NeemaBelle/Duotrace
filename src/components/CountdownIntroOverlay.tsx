import { useEffect, useState } from 'react';
import boltIconUrl from '../assets/solar_bolt-bold.svg';
import { useTranslation } from '../lib/i18n';

interface CountdownIntroOverlayProps {
  timeLimit: number;
  onDone: () => void;
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const s = (totalSeconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export function CountdownIntroOverlay({ timeLimit, onDone }: CountdownIntroOverlayProps) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hideTimer = setTimeout(() => setVisible(false), 1200);
    const doneTimer = setTimeout(onDone, 1800);
    return () => {
      clearTimeout(hideTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-labelledby="countdown-intro-title"
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <section
        className="relative flex flex-col w-full max-w-[471px] items-center gap-10 p-10 bg-[#0f1d34] rounded-3xl overflow-hidden border border-solid border-[#28334c] shadow-2xl animate-[modalSlideUp_0.3s_cubic-bezier(0.34,1.56,0.64,1)]"
      >
        <header className="flex-col gap-10 inline-flex items-center relative flex-[0_0_auto]">
          <h1
            id="countdown-intro-title"
            className="relative w-fit mt-[-1.00px] font-bold text-white text-[32px] tracking-[-0.35px] leading-[35.2px] whitespace-nowrap"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            {t('countdown.beatTheTime')}
          </h1>
        </header>
        <div
          className="justify-center gap-3 inline-flex items-center relative flex-[0_0_auto] animate-[countdownFlash_1s_ease-in-out_infinite]"
          aria-label={`Timer ${formatTime(timeLimit)}`}
        >
          <div className="relative w-11 h-11 aspect-[1] shrink-0" aria-hidden="true">
            <img
              src={boltIconUrl}
              alt=""
              className="absolute w-[83.33%] h-[91.67%] top-[8.33%] left-[16.67%]"
            />
          </div>
          <output
            className="relative w-fit mt-[-1.00px] font-bold text-cyan-400 text-5xl tracking-[-0.53px] leading-[52.8px] whitespace-nowrap"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            {formatTime(timeLimit)}
          </output>
        </div>
      </section>
    </div>
  );
}

export default CountdownIntroOverlay;
