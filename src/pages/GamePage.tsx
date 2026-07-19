import { useState, useEffect, useCallback, useRef } from 'react';
import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import homeIconUrl from '../assets/Home_icon.svg';
import { Level } from '../types/game';
import { GameBoard } from '../components/GameBoard';
import { GameStats } from '../components/GameStats';
import { GameControls } from '../components/GameControls';
import { VictoryModal } from '../components/VictoryModal';
import { LevelFailedModal } from '../components/LevelFailedModal';
import { CountdownIntroOverlay } from '../components/CountdownIntroOverlay';
import { LockedSegmentIntroOverlay } from '../components/LockedSegmentIntroOverlay';
import { useGame } from '../hooks/useGame';
import { LEVELS } from '../data/levels';
import { computeStars } from '../utils/scoring';
import { useTranslation } from '../lib/i18n';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'dotlottie-wc': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        autoplay?: boolean | string;
      };
    }
  }
}

interface GamePageProps {
  level: Level;
  onNextLevel: (levelId: number) => void;
  onComplete: (levelId: number, moves: number, timeSeconds: number) => void;
  onHome: () => void;
  onSettings: () => void;
}

export function GamePage({ level, onNextLevel, onComplete, onHome, onSettings }: GamePageProps) {
  const { t } = useTranslation();
  const { state, isPaused, handleNodeClick, reset, hint, togglePause, formatTime } = useGame(level);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasFiredCompleteRef = useRef(false);

  const hasLockedSegments = (level.lockedSegments?.length ?? 0) > 0;

  const [showCountdownIntro, setShowCountdownIntro] = useState(level.timeLimit != null);
  const [showLockedIntro, setShowLockedIntro] = useState(hasLockedSegments);

  const dismissCountdownIntro = useCallback(() => setShowCountdownIntro(false), []);
  const dismissLockedIntro = useCallback(() => setShowLockedIntro(false), []);
  const guardedNodeClick = useCallback(
    (nodeId: string) => {
      if (showCountdownIntro || showLockedIntro) return;
      handleNodeClick(nodeId);
    },
    [showCountdownIntro, showLockedIntro, handleNodeClick]
  );

  useEffect(() => {
    setShowCountdownIntro(level.timeLimit != null);
    setShowLockedIntro((level.lockedSegments?.length ?? 0) > 0);
    hasFiredCompleteRef.current = false;
  }, [level.id, level.timeLimit, level.lockedSegments]);

  // Record the completion (with real moves/time) exactly once, the moment the
  // level is solved — not when the player later taps Next/Home.
  useEffect(() => {
    if (state.isComplete && !hasFiredCompleteRef.current) {
      hasFiredCompleteRef.current = true;
      onComplete(level.id, state.moves, state.elapsedSeconds);
    }
  }, [state.isComplete, state.moves, state.elapsedSeconds, level.id, onComplete]);

  useEffect(() => {
    if (state.isComplete && containerRef.current) {
      const lottieElement = containerRef.current.querySelector('dotlottie-wc');
      if (lottieElement) {
        const handleComplete = () => {
          if (containerRef.current) {
            containerRef.current.remove();
          }
        };
        lottieElement.addEventListener('complete', handleComplete);
        return () => {
          lottieElement.removeEventListener('complete', handleComplete);
        };
      }
    }
  }, [state.isComplete]);

  const hasNextLevel = LEVELS.some((l) => l.id === level.id + 1);
  // Locked segments are excluded from the goal (can never be traced).
  const lockedSegmentIds = new Set(level.lockedSegments ?? []);
  const playableSegmentCount = level.segments.filter((s) => !lockedSegmentIds.has(s.id)).length;
  const tracedCount = Object.values(state.segmentTraces).filter(c => c === 2).length;
  const timeStr = formatTime(state.elapsedSeconds);
  const countdown = level.timeLimit != null && !state.isComplete
    ? Math.max(0, level.timeLimit - state.elapsedSeconds)
    : null;

  const stars = computeStars(state.moves, state.elapsedSeconds, level);

  const controls = (
    <GameControls
      onReset={reset}
      onHint={hint}
      onTogglePause={togglePause}
      hintsRemaining={state.hintsRemaining}
      canHint={state.isStarted && !state.isComplete}
      isPaused={isPaused}
      isActive={state.isStarted && !state.isComplete}
    />
  );

  const stats = (
    <GameStats
      moves={state.moves}
      time={timeStr}
      tracedCount={tracedCount}
      totalSegments={playableSegmentCount}
      countdown={countdown}
    />
  );

  const header = (
    <div className="flex items-center justify-between shrink-0 md:absolute md:top-8 md:left-5 md:right-5 md:portrait:static lg:static">
      <h1
        className="text-white font-bold text-[28px] lg:text-[36px] tracking-tight leading-tight"
        style={{ fontFamily: 'Nunito, sans-serif' }}
      >
        {t('game.level', { id: level.id })}
      </h1>
      <button
        onClick={onHome}
        aria-label="Go to home"
        className="flex items-center justify-center w-11 h-11 rounded-full hover:bg-white/10 transition-colors active:scale-95"
      >
        <img src={homeIconUrl} alt="Home" className="w-[74px] h-[74px]" />
      </button>
    </div>
  );

  return (
    <div className="h-full overflow-hidden relative">
      {/* Mobile (< md): stacked on small portrait phones, side-by-side on larger/landscape */}
      <div className="flex md:hidden h-full flex-col px-5 pt-4 pb-1 gap-[32px] sm:gap-3 short:gap-3 overflow-y-auto">
        {header}
        <div className="flex flex-1 min-h-0 flex-col sm:flex-row short:flex-row items-center sm:items-stretch short:items-stretch justify-center sm:justify-start short:justify-start gap-[28px] sm:gap-[20px] short:gap-[20px]">
          <div className="shrink-0 aspect-square w-full min-[480px]:w-[200px] min-[480px]:h-[200px] sm:w-[min(46vw,58vh)] short:w-[min(46vw,72vh)] sm:max-w-[380px]">
            <GameBoard
              level={level}
              state={state}
              onNodeClick={guardedNodeClick}
              isPaused={isPaused}
              onResume={togglePause}
              fillHeight
            />
          </div>
          <div className="flex flex-col items-start justify-center gap-4 sm:gap-10 sm:flex-1 short:flex-1 min-w-0 w-full sm:w-auto">
            {stats}
            <div className="hidden sm:block short:block">{controls}</div>
          </div>
        </div>
        <div className="block sm:hidden short:hidden pb-8">
          {controls}
        </div>
      </div>

      {/* Tablet (md–lg): fixed board on left, stats/controls on right */}
      <div className="hidden md:flex lg:hidden h-full flex-col px-5 py-8 short:py-2 gap-6">
        <div className="portrait:w-[90%] portrait:mx-auto">
          {header}
        </div>
        <div className="flex flex-row portrait:flex-col gap-10 portrait:gap-8 items-center justify-center my-auto">
          <div className="shrink-0 md:mt-14 portrait:mt-0 short:mt-0 w-[380px] h-[380px] portrait:w-[90%] portrait:h-auto portrait:aspect-square short:w-[min(380px,58vh)] short:h-[min(380px,58vh)]">
            <GameBoard
              level={level}
              state={state}
              onNodeClick={guardedNodeClick}
              isPaused={isPaused}
              onResume={togglePause}
              fillHeight
            />
          </div>
          <div className="flex flex-col justify-evenly portrait:justify-start portrait:gap-6 flex-1 portrait:flex-none portrait:w-[90%] md:mt-14 portrait:mt-0 short:mt-0">
            {stats}
            <div className="portrait:hidden">{controls}</div>
          </div>
        </div>
        <div className="hidden portrait:block portrait:w-[90%] portrait:mx-auto">
          {controls}
        </div>
      </div>

      {/* lg+: horizontal row, indicators left, puzzle right, centered */}
      <div className="hidden lg:flex h-full flex-col items-center px-10 pt-[64px] pb-8 short:pt-4 short:pb-4">
        <div className="w-full max-w-[840px] h-full flex flex-col gap-4">
          {header}
          <div className="flex flex-row gap-[40px] items-center justify-center my-auto">
            <div className="w-[400px] h-[400px] short:w-[min(400px,60vh)] short:h-[min(400px,60vh)] shrink-0">
              <GameBoard
                level={level}
                state={state}
                onNodeClick={guardedNodeClick}
                isPaused={isPaused}
                onResume={togglePause}
                fillHeight
              />
            </div>
            <div className="flex flex-col justify-center gap-8 w-[400px] shrink-0">
              {stats}
              {controls}
            </div>
          </div>
        </div>
      </div>

      {(state.isStuck || state.isTimeUp) && !state.isComplete && (
        <LevelFailedModal onRetry={reset} onHome={onHome} onSettings={onSettings} />
      )}

      {state.isComplete && (
        <VictoryModal
          moves={state.moves}
          time={timeStr}
          stars={stars}
          hasNextLevel={hasNextLevel}
          onNextLevel={() => onNextLevel(level.id + 1)}
          onHome={onHome}
          onSettings={onSettings}
        />
      )}

      {state.isComplete && (
        <div ref={containerRef} className="fixed bottom-0 left-0 right-0 z-[60] flex items-end justify-center pointer-events-none overflow-hidden">
          <div className="w-[300%] lg:w-full shrink-0">
            <dotlottie-wc
              src="https://lottie.host/0998132c-9936-45dc-862e-0809deab2db1/PyCQVjrGEI.json"
              autoplay
              style={{width: '100%', height: 'auto', display: 'block'}}
            />
          </div>
        </div>
      )}

      {showCountdownIntro && level.timeLimit != null && (
        <CountdownIntroOverlay timeLimit={level.timeLimit} onDone={dismissCountdownIntro} />
      )}

      {showLockedIntro && hasLockedSegments && (
        <LockedSegmentIntroOverlay onDone={dismissLockedIntro} />
      )}
    </div>
  );
}
