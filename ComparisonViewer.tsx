import React, { useState } from 'react';
import { ProductPhoto } from '../types';
import { 
  SplitSquareVertical, 
  Maximize2, 
  ArrowLeftRight, 
  CheckCircle2, 
  Sparkles, 
  Download,
  RefreshCw,
  Eye,
  Sliders
} from 'lucide-react';

interface ComparisonViewerProps {
  photo: ProductPhoto;
  onReprocess: () => void;
  onDownload: () => void;
}

export const ComparisonViewer: React.FC<ComparisonViewerProps> = ({
  photo,
  onReprocess,
  onDownload,
}) => {
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [viewMode, setViewMode] = useState<'slider' | 'side-by-side'>('slider');
  const [showGuides, setShowGuides] = useState<boolean>(true);

  const hasProcessed = Boolean(photo.processedDataUrl);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-full shadow-xl">
      {/* Top action toolbar */}
      <div className="p-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-900/60">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-sm text-slate-200 truncate max-w-[220px]">
            {photo.originalName}
          </span>
          <span className="px-2 py-0.5 rounded text-xs font-mono font-medium uppercase border bg-slate-800 border-slate-700 text-slate-300">
            Vista {photo.settings.orientation === 'right' ? 'Lateral Derecha 👉' : '👈 Lateral Izquierda'}
          </span>
          {hasProcessed && (
            <span className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 px-2 py-0.5 rounded-full font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" /> Blanco Puro #FFFFFF
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {hasProcessed && (
            <>
              <button
                onClick={() => setViewMode(viewMode === 'slider' ? 'side-by-side' : 'slider')}
                className={`p-1.5 rounded-lg border text-xs flex items-center gap-1.5 transition ${
                  viewMode === 'slider' 
                    ? 'bg-sky-500/10 border-sky-500/40 text-sky-300' 
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
                }`}
                title="Cambiar modo de vista"
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Modo Comparar</span>
              </button>

              <button
                onClick={() => setShowGuides(!showGuides)}
                className={`p-1.5 rounded-lg border text-xs flex items-center gap-1.5 transition ${
                  showGuides 
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-300' 
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
                }`}
                title="Mostrar u ocultar guías de encuadre estandarizado"
              >
                <Eye className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Guías 82%</span>
              </button>
            </>
          )}

          {hasProcessed && (
            <button
              onClick={onDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold shadow-md transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar PNG</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Canvas / Image Area */}
      <div className="flex-1 min-h-[420px] max-h-[620px] relative bg-slate-950 flex items-center justify-center p-4 select-none overflow-hidden">
        {photo.status === 'processing' && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full border-4 border-sky-500/20 border-t-sky-500 animate-spin" />
            <div className="text-center">
              <p className="text-sm font-semibold text-white">Estandarizando producto con IA...</p>
              <p className="text-xs text-slate-400 mt-1">Aislando a fondo blanco #FFFFFF y alineando ángulo lateral {photo.settings.orientation === 'right' ? 'derecho' : 'izquierdo'}</p>
            </div>
          </div>
        )}

        {photo.status === 'error' && (
          <div className="max-w-md p-6 bg-red-950/40 border border-red-800/80 rounded-2xl text-center">
            <p className="text-sm font-semibold text-red-300 mb-1">Error al procesar la imagen</p>
            <p className="text-xs text-red-200/80 mb-4">{photo.errorMessage || 'Verifica tu conexión y reintenta.'}</p>
            <button
              onClick={onReprocess}
              className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-semibold transition"
            >
              Reintentar Estandarización
            </button>
          </div>
        )}

        {/* Not yet processed: display original with standardizing prompt */}
        {!hasProcessed && photo.status !== 'processing' && photo.status !== 'error' && (
          <div className="relative w-full max-w-[480px] aspect-square rounded-2xl border border-slate-800 overflow-hidden bg-slate-900 shadow-2xl flex items-center justify-center">
            <img
              src={photo.originalDataUrl}
              alt={photo.originalName}
              className="w-full h-full object-contain"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-5 text-center">
              <p className="text-xs text-slate-300 mb-2 font-medium">Foto original sin estandarizar</p>
              <button
                onClick={onReprocess}
                className="px-5 py-2.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-sky-600/30 flex items-center gap-2 mx-auto transition"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generar Foto Lateral Blanco Puro #FFFFFF</span>
              </button>
            </div>
          </div>
        )}

        {/* Processed: Comparison Modes */}
        {hasProcessed && photo.processedDataUrl && viewMode === 'slider' && (
          <div className="relative w-full max-w-[500px] aspect-square rounded-2xl border-4 border-slate-800 overflow-hidden shadow-2xl bg-[#FFFFFF]">
            {/* Background: Processed image (Pure White) */}
            <img
              src={photo.processedDataUrl}
              alt="E-commerce Standardized"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none"
            />

            {/* Foreground: Original image clipped by slider */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <div className="absolute inset-0 bg-slate-900/90">
                <img
                  src={photo.originalDataUrl}
                  alt="Original"
                  className="w-full h-full object-contain opacity-90"
                />
              </div>
            </div>

            {/* Standard framing guide overlay (82% box) */}
            {showGuides && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div 
                  className="border-2 border-dashed border-sky-500/40 rounded-xl relative flex items-center justify-center"
                  style={{ width: `${photo.settings.productScalePercent}%`, height: `${photo.settings.productScalePercent}%` }}
                >
                  <span className="absolute top-1 left-1.5 text-[9px] font-mono font-bold text-sky-600/80 bg-white/80 px-1 rounded">
                    Límite marco estándar {photo.settings.productScalePercent}%
                  </span>
                  {/* Center crosshair */}
                  <div className="w-4 h-[1px] bg-sky-500/40 absolute" />
                  <div className="h-4 w-[1px] bg-sky-500/40 absolute" />
                </div>
              </div>
            )}

            {/* Slider Handle Line */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] cursor-ew-resize z-10"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-900 border-2 border-white text-white flex items-center justify-center shadow-lg">
                <ArrowLeftRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Drag input element */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              aria-label="Deslizador comparativo antes y después"
            />

            {/* Badges on preview */}
            <div className="absolute bottom-2 left-2 z-10 bg-slate-900/80 backdrop-blur text-white text-[10px] font-semibold px-2 py-0.5 rounded shadow">
              Original
            </div>
            <div className="absolute bottom-2 right-2 z-10 bg-white text-slate-900 border border-slate-300 text-[10px] font-bold px-2 py-0.5 rounded shadow">
              #FFFFFF Lateralizado
            </div>
          </div>
        )}

        {/* Processed: Side-by-Side Mode */}
        {hasProcessed && photo.processedDataUrl && viewMode === 'side-by-side' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl">
            {/* Original */}
            <div className="bg-slate-900 rounded-xl p-3 border border-slate-800 flex flex-col">
              <span className="text-xs font-semibold text-slate-400 mb-2">Original (sin recorte uniforme)</span>
              <div className="w-full aspect-square rounded-lg bg-slate-950 flex items-center justify-center overflow-hidden border border-slate-800">
                <img
                  src={photo.originalDataUrl}
                  alt="Original"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Processed in Pure White */}
            <div className="bg-slate-900 rounded-xl p-3 border border-slate-800 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-sky-400">Marco E-commerce #FFFFFF</span>
                <span className="text-[10px] font-mono text-emerald-400">100% White Ready</span>
              </div>
              <div className="w-full aspect-square rounded-lg bg-[#FFFFFF] flex items-center justify-center overflow-hidden border border-slate-300 relative shadow-inner">
                <img
                  src={photo.processedDataUrl}
                  alt="Standardized"
                  className="w-full h-full object-contain"
                />
                {showGuides && (
                  <div 
                    className="border border-dashed border-sky-400/50 rounded-lg pointer-events-none absolute"
                    style={{ width: `${photo.settings.productScalePercent}%`, height: `${photo.settings.productScalePercent}%` }}
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Specs & Color Check */}
      <div className="p-3 bg-slate-900/90 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-[#FFFFFF] border border-slate-400 inline-block shadow-sm" />
            <span className="font-mono text-slate-200">#FFFFFF / RGB(255,255,255)</span>
          </div>
          <span className="text-slate-600">|</span>
          <span>Escala objeto: <strong className="text-slate-200">{photo.settings.productScalePercent}%</strong></span>
          <span className="text-slate-600">|</span>
          <span>Formato: <strong className="text-slate-200">Cuadrado 1:1</strong></span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onReprocess}
            className="flex items-center gap-1 text-slate-300 hover:text-white transition px-2 py-1 rounded bg-slate-800 border border-slate-700 hover:border-slate-600 text-xs"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Regenerar vista</span>
          </button>
        </div>
      </div>
    </div>
  );
};
