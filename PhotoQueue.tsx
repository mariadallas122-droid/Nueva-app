import React, { useRef } from 'react';
import { ProductPhoto } from '../types';
import { 
  UploadCloud, 
  Plus, 
  Trash2, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Play,
  RotateCcw,
  Sparkles
} from 'lucide-react';

interface PhotoQueueProps {
  photos: ProductPhoto[];
  selectedId: string | null;
  onSelectPhoto: (id: string) => void;
  onUploadPhotos: (files: FileList | File[]) => void;
  onDeletePhoto: (id: string) => void;
  onLoadSamples: () => void;
  onProcessAllPending: () => void;
  isProcessingBatch: boolean;
}

export const PhotoQueue: React.FC<PhotoQueueProps> = ({
  photos,
  selectedId,
  onSelectPhoto,
  onUploadPhotos,
  onDeletePhoto,
  onLoadSamples,
  onProcessAllPending,
  isProcessingBatch,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUploadPhotos(e.target.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUploadPhotos(e.dataTransfer.files);
    }
  };

  const pendingCount = photos.filter(p => p.status === 'idle').length;
  const doneCount = photos.filter(p => p.status === 'done').length;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3 shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Lote de Productos ({photos.length})
          </h3>
          <p className="text-[11px] text-slate-400">
            {doneCount} estandarizados · {pendingCount} pendientes
          </p>
        </div>

        <div className="flex items-center gap-2">
          {pendingCount > 0 && (
            <button
              onClick={onProcessAllPending}
              disabled={isProcessingBatch}
              className="px-2.5 py-1 bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
              title="Procesar todas las fotos pendientes en cola"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Procesar Cola ({pendingCount})</span>
            </button>
          )}

          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 transition"
            title="Añadir más fotos"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Thumbnails grid / scroll area */}
      {photos.length === 0 ? (
        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-800 hover:border-sky-500/50 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition bg-slate-950/40"
        >
          <UploadCloud className="w-8 h-8 text-sky-400 mb-2" />
          <p className="text-xs font-semibold text-slate-200">Arrastra las fotos de tus productos aquí</p>
          <p className="text-[10px] text-slate-400 mt-1">Soporta JPG, PNG, WebP en alta resolución</p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onLoadSamples();
            }}
            className="mt-4 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-sky-300 rounded-lg text-xs font-medium border border-slate-700 flex items-center gap-1.5 transition"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Cargar Productos de Prueba</span>
          </button>
        </div>
      ) : (
        <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-thin">
          {photos.map((item) => {
            const isSelected = item.id === selectedId;
            return (
              <div
                key={item.id}
                onClick={() => onSelectPhoto(item.id)}
                className={`relative shrink-0 w-24 aspect-square rounded-xl overflow-hidden cursor-pointer border-2 transition ${
                  isSelected
                    ? 'border-sky-500 shadow-md shadow-sky-500/20'
                    : 'border-slate-800 hover:border-slate-700 opacity-80 hover:opacity-100'
                }`}
              >
                <img
                  src={item.processedDataUrl || item.thumbnailUrl || item.originalDataUrl}
                  alt={item.originalName}
                  className="w-full h-full object-cover"
                />

                {/* Status badge */}
                <div className="absolute top-1 left-1">
                  {item.status === 'done' && (
                    <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow">
                      <CheckCircle className="w-3 h-3" />
                    </span>
                  )}
                  {item.status === 'processing' && (
                    <span className="w-4 h-4 rounded-full bg-sky-500 text-white flex items-center justify-center animate-spin">
                      <Clock className="w-3 h-3" />
                    </span>
                  )}
                  {item.status === 'error' && (
                    <span className="w-4 h-4 rounded-full bg-red-500 text-white flex items-center justify-center shadow">
                      <AlertCircle className="w-3 h-3" />
                    </span>
                  )}
                  {item.status === 'idle' && (
                    <span className="w-4 h-4 rounded-full bg-slate-800/80 border border-slate-600 text-slate-300 flex items-center justify-center text-[9px] font-bold">
                      ·
                    </span>
                  )}
                </div>

                {/* Orientation badge */}
                <div className="absolute bottom-1 right-1 bg-slate-900/90 text-white text-[9px] font-mono px-1 rounded shadow">
                  {item.settings.orientation === 'right' ? 'DER' : 'IZQ'}
                </div>

                {/* Delete button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeletePhoto(item.id);
                  }}
                  className="absolute top-1 right-1 p-0.5 rounded bg-slate-950/70 text-slate-400 hover:text-red-400 transition"
                  title="Eliminar de la cola"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            );
          })}

          <div
            onClick={() => fileInputRef.current?.click()}
            className="shrink-0 w-24 aspect-square rounded-xl border-2 border-dashed border-slate-800 hover:border-slate-700 bg-slate-950/50 flex flex-col items-center justify-center text-slate-400 hover:text-white cursor-pointer transition"
          >
            <Plus className="w-5 h-5 mb-1" />
            <span className="text-[10px] font-medium">Añadir</span>
          </div>
        </div>
      )}
    </div>
  );
};
