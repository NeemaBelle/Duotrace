import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { Level, GameState } from '../types/game';
import { getReachableNodes } from '../utils/euler';
import { Lock } from 'lucide-react';
import playIconUrl from '../assets/Playicon.svg';
import lockImage from '../assets/Lock icon.png';
import { useTranslation } from '../lib/i18n';

interface GameBoardProps {
  level: Level;
  state: GameState;
  onNodeClick: (nodeId: string) => void;
  isPaused?: boolean;
  onResume?: () => void;
  size?: number;
  fillHeight?: boolean;
}

const VIEW_W = 400;
const VIEW_H = 500;
const NODE_HALF = 10;
const SEG_WIDTH = 14;
const LOCKED_COLOR = '#FBC02D';
// Padding (in viewBox units) left around the puzzle on the left/right when it's
// scaled to fit, and the (smaller) padding kept above it at the top.
const BOARD_PAD = 20;
const BOARD_PAD_TOP = 40;
// Top edge of the "click start node to begin" prompt card (see below), and the
// gap kept between the puzzle and that card. The puzzle fits above this line.
const START_CARD_TOP = VIEW_H - 52;
const START_CARD_GAP = 12;

function NodeGlow({ x, y }: { x: number; y: number }) {
  return (
    <>
      <rect
        x={x - 24}
        y={y - 24}
        width={48}
        height={48}
        rx={4}
        fill="#22d3ee"
        opacity={0.08}
      />
      <rect
        x={x - 18}
        y={y - 18}
        width={36}
        height={36}
        rx={3}
        fill="#22d3ee"
        opacity={0.15}
      />
    </>
  );
}

