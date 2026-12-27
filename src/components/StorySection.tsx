import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { StoryChapter } from '../types/keepsake';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';

interface StorySectionProps {
  chapters: StoryChapter[];
}

const AUTO_ADVANCE_MS = 6000;

export function StorySection({ chapters }: StorySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const chapter = chapters[activeIndex] ?? chapters[0];

  // Auto-advance to the next chapter on a slow, unhurried rhythm.
  useEffect(() => {
    if (chapters.length < 2) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((idx) => (idx + 1) % chapters.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, chapters.length]);

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
  };

  return (
    <section
      id="story"
      className="py-24 md:py-32 px-6 md:px-10 bg-[#F2F0EC]/70 border-y border-[#141413]/7">
      <div className="max-w-[1240px] mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-[13px] text-[#69655E] mb-3">Our Story</p>
              <h2 className="font-editorial text-[clamp(2.25rem,3.8vw,3.4rem)] leading-[1.08] tracking-[-0.02em] text-[#141413] text-balance">
                Four chapters, one quiet promise.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleSelect((activeIndex - 1 + chapters.length) % chapters.length)}
                aria-label="Previous chapter"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#141413]/14 text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F7] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E1D2A]"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => handleSelect((activeIndex + 1) % chapters.length)}
                aria-label="Next chapter"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#141413]/14 text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F7] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E1D2A]"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Chapter Index Tabs */}
        <ScrollReveal delayMs={60}>
          <div
            role="tablist"
            aria-label="Story chapters"
            className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#141413]/10 mb-12 md:mb-16"
          >
            {chapters.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelect(idx)}
                  className={`group relative text-left py-4 md:py-5 pr-4 transition-colors duration-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E1D2A] ${
                    isActive ? 'text-[#141413]' : 'text-[#8A857C] hover:text-[#141413]/80'
                  }`}
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[12px] tabular-nums font-medium">{item.number}.</span>
                    <span className="font-editorial text-[20px] md:text-[22px] leading-tight whitespace-nowrap truncate">
                      {item.title}
                    </span>
                  </div>
                  <p className="mt-1 pl-6 text-[12px] text-[#69655E] tabular-nums truncate">
                    {item.date}
                  </p>
                  <span
                    key={isActive ? 'active' : 'idle'}
                    className={`absolute left-0 right-4 bottom-[-1px] h-[1.5px] bg-[#5E1D2A] origin-left ${
                      isActive ? 'story-progress' : 'scale-x-0'
                    }`}
                    style={isActive ? { animationDuration: `${AUTO_ADVANCE_MS}ms` } : undefined}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Active Chapter Editorial Spread — slow crossfade */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full rounded-[20px] overflow-hidden bg-[#ECEAE6] shadow-[0_22px_50px_-28px_rgba(20,20,19,0.2)]">
              {chapters.map((item, idx) => (
                <div
                  key={item.id}
                  aria-hidden={idx !== activeIndex}
                  className={`story-slide absolute inset-0 ${idx === activeIndex ? 'is-active' : ''}`}
                >
                  <ResilientImage
                    src={item.imageUrl}
                    objectPosition={item.imagePosition}
                    alt={`${item.title} — ${item.location}`}
                    title={item.title}
                    loading="eager"
                    className="w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>

          <div key={chapter.id} className="lg:col-span-5 flex flex-col">
            <div className="story-line flex items-center gap-2 text-[13px] text-[#69655E] mb-4">
              <span className="tabular-nums">Chapter {chapter.number}</span>
              <span aria-hidden="true">·</span>
              <span>{chapter.date}</span>
              <span aria-hidden="true">·</span>
              <span>{chapter.location}</span>
            </div>

            <h3 style={{ animationDelay: '0.18s' }} className="story-line font-editorial text-[clamp(2rem,3vw,2.75rem)] leading-[1.1] tracking-[-0.015em] text-[#141413] text-balance">
              {chapter.summary}
            </h3>

            <p style={{ animationDelay: '0.36s' }} className="story-line mt-6 text-[15px] leading-[1.75] text-[#69655E] max-w-[50ch]">
              {chapter.body}
            </p>

            {/* Keepsake Margin Note */}
            <div style={{ animationDelay: '0.54s' }} className="story-line mt-10 pt-6 border-t border-[#141413]/10">
              <p className="font-editorial italic text-[20px] leading-[1.4] text-[#5E1D2A]">
                &ldquo;{chapter.personalNote}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
