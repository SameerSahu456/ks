import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PhotoMemory } from '../types/keepsake';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  photo: PhotoMemory | null;
  allPhotos: PhotoMemory[];
  onClose: () => void;
  onNavigate: (next: PhotoMemory) => void;
}

export function LightboxModal({
  photo,
  allPhotos,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  useEffect(() => {
    if (!photo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const idx = allPhotos.findIndex((p) => p.id === photo.id);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (allPhotos.length > 1 && e.key === 'ArrowRight') {
        onNavigate(allPhotos[(idx + 1) % allPhotos.length]);
      }
      if (allPhotos.length > 1 && e.key === 'ArrowLeft') {
        onNavigate(allPhotos[(idx - 1 + allPhotos.length) % allPhotos.length]);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [photo, allPhotos, onClose, onNavigate]);

  if (!photo) return null;

  const currentIdx = allPhotos.findIndex((p) => p.id === photo.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      className="fixed inset-0 z-50 bg-[#0E0E0D]/95 backdrop-blur-xl flex flex-col justify-between p-5 md:p-8 animate-chapter-enter"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 text-[#F7F5F0]">
        <div className="text-[13px] text-[#ADA89F] tabular-nums">
          {String(currentIdx + 1).padStart(2, '0')} / {String(allPhotos.length).padStart(2, '0')}
          <span className="mx-2.5 opacity-40" aria-hidden="true">·</span>
          <span className="text-[#F7F5F0]">{photo.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-[#F7F5F0] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Main Viewer */}
      <div className="flex-1 flex items-center justify-center gap-4 md:gap-8 min-h-0 py-6">
        {allPhotos.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate(allPhotos[(currentIdx - 1 + allPhotos.length) % allPhotos.length])}
            aria-label="Previous photo"
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/8 hover:bg-white/18 text-[#F7F5F0] transition-colors shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
          </button>
        )}

        <div className="relative max-w-4xl max-h-full w-full h-full flex items-center justify-center min-h-0">
          <ResilientImage
            src={photo.imageUrl}
            alt={photo.title}
            title={photo.title}
            className="max-h-full max-w-full rounded-[14px] overflow-hidden bg-transparent shadow-2xl"
            imgClassName="max-h-[68vh] w-auto object-contain"
          />
        </div>

        {allPhotos.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate(allPhotos[(currentIdx + 1) % allPhotos.length])}
            aria-label="Next photo"
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/8 hover:bg-white/18 text-[#F7F5F0] transition-colors shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* Caption Footer */}
      <div className="max-w-2xl mx-auto text-center text-[#F7F5F0]">
        <p className="font-editorial text-[20px] md:text-[23px] leading-[1.35] text-[#F7F5F0]">
          {photo.caption}
        </p>
        <p className="mt-2.5 text-[12px] text-[#ADA89F]">
          {photo.date}
          <span className="mx-2 opacity-50" aria-hidden="true">·</span>
          {photo.location}
          {photo.cameraNote && (
            <>
              <span className="mx-2 opacity-50" aria-hidden="true">·</span>
              {photo.cameraNote}
            </>
          )}
        </p>
      </div>
    </div>
  );
}
