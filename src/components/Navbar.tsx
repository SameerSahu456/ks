import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Letters', href: '#letters' },
  { label: 'Future', href: '#future' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF9F7]/88 backdrop-blur-md border-b border-[#141413]/8'
            : 'bg-[#FAF9F7]/70 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-editorial text-[22px] font-medium tracking-[-0.01em] text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E1D2A] rounded-sm"
          >
            Kaveri &amp; Sameer
          </a>

          {/* Zone 2: 5 clean single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#69655E]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link-underline hover:text-[#141413] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E1D2A] rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#notes"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-[13px] font-medium text-[#FAF9F7] bg-[#141413] rounded-full hover:bg-[#5E1D2A] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E1D2A]"
            >
              Send a Note
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#141413] hover:bg-[#141413]/5 rounded-full transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-30 bg-[#FAF9F7] pt-24 px-8 pb-10 flex flex-col justify-between md:hidden animate-chapter-enter">
          <nav className="flex flex-col gap-6">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-editorial text-4xl font-normal text-[#141413] border-b border-[#141413]/8 pb-4"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#notes"
            onClick={() => setMenuOpen(false)}
            className="w-full py-3.5 text-center text-sm font-medium text-[#FAF9F7] bg-[#141413] rounded-full active:scale-[0.99] transition-transform"
          >
            Send a Note
          </a>
        </div>
      )}
    </>
  );
}
