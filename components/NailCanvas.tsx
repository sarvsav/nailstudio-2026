import React, { useRef } from 'react';
import { NailConfig, StickerItem } from '../types';
import { NAIL_SHAPES } from '../constants';

interface NailCanvasProps {
  config: NailConfig;
  isSelected: boolean;
  onClick: () => void;
  onStickerUpdate?: (stickerId: string, updates: Partial<StickerItem>) => void;
  width?: number;
  height?: number;
}

export const NailCanvas: React.FC<NailCanvasProps> = ({ 
  config, 
  isSelected, 
  onClick,
  onStickerUpdate,
  width = 120,
  height = 400
}) => {
  const shapeData = NAIL_SHAPES.find(s => s.id === config.shape) || NAIL_SHAPES[0];
  const maskId = `mask-${config.id}-${config.shape}`;
  const svgRef = useRef<SVGSVGElement>(null);
  
  // Interaction State
  const activePointers = useRef(new Map<number, { x: number; y: number }>());
  const activeStickerId = useRef<string | null>(null);
  const gestureStart = useRef<{
    sticker: StickerItem;
    center: { x: number; y: number }; // Screen coords
    dist: number;
    angle: number;
    svgPoint: { x: number; y: number }; // SVG coords for translation anchor
  } | null>(null);

  // Helper: Convert screen to SVG coords
  const getSVGPoint = (clientX: number, clientY: number) => {
    if (!svgRef.current) return { x: 0, y: 0 };
    const pt = svgRef.current.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    return pt.matrixTransform(svgRef.current.getScreenCTM()!.inverse());
  };

  // Helper: Get distance between two points
  const getDist = (p1: { x: number; y: number }, p2: { x: number; y: number }) => {
    return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
  };

  // Helper: Get angle between two points
  const getAngle = (p1: { x: number; y: number }, p2: { x: number; y: number }) => {
    return Math.atan2(p2.y - p1.y, p2.x - p1.x) * (180 / Math.PI);
  };

  const handlePointerDown = (e: React.PointerEvent, sticker: StickerItem) => {
    e.preventDefault();
    e.stopPropagation();
    onClick(); // Select this nail

    const target = e.target as Element;
    target.setPointerCapture(e.pointerId);
    
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    
    // Initialize gesture if new interaction
    if (!activeStickerId.current || activeStickerId.current !== sticker.id) {
      activeStickerId.current = sticker.id;
    }

    // Capture initial state for relative calculations
    updateGestureState(sticker);
  };

  const updateGestureState = (sticker: StickerItem) => {
    const pointers: { x: number; y: number }[] = Array.from(activePointers.current.values());
    if (pointers.length === 0) return;

    // Calculate center of all pointers
    const cx = pointers.reduce((sum, p) => sum + p.x, 0) / pointers.length;
    const cy = pointers.reduce((sum, p) => sum + p.y, 0) / pointers.length;
    
    let dist = 0;
    let angle = 0;

    if (pointers.length >= 2) {
      dist = getDist(pointers[0], pointers[1]);
      angle = getAngle(pointers[0], pointers[1]);
    }

    const svgPt = getSVGPoint(cx, cy);

    gestureStart.current = {
      sticker: { ...sticker },
      center: { x: cx, y: cy },
      dist,
      angle,
      svgPoint: { x: svgPt.x, y: svgPt.y }
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!activePointers.current.has(e.pointerId) || !gestureStart.current || !onStickerUpdate) return;
    e.preventDefault();
    e.stopPropagation();

    // Update pointer position
    activePointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const pointers: { x: number; y: number }[] = Array.from(activePointers.current.values());
    const start = gestureStart.current;

    // Calculate new center
    const cx = pointers.reduce((sum, p) => sum + p.x, 0) / pointers.length;
    const cy = pointers.reduce((sum, p) => sum + p.y, 0) / pointers.length;
    const currentSvgPt = getSVGPoint(cx, cy);

    // Calculate deltas
    const dx = currentSvgPt.x - start.svgPoint.x;
    const dy = currentSvgPt.y - start.svgPoint.y;

    let newScale = start.sticker.scale;
    let newRotation = start.sticker.rotation;

    if (pointers.length >= 2) {
      const newDist = getDist(pointers[0], pointers[1]);
      const newAngle = getAngle(pointers[0], pointers[1]);
      
      // Avoid division by zero or jitter with very close fingers
      if (start.dist > 10) {
        newScale = start.sticker.scale * (newDist / start.dist);
      }
      newRotation = start.sticker.rotation + (newAngle - start.angle);
    }

    onStickerUpdate(start.sticker.id, {
      x: start.sticker.x + dx,
      y: start.sticker.y + dy,
      scale: newScale,
      rotation: newRotation
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    activePointers.current.delete(e.pointerId);
    const target = e.target as Element;
    if (target.hasPointerCapture(e.pointerId)) {
      target.releasePointerCapture(e.pointerId);
    }

    if (activePointers.current.size === 0) {
      activeStickerId.current = null;
      gestureStart.current = null;
    } else {
      // If one finger remains, reset gesture baseline to prevent jump
      const currentSticker = config.stickers.find(s => s.id === activeStickerId.current);
      if (currentSticker) updateGestureState(currentSticker);
    }
  };

  const handleWheel = (e: React.WheelEvent, sticker: StickerItem) => {
    e.preventDefault();
    e.stopPropagation();
    if (!onStickerUpdate) return;

    if (e.shiftKey) {
      // Rotate
      onStickerUpdate(sticker.id, {
        rotation: sticker.rotation + (e.deltaY > 0 ? 5 : -5)
      });
    } else {
      // Scale
      const scaleFactor = e.deltaY > 0 ? 0.9 : 1.1;
      onStickerUpdate(sticker.id, {
        scale: Math.max(0.1, sticker.scale * scaleFactor)
      });
    }
  };

  // Detect if the texture is a preset SVG pattern (should be tiled) or an image (should cover)
  const isSvgPattern = config.texture?.startsWith('data:image/svg+xml');

  // Scale calculations for SVG patterns
  // Base pattern size is 20, scaled by user preference
  const patternSize = 20 * (config.textureScale || 1);
  const opacity = config.textureOpacity ?? 0.8;

  return (
    <div 
      className={`relative cursor-pointer transition-all duration-300 ${isSelected ? 'scale-105 z-10' : 'hover:scale-102'}`}
      onClick={onClick}
      style={{ width, height }}
    >
      <svg 
        ref={svgRef}
        viewBox="0 0 100 400" 
        width="100%" 
        height="100%" 
        className="overflow-visible"
        style={{ touchAction: 'none' }}
      >
        <defs>
          <clipPath id={maskId}>
            <path d={shapeData.path} />
          </clipPath>
          
          <filter id={`gloss-${config.id}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="blur" />
            <feSpecularLighting 
              in="blur" 
              surfaceScale="6" 
              specularConstant="1" 
              specularExponent="35" 
              lightingColor="#ffffff" 
              result="specular"
            >
              <fePointLight x="50" y="50" z="200" />
            </feSpecularLighting>
            <feComposite in="specular" in2="SourceAlpha" operator="in" result="composite" />
          </filter>

          <linearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#dcb495" />
            <stop offset="50%" stopColor="#eecfa1" />
            <stop offset="100%" stopColor="#dcb495" />
          </linearGradient>

          {/* Pattern Definition for SVG textures */}
          {isSvgPattern && config.texture && (
             <pattern 
               id={`tex-pattern-${config.id}`} 
               patternUnits="userSpaceOnUse" 
               width={patternSize} 
               height={patternSize}
             >
               <image 
                 href={config.texture} 
                 x="0" 
                 y="0" 
                 width={patternSize} 
                 height={patternSize} 
               />
             </pattern>
          )}
        </defs>

        {/* Finger Body (Behind Nail) */}
        <path 
          d="M 15,160 C 10,200 10,380 15,400 L 85,400 C 90,380 90,200 85,160 C 85,120 15,120 15,160"
          fill="url(#skinGradient)"
          stroke="#cba386"
          strokeWidth="1"
        />

        {/* Shadow under nail on the finger */}
        <path 
          d={shapeData.path} 
          fill="rgba(0,0,0,0.2)" 
          transform="translate(0, 5) scale(1.02)" 
          className="blur-sm"
        />

        {/* Main Nail Body */}
        <g clipPath={`url(#${maskId})`}>
          {/* Base Color */}
          <rect x="0" y="0" width="100" height="200" fill={config.color} />
          
          {/* Texture Overlay */}
          {config.texture && (
            isSvgPattern ? (
              // Tiled Pattern for Presets
              <rect 
                x="0" 
                y="0" 
                width="100" 
                height="200" 
                fill={`url(#tex-pattern-${config.id})`} 
                opacity={opacity}
              />
            ) : (
              // Full cover for AI images or others (fallback for safety)
              <image 
                href={config.texture} 
                x="0" 
                y="0" 
                width="100" 
                height="200" 
                preserveAspectRatio="xMidYMid slice" 
                opacity={opacity}
              />
            )
          )}

          {/* Stickers Layer */}
          {config.stickers.map((sticker) => (
            <text
              key={sticker.id}
              x={sticker.x}
              y={sticker.y}
              fontSize={30 * sticker.scale}
              textAnchor="middle"
              dominantBaseline="middle"
              transform={`rotate(${sticker.rotation}, ${sticker.x}, ${sticker.y})`}
              className="cursor-move select-none"
              onPointerDown={(e) => handlePointerDown(e, sticker)}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onWheel={(e) => handleWheel(e, sticker)}
              style={{ touchAction: 'none' }}
            >
              {sticker.url}
            </text>
          ))}
          
          {/* Glossy Overlay */}
          <path 
            d={shapeData.path} 
            fill="#ffffff" 
            filter={`url(#gloss-${config.id})`}
            opacity={config.glossiness} 
            style={{ mixBlendMode: 'screen', pointerEvents: 'none' }}
          />
        </g>
        
        {/* Outline for selection visibility */}
        <path 
          d={shapeData.path} 
          fill="none" 
          stroke={isSelected ? '#22d3ee' : 'rgba(255,255,255,0.2)'} 
          strokeWidth={isSelected ? 3 : 1} 
          pointerEvents="none"
        />
      </svg>
      
      {isSelected && (
        <div className="absolute top-[45%] left-1/2 -translate-x-1/2 bg-cyan-900/90 text-cyan-200 text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap pointer-events-none z-20 shadow-lg border border-cyan-500/30">
          Selected
        </div>
      )}
    </div>
  );
};