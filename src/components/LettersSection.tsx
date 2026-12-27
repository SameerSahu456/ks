import { useEffect, useState } from 'react';
import { Lock, MailOpen, Pause, Play, X } from 'lucide-react';
import { LoveLetter } from '../types/keepsake';
import { ambientAudio } from '../utils/ambientAudio';
import { ScrollReveal } from './ScrollReveal';

interface LettersSectionProps {
  letters: LoveLetter[];
  onOpenLetter: (id: string) => void;
}

export function LettersSection({ letters, onOpenLetter }: LettersSectionProps) {
  const [openLetterId, setOpenLetterId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const activeLetter = letters.find((l) => l.id === openLetterId) ?? null;

  useEffect(() => {
    return () => {
      ambientAudio.stop();
    };
  }, []);

  useEffect(() => {
    if (!openLetterId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenLetterId(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openLetterId]);

  const toggleAudio = () => {
    if (isPlaying) {
      ambientAudio.stop();
      setIsPlaying(false);
    } else {
      ambientAudio.start();
      setIsPlaying(true);
    }
  };

  const openEnvelope = (letter: LoveLetter) => {
    setOpenLetterId(letter.id);
    if (!letter.isOpened) onOpenLetter(letter.id);
  };

  return (
    <section id="letters" className="py-24 md:py-36 px-6 md:px-10 bg-[#111110] text-[#F7F5F0]">
      <div className="max-w-[1240px] mx-auto">
        {/* Header + Minimal Ambient Song Dedication */}
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-14 border-b border-[#F7F5F0]/12">
            <div className="max-w-xl">
              <p className="text-[13px] text-[#ADA89F] mb-3">
                Sealed Letters
                <span className="mx-2 opacity-40" aria-hidden="true">·</span>
                For Kaveri
              </p>
              <h2 className="font-editorial text-[clamp(2.35rem,4vw,3.75rem)] leading-[1.06] tracking-[-0.015em] text-[#F7F5F0] text-balance">
                Words kept safe for the moments that matter most.
              </h2>
            </div>

            {/* Minimal Vinyl & Ambient Audio Player */}
            <div className="flex items-center gap-5 bg-[#1A1918] border border-[#F7F5F0]/10 rounded-2xl p-4 pr-5 self-start lg:self-auto w-full sm:w-auto">
              <div
                className={`relative w-14 h-14 rounded-full bg-gradient-to-br from-[#2C2A28] via-[#121211] to-[#3B262B] border border-[#F7F5F0]/15 flex items-center justify-center shrink-0 ${
                  isPlaying ? 'animate-ambient-spin' : 'animate-ambient-spin-paused'
                }`}
                aria-hidden="true"
              >
                <div className="w-4 h-4 rounded-full bg-[#5E1D2A] border border-[#F7F5F0]/30" />
              </div>

              <div className="min-w-0 flex-1 pr-2">
                <p className="font-editorial text-[20px] leading-tight text-[#F7F5F0] truncate">
                  Quiet Evening Prelude
                </p>
                <p className="text-[12px] text-[#ADA89F] mt-0.5 truncate">
                  Soft piano ambience · For reading
                </p>
              </div>

              {isPlaying && (
                <div className="hidden sm:flex items-end gap-[3px] h-4 mr-1" aria-hidden="true">
                  <span className="w-[2px] h-full bg-[#F7F5F0]/75 eq-bar" style={{ animationDelay: '0ms' }} />
                  <span className="w-[2px] h-full bg-[#F7F5F0]/75 eq-bar" style={{ animationDelay: '220ms' }} />
                  <span className="w-[2px] h-full bg-[#F7F5F0]/75 eq-bar" style={{ animationDelay: '440ms' }} />
                </div>
              )}

              <button
                type="button"
                onClick={toggleAudio}
                aria-label={isPlaying ? 'Pause ambient melody' : 'Play ambient melody'}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F7F5F0] text-[#111110] hover:bg-[#E7E1D7] active:scale-[0.95] transition-all shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F5F0]"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" strokeWidth={1.8} />
                ) : (
                  <Play className="w-4 h-4 ml-0.5" strokeWidth={1.8} />
                )}
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Wax-Sealed Envelope Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {letters.map((letter, idx) => (
            <ScrollReveal key={letter.id} delayMs={idx * 65}>
              <button
                type="button"
                onClick={() => openEnvelope(letter)}
                className="group w-full h-full min-h-[250px] text-left bg-[#1A1918] hover:bg-[#211F1E] border border-[#F7F5F0]/10 hover:border-[#F7F5F0]/22 rounded-[20px] p-7 flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F5F0]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[12px] text-[#ADA89F] tabular-nums">
                    0{idx + 1}.
                  </span>

                  {/* Tactile Wax Seal Emblem */}
                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      letter.isOpened
                        ? 'bg-[#F7F5F0]/8 text-[#ADA89F] border border-[#F7F5F0]/15'
                        : 'bg-[#5E1D2A] text-[#F7F5F0] shadow-[0_8px_22px_-4px_rgba(94,29,42,0.75)] group-hover:scale-105'
                    }`}
                  >
                    {letter.isOpened ? (
                      <MailOpen className="w-4 h-4" strokeWidth={1.4} />
                    ) : (
                      <Lock className="w-3.5 h-3.5" strokeWidth={1.5} />
                    )}
                  </span>
                </div>

                <div className="my-8">
                  <h3 className="font-editorial text-[26px] leading-[1.15] text-[#F7F5F0] text-balance">
                    {letter.label}
                  </h3>
                  <p className="mt-2.5 text-[12px] text-[#ADA89F]">
                    {letter.dateLabel}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F7F5F0]/8 flex items-center justify-between text-[12px] text-[#ADA89F] group-hover:text-[#F7F5F0] transition-colors">
                  <span>{letter.isOpened ? 'Read again' : 'Break seal & read'}</span>
                  <span className="font-editorial italic text-[16px]">→</span>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>

      </div>

      {/* Unfolded Cotton-Paper Letter Modal */}
      {activeLetter && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLetter.label}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setOpenLetterId(null);
            }
          }}
          className="fixed inset-0 z-50 bg-[#0A0A09]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div className="w-full max-w-[600px] bg-[#FAF7F2] text-[#141413] rounded-[20px] p-8 sm:p-12 shadow-[0_36px_100px_-20px_rgba(0,0,0,0.65)] max-h-[88vh] overflow-y-auto animate-letter-unfold">
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#141413]/10">
              <div>
                <p className="text-[12px] text-[#69655E]">{activeLetter.dateLabel}</p>
                <h3 className="mt-1 font-editorial text-[28px] leading-tight text-[#141413]">
                  {activeLetter.label}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setOpenLetterId(null)}
                  aria-label="Close letter"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#69655E] hover:text-[#141413] hover:bg-[#141413]/6 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </div>
            </div>

              <div className="mt-8 space-y-5 font-editorial text-[21px] sm:text-[22px] leading-[1.6] text-[#1E1D1B]">
                <p className="italic text-[#5E1D2A]">{activeLetter.salutation}</p>
                <p>{activeLetter.openingLine}</p>
                {activeLetter.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
                <div className="pt-6">
                  <p className="text-[19px] text-[#69655E]">{activeLetter.closing}</p>
                  <p className="mt-1 font-editorial italic text-[30px] text-[#141413]">
                    {activeLetter.signature}
                  </p>
                </div>
              </div>
          </div>
        </div>
      )}
    </section>
  );
}