export function GameBoard({ level, state, onNodeClick, isPaused = false, onResume, size = 500, fillHeight = false }: GameBoardProps) {
  const { t } = useTranslation();
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [textWidth, setTextWidth] = useState(160);
  const textRefStart = useRef<SVGTextElement>(null);

  useEffect(() => {
    if (textRefStart.current && !state.isStarted) {
      try {
        const bbox = textRefStart.current.getBBox();
        setTextWidth(Math.max(100, bbox.width + 40));
      } catch (e) {
        setTextWidth(160);
      }
    }
  }, [state.isStarted, t('gameBoard.clickToStart'), t('gameBoard.clickAnyToStart')]);

  // Locked-segment mode: locked segments can't be traced and enable start-anywhere.
  const lockedSegmentIds = useMemo(
    () => new Set(level.lockedSegments ?? []),
    [level.lockedSegments]
  );
  const startAnywhere = lockedSegmentIds.size > 0;
  const lockedNodeIds = useMemo(() => {
    const ids = new Set<string>();
    for (const seg of level.segments) {
      if (lockedSegmentIds.has(seg.id)) {
        ids.add(seg.from);
        ids.add(seg.to);
      }
    }
    return ids;
  }, [level.segments, lockedSegmentIds]);
  const playableSegments = useMemo(
    () => level.segments.filter((s) => !lockedSegmentIds.has(s.id)),
    [level.segments, lockedSegmentIds]
  );
  // Render locked segments last so they draw on top of adjacent segments.
  const orderedSegments = useMemo(
    () =>
      [...level.segments].sort(
        (a, b) =>
          (lockedSegmentIds.has(a.id) ? 1 : 0) - (lockedSegmentIds.has(b.id) ? 1 : 0)
      ),
    [level.segments, lockedSegmentIds]
  );

  // Scale the puzzle to fill the viewBox, leaving at most BOARD_PAD units of
  // padding on each side. Uniform scale preserves the graph's shape. The bounds
  // are expanded by NODE_HALF so node squares stay inside the padding.
  const puzzleTransform = useMemo(() => {
    if (level.nodes.length === 0) return undefined;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const n of level.nodes) {
      if (n.x < minX) minX = n.x;
      if (n.y < minY) minY = n.y;
      if (n.x > maxX) maxX = n.x;
      if (n.y > maxY) maxY = n.y;
    }
    minX -= NODE_HALF; minY -= NODE_HALF;
    maxX += NODE_HALF; maxY += NODE_HALF;
    const contentW = maxX - minX;
    const contentH = maxY - minY;
    if (contentW <= 0 || contentH <= 0) return undefined;
    // Fit region: BOARD_PAD on top/left/right, and stop START_CARD_GAP above the
    // start-prompt card so the puzzle never crowds it.
    const regionLeft = BOARD_PAD;
    const regionRight = VIEW_W - BOARD_PAD;
    const regionTop = BOARD_PAD_TOP;
    const regionBottom = START_CARD_TOP - START_CARD_GAP;
    const scale = Math.min(
      (regionRight - regionLeft) / contentW,
      (regionBottom - regionTop) / contentH
    );
    // Center the scaled content within the fit region.
    const tx = (regionLeft + regionRight) / 2 - (contentW * scale) / 2 - minX * scale;
    const ty = (regionTop + regionBottom) / 2 - (contentH * scale) / 2 - minY * scale;
    return `translate(${tx} ${ty}) scale(${scale})`;
  }, [level.nodes]);

  const reachableNodes = state.isStarted && state.currentNode && !state.isComplete
    ? getReachableNodes(state.currentNode, playableSegments, state.segmentTraces)
    : [];

  const getNodeState = useCallback(
    (nodeId: string) => {
      if (!state.isStarted) {
        if (startAnywhere) return 'idle';
        return nodeId === level.startNode ? 'start' : 'idle';
      }
      if (state.currentNode === nodeId) return 'current';
      if (state.hintNode === nodeId) return 'hint';
      if (state.moveHistory.includes(nodeId)) return 'visited';
      if (reachableNodes.includes(nodeId)) return 'reachable';
      return 'idle';
    },
    [state, level.startNode, reachableNodes, startAnywhere]
  );

  const getSegmentTraceCount = useCallback(
    (segId: string) => {
      return state.segmentTraces[segId] ?? 0;
    },
    [state.segmentTraces]
  );

  const getSegmentColor = useCallback(
    (segId: string) => {
      const traceCount = getSegmentTraceCount(segId);
      if (traceCount >= 2) return '#22d3ee';
      if (traceCount === 1) return '#22d3ee';
      return '#1a2d4a';
    },
    [getSegmentTraceCount]
  );

  const getSegmentOpacity = useCallback(
    (segId: string, fromId: string, toId: string) => {
      const traceCount = getSegmentTraceCount(segId);
      if (traceCount >= 2) return 1;
      if (traceCount === 1) return 0.4;
      if (
        state.currentNode &&
        hoveredNode &&
        reachableNodes.includes(hoveredNode) &&
        ((fromId === state.currentNode && toId === hoveredNode) ||
          (fromId === hoveredNode && toId === state.currentNode))
      ) {
        return 0.55;
      }
      return 1;
    },
    [state, hoveredNode, reachableNodes, getSegmentTraceCount]
  );

  const getSegmentWidth = useCallback(
    (segId: string, fromId: string, toId: string) => {
      const traceCount = getSegmentTraceCount(segId);
      if (traceCount >= 2) return SEG_WIDTH;
      if (traceCount === 1) return SEG_WIDTH;
      if (
        state.currentNode &&
        hoveredNode &&
        reachableNodes.includes(hoveredNode) &&
        ((fromId === state.currentNode && toId === hoveredNode) ||
          (fromId === hoveredNode && toId === state.currentNode))
      ) {
        return SEG_WIDTH + 1;
      }
      return SEG_WIDTH;
    },
    [state, hoveredNode, reachableNodes, getSegmentTraceCount]
  );

  const isNodeClickable = useCallback(
    (nodeId: string) => {
      if (state.isComplete) return false;
      if (!state.isStarted) return startAnywhere ? true : nodeId === level.startNode;
      return reachableNodes.includes(nodeId);
    },
    [state, level.startNode, reachableNodes, startAnywhere]
  );

  const handleNodeHover = (nodeId: string | null) => {
    setHoveredNode(nodeId);
  };

  return (
    <div
      className={`relative bg-[#0b1120] rounded-3xl overflow-hidden border border-[#1e2f47] flex items-center justify-center${fillHeight ? ' h-full aspect-square' : ''}`}
      style={fillHeight ? undefined : { width: size, height: size }}
    >
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        style={fillHeight ? { touchAction: 'none' } : { maxHeight: size, maxWidth: size, touchAction: 'none' }}
      >
        <defs>
          <filter id="nodeGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g transform={puzzleTransform}>
        {orderedSegments.map((seg) => {
          const fromNode = level.nodes.find((n) => n.id === seg.from)!;
          const toNode = level.nodes.find((n) => n.id === seg.to)!;
          const isLocked = lockedSegmentIds.has(seg.id);
          const traceCount = getSegmentTraceCount(seg.id);
          const color = isLocked ? LOCKED_COLOR : getSegmentColor(seg.id);
          const opacity = isLocked ? 1 : getSegmentOpacity(seg.id, seg.from, seg.to);
          const width = isLocked ? SEG_WIDTH : getSegmentWidth(seg.id, seg.from, seg.to);

          return (
            <g key={seg.id}>
              <line
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke={color}
                strokeWidth={width}
                strokeLinecap="round"
                opacity={opacity}

              />

              {(traceCount > 0 || isLocked) && (() => {
                const mx = (fromNode.x + toNode.x) / 2;
                const my = (fromNode.y + toNode.y) / 2;
                const r = 6;
                const imgSize = r * 1.6;
                return (
                  <>
                    <circle cx={mx} cy={my} r={r} fill="#0F172A" />
                    {(traceCount >= 2 || isLocked) ? (
                      <image
                        href={lockImage}
                        x={mx - imgSize / 2}
                        y={my - imgSize / 2}
                        width={imgSize}
                        height={imgSize}
                      />
                    ) : (
                      <text
                        x={mx}
                        y={my + r * 0.38}
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize={r * 1.1}
                        fontFamily="Nunito, sans-serif"
                        fontWeight="700"
                      >
                        {traceCount}
                      </text>
                    )}
                  </>
                );
              })()}
            </g>
          );
        })}

        {level.nodes.map((node) => {
          const ns = getNodeState(node.id);
          const clickable = isNodeClickable(node.id);
          const isLockedNode = lockedNodeIds.has(node.id);

          return (
            <g
              key={node.id}
              onClick={() => clickable && onNodeClick(node.id)}
              onMouseEnter={() => clickable && handleNodeHover(node.id)}
              onMouseLeave={() => handleNodeHover(null)}
              style={{ cursor: clickable ? 'pointer' : 'default' }}
            >
              {ns === 'current' && <NodeGlow x={node.x} y={node.y} />}

              {ns === 'hint' && (
                <>
                  <rect
                    x={node.x - 22}
                    y={node.y - 22}
                    width={44}
                    height={44}
                    rx={4}
                    fill="#f5a126"
                    opacity={0.12}
                  />
                  <rect
                    x={node.x - 15}
                    y={node.y - 15}
                    width={30}
                    height={30}
                    rx={3}
                    fill="#f5a126"
                    opacity={0.25}
                  />
                </>
              )}

              {(ns === 'reachable' || (ns === 'visited' && reachableNodes.includes(node.id))) && hoveredNode === node.id && (
                <rect
                  x={node.x - 18}
                  y={node.y - 18}
                  width={36}
                  height={36}
                  rx={3}
                  fill="#22d3ee"
                  opacity={0.12}
                />
              )}

              {ns === 'start' && (
                <rect
                  x={node.x - 20}
                  y={node.y - 20}
                  width={40}
                  height={40}
                  rx={4}
                  fill="#22d3ee"
                  opacity={0.1}
                />
              )}

              <rect
                x={node.x - NODE_HALF}
                y={node.y - NODE_HALF}
                width={NODE_HALF * 2}
                height={NODE_HALF * 2}
                rx={2}
                fill={
                  isLockedNode
                    ? LOCKED_COLOR
                    : ns === 'current'
                    ? '#22d3ee'
                    : ns === 'hint'
                    ? '#f5a126'
                    : ns === 'visited'
                    ? '#22d3ee'
                    : ns === 'reachable'
                    ? hoveredNode === node.id
                      ? '#3dd6f0'
                      : '#2a4a6b'
                    : ns === 'start'
                    ? '#2a4a6b'
                    : '#1a2d4a'
                }
                stroke={!isLockedNode && (ns === 'idle' || ns === 'start') ? '#333C52' : 'none'}
                strokeWidth={!isLockedNode && (ns === 'idle' || ns === 'start') ? 1 : 0}
                filter={ns === 'current' ? 'url(#nodeGlow)' : undefined}
              />

              {ns === 'start' && (
                <foreignObject
                  x={node.x - 6}
                  y={node.y - 6}
                  width={12}
                  height={12}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <Lock size={9} color="#22d3ee" strokeWidth={2.5} />
                  </div>
                </foreignObject>
              )}

            </g>
          );
        })}
        </g>

        {!state.isStarted && (
          <g>
            <rect
              x={VIEW_W / 2 - textWidth / 2}
              y={START_CARD_TOP}
              width={textWidth}
              height={32}
              rx={16}
              fill="#1a2d4a"
              opacity={0.9}
            />
            <text
              ref={textRefStart}
              x={VIEW_W / 2}
              y={VIEW_H - 31}
              textAnchor="middle"
              fill="#22d3ee"
              fontSize={12}
              fontFamily="Nunito, sans-serif"
              fontWeight="600"
            >
              {startAnywhere ? t('gameBoard.clickAnyToStart') : t('gameBoard.clickToStart')}
            </text>
          </g>
        )}

        {state.isComplete && (
          <g>
            <rect
              x={VIEW_W / 2 - 90}
              y={VIEW_H / 2 - 22}
              width={180}
              height={44}
              rx={22}
              fill="#22d3ee"
              opacity={0.95}
            />
            <text
              x={VIEW_W / 2}
              y={VIEW_H / 2 + 6}
              textAnchor="middle"
              fill="#0b1120"
              fontSize={16}
              fontFamily="Nunito, sans-serif"
              fontWeight="800"
            >
              {t('gameBoard.solved')}
            </text>
          </g>
        )}
      </svg>

      {isPaused && (
        <div className="absolute inset-0 rounded-3xl flex items-center justify-center bg-black">
          <button
            onClick={onResume}
            className="hover:scale-110 active:scale-95 transition-transform"
          >
            <img src={playIconUrl} className="w-16 h-16" alt="Play" />
          </button>
        </div>
      )}
    </div>
  );
}
