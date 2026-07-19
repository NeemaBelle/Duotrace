import { useState } from 'react';
import nextLevelIconUrl from '../assets/nextlevel.svg';
import checkIconUrl from '../assets/check.svg';
import { useTranslation } from '../lib/i18n';

interface RulesModalProps {
  onStart: () => void;
}

export function RulesModal({ onStart }: RulesModalProps) {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const slides = [
    {
      title: t('rules.slide1Title'),
      body: t('rules.slide1Body'),
      button: t('rules.next'),
      icon: null as string | null,
    },
    {
      title: t('rules.slide2Title'),
      body: t('rules.slide2Body'),
      button: t('rules.startGame'),
      icon: nextLevelIconUrl,
    },
  ];
  const slide = slides[step];

  const handleButton = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else {
      onStart();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative w-full max-w-[480px] rounded-2xl p-6 flex flex-col gap-6 bg-[#0f1e35]">
        <h2 className="text-white font-extrabold text-[28px] leading-tight" style={{ fontFamily: 'Nunito, sans-serif' }}>
          {t('rules.title')}
        </h2>

        <div className="flex flex-row gap-3 items-start">
          <img src={checkIconUrl} alt="" className="w-6 h-6 shrink-0 mt-0.5" />
          <div className="flex flex-col gap-2">
            <p className="text-white font-bold text-[18px] leading-snug" style={{ fontFamily: 'Nunito, sans-serif' }}>
              {slide.title}
            </p>
            <p className="text-[#8fa8c8] text-[15px] leading-relaxed" style={{ fontFamily: 'Nunito, sans-serif' }}>
              {slide.body}
            </p>
          </div>
        </div>

        <button
          onClick={handleButton}
          className="w-full rounded-full py-4 flex items-center justify-center gap-3 font-extrabold text-[18px] text-[#0f1e35] transition-transform active:scale-95"
          style={{
            background: '#22D3EE',
            boxShadow: '0 4px 0 #179DB1',
            fontFamily: 'Nunito, sans-serif',
          }}
        >
          {slide.icon && <img src={slide.icon} alt="" className="w-5 h-5" />}
          {slide.button}
        </button>
      </div>
    </div>
  );
}