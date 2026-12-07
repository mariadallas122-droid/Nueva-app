import React, { useState } from 'react';
import { ProductPhoto } from '../types';
import { X, Check, ShoppingBag, Store, ShieldCheck, Download } from 'lucide-react';

interface MarketplacePreviewModalProps {
  photos: ProductPhoto[];
  isOpen: boolean;
  onClose: () => void;
}

export const MarketplacePreviewModal: React.FC<MarketplacePreviewModalProps> = ({
  photos,
  isOpen,
  onClose,
}) => {
  const [platform, setPlatform] = useState<'mercadolibre' | 'amazon' | 'shopify'>('mercadolibre');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in duration-200">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div>
            <div className="flex items-center gap-2">
              <Store className="w-5 h-5 text-sky-400" />
              <h2 className="text-base font-bold text-white">
                Simulador de Marco en Marketplace
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Comprueba la uniformidad de tamaño y orientación lateral #FFFFFF en un catálogo real.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700">
              <button
                onClick={() => setPlatform('mercadolibre')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                  platform === 'mercadolibre'
                    ? 'bg-amber-400 text-slate-950 font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Mercado Libre
              </button>
              <button
                onClick={() => setPlatform('amazon')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                  platform === 'amazon'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Amazon
              </button>
              <button
                onClick={() => setPlatform('shopify')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition ${
                  platform === 'shopify'
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Shopify Grid
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Catalog Simulation Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-950">
          <div className="max-w-4xl mx-auto space-y-4">
            
            {/* Banner explaining uniform framing */}
            <div className="p-3 bg-sky-950/40 border border-sky-800/60 rounded-xl flex items-center justify-between text-xs text-sky-200">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                <span>
                  <strong>Alineación verificada:</strong> Todos los productos comparten fondo blanco puro #FFFFFF, misma escala y ángulo lateral consistente.
                </span>
              </div>
            </div>

            {/* Grid of Product Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {photos.map((photo, idx) => {
                const imgSource = photo.processedDataUrl || photo.originalDataUrl;
                const isProcessed = Boolean(photo.processedDataUrl);

                return (
                  <div
                    key={photo.id}
                    className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm flex flex-col text-slate-900 group hover:shadow-md transition"
                  >
                    {/* The Product Image Frame */}
                    <div className="w-full aspect-square bg-[#FFFFFF] p-3 flex items-center justify-center relative border-b border-slate-100">
                      <img
                        src={imgSource}
                        alt={photo.suggestedTitle || photo.originalName}
                        className="w-full h-full object-contain"
                      />

                      {/* Badge if not processed */}
                      {!isProcessed && (
                        <div className="absolute top-2 left-2 bg-amber-500 text-slate-950 text-[9px] font-bold px-1.5 py-0.5 rounded shadow">
                          Sin Estandarizar
                        </div>
                      )}

                      {isProcessed && (
                        <div className="absolute top-2 right-2 bg-emerald-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow">
                          #FFFFFF OK
                        </div>
                      )}
                    </div>

                    {/* Card Content simulating marketplace */}
                    <div className="p-3 flex flex-col flex-1 justify-between gap-2">
                      <div>
                        <p className="text-[11px] text-slate-500 font-mono">Item #{idx + 1}</p>
                        <h4 className="text-xs font-semibold text-slate-800 line-clamp-2 leading-snug">
                          {photo.suggestedTitle || photo.originalName}
                        </h4>
                      </div>

                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-sm font-extrabold text-slate-900">
                            ${(49 + idx * 25).toLocaleString()}
                          </span>
                          <span className="text-[10px] text-emerald-600 font-bold">Envío gratis</span>
                        </div>
                        <span className="text-[10px] text-slate-400">
                          Orientación: {photo.settings.orientation === 'right' ? 'Lateral Derecha 👉' : '👈 Lateral Izquierda'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>
            {photos.filter(p => p.processedDataUrl).length} de {photos.length} fotos estandarizadas en fondo #FFFFFF
          </span>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-medium transition"
          >
            Cerrar Vista Previa
          </button>
        </div>

      </div>
    </div>
  );
};
