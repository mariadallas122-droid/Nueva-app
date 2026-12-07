import { GoogleGenAI, Modality } from '@google/genai';
import { PhotoSettings } from '../types';

/**
 * Transforms an arbitrary product photo into a standardized e-commerce hero shot:
 * - Pure white background (#FFFFFF)
 * - Uniform lateral perspective (3/4 right or 3/4 left)
 * - Proportional scaling and centering
 * - Studio quality lighting with optional soft contact shadow
 */
export async function processProductPhotoWithAI(
  imageDataUrl: string,
  settings: PhotoSettings
): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY, vertexai: true });

  // Extract mimeType & pure base64
  const matches = imageDataUrl.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
  if (!matches) {
    throw new Error('Formato de imagen inválido. Debe ser una imagen en Base64 válida.');
  }

  const mimeType = matches[1];
  const base64Data = matches[2];

  const orientationText = settings.orientation === 'right' 
    ? 'facing to the RIGHT in an elegant 3/4 lateral commercial profile view (angled towards the right side)'
    : 'facing to the LEFT in an elegant 3/4 lateral commercial profile view (angled towards the left side)';

  const shadowInstruction = settings.includeContactShadow
    ? 'Add an extremely subtle, realistic soft contact shadow grounding the product directly below its base, fading seamlessly into the pure solid #FFFFFF background.'
    : 'No cast shadows, completely clean cutout onto the seamless pure #FFFFFF white background.';

  const prompt = `Professional commercial e-commerce studio hero shot.
Task:
1. Isolate the exact product from this image and place it onto a seamless, solid, pristine pure white background (Hex color #FFFFFF, RGB 255, 255, 255).
2. Re-orient or stage the product so it is lateralized ${orientationText}.
3. The product must be strictly centered both horizontally and vertically, scaled proportionally so it fills approximately ${settings.productScalePercent}% of the square canvas, leaving consistent balanced margin padding.
4. Lighting: Clean high-end commercial e-commerce studio lighting with sharp details, pristine edge definition, zero grain, and preserved brand textures and colors.
5. Grounding: ${shadowInstruction}
6. Absolutely NO background elements, no scenery, no stands, no artifacts, no watermarks. 100% pure solid white background #FFFFFF edge to edge.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3.1-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Data,
            mimeType: mimeType,
          },
        },
        {
          text: prompt,
        },
      ],
    },
    config: {
      responseModalities: [Modality.IMAGE, Modality.TEXT],
    },
  });

  // Extract generated image part
  for (const part of response.candidates?.[0]?.content?.parts ?? []) {
    if (part.inlineData && part.inlineData.data) {
      const returnedMime = part.inlineData.mimeType || 'image/png';
      return `data:${returnedMime};base64,${part.inlineData.data}`;
    }
  }

  throw new Error('La IA procesó la solicitud pero no retornó una imagen válida. Intenta de nuevo.');
}

/**
 * Client-side Canvas Fallback & Post-processor
 * Ensures strict #FFFFFF background borders, proportional scaling, and manual lateral flips
 */
export async function composeStrictWhiteCanvas(
  sourceImageUrl: string,
  scalePercent: number = 82,
  flipHorizontal: boolean = false,
  targetSize: number = 1500
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = targetSize;
      canvas.height = targetSize;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context no disponible'));
        return;
      }

      // 1. Fill background with absolute pure white #FFFFFF
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, targetSize, targetSize);

      // 2. Calculate scaling
      const maxDim = targetSize * (scalePercent / 100);
      const aspect = img.width / img.height;
      let drawW: number;
      let drawH: number;

      if (aspect >= 1) {
        drawW = maxDim;
        drawH = maxDim / aspect;
      } else {
        drawH = maxDim;
        drawW = maxDim * aspect;
      }

      const drawX = (targetSize - drawW) / 2;
      const drawY = (targetSize - drawH) / 2;

      ctx.save();
      if (flipHorizontal) {
        ctx.translate(targetSize, 0);
        ctx.scale(-1, 1);
      }

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();

      resolve(canvas.toDataURL('image/png', 0.95));
    };
    img.onerror = () => reject(new Error('No se pudo cargar la imagen para estandarización'));
    img.src = sourceImageUrl;
  });
}
