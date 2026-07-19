import { GameNode, GameSegment } from '../types/game';

interface EdgeInfo {
  segmentId: string;
  to: string;
}

export function findNextHintNode(
  nodes: GameNode[],
  segments: GameSegment[],
  currentNode: string,
  segmentTraces: Record<string, number>,
  startNode: string
): string | null {
  const remaining = segments.filter((s) => (segmentTraces[s.id] ?? 0) < 2);
  if (remaining.length === 0) return startNode;

  const adj = buildAdjacency(nodes, remaining);
  const path = hierholzer(currentNode, adj);

  if (path.length >= 2) {
    return path[1];
  }
  return null;
}

function buildAdjacency(
  _nodes: GameNode[],
  segments: GameSegment[]
): Map<string, EdgeInfo[]> {
  const adj = new Map<string, EdgeInfo[]>();

  for (const seg of segments) {
    if (!adj.has(seg.from)) adj.set(seg.from, []);
    if (!adj.has(seg.to)) adj.set(seg.to, []);

    const edgeInfo: EdgeInfo = { segmentId: seg.id, to: seg.to };
    const edgeInfoRev: EdgeInfo = { segmentId: seg.id, to: seg.from };

    adj.get(seg.from)!.push(edgeInfo);
    adj.get(seg.to)!.push(edgeInfoRev);
  }

  return adj;
}

function hierholzer(start: string, adj: Map<string, EdgeInfo[]>): string[] {
  if (!adj.has(start) || adj.get(start)!.length === 0) return [start];

  const stack: string[] = [start];
  const path: string[] = [];

  const usedEdges = new Set<string>();

  while (stack.length > 0) {
    const v = stack[stack.length - 1];
    const edges = adj.get(v) || [];
    let found = false;

    for (const edge of edges) {
      if (!usedEdges.has(edge.segmentId)) {
        usedEdges.add(edge.segmentId);
        stack.push(edge.to);
        found = true;
        break;
      }
    }

    if (!found) {
      path.push(stack.pop()!);
    }
  }

  return path.reverse();
}

export function getReachableNodes(
  nodeId: string,
  segments: GameSegment[],
  segmentTraces: Record<string, number>
): string[] {
  const reachable: string[] = [];

  for (const seg of segments) {
    const traceCount = segmentTraces[seg.id] ?? 0;
    if (traceCount < 2) {
      if (seg.from === nodeId) reachable.push(seg.to);
      if (seg.to === nodeId) reachable.push(seg.from);
    }
  }

  return reachable;
}

export function getSegmentBetween(
  fromId: string,
  toId: string,
  segments: GameSegment[]
): GameSegment | undefined {
  return segments.find(
    (s) =>
      (s.from === fromId && s.to === toId) ||
      (s.from === toId && s.to === fromId)
  );
}

export function checkCompletion(
  segments: GameSegment[],
  segmentTraces: Record<string, number>,
  currentNode: string,
  startNode: string
): boolean {
  const allTraced = segments.every((s) => (segmentTraces[s.id] ?? 0) === 2);
  return allTraced && currentNode === startNode;
}
