import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { audioManager } from '../lib/audio';
import { GameState, Level } from '../types/game';
import {
  getReachableNodes,
  getSegmentBetween,
  checkCompletion,
  findNextHintNode,
} from '../utils/euler';

const INITIAL_HINTS = 3;

function createInitialState(levelId: number): GameState {
  return {
    levelId,
    currentNode: null,
    segmentTraces: {},
    moveHistory: [],
    moves: 0,
    startTime: null,
    elapsedSeconds: 0,
    hintsRemaining: INITIAL_HINTS,
    hintNode: null,
    isComplete: false,
    isStarted: false,
    isStuck: false,
    isTimeUp: false,
  };
}

export function useGame(level: Level) {
  // Locked-segment mode: locked segments can never be traced, are excluded from
  // the win condition, and enable "start anywhere" (no fixed start node).
  const playableSegments = useMemo(() => {
    const locked = new Set(level.lockedSegments ?? []);
    return level.segments.filter((s) => !locked.has(s.id));
  }, [level]);
  const startAnywhere = (level.lockedSegments?.length ?? 0) > 0;

  const [state, setState] = useState<GameState>(() =>
    createInitialState(level.id)
  );
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pausedElapsedRef = useRef<number>(0);
  const resumeBaseRef = useRef<number | null>(null);
  const prevStateRef = useRef<GameState>(state);

  useEffect(() => {
    setState(createInitialState(level.id));
    setIsPaused(false);
    pausedElapsedRef.current = 0;
    resumeBaseRef.current = null;
  }, [level.id]);

  useEffect(() => {
    if (state.isStarted && !state.isComplete && !state.isTimeUp && !isPaused) {
      resumeBaseRef.current = Date.now();
      const baseElapsed = pausedElapsedRef.current;
      timerRef.current = setInterval(() => {
        setState((prev) => {
          if (prev.isTimeUp || prev.isComplete) return prev;
          const next = resumeBaseRef.current
            ? baseElapsed + Math.floor((Date.now() - resumeBaseRef.current) / 1000)
            : prev.elapsedSeconds;
          return { ...prev, elapsedSeconds: next };
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state.isStarted, state.isComplete, state.isTimeUp, isPaused]);

  // Detect time running out
  useEffect(() => {
    if (state.isTimeUp || state.isComplete || !state.isStarted) return;
    if (level.timeLimit != null && state.elapsedSeconds >= level.timeLimit) {
      setState((prev) => ({ ...prev, isTimeUp: true }));
      audioManager.playLevelFailed();
    }
  }, [state.elapsedSeconds, state.isTimeUp, state.isComplete, state.isStarted, level.timeLimit]);

  // Play sound effects on key state transitions
  useEffect(() => {
    const prev = prevStateRef.current;

    if (!prev.isComplete && state.isComplete) {
      audioManager.playLevelComplete();
    } else if (prev.segmentTraces !== state.segmentTraces) {
      for (const segId of Object.keys(state.segmentTraces)) {
        const newCount = state.segmentTraces[segId] ?? 0;
        const oldCount = prev.segmentTraces[segId] ?? 0;
        if (newCount === 2 && oldCount === 1) {
          audioManager.playSegmentComplete();
          break;
        }
        if (newCount === 1 && oldCount === 0) {
          audioManager.playTrace();
          break;
        }
      }
    }

    if (!prev.isStuck && state.isStuck) {
      audioManager.playLevelFailed();
    }

    prevStateRef.current = state;
  }, [state]);

  const handleNodeClick = useCallback(
    (nodeId: string) => {
      const current = state;
      if (current.isComplete || current.isTimeUp || isPaused) return;

      if (!current.isStarted) {
        if (!startAnywhere && nodeId !== level.startNode) {
          audioManager.playError();
          return;
        }
        const startReachable = getReachableNodes(nodeId, playableSegments, {});
        audioManager.playTrace();
        setState({
          ...current,
          isStarted: true,
          currentNode: nodeId,
          moveHistory: [nodeId],
          startTime: Date.now(),
          hintNode: null,
          isStuck: startReachable.length === 0,
        });
        return;
      }

      if (!current.currentNode) return;
      if (nodeId === current.currentNode) return;

      const reachable = getReachableNodes(
        current.currentNode,
        playableSegments,
        current.segmentTraces
      );
      if (!reachable.includes(nodeId)) {
        audioManager.playError();
        return;
      }

      const seg = getSegmentBetween(current.currentNode, nodeId, playableSegments);
      if (!seg) return;

      setState((prev) => {
        if (prev.isComplete || isPaused) return prev;
        if (!prev.isStarted || !prev.currentNode || nodeId === prev.currentNode) return prev;

        const liveReachable = getReachableNodes(
          prev.currentNode,
          playableSegments,
          prev.segmentTraces
        );
        if (!liveReachable.includes(nodeId)) return prev;

        const liveSeg = getSegmentBetween(prev.currentNode, nodeId, playableSegments);
        if (!liveSeg) return prev;

        const newTraces = { ...prev.segmentTraces };
        newTraces[liveSeg.id] = (newTraces[liveSeg.id] ?? 0) + 1;

        // In start-anywhere mode the "start" you must return to is wherever you began.
        const startRef = prev.moveHistory[0] ?? level.startNode;
        const isComplete = checkCompletion(
          playableSegments,
          newTraces,
          nodeId,
          startRef
        );

        const nextReachable = getReachableNodes(nodeId, playableSegments, newTraces);
        const isStuck = !isComplete && nextReachable.length === 0;

        return {
          ...prev,
          currentNode: nodeId,
          segmentTraces: newTraces,
          moveHistory: [...prev.moveHistory, nodeId],
          moves: prev.moves + 1,
          hintNode: null,
          isComplete,
          isStuck,
        };
      });
    },
    [level, isPaused, state, playableSegments, startAnywhere]
  );

  const undo = useCallback(() => {
    setState((prev) => {
      if (!prev.isStarted || prev.isComplete) return prev;
      if (prev.moveHistory.length <= 1) {
        return createInitialState(level.id);
      }

      const newHistory = prev.moveHistory.slice(0, -1);
      const prevNode = newHistory[newHistory.length - 1];

      const lastSegmentId = Object.keys(prev.segmentTraces).find(
        (segId) => {
          const seg = level.segments.find((s) => s.id === segId);
          if (!seg) return false;
          const lastMove1 = prev.moveHistory[prev.moveHistory.length - 2];
          const lastMove2 = prev.moveHistory[prev.moveHistory.length - 1];
          return (
            (seg.from === lastMove1 && seg.to === lastMove2) ||
            (seg.from === lastMove2 && seg.to === lastMove1)
          );
        }
      );

      const newTraces = { ...prev.segmentTraces };
      if (lastSegmentId) {
        newTraces[lastSegmentId] = Math.max(0, (newTraces[lastSegmentId] ?? 1) - 1);
        if (newTraces[lastSegmentId] === 0) {
          delete newTraces[lastSegmentId];
        }
      }

      const undoReachable = getReachableNodes(prevNode, playableSegments, newTraces);

      return {
        ...prev,
        currentNode: prevNode,
        moveHistory: newHistory,
        segmentTraces: newTraces,
        moves: Math.max(0, prev.moves - 1),
        hintNode: null,
        isStuck: undoReachable.length === 0,
      };
    });
  }, [level, state.moves, playableSegments]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => {
      const nowPausing = !prev;
      if (nowPausing) {
        if (timerRef.current) clearInterval(timerRef.current);
        setState((s) => {
          pausedElapsedRef.current = s.elapsedSeconds;
          return s;
        });
      }
      return nowPausing;
    });
  }, []);

  // Pause timer when the window is hidden or blurred (minimized / tab switch)
  const visibilityPausedRef = useRef(false);
  useEffect(() => {
    const handleHide = () => {
      setIsPaused((prev) => {
        if (!prev) {
          visibilityPausedRef.current = true;
          if (timerRef.current) clearInterval(timerRef.current);
          setState((s) => {
            pausedElapsedRef.current = s.elapsedSeconds;
            return s;
          });
          return true;
        }
        return prev;
      });
    };
    const handleShow = () => {
      if (visibilityPausedRef.current) {
        visibilityPausedRef.current = false;
        setIsPaused(false);
      }
    };

    const onVisibility = () => {
      if (document.hidden) handleHide(); else handleShow();
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', handleHide);
    window.addEventListener('focus', handleShow);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', handleHide);
      window.removeEventListener('focus', handleShow);
    };
  }, []);

  const reset = useCallback(() => {
    setIsPaused(false);
    pausedElapsedRef.current = 0;
    resumeBaseRef.current = null;
    setState(createInitialState(level.id));
  }, [level.id, state.moves]);

  const hint = useCallback(() => {
    setState((prev) => {
      if (!prev.isStarted || prev.isComplete) return prev;
      if (prev.hintsRemaining <= 0) return prev;
      if (!prev.currentNode) return prev;

      const nextNode = findNextHintNode(
        level.nodes,
        playableSegments,
        prev.currentNode,
        prev.segmentTraces,
        prev.moveHistory[0] ?? level.startNode
      );

      return {
        ...prev,
        hintsRemaining: prev.hintsRemaining - 1,
        hintNode: nextNode,
      };
    });
  }, [level, playableSegments]);

  const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return {
    state,
    isPaused,
    handleNodeClick,
    undo,
    reset,
    hint,
    togglePause,
    formatTime,
  };
}
