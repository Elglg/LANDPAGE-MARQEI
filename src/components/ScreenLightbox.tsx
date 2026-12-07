import { X } from 'lucide-react';
import { useEffect } from 'react';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ScreenLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function ScreenLightbox({ image, onClose }: ScreenLightboxProps) {
  useEffect(() => {
    if (!image) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar imagem ampliada"
          className="self-end mb-3 w-10 h-10 inline-flex items-center justify-center rounded-full bg-white text-slate-950 hover:bg-slate-100 shadow-lg transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="bg-white rounded-2xl p-2 sm:p-3 shadow-2xl border border-slate-200 max-h-[82vh] flex items-center justify-center overflow-hidden">
          <img
            src={image.src}
            alt={image.alt}
            referrerPolicy="no-referrer"
            className="max-h-[76vh] w-auto max-w-full object-contain rounded-xl"
          />
        </div>

        {(image.caption || image.alt) && (
          <p className="mt-3 text-xs sm:text-sm text-slate-200 text-center max-w-2xl">
            {image.caption || image.alt}
          </p>
        )}
      </div>
    </div>
  );
}
