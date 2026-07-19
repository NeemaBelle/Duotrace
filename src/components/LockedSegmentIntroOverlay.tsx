import { useEffect, useState } from 'react';
import lockedIndicatorUrl from '../assets/lockedindicator.svg';
import { useTranslation } from '../lib/i18n';

interface LockedSegmentIntroOverlayProps {
  onDone: () => void;
}

export function LockedSegmentIntroOverlay({ onDone }: LockedSegmentIntroOverlayProps) {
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
      aria-labelledby="locked-intro-title"
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <section className="relative flex flex-col w-full max-w-[471px] items-center gap-8 p-10 bg-[#0f1d34] rounded-3xl overflow-hidden border border-solid border-[#28334c] shadow-2xl animate-[modalSlideUp_0.3s_cubic-bezier(0.34,1.56,0.64,1)]">
        <header className="flex flex-col gap-3 items-center relative flex-[0_0_auto]">
          <h1
            id="locked-intro-title"
            className="relative w-fit font-bold text-white text-[32px] tracking-[-0.35px] leading-[35.2px] whitespace-nowrap"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            {t('lockedIntro.title')}
          </h1>
          <p
            className="relative w-fit font-medium text-white/60 text-base text-center leading-snug"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            {t('lockedIntro.description')}
          </p>
        </header>
        <img
          src={lockedIndicatorUrl}
          alt=""
          aria-hidden="true"
          className="w-full max-w-[395px] h-auto"
        />
      </section>
    </div>
  );
}

export default LockedSegmentIntroOverlay;
