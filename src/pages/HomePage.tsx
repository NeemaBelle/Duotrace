import bgDesktop from '../assets/Bg_image.png';
import bgMobile from '../assets/Bg_image_mobile.png';
import playIcon from '../assets/Play_svg.svg';
import settingIcon from '../assets/Setting_svg.svg';
import { useTranslation } from '../lib/i18n';

interface HomePageProps {
  onPlayGame: () => void;
  onSettings: () => void;
}

export function HomePage({ onPlayGame, onSettings }: HomePageProps) {
  const { t } = useTranslation();
  return (
    <div className="relative w-full" style={{ minHeight: '100dvh' }}>
      {/* Background images */}
      <img
        src={bgMobile}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center block md:hidden"
        aria-hidden="true"
      />
      <img
        src={bgDesktop}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center hidden md:block"
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,17,32,0.92) 0%, rgba(11,17,32,0.55) 45%, rgba(11,17,32,0.18) 100%)',
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center justify-between px-4"
        style={{ minHeight: '100dvh', paddingTop: 'clamp(32px, 8vh, 80px)', paddingBottom: 'clamp(32px, 8vh, 80px)' }}
      >
        {/* Logo */}
        <div className="flex items-center justify-center">
          <img
            src="/Frame_42.svg"
            alt="Duotrace"
            style={{ height: 'clamp(72px, 16vw, 126px)', width: 'auto' }}
          />
        </div>

        {/* Buttons */}
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onPlayGame}
            className="flex items-center justify-center gap-3 rounded-full text-slate-900 transition-opacity active:opacity-90"
            style={{
              height: 'clamp(50px, 9vw, 66px)',
              width: 'clamp(260px, 80vw, 362px)',
              paddingTop: 'clamp(12px, 2.5vw, 20px)',
              paddingBottom: 'clamp(12px, 2.5vw, 20px)',
              paddingLeft: 'clamp(32px, 8vw, 86px)',
              paddingRight: 'clamp(32px, 8vw, 86px)',
              background: '#f5a126',
              borderBottom: '5px solid #6f5022',
            }}
          >
            <img
              src={playIcon}
              alt=""
              style={{ height: 'clamp(18px, 4vw, 24px)', width: 'clamp(18px, 4vw, 24px)' }}
              aria-hidden="true"
            />
            <span
              className="font-extrabold tracking-tight leading-none"
              style={{ fontSize: 'clamp(16px, 4vw, 24px)', fontFamily: "'Nunito', sans-serif" }}
            >
              {t('home.playGame')}
            </span>
          </button>

          <button
            type="button"
            onClick={onSettings}
            className="flex items-center justify-center gap-3 rounded-full text-slate-900 transition-opacity active:opacity-90"
            style={{
              height: 'clamp(50px, 9vw, 66px)',
              width: 'clamp(260px, 80vw, 362px)',
              paddingTop: 'clamp(12px, 2.5vw, 20px)',
              paddingBottom: 'clamp(12px, 2.5vw, 20px)',
              paddingLeft: 'clamp(32px, 8vw, 86px)',
              paddingRight: 'clamp(32px, 8vw, 86px)',
              background: '#44ec9d',
              borderBottom: '5px solid #247b52',
            }}
          >
            <img
              src={settingIcon}
              alt=""
              style={{ height: 'clamp(18px, 4vw, 24px)', width: 'clamp(18px, 4vw, 24px)' }}
              aria-hidden="true"
            />
            <span
              className="font-extrabold tracking-tight leading-none"
              style={{ fontSize: 'clamp(16px, 4vw, 24px)', fontFamily: "'Nunito', sans-serif" }}
            >
              {t('home.settings')}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
