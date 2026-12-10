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
      <div className="relative overflow-hidden rounded-xl border border-[#DFB55B]/30 bg-[#180812]/90 px-3.5 py-2.5 backdrop-blur-md shadow-xl shadow-black/50">
        {/* Top row: chapter label + clickable chapter steps + percentage */}
        <div className="flex items-center justify-between gap-3 text-[11px] sm:text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-semibold text-[#DFB55B] tabular-nums shrink-0">
              {currentChapter.number} / 0{SCROLL_CHAPTERS.length}
            </span>
            <span aria-hidden="true" className="text-[#DFB55B]/45">
              ·
            </span>
            <span className="truncate font-medium text-[#FCF9F4]">
              {currentChapter.title}
            </span>
          </div>

          {/* Interactive chapter jump steps (compact on mobile, labelled hover on desktop) */}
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
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0D28B] ${
                    isActive
                      ? 'w-5 bg-[#F0D28B]'
                      : isPassed
                        ? 'w-2 bg-[#DFB55B]/65 hover:bg-[#F0D28B]'
                        : 'w-2 bg-[#E9DDD0]/25 hover:bg-[#DFB55B]/60'
                  }`}
                />
              );
            })}
            <span className="ml-1.5 w-8 text-right font-medium text-[#E9DDD0]/80 tabular-nums">
              {percent}%
            </span>
          </div>
        </div>

        {/* Modern GPU-accelerated Golden Progress Track */}
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#FCF9F4]/12">
          <motion.div
            style={{ scaleX: smoothProgress }}
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#F5C6CE] via-[#DFB55B] to-[#F4E2A1]"
          />
        </div>
      </div>
    </div>
  );
}
