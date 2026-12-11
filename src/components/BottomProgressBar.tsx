import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { SCROLL_CHAPTERS } from '../data/engagementData';

export function BottomProgressBar() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setPercent(Math.round(latest * 100));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useEffect(() => {
    const elements = SCROLL_CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const idx = SCROLL_CHAPTERS.findIndex((c) => c.id === visible[0].target.id);
          if (idx !== -1) setActiveIndex(idx);
        }
      },
      { rootMargin: '-25% 0px -35% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentChapter = SCROLL_CHAPTERS[activeIndex] ?? SCROLL_CHAPTERS[0];

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      role="region"
      aria-label="Invitation reading progress"
      className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[min(92vw,680px)] z-40"
    >
      <div className="relative overflow-hidden rounded-xl border border-[#9E526F]/30 bg-[#FCF6F8]/92 px-3.5 py-2.5 backdrop-blur-md shadow-lg shadow-[#4A1228]/14">
        {/* Top row: chapter label + clickable chapter steps + percentage */}
        <div className="flex items-center justify-between gap-3 text-[11px] sm:text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-semibold text-[#8A5B12] tabular-nums shrink-0">
              {currentChapter.number} / 0{SCROLL_CHAPTERS.length}
            </span>
            <span aria-hidden="true" className="text-[#8C3F5E]/50">
              ·
            </span>
            <span className="truncate font-semibold text-[#3A0C20]">
              {currentChapter.title}
            </span>
          </div>

          {/* Interactive chapter jump steps */}
          <div className="flex items-center gap-1.5 shrink-0">
            {SCROLL_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx < activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleJump(chapter.id)}
                  title={chapter.title}
                  aria-label={`Jump to ${chapter.title}`}
                  aria-current={isActive ? 'step' : undefined}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E6B18] ${
                    isActive
                      ? 'w-5 bg-[#4A1228]'
                      : isPassed
                        ? 'w-2 bg-[#9E6B18]/75 hover:bg-[#4A1228]'
                        : 'w-2 bg-[#8C3F5E]/25 hover:bg-[#9E6B18]/70'
                  }`}
                />
              );
            })}
            <span className="ml-1.5 w-8 text-right font-semibold text-[#5C293E] tabular-nums">
              {percent}%
            </span>
          </div>
        </div>

        {/* Modern GPU-accelerated Mulberry & Gold Progress Track */}
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#4A1228]/12">
          <motion.div
            style={{ scaleX: smoothProgress }}
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#8C2F53] via-[#C69538] to-[#4A1228]"
          />
        </div>
      </div>
    </div>
  );
}
