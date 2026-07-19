import { Level } from '../types/game';

// All levels require an Eulerian circuit: every node must have even degree,
// and the graph must be connected. startNode is where the player begins AND
// must return to finish. Segments are traced bidirectionally (count = 2 when done).

export const LEVELS: Level[] = [

  // ─── EASY 1-20 ──────────────────────────────────────────────────────────────
  // 4-6 nodes, 4-7 segments, simple loops or lollipop circuits

  {
    // Simple square
    id: 1,
    difficulty: 'EASY',
    startNode: 'A',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 320, y: 80  },
      { id: 'C', x: 320, y: 420 },
      { id: 'D', x: 80,  y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DA', from: 'D', to: 'A' },
    ],
  },

  {
    // Triangle
    id: 2,
    difficulty: 'EASY',
    startNode: 'A',
    timeLimit: 12,
    nodes: [
      { id: 'A', x: 200, y: 80  },
      { id: 'B', x: 80,  y: 390 },
      { id: 'C', x: 320, y: 390 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CA', from: 'C', to: 'A' },
    ],
  },

  {
    // Diamond (4-node, 4 edges)
    id: 3,
    difficulty: 'EASY',
    startNode: 'A',
    nodes: [
      { id: 'A', x: 200, y: 80  },
      { id: 'B', x: 80,  y: 250 },
      { id: 'C', x: 320, y: 250 },
      { id: 'D', x: 200, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'AC', from: 'A', to: 'C' },
      { id: 'BD', from: 'B', to: 'D' },
      { id: 'CD', from: 'C', to: 'D' },
    ],
  },

  {
    // House shape: square + apex (all even degree)
    // Locked-segment mode: EA (left roof) is locked and must be navigated around.
    id: 4,
    difficulty: 'EASY',
    startNode: 'E',
    lockedSegments: ['EA'],
    nodes: [
      { id: 'A', x: 80,  y: 250 },
      { id: 'B', x: 320, y: 250 },
      { id: 'C', x: 320, y: 420 },
      { id: 'D', x: 80,  y: 420 },
      { id: 'E', x: 200, y: 80  },
    ],
    segments: [
      { id: 'EA', from: 'E', to: 'A' },
      { id: 'EB', from: 'E', to: 'B' },
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DA', from: 'D', to: 'A' },
    ],
  },

  {
    // Inverted triangle (apex at bottom)
    id: 5,
    difficulty: 'EASY',
    startNode: 'A',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 320, y: 80  },
      { id: 'C', x: 200, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CA', from: 'C', to: 'A' },
    ],
  },

  {
    // Z shape: 4 nodes forming a Z circuit
    id: 6,
    difficulty: 'EASY',
    startNode: 'A',
    timeLimit: 15,
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 320, y: 80  },
      { id: 'C', x: 80,  y: 420 },
      { id: 'D', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BD', from: 'B', to: 'D' },
      { id: 'DC', from: 'D', to: 'C' },
      { id: 'CA', from: 'C', to: 'A' },
      { id: 'BC', from: 'B', to: 'C' },
    ],
  },

  {
    // Pentagon circuit
    id: 7,
    difficulty: 'EASY',
    startNode: 'A',
    nodes: [
      { id: 'A', x: 200, y: 70  },
      { id: 'B', x: 330, y: 175 },
      { id: 'C', x: 280, y: 390 },
      { id: 'D', x: 120, y: 390 },
      { id: 'E', x: 70,  y: 175 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EA', from: 'E', to: 'A' },
    ],
  },

  {
    // Square with one diagonal (degree: A=3→odd — fix: add second diagonal)
    // Actually: two diagonals make all nodes degree 3→odd. Use square + center.
    // Star of 4: center connects all 4 corners → degree 2 per corner, degree 4 center. + outer square.
    id: 8,
    difficulty: 'EASY',
    startNode: 'A',
    lockedSegments: ['AE'],
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 320, y: 80  },
      { id: 'C', x: 320, y: 420 },
      { id: 'D', x: 80,  y: 420 },
      { id: 'E', x: 200, y: 250 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DA', from: 'D', to: 'A' },
      { id: 'AE', from: 'A', to: 'E' },
      { id: 'CE', from: 'C', to: 'E' },
    ],
  },

  {
    // Simple bowtie: two triangles sharing center node
    id: 9,
    difficulty: 'EASY',
    startNode: 'C',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 80,  y: 420 },
      { id: 'C', x: 200, y: 250 },
      { id: 'D', x: 320, y: 80  },
      { id: 'E', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AC', from: 'A', to: 'C' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'DC', from: 'D', to: 'C' },
      { id: 'EC', from: 'E', to: 'C' },
      { id: 'DE', from: 'D', to: 'E' },
    ],
  },

  {
    // L-shape circuit: 4 nodes
    id: 10,
    difficulty: 'EASY',
    startNode: 'A',
    timeLimit: 17,
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 80,  y: 250 },
      { id: 'C', x: 80,  y: 420 },
      { id: 'D', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DA', from: 'D', to: 'A' },
      { id: 'BD', from: 'B', to: 'D' },
    ],
  },

  {
    // Wide rectangle
    id: 11,
    difficulty: 'EASY',
    startNode: 'A',
    nodes: [
      { id: 'A', x: 80,  y: 150 },
      { id: 'B', x: 200, y: 150 },
      { id: 'C', x: 320, y: 150 },
      { id: 'D', x: 320, y: 350 },
      { id: 'E', x: 80,  y: 350 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EA', from: 'E', to: 'A' },
      { id: 'BD', from: 'B', to: 'D' },
    ],
  },

  {
    // Rectangle with mid-point on left side
    id: 12,
    difficulty: 'EASY',
    startNode: 'A',
    lockedSegments: ['EA'],
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 320, y: 80  },
      { id: 'C', x: 320, y: 420 },
      { id: 'D', x: 80,  y: 420 },
      { id: 'E', x: 80,  y: 250 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EA', from: 'E', to: 'A' },
      { id: 'EB', from: 'E', to: 'B' },
    ],
  },

  {
    // Kite shape
    id: 13,
    difficulty: 'EASY',
    startNode: 'A',
    nodes: [
      { id: 'A', x: 200, y: 80  },
      { id: 'B', x: 80,  y: 250 },
      { id: 'C', x: 320, y: 250 },
      { id: 'D', x: 200, y: 420 },
      { id: 'E', x: 200, y: 250 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'AC', from: 'A', to: 'C' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'CE', from: 'C', to: 'E' },
      { id: 'ED', from: 'E', to: 'D' },
      { id: 'BD', from: 'B', to: 'D' },
    ],
  },

  {
    // Step pattern
    id: 14,
    difficulty: 'EASY',
    startNode: 'A',
    timeLimit: 13,
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 200, y: 250 },
      { id: 'D', x: 320, y: 250 },
      { id: 'E', x: 320, y: 420 },
      { id: 'F', x: 80,  y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'FA', from: 'F', to: 'A' },
    ],
  },

  {
    // Square with both diagonals (K4 graph — all degree 3, odd — fix with outer loop)
    // Use: 4-node cycle + center spine
    id: 15,
    difficulty: 'EASY',
    startNode: 'A',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 320, y: 80  },
      { id: 'C', x: 200, y: 250 },
      { id: 'D', x: 80,  y: 420 },
      { id: 'E', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'AC', from: 'A', to: 'C' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'CE', from: 'C', to: 'E' },
      { id: 'DE', from: 'D', to: 'E' },
    ],
  },

  {
    // Hexagon
    id: 16,
    difficulty: 'EASY',
    startNode: 'A',
    lockedSegments: ['CD'],
    nodes: [
      { id: 'A', x: 200, y: 70  },
      { id: 'B', x: 320, y: 150 },
      { id: 'C', x: 320, y: 330 },
      { id: 'D', x: 200, y: 420 },
      { id: 'E', x: 80,  y: 330 },
      { id: 'F', x: 80,  y: 150 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'FA', from: 'F', to: 'A' },
    ],
  },

  {
    // T-bar loop
    id: 17,
    difficulty: 'EASY',
    startNode: 'D',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 320, y: 80  },
      { id: 'D', x: 200, y: 250 },
      { id: 'E', x: 200, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'BD', from: 'B', to: 'D' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EA', from: 'E', to: 'A' },
    ],
  },

  {
    // Fish shape: triangle + tail
    id: 18,
    difficulty: 'EASY',
    startNode: 'A',
    timeLimit: 13,
    nodes: [
      { id: 'A', x: 80,  y: 250 },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 200, y: 420 },
      { id: 'D', x: 320, y: 250 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'AC', from: 'A', to: 'C' },
      { id: 'BD', from: 'B', to: 'D' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'BC', from: 'B', to: 'C' },
    ],
  },

  {
    // Triangle with central hub (three inner spokes to the centroid)
    id: 19,
    difficulty: 'EASY',
    startNode: 'A',
    nodes: [
      { id: 'A', x: 200, y: 80  },
      { id: 'B', x: 80,  y: 400 },
      { id: 'C', x: 320, y: 400 },
      { id: 'D', x: 200, y: 293 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CA', from: 'C', to: 'A' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'BD', from: 'B', to: 'D' },
      { id: 'CD', from: 'C', to: 'D' },
    ],
  },

  {
    // Envelope (house upside-down)
    id: 20,
    difficulty: 'EASY',
    startNode: 'A',
    lockedSegments: ['DE'],
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 320, y: 80  },
      { id: 'C', x: 320, y: 300 },
      { id: 'D', x: 200, y: 420 },
      { id: 'E', x: 80,  y: 300 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EA', from: 'E', to: 'A' },
      { id: 'AD', from: 'A', to: 'D' },
    ],
  },

  // ─── MEDIUM 21-40 ───────────────────────────────────────────────────────────
  // 6-9 nodes, 7-12 segments, grid-like with meaningful choices

  {
    // 2x3 grid (existing level 2 re-numbered)
    id: 21,
    difficulty: 'MEDIUM',
    startNode: 'C',
    nodes: [
      { id: 'A', x: 80,  y: 70  },
      { id: 'B', x: 320, y: 70  },
      { id: 'C', x: 80,  y: 230 },
      { id: 'D', x: 320, y: 230 },
      { id: 'E', x: 80,  y: 390 },
      { id: 'F', x: 320, y: 390 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'AC', from: 'A', to: 'C' },
      { id: 'BD', from: 'B', to: 'D' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'CE', from: 'C', to: 'E' },
      { id: 'DF', from: 'D', to: 'F' },
      { id: 'EF', from: 'E', to: 'F' },
    ],
  },

  {
    // 2x3 grid + diagonal
    id: 22,
    difficulty: 'MEDIUM',
    startNode: 'A',
    timeLimit: 35,
    nodes: [
      { id: 'A', x: 80,  y: 70  },
      { id: 'B', x: 320, y: 70  },
      { id: 'C', x: 80,  y: 230 },
      { id: 'D', x: 320, y: 230 },
      { id: 'E', x: 80,  y: 390 },
      { id: 'F', x: 320, y: 390 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'AC', from: 'A', to: 'C' },
      { id: 'BD', from: 'B', to: 'D' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'CE', from: 'C', to: 'E' },
      { id: 'DF', from: 'D', to: 'F' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'AF', from: 'A', to: 'F' },
    ],
  },

  {
    // 3-column top row + 2 bottom
    id: 23,
    difficulty: 'MEDIUM',
    startNode: 'B',
    nodes: [
      { id: 'A', x: 80,  y: 100 },
      { id: 'B', x: 200, y: 100 },
      { id: 'C', x: 320, y: 100 },
      { id: 'D', x: 80,  y: 300 },
      { id: 'E', x: 320, y: 300 },
      { id: 'F', x: 200, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'BD', from: 'B', to: 'D' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'CE', from: 'C', to: 'E' },
      { id: 'DF', from: 'D', to: 'F' },
      { id: 'EF', from: 'E', to: 'F' },
    ],
  },

  {
    // Ladder: 2x4 grid
    id: 24,
    difficulty: 'MEDIUM',
    startNode: 'A',
    lockedSegments: ['AC'],
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 320, y: 80  },
      { id: 'C', x: 80,  y: 215 },
      { id: 'D', x: 320, y: 215 },
      { id: 'E', x: 80,  y: 345 },
      { id: 'F', x: 320, y: 345 },
      { id: 'G', x: 80,  y: 420 },
      { id: 'H', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'AC', from: 'A', to: 'C' },
      { id: 'BD', from: 'B', to: 'D' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'CE', from: 'C', to: 'E' },
      { id: 'DF', from: 'D', to: 'F' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'EG', from: 'E', to: 'G' },
      { id: 'FH', from: 'F', to: 'H' },
      { id: 'GH', from: 'G', to: 'H' },
    ],
  },

  {
    // Cross with 4 arms
    id: 25,
    difficulty: 'MEDIUM',
    startNode: 'E',
    nodes: [
      { id: 'A', x: 200, y: 70  },
      { id: 'B', x: 80,  y: 250 },
      { id: 'C', x: 320, y: 250 },
      { id: 'D', x: 200, y: 420 },
      { id: 'E', x: 200, y: 250 },
    ],
    segments: [
      { id: 'AE', from: 'A', to: 'E' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'CE', from: 'C', to: 'E' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'AC', from: 'A', to: 'C' },
      { id: 'BD', from: 'B', to: 'D' },
      { id: 'CD', from: 'C', to: 'D' },
    ],
  },

  {
    // Hexagon with 3 long diagonals (Star of David skeleton)
    id: 26,
    difficulty: 'MEDIUM',
    startNode: 'A',
    timeLimit: 25,
    nodes: [
      { id: 'A', x: 200, y: 70  },
      { id: 'B', x: 330, y: 165 },
      { id: 'C', x: 330, y: 335 },
      { id: 'D', x: 200, y: 430 },
      { id: 'E', x: 70,  y: 335 },
      { id: 'F', x: 70,  y: 165 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'FA', from: 'F', to: 'A' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'CF', from: 'C', to: 'F' },
    ],
  },

  {
    // 3x3 partial: 7 nodes grid missing 2 corners
    id: 27,
    difficulty: 'MEDIUM',
    startNode: 'D',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 320, y: 80  },
      { id: 'D', x: 80,  y: 250 },
      { id: 'E', x: 320, y: 250 },
      { id: 'F', x: 200, y: 420 },
      { id: 'G', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'BF', from: 'B', to: 'F' },
      { id: 'CE', from: 'C', to: 'E' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'DF', from: 'D', to: 'F' },
      { id: 'EG', from: 'E', to: 'G' },
      { id: 'FG', from: 'F', to: 'G' },
    ],
  },

  {
    // Arrow/chevron pointing right
    id: 28,
    difficulty: 'MEDIUM',
    startNode: 'A',
    lockedSegments: ['BC'],
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 320, y: 250 },
      { id: 'D', x: 200, y: 420 },
      { id: 'E', x: 80,  y: 420 },
      { id: 'F', x: 200, y: 250 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EA', from: 'E', to: 'A' },
      { id: 'BF', from: 'B', to: 'F' },
      { id: 'DF', from: 'D', to: 'F' },
      { id: 'AF', from: 'A', to: 'F' },
    ],
  },

  {
    // 8-node wheel: center + 7-gon outer ring
    id: 29,
    difficulty: 'MEDIUM',
    startNode: 'A',
    nodes: [
      { id: 'A', x: 200, y: 70  },
      { id: 'B', x: 320, y: 140 },
      { id: 'C', x: 330, y: 310 },
      { id: 'D', x: 200, y: 400 },
      { id: 'E', x: 70,  y: 310 },
      { id: 'F', x: 80,  y: 140 },
      { id: 'G', x: 200, y: 250 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'FA', from: 'F', to: 'A' },
      { id: 'AG', from: 'A', to: 'G' },
      { id: 'CG', from: 'C', to: 'G' },
      { id: 'EG', from: 'E', to: 'G' },
    ],
  },

  {
    // Thick H-bar
    id: 30,
    difficulty: 'MEDIUM',
    startNode: 'A',
    timeLimit: 22,
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 80,  y: 250 },
      { id: 'C', x: 80,  y: 420 },
      { id: 'D', x: 320, y: 80  },
      { id: 'E', x: 320, y: 250 },
      { id: 'F', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'CF', from: 'C', to: 'F' },
      { id: 'AE', from: 'A', to: 'E' },
    ],
  },

  {
    // Hexagon with inner alternating triangle (Star of David variant)
    id: 31,
    difficulty: 'MEDIUM',
    startNode: 'B',
    nodes: [
      { id: 'A', x: 200, y: 60  },
      { id: 'B', x: 340, y: 160 },
      { id: 'C', x: 340, y: 340 },
      { id: 'D', x: 200, y: 440 },
      { id: 'E', x: 60,  y: 340 },
      { id: 'F', x: 60,  y: 160 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'FA', from: 'F', to: 'A' },
      { id: 'AC', from: 'A', to: 'C' },
      { id: 'CE', from: 'C', to: 'E' },
      { id: 'EA', from: 'E', to: 'A' },
    ],
  },

  {
    // Three-leaf clover: center hub with 3 triangular lobes
    id: 32,
    difficulty: 'MEDIUM',
    startNode: 'G',
    lockedSegments: ['GA'],
    nodes: [
      { id: 'A', x: 155, y: 75  },
      { id: 'B', x: 245, y: 75  },
      { id: 'C', x: 55,  y: 365 },
      { id: 'D', x: 100, y: 445 },
      { id: 'E', x: 300, y: 445 },
      { id: 'F', x: 345, y: 365 },
      { id: 'G', x: 200, y: 250 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'GA', from: 'G', to: 'A' },
      { id: 'GB', from: 'G', to: 'B' },
      { id: 'GC', from: 'G', to: 'C' },
      { id: 'GD', from: 'G', to: 'D' },
      { id: 'GE', from: 'G', to: 'E' },
      { id: 'GF', from: 'G', to: 'F' },
    ],
  },

  {
    // Pinwheel: 4 outer + 4 inner diagonals
    id: 33,
    difficulty: 'MEDIUM',
    startNode: 'A',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 320, y: 80  },
      { id: 'C', x: 320, y: 420 },
      { id: 'D', x: 80,  y: 420 },
      { id: 'E', x: 200, y: 250 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DA', from: 'D', to: 'A' },
      { id: 'AE', from: 'A', to: 'E' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'CE', from: 'C', to: 'E' },
      { id: 'DE', from: 'D', to: 'E' },
    ],
  },

  {
    // Triangle pointing into rectangle (sharing apex node C)
    id: 34,
    difficulty: 'MEDIUM',
    startNode: 'A',
    timeLimit: 22,
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 80,  y: 420 },
      { id: 'C', x: 200, y: 250 },
      { id: 'D', x: 320, y: 80  },
      { id: 'E', x: 320, y: 420 },
      { id: 'F', x: 200, y: 80  },
      { id: 'G', x: 200, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'AC', from: 'A', to: 'C' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CF', from: 'C', to: 'F' },
      { id: 'CG', from: 'C', to: 'G' },
      { id: 'FD', from: 'F', to: 'D' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EG', from: 'E', to: 'G' },
    ],
  },

  {
    // Spiral grid (8 nodes, 11 segments)
    id: 35,
    difficulty: 'MEDIUM',
    startNode: 'A',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 320, y: 80  },
      { id: 'D', x: 320, y: 250 },
      { id: 'E', x: 320, y: 420 },
      { id: 'F', x: 200, y: 420 },
      { id: 'G', x: 80,  y: 420 },
      { id: 'H', x: 80,  y: 250 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'FG', from: 'F', to: 'G' },
      { id: 'GH', from: 'G', to: 'H' },
      { id: 'HA', from: 'H', to: 'A' },
      { id: 'BH', from: 'B', to: 'H' },
      { id: 'BD', from: 'B', to: 'D' },
      { id: 'BF', from: 'B', to: 'F' },
    ],
  },

  {
    // Hexagon with inner triangle (alternating skip-one chords)
    id: 36,
    difficulty: 'MEDIUM',
    startNode: 'B',
    lockedSegments: ['AC'],
    nodes: [
      { id: 'A', x: 200, y: 70  },
      { id: 'B', x: 330, y: 165 },
      { id: 'C', x: 330, y: 335 },
      { id: 'D', x: 200, y: 430 },
      { id: 'E', x: 70,  y: 335 },
      { id: 'F', x: 70,  y: 165 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'FA', from: 'F', to: 'A' },
      { id: 'AC', from: 'A', to: 'C' },
      { id: 'CE', from: 'C', to: 'E' },
      { id: 'EA', from: 'E', to: 'A' },
    ],
  },

  {
    // Spider web (center + 4 outer + 4 cross spokes)
    id: 37,
    difficulty: 'MEDIUM',
    startNode: 'E',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 320, y: 80  },
      { id: 'C', x: 320, y: 420 },
      { id: 'D', x: 80,  y: 420 },
      { id: 'E', x: 200, y: 250 },
      { id: 'F', x: 200, y: 80  },
      { id: 'G', x: 320, y: 250 },
    ],
    segments: [
      { id: 'AF', from: 'A', to: 'F' },
      { id: 'FB', from: 'F', to: 'B' },
      { id: 'BG', from: 'B', to: 'G' },
      { id: 'GC', from: 'G', to: 'C' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'DA', from: 'D', to: 'A' },
      { id: 'AE', from: 'A', to: 'E' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'CE', from: 'C', to: 'E' },
      { id: 'DE', from: 'D', to: 'E' },
    ],
  },

  {
    // Dumbbell with wings: two hubs connected by a bridge, each hub with two outer petals
    id: 38,
    difficulty: 'MEDIUM',
    startNode: 'G',
    timeLimit: 22,
    nodes: [
      { id: 'G', x: 130, y: 250 },
      { id: 'H', x: 270, y: 250 },
      { id: 'A', x: 60,  y: 120 },
      { id: 'B', x: 60,  y: 380 },
      { id: 'C', x: 200, y: 100 },
      { id: 'D', x: 340, y: 120 },
      { id: 'E', x: 340, y: 380 },
    ],
    segments: [
      { id: 'GA', from: 'G', to: 'A' },
      { id: 'GB', from: 'G', to: 'B' },
      { id: 'GH', from: 'G', to: 'H' },
      { id: 'GC', from: 'G', to: 'C' },
      { id: 'HC', from: 'H', to: 'C' },
      { id: 'HD', from: 'H', to: 'D' },
      { id: 'HE', from: 'H', to: 'E' },
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'DE', from: 'D', to: 'E' },
    ],
  },

  {
    // Grid 3x2 full (6 nodes, 7 edges) with cross diagonal
    id: 39,
    difficulty: 'MEDIUM',
    startNode: 'B',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 320, y: 80  },
      { id: 'D', x: 80,  y: 420 },
      { id: 'E', x: 200, y: 420 },
      { id: 'F', x: 320, y: 420 },
      { id: 'G', x: 200, y: 250 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'CF', from: 'C', to: 'F' },
      { id: 'BG', from: 'B', to: 'G' },
      { id: 'DG', from: 'D', to: 'G' },
      { id: 'FG', from: 'F', to: 'G' },
      { id: 'AG', from: 'A', to: 'G' },
    ],
  },

  {
    // 3x3 partial missing one corner, rich with diagonals
    id: 40,
    difficulty: 'MEDIUM',
    startNode: 'E',
    lockedSegments: ['DE'],
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 320, y: 80  },
      { id: 'D', x: 80,  y: 250 },
      { id: 'E', x: 200, y: 250 },
      { id: 'F', x: 320, y: 250 },
      { id: 'G', x: 80,  y: 420 },
      { id: 'H', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'CF', from: 'C', to: 'F' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'DG', from: 'D', to: 'G' },
      { id: 'FH', from: 'F', to: 'H' },
      { id: 'GH', from: 'G', to: 'H' },
      { id: 'AE', from: 'A', to: 'E' },
      { id: 'EH', from: 'E', to: 'H' },
    ],
  },

  // ─── HARD 41-50 ─────────────────────────────────────────────────────────────
  // 9-13 nodes, 13-20 segments, dense graphs with many routing choices

  {
    // Full 3x3 grid (9 nodes, 12 edges)
    id: 41,
    difficulty: 'HARD',
    startNode: 'E',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 320, y: 80  },
      { id: 'D', x: 80,  y: 250 },
      { id: 'E', x: 200, y: 250 },
      { id: 'F', x: 320, y: 250 },
      { id: 'G', x: 80,  y: 420 },
      { id: 'H', x: 200, y: 420 },
      { id: 'I', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'GH', from: 'G', to: 'H' },
      { id: 'HI', from: 'H', to: 'I' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'DG', from: 'D', to: 'G' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'EH', from: 'E', to: 'H' },
      { id: 'CF', from: 'C', to: 'F' },
      { id: 'FI', from: 'F', to: 'I' },
    ],
  },

  {
    // Full 3x3 + 2 diagonals
    id: 42,
    difficulty: 'HARD',
    startNode: 'A',
    timeLimit: 35,
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 320, y: 80  },
      { id: 'D', x: 80,  y: 250 },
      { id: 'E', x: 200, y: 250 },
      { id: 'F', x: 320, y: 250 },
      { id: 'G', x: 80,  y: 420 },
      { id: 'H', x: 200, y: 420 },
      { id: 'I', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'GH', from: 'G', to: 'H' },
      { id: 'HI', from: 'H', to: 'I' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'DG', from: 'D', to: 'G' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'EH', from: 'E', to: 'H' },
      { id: 'CF', from: 'C', to: 'F' },
      { id: 'FI', from: 'F', to: 'I' },
      { id: 'AE', from: 'A', to: 'E' },
      { id: 'EI', from: 'E', to: 'I' },
    ],
  },

  {
    // 3x3 + 4 diagonals (center hub)
    id: 43,
    difficulty: 'HARD',
    startNode: 'E',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 320, y: 80  },
      { id: 'D', x: 80,  y: 250 },
      { id: 'E', x: 200, y: 250 },
      { id: 'F', x: 320, y: 250 },
      { id: 'G', x: 80,  y: 420 },
      { id: 'H', x: 200, y: 420 },
      { id: 'I', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'GH', from: 'G', to: 'H' },
      { id: 'HI', from: 'H', to: 'I' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'DG', from: 'D', to: 'G' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'EH', from: 'E', to: 'H' },
      { id: 'CF', from: 'C', to: 'F' },
      { id: 'FI', from: 'F', to: 'I' },
      { id: 'AE', from: 'A', to: 'E' },
      { id: 'CE', from: 'C', to: 'E' },
      { id: 'GE', from: 'G', to: 'E' },
      { id: 'IE', from: 'I', to: 'E' },
    ],
  },

  {
    // 3x4 ladder (10 nodes, 13 edges)
    id: 44,
    difficulty: 'HARD',
    startNode: 'A',
    lockedSegments: ['IJ'],
    nodes: [
      { id: 'A', x: 80,  y: 70  },
      { id: 'B', x: 320, y: 70  },
      { id: 'C', x: 80,  y: 190 },
      { id: 'D', x: 320, y: 190 },
      { id: 'E', x: 80,  y: 305 },
      { id: 'F', x: 320, y: 305 },
      { id: 'G', x: 80,  y: 420 },
      { id: 'H', x: 320, y: 420 },
      { id: 'I', x: 200, y: 70  },
      { id: 'J', x: 200, y: 420 },
    ],
    segments: [
      { id: 'AI', from: 'A', to: 'I' },
      { id: 'IB', from: 'I', to: 'B' },
      { id: 'AC', from: 'A', to: 'C' },
      { id: 'BD', from: 'B', to: 'D' },
      { id: 'CD', from: 'C', to: 'D' },
      { id: 'CE', from: 'C', to: 'E' },
      { id: 'DF', from: 'D', to: 'F' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'EG', from: 'E', to: 'G' },
      { id: 'FH', from: 'F', to: 'H' },
      { id: 'GJ', from: 'G', to: 'J' },
      { id: 'JH', from: 'J', to: 'H' },
      { id: 'IJ', from: 'I', to: 'J' },
    ],
  },

  {
    // 3x3 with extra outer connections
    id: 45,
    difficulty: 'HARD',
    startNode: 'B',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 320, y: 80  },
      { id: 'D', x: 80,  y: 250 },
      { id: 'E', x: 200, y: 250 },
      { id: 'F', x: 320, y: 250 },
      { id: 'G', x: 80,  y: 420 },
      { id: 'H', x: 200, y: 420 },
      { id: 'I', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'GH', from: 'G', to: 'H' },
      { id: 'HI', from: 'H', to: 'I' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'DG', from: 'D', to: 'G' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'EH', from: 'E', to: 'H' },
      { id: 'CF', from: 'C', to: 'F' },
      { id: 'FI', from: 'F', to: 'I' },
      { id: 'BF', from: 'B', to: 'F' },
      { id: 'DH', from: 'D', to: 'H' },
    ],
  },

  {
    // Irregular dense 10-node graph
    id: 46,
    difficulty: 'HARD',
    startNode: 'E',
    timeLimit: 40,
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 320, y: 80  },
      { id: 'D', x: 80,  y: 250 },
      { id: 'E', x: 200, y: 250 },
      { id: 'F', x: 320, y: 250 },
      { id: 'G', x: 80,  y: 420 },
      { id: 'H', x: 200, y: 420 },
      { id: 'I', x: 320, y: 420 },
      { id: 'J', x: 200, y: 165 },
    ],
    segments: [
      { id: 'AJ', from: 'A', to: 'J' },
      { id: 'JB', from: 'J', to: 'B' },
      { id: 'JC', from: 'J', to: 'C' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'CF', from: 'C', to: 'F' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'DG', from: 'D', to: 'G' },
      { id: 'EH', from: 'E', to: 'H' },
      { id: 'FI', from: 'F', to: 'I' },
      { id: 'GH', from: 'G', to: 'H' },
      { id: 'HI', from: 'H', to: 'I' },
      { id: 'JE', from: 'J', to: 'E' },
      { id: 'BF', from: 'B', to: 'F' },
      { id: 'DH', from: 'D', to: 'H' },
    ],
  },

  {
    // 3x3 with 3-column extra mid row (11 nodes)
    id: 47,
    difficulty: 'HARD',
    startNode: 'F',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 320, y: 80  },
      { id: 'D', x: 80,  y: 190 },
      { id: 'E', x: 200, y: 190 },
      { id: 'F', x: 320, y: 190 },
      { id: 'G', x: 80,  y: 305 },
      { id: 'H', x: 200, y: 305 },
      { id: 'I', x: 320, y: 305 },
      { id: 'J', x: 80,  y: 420 },
      { id: 'K', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'CF', from: 'C', to: 'F' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'DG', from: 'D', to: 'G' },
      { id: 'EH', from: 'E', to: 'H' },
      { id: 'FI', from: 'F', to: 'I' },
      { id: 'GH', from: 'G', to: 'H' },
      { id: 'HI', from: 'H', to: 'I' },
      { id: 'GJ', from: 'G', to: 'J' },
      { id: 'IK', from: 'I', to: 'K' },
      { id: 'JK', from: 'J', to: 'K' },
      { id: 'BG', from: 'B', to: 'G' },
      { id: 'DI', from: 'D', to: 'I' },
      { id: 'FH', from: 'F', to: 'H' },
    ],
  },

  {
    // Maze-like 11-node graph
    id: 48,
    difficulty: 'HARD',
    startNode: 'A',
    lockedSegments: ['EH'],
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 320, y: 80  },
      { id: 'D', x: 80,  y: 190 },
      { id: 'E', x: 200, y: 190 },
      { id: 'F', x: 320, y: 190 },
      { id: 'G', x: 80,  y: 305 },
      { id: 'H', x: 200, y: 305 },
      { id: 'I', x: 320, y: 305 },
      { id: 'J', x: 80,  y: 420 },
      { id: 'K', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'CF', from: 'C', to: 'F' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'DG', from: 'D', to: 'G' },
      { id: 'EH', from: 'E', to: 'H' },
      { id: 'FI', from: 'F', to: 'I' },
      { id: 'GH', from: 'G', to: 'H' },
      { id: 'HI', from: 'H', to: 'I' },
      { id: 'GJ', from: 'G', to: 'J' },
      { id: 'IK', from: 'I', to: 'K' },
      { id: 'JK', from: 'J', to: 'K' },
      { id: 'BF', from: 'B', to: 'F' },
      { id: 'DH', from: 'D', to: 'H' },
      { id: 'HK', from: 'H', to: 'K' },
    ],
  },

  {
    // Dense 12-node irregular (3x4 full grid)
    id: 49,
    difficulty: 'HARD',
    startNode: 'G',
    nodes: [
      { id: 'A', x: 80,  y: 80  },
      { id: 'B', x: 200, y: 80  },
      { id: 'C', x: 320, y: 80  },
      { id: 'D', x: 80,  y: 193 },
      { id: 'E', x: 200, y: 193 },
      { id: 'F', x: 320, y: 193 },
      { id: 'G', x: 80,  y: 307 },
      { id: 'H', x: 200, y: 307 },
      { id: 'I', x: 320, y: 307 },
      { id: 'J', x: 80,  y: 420 },
      { id: 'K', x: 200, y: 420 },
      { id: 'L', x: 320, y: 420 },
    ],
    segments: [
      { id: 'AB', from: 'A', to: 'B' },
      { id: 'BC', from: 'B', to: 'C' },
      { id: 'DE', from: 'D', to: 'E' },
      { id: 'EF', from: 'E', to: 'F' },
      { id: 'GH', from: 'G', to: 'H' },
      { id: 'HI', from: 'H', to: 'I' },
      { id: 'JK', from: 'J', to: 'K' },
      { id: 'KL', from: 'K', to: 'L' },
      { id: 'AD', from: 'A', to: 'D' },
      { id: 'DG', from: 'D', to: 'G' },
      { id: 'GJ', from: 'G', to: 'J' },
      { id: 'BE', from: 'B', to: 'E' },
      { id: 'EH', from: 'E', to: 'H' },
      { id: 'HK', from: 'H', to: 'K' },
      { id: 'CF', from: 'C', to: 'F' },
      { id: 'FI', from: 'F', to: 'I' },
      { id: 'IL', from: 'I', to: 'L' },
      { id: 'AE', from: 'A', to: 'E' },
      { id: 'EI', from: 'E', to: 'I' },
    ],
  },

  {
    // Hexagonal star: outer ring + inner hexagon + center hub
    id: 50,
    difficulty: 'HARD',
    startNode: 'A',
    timeLimit: 50,
    nodes: [
      { id: 'A', x: 200, y: 250 },
      { id: 'B', x: 200, y: 95  },
      { id: 'C', x: 334, y: 173 },
      { id: 'D', x: 334, y: 328 },
      { id: 'E', x: 200, y: 405 },
      { id: 'F', x: 66,  y: 328 },
      { id: 'G', x: 66,  y: 173 },
      { id: 'H', x: 244, y: 174 },
      { id: 'I', x: 288, y: 250 },
      { id: 'J', x: 244, y: 326 },
      { id: 'K', x: 156, y: 326 },
      { id: 'L', x: 112, y: 250 },
      { id: 'M', x: 156, y: 174 },
    ],
    segments: [
      { id: 'BH', from: 'B', to: 'H' },
      { id: 'BM', from: 'B', to: 'M' },
      { id: 'CH', from: 'C', to: 'H' },
      { id: 'CI', from: 'C', to: 'I' },
      { id: 'DI', from: 'D', to: 'I' },
      { id: 'DJ', from: 'D', to: 'J' },
      { id: 'EJ', from: 'E', to: 'J' },
      { id: 'EK', from: 'E', to: 'K' },
      { id: 'FK', from: 'F', to: 'K' },
      { id: 'FL', from: 'F', to: 'L' },
      { id: 'GL', from: 'G', to: 'L' },
      { id: 'GM', from: 'G', to: 'M' },
      { id: 'JL', from: 'J', to: 'L' },
      { id: 'LH', from: 'L', to: 'H' },
      { id: 'KM', from: 'K', to: 'M' },
      { id: 'MI', from: 'M', to: 'I' },
      { id: 'AH', from: 'A', to: 'H' },
      { id: 'AI', from: 'A', to: 'I' },
      { id: 'AJ', from: 'A', to: 'J' },
      { id: 'AK', from: 'A', to: 'K' },
    ],
  },
];

export const getDifficultyColor = (difficulty: string): string => {
  switch (difficulty) {
    case 'EASY': return '#f5a126';
    case 'MEDIUM': return '#44ec9d';
    case 'HARD': return '#ef4444';
    default: return '#f5a126';
  }
};
