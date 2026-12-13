import { useEffect, useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { downloadCalendarInvite } from '../data/engagementData';

export function TopNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#FCF5F8]/92 backdrop-blur-md border-b border-[#8C3F5E]/15 shadow-xs shadow-[#4A1228]/5'
          : 'bg-gradient-to-b from-[#FAF0F4]/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#banner"
          className="font-display text-lg sm:text-xl font-bold tracking-wide text-[#4A1228] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E6B18]"
        >
          Chris &amp; Carol
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Invitation sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C293E]"
        >
          <a
            href="#story"
            className="whitespace-nowrap shrink-0 hover:text-[#3A0C20] transition-colors underline-offset-4 hover:underline"
          >
            Our Brides
          </a>
          <a
            href="#couples"
            className="whitespace-nowrap shrink-0 hover:text-[#3A0C20] transition-colors underline-offset-4 hover:underline"
          >
            Couples
          </a>
          <a
            href="#family"
            className="whitespace-nowrap shrink-0 hover:text-[#3A0C20] transition-colors underline-offset-4 hover:underline"
          >
            Family
          </a>
          <a
            href="#venues"
            className="whitespace-nowrap shrink-0 hover:text-[#3A0C20] transition-colors underline-offset-4 hover:underline"
          >
            Venues &amp; Maps
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={downloadCalendarInvite}
            className="inline-flex items-center gap-2 rounded-lg bg-[#4A1228] px-3.5 py-2 text-xs font-semibold text-[#FDF7F0] transition-all duration-150 hover:bg-[#611936] active:scale-95 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E6B18]"
          >
            <CalendarPlus className="h-3.5 w-3.5 text-[#F0D28B] shrink-0" aria-hidden="true" />
            <span>Save Date</span>
          </button>
        </div>
      </div>
    </header>
  );
}
