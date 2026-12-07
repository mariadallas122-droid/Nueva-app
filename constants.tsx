import { PhotoSettings, ProductPhoto } from './types';

export const DEFAULT_PHOTO_SETTINGS: PhotoSettings = {
  orientation: 'right',
  productScalePercent: 82,
  lighting: 'soft_studio',
  includeContactShadow: true,
  contrastBoost: 5,
  aspectRatio: '1:1',
  outputResolution: 1500,
};

// Ready-to-test sample product images with noisy or non-standard backgrounds
export const SAMPLE_PRODUCTS: Omit<ProductPhoto, 'id'>[] = [
  {
    originalName: 'Zapatilla_Running_Frontal.jpg',
    originalDataUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&auto=format&fit=crop&q=80',
    status: 'idle',
    suggestedTitle: 'Zapatilla Deportiva Red Pro',
    settings: { ...DEFAULT_PHOTO_SETTINGS, orientation: 'right' },
  },
  {
    originalName: 'Perfume_Botella_Mesa.jpg',
    originalDataUrl: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&auto=format&fit=crop&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=200&auto=format&fit=crop&q=80',
    status: 'idle',
    suggestedTitle: 'Perfume Esencia Noir 100ml',
    settings: { ...DEFAULT_PHOTO_SETTINGS, orientation: 'left' },
  },
  {
    originalName: 'Reloj_Cronografo.jpg',
    originalDataUrl: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&auto=format&fit=crop&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=200&auto=format&fit=crop&q=80',
    status: 'idle',
    suggestedTitle: 'Reloj Cronógrafo Acero Mate',
    settings: { ...DEFAULT_PHOTO_SETTINGS, orientation: 'right' },
  },
  {
    originalName: 'Camara_Vintage.jpg',
    originalDataUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=80',
    thumbnailUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=200&auto=format&fit=crop&q=80',
    status: 'idle',
    suggestedTitle: 'Cámara Réflex Retro 35mm',
    settings: { ...DEFAULT_PHOTO_SETTINGS, orientation: 'right' },
  }
];
