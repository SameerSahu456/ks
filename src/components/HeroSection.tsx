import { useEffect, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/seedData';
import { MilestoneDates } from '../types/keepsake';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  milestones: MilestoneDates;
}

interface ElapsedBreakdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getElapsedSince(startDateStr: string, now: number): ElapsedBreakdown {
  const start = new Date(`${startDateStr}T00:00:00`).getTime();
  if (Number.isNaN(start)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diff = Math.max(0, now - start);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function formatReadableDate(dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export function HeroSection({ milestones }: HeroSectionProps) {
  const [now, setNow] = useState(() => Date.now());
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < 900) setScrollY(y);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const together = getElapsedSince(milestones.metDate, now);

  return (
    <section id="top" className="pt-24 md:pt-28 pb-16 md:pb-24 px-6 md:px-10">
      <div className="max-w-[1240px] mx-auto">
        {/* Balanced 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch min-h-[calc(100vh-14rem)] max-h-[820px]">
          {/* Left Typographic Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-8">
            <div className="animate-hero-copy">
              <p className="text-[13px] tracking-[0.02em] text-[#69655E]">
                Kaveri &amp; Sameer
                <span className="mx-2.5 text-[#141413]/25" aria-hidden="true">·</span>
                Our Monograph
              </p>
            </div>

            <div className="my-10 lg:my-0">
              <h1 className="animate-hero-copy-delay-1 font-editorial font-normal text-[#141413] text-[clamp(2.9rem,5.4vw,4.9rem)] leading-[1.03] tracking-[-0.02em] text-balance">
                Every quiet moment led me <em className="italic text-[#5E1D2A]">to you.</em>
              </h1>
              <p className="animate-hero-copy-delay-2 mt-7 text-[15px] md:text-[16px] leading-[1.7] text-[#69655E] max-w-[44ch]">
                A private collection of the evenings we keep replaying, the letters meant for rainy days, and every chapter still waiting for us.
              </p>

              <div className="animate-hero-copy-delay-3 mt-10 flex flex-wrap items-center gap-6">
                <a
                  href="#story"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[14px] font-medium text-[#FAF9F7] bg-[#141413] rounded-full hover:bg-[#5E1D2A] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E1D2A]"
                >
                  Open Our Story
                  <ArrowDownRight className="w-4 h-4" strokeWidth={1.6} />
                </a>
                <a
                  href="#letters"
                  className="nav-link-underline text-[14px] font-medium text-[#141413] hover:text-[#5E1D2A] transition-colors whitespace-nowrap shrink-0"
                >
                  Read Your Letters
                </a>
              </div>
            </div>

            <div className="animate-hero-copy-delay-3 pt-6 border-t border-[#141413]/10 flex items-center justify-between gap-4 text-[13px] text-[#69655E]">
              <span>
                Together since{' '}
                <span className="text-[#141413] font-medium">{formatReadableDate(milestones.metDate)}</span>
              </span>
              <span className="tabular-nums hidden sm:inline">
                {together.days.toLocaleString()} days &amp; counting
              </span>
            </div>
          </div>

          {/* Right Editorial Photography Column with Subtle Scroll Parallax */}
          <div className="lg:col-span-6 relative">
            <div className="w-full h-[460px] sm:h-[560px] lg:h-full rounded-[20px] overflow-hidden shadow-[0_24px_60px_-30px_rgba(20,20,19,0.22)] animate-hero-image">
              <div
                className="w-full h-full will-change-transform"
                style={{
                  transform: `translate3d(0, ${scrollY * 0.045}px, 0) scale(${1 + scrollY * 0.00008})`,
                }}
              >
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="Kaveri and Sameer embracing in front of a bright yellow house"
                  title="Kaveri & Sameer"
                  loading="eager"
                  className="w-full h-full"
                  imgClassName="object-center"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Time Together Strip Below the Hero Split */}
        <div className="mt-14 md:mt-20 pt-8 md:pt-10 border-t border-[#141413]/10">
          <div className="mb-8">
            <p className="text-[13px] text-[#69655E]">
              Every moment together since{' '}
              <span className="text-[#141413] font-medium">{formatReadableDate(milestones.metDate)}</span>
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
            {[
              { value: together.days, label: 'Days' },
              { value: together.hours, label: 'Hours' },
              { value: together.minutes, label: 'Minutes' },
              { value: together.seconds, label: 'Seconds' },
            ].map((unit) => (
              <div key={unit.label} className="flex flex-col gap-1">
                <span className="font-editorial text-[42px] md:text-[56px] leading-none font-normal text-[#141413] tabular-nums tracking-[-0.02em]">
                  {String(unit.value).padStart(unit.label === 'Days' ? 1 : 2, '0')}
                </span>
                <span className="text-[13px] text-[#69655E]">{unit.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
