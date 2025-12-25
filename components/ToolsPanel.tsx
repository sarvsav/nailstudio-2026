import React from 'react';
import { ActiveTool, NailShape } from '../types';
import { NAIL_SHAPES, DEFAULT_COLORS, DEFAULT_STICKERS, PRESET_TEXTURES } from '../constants';
import { Palette, Shapes, Sticker, Grid, SlidersHorizontal } from 'lucide-react';

interface ToolsPanelProps {
  activeTool: ActiveTool;
  setActiveTool: (t: ActiveTool) => void;
  onColorChange: (color: string) => void;
  onShapeChange: (shape: NailShape) => void;
  onStickerAdd: (stickerUrl: string) => void;
  currentGlossiness: number;
  onGlossinessChange: (value: number) => void;
  onTextureChange: (textureUrl: string | null) => void;
  currentTextureScale: number;
  onTextureScaleChange: (val: number) => void;
  currentTextureOpacity: number;
  onTextureOpacityChange: (val: number) => void;
}

export const ToolsPanel: React.FC<ToolsPanelProps> = ({
  activeTool,
  setActiveTool,
  onColorChange,
  onShapeChange,
  onStickerAdd,
  currentGlossiness,
  onGlossinessChange,
  onTextureChange,
  currentTextureScale,
  onTextureScaleChange,
  currentTextureOpacity,
  onTextureOpacityChange
}) => {

  return (
    <div className="bg-slate-900/95 backdrop-blur-xl border-t border-slate-700 p-4 pb-6 md:p-6 rounded-t-3xl md:rounded-3xl shadow-[0_-5px_30px_rgba(0,0,0,0.5)] w-full max-w-4xl mx-auto flex flex-col gap-4 md:gap-6 relative z-30">
      {/* Tab Navigation */}
      <div className="flex justify-between md:justify-center gap-2 md:gap-8 overflow-x-auto pb-2 scrollbar-hide px-1">
        <ToolButton 
          active={activeTool === 'color'} 
          onClick={() => setActiveTool('color')} 
          icon={<Palette size={18} />} 
          label="Polish" 
        />
        <ToolButton 
          active={activeTool === 'pattern'} 
          onClick={() => setActiveTool('pattern')} 
          icon={<Grid size={18} />} 
          label="Patterns" 
        />
        <ToolButton 
          active={activeTool === 'stickers'} 
          onClick={() => setActiveTool('stickers')} 
          icon={<Sticker size={18} />} 
          label="Decals" 
        />
        <ToolButton 
          active={activeTool === 'shape'} 
          onClick={() => setActiveTool('shape')} 
          icon={<Shapes size={18} />} 
          label="Shape" 
        />
      </div>

      {/* Tool Content Area */}
      <div className="min-h-[140px] md:min-h-[160px] animate-fade-in overflow-y-auto max-h-[250px] md:max-h-none scrollbar-hide">
        {activeTool === 'color' && (
          <div className="flex flex-col gap-5">
             {/* Glossiness Slider */}
             <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl border border-white/5 mx-1">
               <label className="text-xs text-slate-400 font-bold uppercase tracking-wider w-16">Gloss</label>
               <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.05" 
                  value={currentGlossiness}
                  onChange={(e) => onGlossinessChange(parseFloat(e.target.value))}
                  className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
               />
               <span className="text-xs text-slate-400 font-mono w-8 text-right">
                 {Math.round(currentGlossiness * 100)}%
               </span>
            </div>
            
            {/* Colors */}
            <div>
              <div className="text-xs text-slate-400 mb-2 font-bold uppercase tracking-wider mx-1">Base Color</div>
              <div className="grid grid-cols-6 md:grid-cols-10 gap-3 place-items-center">
                {DEFAULT_COLORS.map(color => (
                  <button
                    key={color}
                    onClick={() => onColorChange(color)}
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white/10 hover:border-white hover:scale-110 transition-all shadow-lg"
                    style={{ backgroundColor: color }}
                    aria-label={`Select color ${color}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTool === 'pattern' && (
          <div className="flex flex-col gap-5">
             {/* Extra Options: Scale & Opacity */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl border border-white/5">
                   <div className="flex items-center gap-2 text-xs text-slate-400 font-bold uppercase tracking-wider w-20">
                     <SlidersHorizontal size={12} /> Scale
                   </div>
                   <input 
                      type="range" 
                      min="0.5" 
                      max="3" 
                      step="0.1" 
                      value={currentTextureScale}
                      onChange={(e) => onTextureScaleChange(parseFloat(e.target.value))}
                      className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-400"
                   />
                </div>
                <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl border border-white/5">
                   <div className="flex items-center gap-2 text-xs text-slate-400 font-bold uppercase tracking-wider w-20">
                     <Grid size={12} /> Opacity
                   </div>
                   <input 
                      type="range" 
                      min="0.1" 
                      max="1" 
                      step="0.1" 
                      value={currentTextureOpacity}
                      onChange={(e) => onTextureOpacityChange(parseFloat(e.target.value))}
                      className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-pink-400"
                   />
                </div>
             </div>

            {/* Patterns List */}
            <div>
              <div className="text-xs text-slate-400 mb-2 font-bold uppercase tracking-wider mx-1">Select Texture</div>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {PRESET_TEXTURES.map(tex => (
                   <button
                    key={tex.id}
                    onClick={() => onTextureChange(tex.url)}
                    className="flex flex-col items-center gap-1 min-w-[60px]"
                   >
                     <div className="w-14 h-14 rounded-xl border border-slate-600 bg-slate-800 flex items-center justify-center overflow-hidden hover:border-cyan-400 transition-colors group relative">
                        {tex.url ? (
                          <>
                            <div className="absolute inset-0 bg-slate-800"></div>
                            <div className="w-full h-full opacity-60 group-hover:opacity-100 transition-opacity" style={{ 
                                backgroundImage: `url(${tex.url})`, 
                                backgroundSize: '20px 20px' 
                            }} />
                          </>
                        ) : (
                          <div className="w-full h-full bg-slate-700" />
                        )}
                     </div>
                     <span className="text-[10px] text-slate-400 font-medium">{tex.label}</span>
                   </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTool === 'shape' && (
          <div className="flex gap-3 md:gap-4 justify-start md:justify-center flex-wrap">
            {NAIL_SHAPES.map(shape => (
              <button
                key={shape.id}
                onClick={() => onShapeChange(shape.id)}
                className="flex flex-col items-center gap-2 p-2 md:p-3 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 hover:border-cyan-500 transition-all flex-grow md:flex-grow-0 min-w-[60px]"
              >
                <div className="w-6 h-10 md:w-8 md:h-12 border-2 border-slate-400 bg-slate-300/10 rounded-sm" style={{ 
                  borderRadius: shape.id === 'round' ? '1rem 1rem 0 0' : 
                               shape.id === 'stiletto' ? '50% 50% 0 0' : 
                               shape.id === 'almond' ? '2rem 2rem 0 0' : 
                               shape.id === 'oval' ? '1.5rem 1.5rem 0 0' :
                               shape.id === 'squoval' ? '0.5rem 0.5rem 0 0' :
                               shape.id === 'coffin' ? '0.2rem 0.2rem 0 0' : '0.1rem' 
                }} />
                <span className="text-[10px] md:text-xs text-slate-300 font-medium">{shape.label}</span>
              </button>
            ))}
          </div>
        )}

        {activeTool === 'stickers' && (
          <div className="grid grid-cols-6 md:grid-cols-10 gap-2 md:gap-4">
            {DEFAULT_STICKERS.map(sticker => (
              <button
                key={sticker.id}
                onClick={() => onStickerAdd(sticker.url)}
                className="text-2xl md:text-3xl hover:scale-125 transition-transform p-2 bg-slate-800/50 rounded-lg hover:bg-slate-700 flex items-center justify-center aspect-square"
              >
                {sticker.url}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const ToolButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string; special?: boolean }> = ({ active, onClick, icon, label, special }) => (
  <button
    onClick={onClick}
    className={`
      flex flex-col items-center gap-1 px-2 md:px-4 py-2 rounded-xl transition-all duration-300 flex-1 md:flex-none
      ${active 
        ? 'bg-cyan-500/20 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.2)] scale-105' 
        : 'text-slate-400 hover:text-white hover:bg-slate-800'}
      ${special && !active ? 'text-purple-400' : ''}
    `}
  >
    <div className={`p-1.5 md:p-2 rounded-full ${active ? 'bg-cyan-500 text-white' : 'bg-slate-800'}`}>
      {icon}
    </div>
    <span className="text-[10px] md:text-xs font-bold tracking-wide">{label}</span>
  </button>
);