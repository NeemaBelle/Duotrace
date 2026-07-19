const MUSIC_SRC = '/861789__loudkevin__warmth-140bpmloop_(1).mp3';
const SFX_TRACE_SRC = '/274074__junggle__water13.wav';
const SFX_SEGMENT_COMPLETE_SRC = '/833599__subquire__bright-synth-ping-ui-bell-tone.wav';
const SFX_ERROR_SRC = '/235652__copyc4t__tf_buzz.flac';
const SFX_LEVEL_COMPLETE_SRC = '/810753__mokasza__level-up-01.mp3';
const SFX_LEVEL_FAILED_SRC = '/572937__bloodpixelhero__error-2.wav';

const MUSIC_VOLUME = 0.6;
const SFX_VOLUME = 0.7;

type SfxName = 'trace' | 'segmentComplete' | 'error' | 'levelComplete' | 'levelFailed';

export interface AudioMuteState {
  soundMuted: boolean;
  musicMuted: boolean;
}

class AudioManager {
  private music: HTMLAudioElement | null = null;
  private sfx: Record<SfxName, HTMLAudioElement> | null = null;
  private soundMuted = false;
  private musicMuted = false;
  private music_started = false;
  private unlocked = false;
  private pausedByVisibility = false;
  private listeners = new Set<(state: AudioMuteState) => void>();

  constructor() {
    this.soundMuted = this.readStoredMute('duotrace_sound_muted') ?? this.readLegacyMute();
    this.musicMuted = this.readStoredMute('duotrace_music_muted') ?? false;
    this.bindVisibilityHandlers();
  }

  private bindVisibilityHandlers() {
    const pause = () => {
      if (this.music && !this.music.paused) {
        this.music.pause();
        this.pausedByVisibility = true;
      }
    };
    const resume = () => {
      if (this.pausedByVisibility && this.music && this.music_started && !this.musicMuted) {
        this.music.play().catch(() => {});
        this.pausedByVisibility = false;
      }
    };

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pause(); else resume();
    });
    window.addEventListener('blur', pause);
    window.addEventListener('focus', resume);
  }

  private readStoredMute(key: string): boolean | null {
    try {
      const v = localStorage.getItem(key);
      if (v === null) return null;
      return v === '1';
    } catch {
      return null;
    }
  }

  private readLegacyMute(): boolean {
    try {
      return localStorage.getItem('duotrace_muted') === '1';
    } catch {
      return false;
    }
  }

  private writeStoredMute(key: string, muted: boolean) {
    try {
      localStorage.setItem(key, muted ? '1' : '0');
    } catch {
      // ignore
    }
  }

  isMuted() {
    return this.soundMuted;
  }

  isSoundMuted() {
    return this.soundMuted;
  }

  isMusicMuted() {
    return this.musicMuted;
  }

  subscribe(listener: (state: AudioMuteState) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    const state = { soundMuted: this.soundMuted, musicMuted: this.musicMuted };
    this.listeners.forEach((l) => l(state));
  }

  setSoundMuted(muted: boolean) {
    if (this.soundMuted === muted) return;
    this.soundMuted = muted;
    this.writeStoredMute('duotrace_sound_muted', muted);
    if (this.sfx) {
      Object.values(this.sfx).forEach((el) => {
        el.muted = muted;
      });
    }
    this.notify();
  }

  setMusicMuted(muted: boolean) {
    if (this.musicMuted === muted) return;
    this.musicMuted = muted;
    this.writeStoredMute('duotrace_music_muted', muted);
    if (this.music) {
      if (muted) {
        this.music.pause();
      } else if (this.music_started) {
        this.music.play().catch(() => {});
      }
    }
    this.notify();
  }

  toggleMute() {
    this.setSoundMuted(!this.soundMuted);
  }

  toggleSoundMute() {
    this.setSoundMuted(!this.soundMuted);
  }

  toggleMusicMute() {
    this.setMusicMuted(!this.musicMuted);
  }

  /** Lazily create audio elements. Call from a user-gesture handler. */
  init() {
    if (this.music && this.sfx) return;

    if (!this.music) {
      const music = new Audio(MUSIC_SRC);
      music.loop = true;
      music.volume = MUSIC_VOLUME;
      music.preload = 'auto';
      this.music = music;
      if (this.musicMuted) this.music.pause();
    }

    if (!this.sfx) {
      this.sfx = {
        trace: this.createSfx(SFX_TRACE_SRC),
        segmentComplete: this.createSfx(SFX_SEGMENT_COMPLETE_SRC),
        error: this.createSfx(SFX_ERROR_SRC),
        levelComplete: this.createSfx(SFX_LEVEL_COMPLETE_SRC),
        levelFailed: this.createSfx(SFX_LEVEL_FAILED_SRC),
      };
    }
  }

  private createSfx(src: string): HTMLAudioElement {
    const el = new Audio(src);
    el.volume = SFX_VOLUME;
    el.muted = this.soundMuted;
    el.preload = 'auto';
    return el;
  }

  /**
   * Unlock all audio elements within a user gesture so mobile browsers
   * allow subsequent play() calls outside a gesture context.
   */
  private unlockAll() {
    if (this.unlocked) return;
    this.unlocked = true;
    if (!this.sfx) return;

    Object.values(this.sfx).forEach((el) => {
      el.muted = true;
      el.play()
        .then(() => {
          el.pause();
          el.currentTime = 0;
          el.muted = this.soundMuted;
        })
        .catch(() => {
          el.muted = this.soundMuted;
          this.unlocked = false;
        });
    });
  }

  /** Start background music. Safe to call multiple times. */
  startMusic() {
    this.init();
    this.unlockAll();
    if (!this.music || this.music_started) return;
    this.music_started = true;
    if (this.musicMuted) return;
    this.music.play().catch(() => {
      // Autoplay blocked; will retry on next user gesture
      this.music_started = false;
    });
  }

  private playSfx(name: SfxName) {
    this.init();
    this.unlockAll();
    const el = this.sfx?.[name];
    if (!el) return;
    if (this.soundMuted) return;
    el.currentTime = 0;
    el.play().catch(() => {
      // ignore play errors (e.g. not yet allowed)
    });
  }

  playTrace() {
    this.playSfx('trace');
  }

  playSegmentComplete() {
    this.playSfx('segmentComplete');
  }

  playError() {
    this.playSfx('error');
  }

  playLevelComplete() {
    this.playSfx('levelComplete');
  }

  playLevelFailed() {
    this.playSfx('levelFailed');
  }
}

export const audioManager = new AudioManager();
