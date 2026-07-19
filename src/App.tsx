import { useState, useEffect } from 'react';
import { HowToPlayModal } from './components/HowToPlayModal';
import { RulesModal } from './components/RulesModal';
import { SettingsModal } from './components/SettingsModal';
import { HomePage } from './pages/HomePage';
import { LevelSelect } from './pages/LevelSelect';
import { GamePage } from './pages/GamePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsOfUsePage } from './pages/TermsOfUsePage';
import { LEVELS } from './data/levels';
import { audioManager } from './lib/audio';

const RULES_SEEN_KEY = 'duotrace_rules_seen';
const SCORES_KEY = 'duotrace_scores';

type Page = 'landing' | 'home' | 'game' | 'privacy' | 'terms';

interface LevelScore {
  moves: number;
  timeSeconds: number;
}

const HASH_PAGES: Partial<Record<string, Page>> = {
  '#/privacy': 'privacy',
  '#/terms': 'terms',
};
const PAGE_HASHES: Partial<Record<Page, string>> = {
  privacy: '#/privacy',
  terms: '#/terms',
};

function getInitialPage(): Page {
  return HASH_PAGES[window.location.hash] ?? 'landing';
}

function App() {
  const [page, setPage] = useState<Page>(getInitialPage);
  const [activeLevelId, setActiveLevelId] = useState<number>(1);
  const [completedLevels, setCompletedLevels] = useState<number[]>(() => {
    try {
      const stored = localStorage.getItem('duotrace_completed');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [levelScores, setLevelScores] = useState<Record<number, LevelScore>>(() => {
    try {
      const stored = localStorage.getItem(SCORES_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  // Where the Back button on a legal page should return to (whatever page the
  // user opened it from; defaults to landing for direct deep-links).
  const [returnPage, setReturnPage] = useState<Page>('landing');
  const [gameKey, setGameKey] = useState(0);

  const activeLevel = LEVELS.find((l) => l.id === activeLevelId) ?? LEVELS[0];

  useEffect(() => {
    const onPop = () => {
      const p = HASH_PAGES[window.location.hash] ?? 'landing';
      setPage(p);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigateTo = (next: Page) => {
    const hash = PAGE_HASHES[next];
    if (hash) {
      window.history.pushState(null, '', hash);
    } else if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname);
    }
    setPage(next);
  };

  const markCompleted = (levelId: number, moves = 0, timeSeconds = 0) => {
    // Save best score (keep existing if it was better)
    if (moves > 0 || timeSeconds > 0) {
      setLevelScores((prev) => {
        const existing = prev[levelId];
        const level = LEVELS.find((l) => l.id === levelId);
        const optimalMoves = level?.segments.length ?? 1;
        // Keep the score that's more efficient (closer to optimal moves, then faster)
        const isBetter =
          !existing ||
          moves < existing.moves ||
          (moves === existing.moves && timeSeconds < existing.timeSeconds);
        if (!isBetter) return prev;
        const next = { ...prev, [levelId]: { moves, timeSeconds } };
        // Clamp: can't have fewer moves than segments
        if (moves < optimalMoves) next[levelId] = { moves: optimalMoves, timeSeconds };
        localStorage.setItem(SCORES_KEY, JSON.stringify(next));
        return next;
      });
    }

    setCompletedLevels((prev) => {
      if (prev.includes(levelId)) return prev;
      const next = [...prev, levelId];
      localStorage.setItem('duotrace_completed', JSON.stringify(next));
      return next;
    });
  };

  const handleSelectLevel = (levelId: number) => {
    setActiveLevelId(levelId);
    setGameKey((k) => k + 1);
    if (!localStorage.getItem(RULES_SEEN_KEY)) {
      setShowRules(true);
    }
    navigateTo('game');
  };

  const handleRulesDone = () => {
    localStorage.setItem(RULES_SEEN_KEY, '1');
    setShowRules(false);
  };

  const handleNextLevel = (nextLevelId: number) => {
    const nextLevel = LEVELS.find((l) => l.id === nextLevelId);
    if (nextLevel) {
      setActiveLevelId(nextLevelId);
      setGameKey((k) => k + 1);
    }
  };

  const handleHome = () => {
    navigateTo('landing');
  };

  const openLegal = (which: 'privacy' | 'terms') => {
    setReturnPage(page);
    setShowSettings(false);
    navigateTo(which);
  };

  const closeLegal = () => {
    navigateTo(returnPage);
  };

  useEffect(() => {
    const startAudio = () => {
      audioManager.startMusic();
      window.removeEventListener('pointerdown', startAudio);
      window.removeEventListener('keydown', startAudio);
    };
    window.addEventListener('pointerdown', startAudio);
    window.addEventListener('keydown', startAudio);
    return () => {
      window.removeEventListener('pointerdown', startAudio);
      window.removeEventListener('keydown', startAudio);
    };
  }, []);

  if (page === 'privacy') {
    return (
      <div className="fixed inset-0 z-[70] bg-[#0b1628] overflow-y-auto">
        <PrivacyPolicyPage onBack={closeLegal} />
      </div>
    );
  }

  if (page === 'terms') {
    return (
      <div className="fixed inset-0 z-[70] bg-[#0b1628] overflow-y-auto">
        <TermsOfUsePage onBack={closeLegal} />
      </div>
    );
  }

  if (page === 'landing') {
    return (
      <div className="bg-[#0b1628]" style={{ minHeight: '100dvh' }}>
        <HomePage
          onPlayGame={() => navigateTo('home')}
          onSettings={() => setShowSettings(true)}
        />
        {showHowToPlay && (
          <HowToPlayModal onClose={() => setShowHowToPlay(false)} />
        )}
        {showSettings && (
          <SettingsModal
            onClose={() => setShowSettings(false)}
            onPrivacyPolicy={() => openLegal('privacy')}
            onTermsOfUse={() => openLegal('terms')}
          />
        )}
      </div>
    );
  }

  const isGamePage = page === 'game';

  return (
    <div className="h-full flex flex-col bg-[#0b1628] overflow-hidden" style={{ fontFamily: 'Nunito, sans-serif' }}>
{isGamePage ? (
        <main className="flex-1 min-h-0 overflow-hidden">
          <GamePage
            key={`${activeLevelId}-${gameKey}`}
            level={activeLevel}
            onNextLevel={handleNextLevel}
            onComplete={markCompleted}
            onHome={handleHome}
            onSettings={() => setShowSettings(true)}
          />
        </main>
      ) : (
        <main className="flex-1 min-h-0 overflow-auto">
          <div className="flex flex-col min-h-full">
            <div className="flex-1">
              {page === 'home' && (
                <LevelSelect
                  onSelectLevel={handleSelectLevel}
                  completedLevels={completedLevels}
                  levelScores={levelScores}
                  onHome={() => navigateTo('landing')}
                />
              )}
            </div>
          </div>
        </main>
      )}

      {showHowToPlay && (
        <HowToPlayModal onClose={() => setShowHowToPlay(false)} />
      )}

      {showRules && (
        <RulesModal onStart={handleRulesDone} />
      )}

      {showSettings && (
        <SettingsModal
          onClose={() => setShowSettings(false)}
          onPrivacyPolicy={() => openLegal('privacy')}
          onTermsOfUse={() => openLegal('terms')}
        />
      )}
    </div>
  );
}

export default App;
