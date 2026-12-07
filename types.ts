export type LateralOrientation = 'right' | 'left';

export type LightingPreset = 'soft_studio' | 'clean_highkey' | 'shadowless';

export interface ProductPhoto {
  id: string;
  originalName: string;
  originalDataUrl: string;
  processedDataUrl?: string;
  thumbnailUrl: string;
  status: 'idle' | 'processing' | 'done' | 'error';
  errorMessage?: string;
  settings: PhotoSettings;
  suggestedTitle?: string;
}

export interface PhotoSettings {
  orientation: LateralOrientation;
  productScalePercent: number; // e.g. 75 to 88%
  lighting: LightingPreset;
  includeContactShadow: boolean;
  contrastBoost: number; // 0 to 30
  aspectRatio: '1:1' | '4:5' | '3:4';
  outputResolution: number; // e.g. 1500 px
}

export interface BatchStats {
  total: number;
  processed: number;
  pending: number;
  errors: number;
}
