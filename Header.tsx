import React from 'react';
import { Camera, Sparkles, ShieldCheck, Grid, Terminal } from 'lucide-react';

interface HeaderProps {
  onOpenCatalogPreview: () => void;
  onOpenLocalConfig: () => void;
  processedCount: number;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenCatalogPreview, 
  onOpenLocalConfig,
  processedCount 
}) => {
  return (
    <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-30 px-4 lg:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/20 text-white">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1.5 font-sans">
                FotoStudio <span className="text-sky-400 font-mono text-sm px-2 py-0.5 rounded bg-sky-950/80 border border-sky-800/60">#FFFFFF</span>
              </h1>
              <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium hidden sm:inline-flex items-center gap-1 font-sans">
                <Sparkles className="w-3 h-3" /> E-commerce Pro
              </span>
            </div>
            <p className="text-xs text-slate-400 font-sans">
              Estandarización lateral uniforme + Fondo Blanco Puro para Mercado Libre, Amazon & Shopify
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/80 rounded-lg border border-slate-700/60 text-xs text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-mono text-slate-100">RGB (255,255,255)</span>
          </div>

          <button
            onClick={onOpenCatalogPreview}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 hover:border-sky-500/50 transition text-xs font-semibold font-sans"
            title="Ver cuadrícula de productos en marco e-commerce"
          >
            <Grid className="w-4 h-4" />
            <span>Vista Catálogo</span>
            {processedCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 text-[10px] bg-sky-500 text-white font-bold rounded-full">
                {processedCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenLocalConfig}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-medium font-mono transition"
            title="Ver archivos para instalación local con Tailwind 3.4, PostCSS e index.css"
          >
            <Terminal className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden md:inline">Config Local</span>
          </button>
        </div>
      </div>
    </header>
  );
};
