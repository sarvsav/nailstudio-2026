import { NailShape } from "./types";

export const NAIL_SHAPES: { id: NailShape; label: string; path: string }[] = [
  { 
    id: 'square', 
    label: 'Square', 
    path: 'M 22,5 L 78,5 L 82,180 C 82,188 75,192 50,192 C 25,192 18,188 18,180 L 22,5 Z' 
  },
  { 
    id: 'squoval',
    label: 'Squoval',
    path: 'M 25,5 Q 50,2 75,5 L 80,180 C 80,188 75,192 50,192 C 25,192 20,188 20,180 L 25,5 Z'
  },
  { 
    id: 'round', 
    label: 'Round', 
    path: 'M 20,20 C 20,5 30,2 50,2 C 70,2 80,5 80,20 L 82,180 C 82,188 75,192 50,192 C 25,192 18,188 18,180 L 20,20 Z' 
  },
  {
    id: 'oval',
    label: 'Oval',
    path: 'M 50,2 C 70,2 80,30 80,60 L 82,180 C 82,188 75,192 50,192 C 25,192 18,188 18,180 L 20,60 C 20,30 30,2 50,2 Z'
  },
  {
    id: 'almond',
    label: 'Almond',
    path: 'M 50,2 C 65,2 80,40 80,80 L 82,180 C 82,188 75,192 50,192 C 25,192 18,188 18,180 L 20,80 C 20,40 35,2 50,2 Z'
  },
  {
    id: 'coffin',
    label: 'Coffin',
    path: 'M 35,2 L 65,2 L 85,60 L 82,180 C 82,188 75,192 50,192 C 25,192 18,188 18,180 L 15,60 L 35,2 Z'
  },
  { 
    id: 'stiletto', 
    label: 'Stiletto', 
    path: 'M 50,2 C 50,2 80,60 80,100 L 82,180 C 82,188 75,192 50,192 C 25,192 18,188 18,180 L 20,100 C 20,60 50,2 50,2 Z' 
  }
];

export const DEFAULT_COLORS = [
  '#f472b6', // Pink 400
  '#22d3ee', // Cyan 400
  '#a78bfa', // Violet 400
  '#facc15', // Yellow 400
  '#fb7185', // Rose 400
  '#34d399', // Emerald 400
  '#94a3b8', // Slate 400
  '#ffffff', // White
  '#000000', // Black
  '#e11d48', // Red 600
];

// SVG Patterns as Data URIs - High Visibility (Black, No Opacity)
const PATTERN_DOTS = `data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E`;
const PATTERN_STRIPES = `data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E`;
const PATTERN_CHECKER = `data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000'%3E%3Cpath d='M0 0h10v10H0zm10 10h10v10H10z'/%3E%3C/g%3E%3C/svg%3E`;
const PATTERN_GRID = `data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M 20 0 L 0 0 0 20' fill='none' stroke='%23000000' stroke-width='1.5'/%3E%3C/svg%3E`;
const PATTERN_HEARTS = `data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z' transform='scale(0.6) translate(8,8)' fill='%23000000'/%3E%3C/svg%3E`;
const PATTERN_STARS = `data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' transform='scale(0.6) translate(8,8)' fill='%23000000'/%3E%3C/svg%3E`;
const PATTERN_ZIGZAG = `data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 15 L10 5 L20 15' fill='none' stroke='%23000000' stroke-width='2'/%3E%3C/svg%3E`;
const PATTERN_CROSS = `data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 4v12M4 10h12' stroke='%23000000' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E`;

export const PRESET_TEXTURES = [
  { id: 'none', label: 'Solid', url: null },
  { id: 'dots', label: 'Dots', url: PATTERN_DOTS },
  { id: 'stripes', label: 'Stripes', url: PATTERN_STRIPES },
  { id: 'checker', label: 'Check', url: PATTERN_CHECKER },
  { id: 'grid', label: 'Grid', url: PATTERN_GRID },
  { id: 'hearts', label: 'Hearts', url: PATTERN_HEARTS },
  { id: 'stars', label: 'Stars', url: PATTERN_STARS },
  { id: 'zigzag', label: 'ZigZag', url: PATTERN_ZIGZAG },
  { id: 'cross', label: 'Cross', url: PATTERN_CROSS },
];

export const DEFAULT_STICKERS = [
  { id: '2026', url: '2026' },
  { id: 'tree', url: '🌲' },
  { id: 'horse', url: '🐎' }, // Year of the Horse 2026
  { id: 'firework', url: '🎇' },
  { id: 'cheers', url: '🥂' },
  { id: 'clock', url: '🕛' },
  { id: 'party', url: '🎉' },
  { id: 'diamond', url: '💎' },
  { id: 'star', url: '⭐' },
  { id: 'heart', url: '💖' },
  { id: 'alien', url: '👽' },
  { id: 'cool', url: '😎' },
  { id: 'money', url: '💸' },
  { id: 'rocket', url: '🚀' },
  { id: 'robot', url: '🤖' },
];

export const SAMPLE_PROMPTS = [
  "Holographic chrome 2026 cybernetic pattern",
  "Neon pink and blue electric lightning",
  "Futuristic circuit board gold and black",
  "Liquid metal mercury texture",
  "Glittering galaxy stars deep space"
];