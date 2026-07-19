import { X, MousePointer, RotateCcw, Lightbulb, Trophy } from 'lucide-react';
import { useTranslation } from '../lib/i18n';

interface HowToPlayModalProps {
  onClose: () => void;
}

export function HowToPlayModal({ onClose }: HowToPlayModalProps) {
  const { t } = useTranslation();
  const steps = [
    {
      icon: MousePointer,
      title: t('howToPlay.step1Title'),
      desc: t('howToPlay.step1Desc'),
    },
    {
      icon: MousePointer,
      title: t('howToPlay.step2Title'),
      desc: t('howToPlay.step2Desc'),
    },
    {
      icon: RotateCcw,
      title: t('howToPlay.step3Title'),
      desc: t('howToPlay.step3Desc'),
    },
    {
      icon: Lightbulb,
      title: t('howToPlay.step4Title'),
      desc: t('howToPlay.step4Desc'),
    },
    {
      icon: Trophy,
      title: t('howToPlay.step5Title'),
      desc: t('howToPlay.step5Desc'),
    },
  ];
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative bg-[#0f1d33] border border-[#1e2f47] rounded-2xl p-8 w-full max-w-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/40 hover:text-white/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-white text-2xl font-bold mb-1">{t('howToPlay.title')}</h2>
        <p className="text-white/50 text-sm mb-6">
          {t('howToPlay.subtitle')}
        </p>

        <div className="space-y-4">
          {steps.map((step, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-xl bg-[#1e2d47] flex items-center justify-center shrink-0">
                <step.icon className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold mb-0.5">{step.title}</p>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-3 bg-cyan-400 rounded-full text-[#0b1628] text-sm font-extrabold hover:brightness-110 transition-all"
        >
          {t('howToPlay.gotIt')}
        </button>
      </div>
    </div>
  );
}
