import { useState, useEffect } from 'react';
import exitIconUrl from '../assets/exit.svg';
import soundOnIconUrl from '../assets/sound on.svg';
import soundOffIconUrl from '../assets/sound off.svg';
import englishIconUrl from '../assets/English.svg';
import espanolIconUrl from '../assets/Español.svg';
import deutschIconUrl from '../assets/Deutsch.svg';
import francaisIconUrl from '../assets/Français.svg';
import russkiyIconUrl from '../assets/Русский.svg';
import italianoIconUrl from '../assets/Italiano.svg';
import portuguesIconUrl from '../assets/Português.svg';
import turkceIconUrl from '../assets/Türkçe.svg';
import { audioManager } from '../lib/audio';
import { useTranslation, LanguageCode } from '../lib/i18n';

interface SettingsModalProps {
  onClose: () => void;
  onPrivacyPolicy: () => void;
  onTermsOfUse: () => void;
}

const LANGUAGES: { id: LanguageCode; label: string; icon: string }[] = [
  { id: 'en', label: 'English', icon: englishIconUrl },
  { id: 'es', label: 'Español', icon: espanolIconUrl },
  { id: 'de', label: 'Deutsch', icon: deutschIconUrl },
  { id: 'fr', label: 'Français', icon: francaisIconUrl },
  { id: 'ru', label: 'Русский', icon: russkiyIconUrl },
  { id: 'it', label: 'Italiano', icon: italianoIconUrl },
  { id: 'pt', label: 'Português', icon: portuguesIconUrl },
  { id: 'tr', label: 'Türkçe', icon: turkceIconUrl },
];

export function SettingsModal({ onClose, onPrivacyPolicy, onTermsOfUse }: SettingsModalProps) {
  const { language, setLanguage, t } = useTranslation();
  const [soundMuted, setSoundMuted] = useState(audioManager.isSoundMuted());
  const [musicMuted, setMusicMuted] = useState(audioManager.isMusicMuted());

  useEffect(() => {
    const unsub = audioManager.subscribe(({ soundMuted: s, musicMuted: m }) => {
      setSoundMuted(s);
      setMusicMuted(m);
    });
    return unsub;
  }, []);

  const selectLanguage = (id: LanguageCode) => {
    setLanguage(id);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease-out]"
      onClick={onClose}
      role="dialog"
      aria-labelledby="settings-title"
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <section
        className="relative flex flex-col w-full max-w-[471px] gap-6 p-6 sm:p-8 bg-[#0f1d34] rounded-3xl overflow-hidden border border-solid border-[#28334c] shadow-2xl animate-[modalSlideUp_0.3s_cubic-bezier(0.34,1.56,0.64,1)] max-h-[90dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2
            id="settings-title"
            className="font-bold text-white text-2xl sm:text-[32px] tracking-[-0.35px] leading-tight"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            {t('settings.title')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 hover:brightness-110 transition-all active:scale-95 shrink-0"
          >
            <img src={exitIconUrl} alt="" className="w-full h-full" />
          </button>
        </div>

        {/* Language selection */}
        <div className="flex flex-col gap-3">
          <p
            className="text-white/50 text-sm font-semibold tracking-wide uppercase"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            {t('settings.selectLanguage')}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {LANGUAGES.map((lang) => {
              const selected = lang.id === language;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => selectLanguage(lang.id)}
                  className={`flex flex-col items-center justify-center gap-1.5 px-3 py-3 rounded-2xl bg-[#28334c] transition-all active:scale-95 ${
                    selected
                      ? 'border-b-[5px] border-cyan-400'
                      : 'border border-[#262e40] hover:border-[#3a4d6b]'
                  }`}
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                  aria-pressed={selected}
                >
                  <img
                    src={lang.icon}
                    alt=""
                    className="w-7 h-5 rounded-[3px] object-cover shrink-0"
                  />
                  <span
                    className={`text-[13px] font-bold leading-tight text-center ${
                      selected ? 'text-white' : 'text-white/70'
                    }`}
                  >
                    {lang.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sound & Music toggles */}
        <div className="flex flex-col gap-3">
          <ToggleRow
            label={t('settings.sound')}
            muted={soundMuted}
            onToggle={() => audioManager.toggleSoundMute()}
          />
          <ToggleRow
            label={t('settings.music')}
            muted={musicMuted}
            onToggle={() => audioManager.toggleMusicMute()}
          />
        </div>

        {/* Done button */}
        <button
          type="button"
          onClick={onClose}
          className="flex items-center justify-center w-full py-4 bg-cyan-400 rounded-[100px] border-b-[6px] border-solid border-[#179db1] text-slate-900 text-lg font-extrabold tracking-[-0.2px] hover:brightness-110 transition-all active:translate-y-px active:border-b-[2px]"
          style={{ fontFamily: 'Nunito, sans-serif' }}
        >
          {t('settings.done')}
        </button>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span
            className="text-white/70 text-xs"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            © 2026 Duotrace
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onPrivacyPolicy}
              className="text-white/70 text-xs hover:text-white transition-colors"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={onTermsOfUse}
              className="text-white/70 text-xs hover:text-white transition-colors"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              Terms of Use
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ToggleRow({
  label,
  muted,
  onToggle,
}: {
  label: string;
  muted: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-[#28334c] rounded-2xl border border-solid border-[#262e40]">
      <span
        className="text-white font-bold text-base"
        style={{ fontFamily: 'Nunito, sans-serif' }}
      >
        {label}
      </span>
      <button
        type="button"
        onClick={onToggle}
        aria-label={`${label} ${muted ? 'muted' : 'on'}`}
        className="flex items-center justify-center w-11 h-11 hover:brightness-110 transition-all active:scale-95 shrink-0"
      >
        <img
          src={muted ? soundOffIconUrl : soundOnIconUrl}
          alt=""
          className="w-full h-full"
        />
      </button>
    </div>
  );
}
