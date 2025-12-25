import React, { useState, useEffect, useRef } from 'react';
import { NailCanvas } from './components/NailCanvas';
import { ToolsPanel } from './components/ToolsPanel';
import { EffectOverlay } from './components/EffectOverlay';
import { NailConfig, ActiveTool, StickerItem } from './types';
import { RotateCcw, Download } from 'lucide-react';
import html2canvas from 'html2canvas';

// Initialize 5 nails
const INITIAL_NAILS: NailConfig[] = Array.from({ length: 5 }, (_, i) => ({
  id: i,
  color: '#ffffff',
  texture: null,
  textureScale: 1.0,
  textureOpacity: 0.8, // Increased default opacity
  stickers: [],
  shape: 'round',
  glossiness: 0.5
}));

function App() {
  const [nails, setNails] = useState<NailConfig[]>(INITIAL_NAILS);
  const [selectedNailId, setSelectedNailId] = useState<number | null>(2); // Middle finger default
  const [activeTool, setActiveTool] = useState<ActiveTool>('color');
  const [showConfetti, setShowConfetti] = useState(false);
  const [applyToAll, setApplyToAll] = useState(false);
  const nailsRef = useRef<HTMLDivElement>(null);

  // Responsive Scale Calculation
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 400) setScale(0.55); // Significantly smaller for iPhone 12/mobile
      else if (width < 640) setScale(0.65);
      else if (width < 1024) setScale(0.85);
      else setScale(1);
    };

    handleResize(); // Init
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Helper to update one or all nails
  const updateNails = (updateFn: (nail: NailConfig) => NailConfig) => {
    setNails(prev => prev.map(nail => {
      if (applyToAll || nail.id === selectedNailId) {
        return updateFn(nail);
      }
      return nail;
    }));
  };

  const handleStickerUpdate = (nailId: number, stickerId: string, updates: Partial<StickerItem>) => {
    setNails(prev => prev.map(nail => {
      if (nail.id !== nailId) return nail;
      return {
        ...nail,
        stickers: nail.stickers.map(s => s.id === stickerId ? { ...s, ...updates } : s)
      };
    }));
  };

  const handleColorChange = (color: string) => {
    // Preserve existing texture when changing color to allow pattern over polish
    updateNails(nail => ({ ...nail, color }));
  };

  const handleGlossinessChange = (glossiness: number) => {
    updateNails(nail => ({ ...nail, glossiness }));
  };

  const handleTextureChange = (texture: string | null) => {
    updateNails(nail => ({ ...nail, texture }));
  };

  const handleTextureScaleChange = (scale: number) => {
    updateNails(nail => ({ ...nail, textureScale: scale }));
  };

  const handleTextureOpacityChange = (opacity: number) => {
    updateNails(nail => ({ ...nail, textureOpacity: opacity }));
  };

  const handleShapeChange = (shape: any) => {
    updateNails(nail => ({ ...nail, shape }));
  };

  const handleStickerAdd = (url: string) => {
    const newSticker: StickerItem = {
      id: Math.random().toString(36).substr(2, 9),
      url,
      x: 50 + (Math.random() * 20 - 10),
      y: 100 + (Math.random() * 20 - 10),
      scale: 1,
      rotation: Math.random() * 30 - 15
    };

    updateNails(nail => ({
      ...nail,
      stickers: [...nail.stickers, newSticker]
    }));
  };

  const handleReset = () => {
    if (confirm("Reset all nail designs?")) {
      setNails(INITIAL_NAILS);
      setSelectedNailId(2);
      setShowConfetti(false);
    }
  };

  const handleSaveImage = async () => {
    if (!nailsRef.current) return;

    try {
      setShowConfetti(true);

      const canvas = await html2canvas(nailsRef.current, {
        backgroundColor: null, // Transparent background
        scale: 2, // Higher resolution
        useCORS: true, // Handle cross-origin images if any
      });

      const link = document.createElement('a');
      link.download = `nail-art-2026-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

      setTimeout(() => setShowConfetti(false), 3000);
    } catch (error) {
      console.error("Image generation failed:", error);
      alert("Failed to save image.");
    }
  };

  const selectedNail = nails.find(n => n.id === selectedNailId);

  // Define toggle component to reuse or place
  const ModeToggle = () => (
    <div className="bg-slate-900/80 backdrop-blur rounded-full p-1 flex items-center gap-1 border border-slate-700 shadow-lg">
      <button
        className={`px-3 py-1 rounded-full text-[10px] md:text-xs font-bold transition-all ${!applyToAll ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
        onClick={() => setApplyToAll(false)}
      >
        Single
      </button>
      <button
        className={`px-3 py-1 rounded-full text-[10px] md:text-xs font-bold transition-all ${applyToAll ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
        onClick={() => setApplyToAll(true)}
      >
        All Nails
      </button>
    </div>
  );

  return (
    <div className="h-[100dvh] w-full bg-slate-950 text-slate-100 flex flex-col items-center overflow-hidden selection:bg-cyan-500/30 touch-none">
      <EffectOverlay showConfetti={showConfetti} />

      {/* Header */}
      <header className="w-full z-20 bg-gradient-to-b from-slate-900 via-slate-900/80 to-transparent shrink-0">
        <div className="w-full px-4 py-3 md:p-6 flex justify-between items-center relative">
          <div>
            <h1 className="text-xl md:text-5xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 animate-pulse">
              IZA NAILTECH
            </h1>
            <p className="text-slate-400 text-[10px] md:text-base font-light tracking-widest mt-0.5 md:mt-1">
              FUTURISTIC DESIGN LAB
            </p>
          </div>

          {/* Desktop Center Controls */}
          <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <ModeToggle />
          </div>

          <div className="flex gap-2 md:gap-4">
            <button onClick={handleReset} className="p-2 md:p-3 bg-slate-800 rounded-full hover:bg-red-500/20 hover:text-red-400 transition-colors" title="Reset">
              <RotateCcw size={16} className="md:w-5 md:h-5" />
            </button>
            <button onClick={handleSaveImage} className="p-2 md:p-3 bg-cyan-600 rounded-full hover:bg-cyan-500 hover:shadow-[0_0_15px_rgba(6,182,212,0.6)] transition-all" title="Download Image">
              <Download size={16} className="md:w-5 md:h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Controls Row */}
        <div className="md:hidden flex justify-center pb-2 w-full">
          <ModeToggle />
        </div>
      </header>

      {/* Main Stage */}
      <main className="flex-1 flex flex-col items-center justify-center w-full relative max-w-6xl min-h-0">

        {/* Background Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-cyan-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        {/* The Hand / Nails Container - Responsive Scaling */}
        <div className="flex-1 flex items-center justify-center w-full overflow-hidden">
          <div
            ref={nailsRef}
            className="flex justify-center items-start gap-0.5 md:gap-3 transition-transform duration-300 ease-out origin-center pt-8"
            style={{ transform: `scale(${scale})` }}
          >
            {nails.map((nail) => (
              <div
                key={nail.id}
                className="flex flex-col items-center"
                style={{
                  transformOrigin: 'bottom center',
                  transform: `
                      translateY(${nail.id === 2 ? '-20px' :
                      nail.id === 1 || nail.id === 3 ? '5px' : '30px'
                    }) 
                      rotate(${nail.id === 2 ? '0deg' :
                      nail.id < 2 ? `-${(2 - nail.id) * 6}deg` :
                        `${(nail.id - 2) * 6}deg`
                    })
                    `
                }}
              >
                <NailCanvas
                  config={nail}
                  isSelected={selectedNailId === nail.id}
                  onClick={() => {
                    setSelectedNailId(nail.id);
                    setApplyToAll(false);
                  }}
                  onStickerUpdate={(id, updates) => handleStickerUpdate(nail.id, id, updates)}
                  width={70}
                  height={250}
                />
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Tools Section */}
      <div className="w-full z-20 shrink-0">
        <ToolsPanel
          activeTool={activeTool}
          setActiveTool={setActiveTool}
          onColorChange={handleColorChange}
          onShapeChange={handleShapeChange}
          onStickerAdd={handleStickerAdd}
          currentGlossiness={selectedNail?.glossiness ?? 0.5}
          onGlossinessChange={handleGlossinessChange}
          onTextureChange={handleTextureChange}
          currentTextureScale={selectedNail?.textureScale ?? 1.0}
          onTextureScaleChange={handleTextureScaleChange}
          currentTextureOpacity={selectedNail?.textureOpacity ?? 0.5}
          onTextureOpacityChange={handleTextureOpacityChange}
        />
      </div>
    </div>
  );
}

export default App;