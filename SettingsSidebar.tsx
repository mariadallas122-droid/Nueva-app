import React from 'react';
import { PhotoSettings, LateralOrientation, LightingPreset } from '../types';
import { 
  ArrowRight, 
  ArrowLeft, 
  Maximize2, 
  Sun, 
  Sparkles, 
  Layers, 
  Zap,
  Info
} from 'lucide-react';

interface SettingsSidebarProps {
  settings: PhotoSettings;
  onChange: (updated: PhotoSettings) => void;
  onApplyToAll: () => void;
  onProcessActive: () => void;
  isProcessing: boolean;
  totalPhotosCount: number;
}

export const SettingsSidebar: React.FC<SettingsSidebarProps> = ({
  settings,
  onChange,
  onApplyToAll,
  onProcessActive,
  isProcessing,
  totalPhotosCount,
}) => {
  const handleOrientationChange = (orientation: LateralOrientation) => {
    onChange({ ...settings, orientation });
  };

  const handleScaleChange = (val: number) => {
    onChange({ ...settings, productScalePercent: val });
  };

  const handleLightingChange = (lighting: LightingPreset) => {
    onChange({ ...settings, lighting });
  };

  const toggleShadow = () => {
    onChange({ ...settings, includeContactShadow: !settings.includeContactShadow });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col gap-6 shadow-xl">
      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-sky-400 flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> Parámetros de Estandarización
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Ajusta la orientación lateral y proporción para crear un marco uniforme en todas tus fotos.
        </p>
      </div>

      {/* 1. Orientación Lateral (User requirement: lado derecho o izquierdo) */}
      <div className="space-y-2.5">
        <label className="text-xs font-semibold text-slate-200 flex items-center justify-between">
          <span>1. Ángulo Lateralizado de Producto</span>
          <span className="text-[11px] text-sky-400 font-mono">
            {settings.orientation === 'right' ? 'Hacia la Derecha' : 'Hacia la Izquierda'}
          </span>
        </label>
        
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => handleOrientationChange('left')}
            className={`p-3 rounded-xl border text-left transition flex flex-col gap-1.5 ${
              settings.orientation === 'left'
                ? 'bg-sky-500/15 border-sky-500 text-white shadow-lg shadow-sky-500/10'
                : 'bg-slate-800/80 border-slate-700/80 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs flex items-center gap-1.5">
                <ArrowLeft className="w-4 h-4 text-sky-400" /> Lateral Izq.
              </span>
              <span className="text-base">👈</span>
            </div>
            <span className="text-[10px] text-slate-400 leading-tight">
              Perfil 3/4 o lado izquierdo mirando al frente
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleOrientationChange('right')}
            className={`p-3 rounded-xl border text-left transition flex flex-col gap-1.5 ${
              settings.orientation === 'right'
                ? 'bg-sky-500/15 border-sky-500 text-white shadow-lg shadow-sky-500/10'
                : 'bg-slate-800/80 border-slate-700/80 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs flex items-center gap-1.5">
                Lateral Der. <ArrowRight className="w-4 h-4 text-sky-400" />
              </span>
              <span className="text-base">👉</span>
            </div>
            <span className="text-[10px] text-slate-400 leading-tight">
              Perfil 3/4 o lado derecho mirando al frente
            </span>
          </button>
        </div>
      </div>

      {/* 2. Tamaño y Margen del Producto en el Marco (Uniformidad) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <label className="font-semibold text-slate-200 flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5 text-sky-400" />
            <span>2. Tamaño del Producto en Marco</span>
          </label>
          <span className="font-mono text-sky-400 font-bold bg-sky-950 px-2 py-0.5 rounded border border-sky-800/60">
            {settings.productScalePercent}%
          </span>
        </div>

        <input
          type="range"
          min="65"
          max="92"
          step="1"
          value={settings.productScalePercent}
          onChange={(e) => handleScaleChange(Number(e.target.value))}
          className="w-full accent-sky-500 bg-slate-800 rounded-lg h-2 cursor-pointer"
        />

        <div className="flex justify-between text-[10px] text-slate-500">
          <span>65% (Más aire)</span>
          <span className="text-amber-400/90 font-medium">80-85% (Recomendado Amazon/ML)</span>
          <span>92% (Primer plano)</span>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/60 flex items-start gap-2 text-[11px] text-slate-300">
          <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
          <span>
            Mantener este porcentaje igual en todo tu catálogo garantiza que los productos se vean al mismo nivel en la tienda.
          </span>
        </div>
      </div>

      {/* 3. Fondo Blanco Puro y Sombra */}
      <div className="space-y-3 pt-2 border-t border-slate-800">
        <label className="text-xs font-semibold text-slate-200">
          3. Tratamiento de Fondo #FFFFFF
        </label>

        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-md bg-[#FFFFFF] border border-slate-400 shadow-sm flex items-center justify-center">
              <span className="text-[10px] text-slate-900 font-bold">W</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Sombra de Contacto Suave</p>
              <p className="text-[10px] text-slate-400">Brinda naturalidad y evita que el producto "flote"</p>
            </div>
          </div>
          
          <button
            type="button"
            onClick={toggleShadow}
            className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
              settings.includeContactShadow ? 'bg-sky-500' : 'bg-slate-700'
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                settings.includeContactShadow ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Preset de Iluminación */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
            <Sun className="w-3.5 h-3.5 text-amber-400" /> Estilo de Iluminación
          </label>
          <div className="grid grid-cols-3 gap-1.5 text-xs">
            {(
              [
                { id: 'soft_studio', label: 'Estudio Suave' },
                { id: 'clean_highkey', label: 'High Key' },
                { id: 'shadowless', label: 'Plana/Clean' },
              ] as const
            ).map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleLightingChange(preset.id)}
                className={`py-1.5 px-2 rounded-lg border text-center transition text-[11px] font-medium ${
                  settings.lighting === preset.id
                    ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="pt-2 border-t border-slate-800 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={onProcessActive}
          disabled={isProcessing}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-sky-500 via-sky-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-sky-600/30 flex items-center justify-center gap-2 transition"
        >
          {isProcessing ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
              <span>Procesando con IA...</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              <span>Estandarizar Foto Actual</span>
            </>
          )}
        </button>

        {totalPhotosCount > 1 && (
          <button
            type="button"
            onClick={onApplyToAll}
            className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-[11px] font-semibold transition flex items-center justify-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5 text-sky-400" />
            <span>Aplicar mismos ajustes a las {totalPhotosCount} fotos</span>
          </button>
        )}
      </div>
    </div>
  );
};
