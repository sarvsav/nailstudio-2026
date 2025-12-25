export type NailShape = 'square' | 'round' | 'stiletto' | 'almond' | 'coffin' | 'oval' | 'squoval';

export interface NailConfig {
  id: number;
  color: string;
  texture: string | null; // Base64 or URL
  textureScale: number;
  textureOpacity: number;
  stickers: StickerItem[];
  shape: NailShape;
  glossiness: number; // 0 to 1
}

export interface StickerItem {
  id: string;
  url: string; // Emoji or Image URL
  x: number;
  y: number;
  scale: number;
  rotation: number;
}

export interface GeneratedTexture {
  id: string;
  data: string;
  prompt: string;
}

export type ActiveTool = 'shape' | 'color' | 'pattern' | 'stickers';