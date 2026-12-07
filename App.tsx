import React, { useState, useCallback } from 'react';
import { ProductPhoto, PhotoSettings } from './types';
import { DEFAULT_PHOTO_SETTINGS, SAMPLE_PRODUCTS } from './constants';
import { processProductPhotoWithAI, composeStrictWhiteCanvas } from './services/geminiService';
import { Header } from './components/Header';
import { PhotoQueue } from './components/PhotoQueue';
import { ComparisonViewer } from './components/ComparisonViewer';
import { SettingsSidebar } from './components/SettingsSidebar';
import { MarketplacePreviewModal } from './components/MarketplacePreviewModal';
import { LocalConfigModal } from './components/LocalConfigModal';
import { Download } from 'lucide-react';

export default function App() {
  const [photos, setPhotos] = useState<ProductPhoto[]>(() => {
    return SAMPLE_PRODUCTS.map((p, index) => ({
      ...p,
      id: `sample-${index + 1}`,
    }));
  });

  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(
    SAMPLE_PRODUCTS.length > 0 ? 'sample-1' : null
  );

  const [isProcessingSingle, setIsProcessingSingle] = useState<boolean>(false);
  const [isProcessingBatch, setIsProcessingBatch] = useState<boolean>(false);
  const [isCatalogModalOpen, setIsCatalogModalOpen] = useState<boolean>(false);
  const [isLocalConfigModalOpen, setIsLocalConfigModalOpen] = useState<boolean>(false);
  const [globalBannerMsg, setGlobalBannerMsg] = useState<string | null>(null);

  const activePhoto = photos.find((p) => p.id === selectedPhotoId) || photos[0] || null;

  // Upload handler
  const handleUploadPhotos = useCallback((files: FileList | File[]) => {
    const fileArray = Array.from(files);
    let count = 0;
    fileArray.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        if (dataUrl) {
          const item: ProductPhoto = {
            id: `photo-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
            originalName: file.name,
            originalDataUrl: dataUrl,
            thumbnailUrl: dataUrl,
            status: 'idle',
            suggestedTitle: file.name.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' '),
            settings: { ...DEFAULT_PHOTO_SETTINGS },
          };
          setPhotos((prev) => [...prev, item]);
          if (!selectedPhotoId && count === 0) {
            setSelectedPhotoId(item.id);
          }
          count++;
        }
      };
      reader.readAsDataURL(file);
    });
  }, [selectedPhotoId]);

  // Load sample photos
  const handleLoadSamples = useCallback(() => {
    const newSamples = SAMPLE_PRODUCTS.map((p, index) => ({
      ...p,
      id: `sample-${Date.now()}-${index}`,
    }));
    setPhotos(newSamples);
    setSelectedPhotoId(newSamples[0].id);
  }, []);

  // Delete photo
  const handleDeletePhoto = useCallback((id: string) => {
    setPhotos((prev) => {
      const filtered = prev.filter((p) => p.id !== id);
      if (selectedPhotoId === id) {
        setSelectedPhotoId(filtered.length > 0 ? filtered[0].id : null);
      }
      return filtered;
    });
  }, [selectedPhotoId]);

  // Update settings for active photo
  const handleUpdateActiveSettings = useCallback((updatedSettings: PhotoSettings) => {
    if (!activePhoto) return;
    setPhotos((prev) =>
      prev.map((p) =>
        p.id === activePhoto.id ? { ...p, settings: updatedSettings } : p
      )
    );
  }, [activePhoto]);

  // Apply active photo settings to all photos in the batch
  const handleApplyToAll = useCallback(() => {
    if (!activePhoto) return;
    const templateSettings = activePhoto.settings;
    setPhotos((prev) =>
      prev.map((p) => ({
        ...p,
        settings: { ...templateSettings },
      }))
    );
    setGlobalBannerMsg(`Se aplicaron los ajustes de orientación y proporción (${templateSettings.orientation === 'right' ? 'Derecha' : 'Izquierda'} al ${templateSettings.productScalePercent}%) a todas las fotos.`);
    setTimeout(() => setGlobalBannerMsg(null), 4000);
  }, [activePhoto]);

  // Process a single photo with AI and Canvas normalization
  const processPhotoById = useCallback(async (photoId: string) => {
    const target = photos.find((p) => p.id === photoId);
    if (!target) return;

    setPhotos((prev) =>
      prev.map((p) => (p.id === photoId ? { ...p, status: 'processing', errorMessage: undefined } : p))
    );

    try {
      const aiProcessedResult = await processProductPhotoWithAI(
        target.originalDataUrl,
        target.settings
      );

      const finalCanvasNormalized = await composeStrictWhiteCanvas(
        aiProcessedResult,
        target.settings.productScalePercent,
        false,
        target.settings.outputResolution || 1500
      );

      setPhotos((prev) =>
        prev.map((p) =>
          p.id === photoId
            ? {
                ...p,
                processedDataUrl: finalCanvasNormalized,
                status: 'done',
              }
            : p
        )
      );
    } catch (err: any) {
      console.error('Error procesando foto con Gemini:', err);

      try {
        const fallbackCanvas = await composeStrictWhiteCanvas(
          target.originalDataUrl,
          target.settings.productScalePercent,
          target.settings.orientation === 'left',
          target.settings.outputResolution || 1500
        );

        setPhotos((prev) =>
          prev.map((p) =>
            p.id === photoId
              ? {
                  ...p,
                  processedDataUrl: fallbackCanvas,
                  status: 'done',
                  errorMessage: 'Procesado con estandarizador de encuadre en lienzo #FFFFFF.',
                }
              : p
          )
        );
      } catch (canvasErr: any) {
        setPhotos((prev) =>
          prev.map((p) =>
            p.id === photoId
              ? {
                  ...p,
                  status: 'error',
                  errorMessage: err?.message || 'Error al procesar la imagen.',
                }
              : p
          )
        );
      }
    }
  }, [photos]);

  // Process current active photo
  const handleProcessActive = useCallback(async () => {
    if (!activePhoto) return;
    setIsProcessingSingle(true);
    await processPhotoById(activePhoto.id);
    setIsProcessingSingle(false);
  }, [activePhoto, processPhotoById]);

  // Batch process all pending photos sequentially
  const handleProcessAllPending = useCallback(async () => {
    const pending = photos.filter((p) => p.status === 'idle' || p.status === 'error');
    if (pending.length === 0) return;

    setIsProcessingBatch(true);
    for (const item of pending) {
      await processPhotoById(item.id);
    }
    setIsProcessingBatch(false);
  }, [photos, processPhotoById]);

  // Download single image
  const handleDownloadSingle = useCallback(() => {
    if (!activePhoto?.processedDataUrl) return;
    const link = document.createElement('a');
    link.href = activePhoto.processedDataUrl;
    link.download = `ECOM_STANDARDIZED_${activePhoto.originalName.replace(/\.[^/.]+$/, '')}_WHITE_FFFFFF.png`;
    link.click();
  }, [activePhoto]);

  // Download all processed photos
  const handleDownloadAllProcessed = useCallback(() => {
    const processed = photos.filter((p) => p.processedDataUrl);
    if (processed.length === 0) return;

    processed.forEach((p, idx) => {
      setTimeout(() => {
        const link = document.createElement('a');
        link.href = p.processedDataUrl!;
        link.download = `CATALOGO_${idx + 1}_${p.originalName.replace(/\.[^/.]+$/, '')}_FFFFFF.png`;
        link.click();
      }, idx * 300);
    });
  }, [photos]);

  const processedCount = photos.filter((p) => Boolean(p.processedDataUrl)).length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 font-sans text-slate-100">
      {/* Header */}
      <Header
        onOpenCatalogPreview={() => setIsCatalogModalOpen(true)}
        onOpenLocalConfig={() => setIsLocalConfigModalOpen(true)}
        processedCount={processedCount}
      />

      {/* Global Toast / Notification */}
      {globalBannerMsg && (
        <div className="bg-sky-500/10 border-b border-sky-500/30 px-4 py-2 text-center text-xs text-sky-300 font-medium animate-in fade-in">
          {globalBannerMsg}
        </div>
      )}

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 flex flex-col gap-5">
        
        {/* Top queue carousel */}
        <PhotoQueue
          photos={photos}
          selectedId={selectedPhotoId}
          onSelectPhoto={(id) => setSelectedPhotoId(id)}
          onUploadPhotos={handleUploadPhotos}
          onDeletePhoto={handleDeletePhoto}
          onLoadSamples={handleLoadSamples}
          onProcessAllPending={handleProcessAllPending}
          isProcessingBatch={isProcessingBatch}
        />

        {/* Center Canvas & Controls Layout */}
        {activePhoto ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
            
            {/* Left 8 columns: Interactive Comparison / Inspector */}
            <div className="lg:col-span-8 flex flex-col">
              <ComparisonViewer
                photo={activePhoto}
                onReprocess={handleProcessActive}
                onDownload={handleDownloadSingle}
              />
            </div>

            {/* Right 4 columns: Standardization & Orientation Controls */}
            <div className="lg:col-span-4 flex flex-col">
              <SettingsSidebar
                settings={activePhoto.settings}
                onChange={handleUpdateActiveSettings}
                onApplyToAll={handleApplyToAll}
                onProcessActive={handleProcessActive}
                isProcessing={isProcessingSingle || activePhoto.status === 'processing'}
                totalPhotosCount={photos.length}
              />

              {/* Batch Download Summary Card */}
              {processedCount > 1 && (
                <div className="mt-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between shadow-lg">
                  <div>
                    <p className="text-xs font-bold text-white font-sans">
                      {processedCount} fotos listas en #FFFFFF
                    </p>
                    <p className="text-[10px] text-slate-400 font-sans">
                      Descarga individual o en lote
                    </p>
                  </div>
                  <button
                    onClick={handleDownloadAllProcessed}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition shadow-md font-sans"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Descargar Todas</span>
                  </button>
                </div>
              )}
            </div>

          </div>
        ) : (
          <div className="p-12 text-center border border-slate-800 rounded-2xl bg-slate-900/60">
            <p className="text-slate-300 font-medium">No hay fotos cargadas</p>
            <button
              onClick={handleLoadSamples}
              className="mt-3 px-4 py-2 bg-sky-600 text-white rounded-lg text-xs font-semibold font-sans"
            >
              Cargar fotos de ejemplo
            </button>
          </div>
        )}

      </main>

      {/* Marketplace Catalog Preview Modal */}
      <MarketplacePreviewModal
        photos={photos}
        isOpen={isCatalogModalOpen}
        onClose={() => setIsCatalogModalOpen(false)}
      />

      {/* Local Files Configuration Modal */}
      <LocalConfigModal
        isOpen={isLocalConfigModalOpen}
        onClose={() => setIsLocalConfigModalOpen(false)}
      />
    </div>
  );
}
