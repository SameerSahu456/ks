export function Footer() {
  return (
    <footer className="bg-[#FAF9F7] border-t border-[#141413]/10 py-16 px-6 md:px-10">
      <div className="max-w-[1240px] mx-auto flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="font-editorial text-[34px] leading-none text-[#141413]">
              Kaveri &amp; Sameer
            </p>
            <p className="mt-3 text-[13px] text-[#69655E] max-w-sm">
              Made with quiet devotion for every photograph, late-night laugh, and season still ahead of us.
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-[13px] text-[#69655E]">
            <a href="#story" className="hover:text-[#141413] transition-colors">Story</a>
            <a href="#gallery" className="hover:text-[#141413] transition-colors">Gallery</a>
            <a href="#letters" className="hover:text-[#141413] transition-colors">Letters</a>
            <a href="#future" className="hover:text-[#141413] transition-colors">Future</a>
          </nav>
        </div>

        <div className="pt-8 border-t border-[#141413]/8 text-[12px] text-[#8A857C]">
          <p>Together since July 26, 2026 · Always &amp; forever</p>
        </div>
      </div>
    </footer>
  );
}
