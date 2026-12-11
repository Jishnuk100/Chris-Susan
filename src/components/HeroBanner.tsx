import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ASSETS, COUPLES, ENGAGEMENT_DATE_DISPLAY } from '../data/engagementData';

export function HeroBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const archY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const archScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const leftCoupleX = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const rightCoupleX = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const [coupleOne, coupleTwo] = COUPLES;

  return (
    <section
      id="banner"
      ref={sectionRef}
      className="relative min-h-[92svh] flex flex-col justify-between overflow-hidden bg-[#F7E8EE] pt-20 pb-8 sm:pt-24 sm:pb-12"
    >
      {/* Luminous light rose-mulberry silk radial ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 58% at 50% 44%, rgba(255, 251, 252, 0.92) 0%, rgba(246, 228, 235, 0.78) 54%, rgba(235, 208, 219, 0.92) 100%)',
        }}
      />

      {/* Celestial geometric filigree backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] sm:w-[760px] sm:h-[760px] opacity-30"
      >
        <svg viewBox="0 0 600 600" className="h-full w-full animate-orbit-slow">
          <circle
            cx="300"
            cy="300"
            r="270"
            fill="none"
            stroke="#9E6B18"
            strokeWidth="0.8"
            strokeDasharray="4 10"
          />
          <circle
            cx="300"
            cy="300"
            r="225"
            fill="none"
            stroke="#8C3B5C"
            strokeWidth="0.6"
            strokeDasharray="2 14"
          />
        </svg>
      </div>

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-2.5 sm:px-6 lg:px-8"
      >
        {/* Quiet editorial invitation header — zero static pills */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 sm:mb-10 text-center"
        >
          <p className="text-xs sm:text-sm tracking-[0.2em] text-[#8A5B12] font-semibold">
            Kochumackel Family Cordially Invites You
          </p>
          <h1 className="mt-2 font-display text-[clamp(1.7rem,4.3vw,3.3rem)] font-bold italic leading-tight text-gold-foil text-balance">
            A Twin Sisters Engagement Celebration
          </h1>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#5C293E] font-medium">
            <span>{ENGAGEMENT_DATE_DISPLAY}</span>
            <span aria-hidden="true" className="text-[#9E6B18]">·</span>
            <span>Melukavumattom, Kottayam</span>
          </div>
        </motion.div>

        {/*
          CORE REQUIREMENT:
          Both couples' names remain on the LEFT and RIGHT side of the animated two-golden-rings
          banner across ALL screen sizes, with clean single-line names (no abrupt mobile wrapping).
        */}
        <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(76px,0.72fr)_minmax(0,1.25fr)] sm:grid-cols-[minmax(0,1.1fr)_minmax(190px,1.05fr)_minmax(0,1.1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(300px,1.15fr)_minmax(0,1fr)] items-center gap-1.5 sm:gap-6 lg:gap-10">
          {/* LEFT SIDE: Couple 1 — Bride's name first */}
          <motion.div
            style={{ x: leftCoupleX }}
            initial={{ opacity: 0, x: -34 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-right pr-0.5 sm:pr-2"
          >
            <p className="text-[9px] sm:text-xs tracking-[0.14em] sm:tracking-[0.18em] text-[#8A3B5B] font-semibold mb-1 sm:mb-2 whitespace-nowrap">
              {coupleOne.orderLabel}
            </p>
            <div className="font-display font-bold text-[#360A1E] text-[clamp(0.72rem,3.3vw,2.3rem)] leading-[1.15] tracking-tight">
              <span className="block whitespace-nowrap">{coupleOne.brideName}</span>
            </div>
            <div className="my-1 sm:my-2 flex items-center justify-end gap-1.5 sm:gap-3">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.6 }}
                className="h-px w-6 sm:w-14 origin-right bg-gradient-to-l from-[#9E6B18] to-transparent"
              />
              <span className="font-display italic font-semibold text-[#9E6B18] text-[clamp(0.72rem,2.4vw,1.6rem)] leading-none">
                &amp;
              </span>
            </div>
            <div className="font-display font-semibold text-[#661A3B] text-[clamp(0.68rem,2.95vw,1.95rem)] leading-[1.15]">
              <span className="block whitespace-nowrap">{coupleOne.groomName}</span>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.8 }}
              className="mt-3 hidden md:flex flex-col items-end text-xs text-[#5E3044] leading-relaxed"
            >
              <span className="whitespace-nowrap">S/o {coupleOne.groomFather}</span>
              <span className="whitespace-nowrap">&amp; {coupleOne.groomMother}</span>
            </motion.div>
          </motion.div>

          {/* CENTER: Minimalist Animated Two Golden Rings on Light Rose-Mulberry Silk */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[96px] sm:max-w-[230px] lg:max-w-[330px]"
          >
            {/* Soft warm champagne halo behind the rings */}
            <div
              aria-hidden="true"
              className="animate-shimmer-gold pointer-events-none absolute -inset-2 sm:-inset-5 rounded-full bg-radial from-[#DFB55B]/40 via-[#E8B4C6]/25 to-transparent blur-xl"
            />

            {/* Clean Circular Medallion with Two Golden Rings */}
            <div className="relative aspect-square overflow-hidden rounded-full border border-[#C69538]/45 bg-[#F6E6EC] shadow-[0_18px_48px_rgba(74,18,40,0.16)]">
              <motion.img
                style={{ y: archY, scale: archScale }}
                src={ASSETS.bannerArch}
                alt="Two gleaming intertwined golden engagement rings glowing softly against light rose-mulberry silk"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center scale-105"
              />

              {/* Subtle breathing gold sheen on the rings */}
              <motion.div
                aria-hidden="true"
                animate={{ opacity: [0.1, 0.36, 0.1], scale: [0.95, 1.04, 0.95] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(255, 240, 195, 0.45) 0%, transparent 62%)',
                }}
              />

              {/* Delicate floating stardust motes */}
              {[
                { left: '24%', top: '30%', delay: 0 },
                { left: '74%', top: '28%', delay: 1.2 },
                { left: '66%', top: '70%', delay: 0.7 },
              ].map((orb, idx) => (
                <motion.span
                  key={idx}
                  aria-hidden="true"
                  animate={{
                    y: [0, -10, 0],
                    opacity: [0.3, 0.95, 0.3],
                    scale: [0.7, 1.2, 0.7],
                  }}
                  transition={{
                    duration: 3.4 + idx * 0.5,
                    delay: orb.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full bg-[#D8A138]"
                  style={{
                    left: orb.left,
                    top: orb.top,
                    boxShadow: '0 0 8px 2px rgba(216, 161, 56, 0.65)',
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* RIGHT SIDE: Couple 2 — Bride's name first */}
          <motion.div
            style={{ x: rightCoupleX }}
            initial={{ opacity: 0, x: 34 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.95, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-left pl-0.5 sm:pl-2"
          >
            <p className="text-[9px] sm:text-xs tracking-[0.14em] sm:tracking-[0.18em] text-[#8A5B12] font-semibold mb-1 sm:mb-2 whitespace-nowrap">
              {coupleTwo.orderLabel}
            </p>
            <div className="font-display font-bold text-[#360A1E] text-[clamp(0.72rem,3.3vw,2.3rem)] leading-[1.15] tracking-tight">
              <span className="block whitespace-nowrap">{coupleTwo.brideName}</span>
            </div>
            <div className="my-1 sm:my-2 flex items-center justify-start gap-1.5 sm:gap-3">
              <span className="font-display italic font-semibold text-[#9E6B18] text-[clamp(0.72rem,2.4vw,1.6rem)] leading-none">
                &amp;
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.6 }}
                className="h-px w-6 sm:w-14 origin-left bg-gradient-to-r from-[#9E6B18] to-transparent"
              />
            </div>
            <div className="font-display font-semibold text-[#661A3B] text-[clamp(0.68rem,2.95vw,1.95rem)] leading-[1.15]">
              <span className="block whitespace-nowrap">{coupleTwo.groomName}</span>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.8 }}
              className="mt-3 hidden md:flex flex-col items-start text-xs text-[#5E3044] leading-relaxed"
            >
              <span className="whitespace-nowrap">S/o {coupleTwo.groomFather}</span>
              <span className="whitespace-nowrap">&amp; {coupleTwo.groomMother}</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Gentle scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.8 }}
          className="mt-8 sm:mt-12 flex flex-col items-center"
        >
          <a
            href="#countdown"
            className="group inline-flex flex-col items-center gap-1.5 text-xs tracking-[0.18em] text-[#5C293E] hover:text-[#3A0C20] transition-colors font-medium"
          >
            <span>Scroll to Celebrate</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4 text-[#9E6B18]" aria-hidden="true" />
            </motion.span>
          </a>
        </motion.div>
      </motion.div>

      {/* Elegant kinetic marquee divider ribbon */}
      <div className="relative z-20 mt-4 border-y border-[#8C3F5E]/15 bg-[#F0DCE4]/85 py-2.5 overflow-hidden">
        <div className="flex w-max animate-marquee whitespace-nowrap text-xs sm:text-sm tracking-[0.16em] text-[#5A1835] font-medium">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8">
              <span>Dr. Chris Susan Joe &amp; Binzon P Thomas</span>
              <span aria-hidden="true" className="text-[#9E6B18]">✦</span>
              <span>Saturday, 23 January 2027</span>
              <span aria-hidden="true" className="text-[#8A3B5B]">✦</span>
              <span>Dr. Carol Susan Joe &amp; Abilit Joshy</span>
              <span aria-hidden="true" className="text-[#9E6B18]">✦</span>
              <span>St. Luke&apos;s CSI Church, Caleyland</span>
              <span aria-hidden="true" className="text-[#8A3B5B]">✦</span>
              <span>HRDT Centre, Melukavumattom</span>
              <span aria-hidden="true" className="text-[#9E6B18]">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
