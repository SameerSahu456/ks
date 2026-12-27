import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PhotoCategory, PhotoMemory } from '../types/keepsake';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';

interface GallerySectionProps {
  photos: PhotoMemory[];
  onSelectPhoto: (photo: PhotoMemory) => void;
}

const FILTER_OPTIONS: Array<'All' | PhotoCategory> = [
  'All',
  'Moments',
  'Travel',
  'Celebrations',
];

export function GallerySection({ photos, onSelectPhoto }: GallerySectionProps) {
  const [filter, setFilter] = useState<'All' | PhotoCategory>('All');

  const filteredPhotos = useMemo(() => {
    if (filter === 'All') return photos;
    return photos.filter((p) => p.category === filter);
  }, [photos, filter]);

  return (
    <section id="gallery" className="py-24 md:py-32 px-6 md:px-10 bg-[#FAF9F7]">
      <div className="max-w-[1240px] mx-auto">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div>
              <p className="text-[13px] text-[#69655E] mb-3">
                Selected Photographs
                <span className="mx-2 text-[#141413]/25" aria-hidden="true">·</span>
                <span className="tabular-nums">{filteredPhotos.length} frames</span>
              </p>
              <h2 className="font-editorial text-[clamp(2.25rem,3.8vw,3.4rem)] leading-[1.08] tracking-[-0.02em] text-[#141413] text-balance">
                Frames worth keeping forever.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {/* Interactive Segmented Control */}
              <div
                role="tablist"
                aria-label="Filter photographs"
                className="inline-flex items-center gap-1 p-1 bg-[#F2F0EC] rounded-full overflow-x-auto max-w-full"
              >
                {FILTER_OPTIONS.map((option) => {
                  const active = filter === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFilter(option)}
                      className={`px-3.5 py-1.5 text-[12px] font-medium rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#FAF9F7] text-[#141413] shadow-[0_1px_4px_rgba(20,20,19,0.08)]'
                          : 'text-[#69655E] hover:text-[#141413]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {filteredPhotos.length === 0 ? (
          <div className="rounded-[20px] bg-[#F2F0EC]/70 border border-[#141413]/8 py-20 px-6 text-center">
            <p className="font-editorial text-2xl text-[#141413]">
              No photographs in this collection yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-12 items-start">
            {filteredPhotos.map((photo, idx) => {
              // Create an asymmetric museum monograph rhythm
              const pattern = idx % 6;
              let spanClass = 'md:col-span-4';
              let aspectClass = 'aspect-[4/3]';

              if (filter === 'All') {
                if (pattern === 0) {
                  spanClass = 'md:col-span-5';
                  aspectClass = 'aspect-[3/4]';
                } else if (pattern === 1) {
                  spanClass = 'md:col-span-7';
                  aspectClass = 'aspect-[16/10]';
                } else if (pattern === 2) {
                  spanClass = 'md:col-span-6';
                  aspectClass = 'aspect-[4/3]';
                } else if (pattern === 3) {
                  spanClass = 'md:col-span-6';
                  aspectClass = 'aspect-[4/3]';
                } else if (pattern === 4) {
                  spanClass = 'md:col-span-5';
                  aspectClass = 'aspect-[4/5]';
                } else {
                  spanClass = 'md:col-span-7';
                  aspectClass = 'aspect-[16/11]';
                }
              } else {
                spanClass = photo.aspect === 'wide' ? 'md:col-span-8' : 'md:col-span-4';
                aspectClass = photo.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]';
              }

              return (
                <ScrollReveal key={photo.id} delayMs={(idx % 3) * 65} className={spanClass}>
                  <button
                    type="button"
                    onClick={() => onSelectPhoto(photo)}
                    className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E1D2A] rounded-[18px]"
                  >
                    <div
                      className={`w-full ${aspectClass} rounded-[18px] overflow-hidden bg-[#ECEAE6] shadow-[0_12px_36px_-24px_rgba(20,20,19,0.2)]`}
                    >
                      <ResilientImage
                        src={photo.imageUrl}
                        objectPosition={photo.imagePosition}
                        alt={`${photo.title} — ${photo.location}`}
                        title={photo.title}
                        className="w-full h-full"
                        imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                      />
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="font-editorial text-[22px] leading-tight text-[#141413] group-hover:text-[#5E1D2A] transition-colors duration-200 truncate">
                          {photo.title}
                        </h3>
                        <p className="mt-1 text-[12px] text-[#69655E] flex items-center gap-1.5 flex-wrap">
                          <span>{photo.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{photo.location}</span>
                          {photo.cameraNote && (
                            <>
                              <span aria-hidden="true" className="hidden sm:inline">·</span>
                              <span className="hidden sm:inline">{photo.cameraNote}</span>
                            </>
                          )}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#8A857C] group-hover:text-[#5E1D2A] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                        strokeWidth={1.5}
                      />
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
