import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ASSETS,
  BRIDE_FAMILY,
  SCRIPTURE_QUOTES,
  TWIN_SISTERS_QUOTE,
} from '../data/engagementData';

interface TwinStoryQuoteProps {
  onOpenLightbox: (src: string, title: string, caption: string) => void;
}

export function TwinStoryQuote({ onOpenLightbox }: TwinStoryQuoteProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const vineProgress = useTransform(scrollYProgress, [0.15, 0.6], [0, 1]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const crestRotate = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  const quoteSentences = TWIN_SISTERS_QUOTE.split(/(?<=[.!])\s+/);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FCF6EC] text-[#280D1B] py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      {/* Warm fairy-light ambient glow matching the twin sisters' backdrop so the entire section feels unified */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 50% at 32% 24%, rgba(255, 241, 206, 0.75) 0%, rgba(252, 246, 236, 0.4) 52%, transparent 80%), radial-gradient(ellipse 65% 45% at 75% 75%, rgba(245, 198, 206, 0.18) 0%, transparent 72%)',
        }}
      />

      {/* Subtle golden transition edge from the dark countdown section above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-10 bg-gradient-to-b from-[#DFB55B]/15 to-transparent"
      />

      <div className="relative z-20 mx-auto max-w-6xl">
        {/* INTRODUCING THE TWIN BRIDES — Seamlessly Blended Into the Page Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
          {/* Twin Sisters Portrait with Multi-Edge Seamless Feather Blend */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6 mx-auto w-full max-w-lg lg:max-w-none"
          >
            {/* Soft warm champagne halo glowing behind the sisters */}
            <div
              aria-hidden="true"
              className="animate-shimmer-gold pointer-events-none absolute -inset-4 rounded-full bg-radial from-[#F8E2A6]/45 via-[#F5C6CE]/20 to-transparent blur-2xl"
            />

            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  ASSETS.twinSisters,
                  'Dr. Chris Susan Joe & Dr. Carol Susan Joe',
                  'Beloved twin daughters of Late Mr. Joseph Samuel & Mrs. Sosamma VP — Kochumackel House, Melukavumattom.'
                )
              }
              aria-label="View full portrait of twin sisters Dr. Chris Susan Joe and Dr. Carol Susan Joe"
              className="group relative block w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7120]"
            >
              <div
                className="relative overflow-hidden"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 84% 86% at 50% 48%, black 58%, rgba(0,0,0,0.65) 78%, transparent 100%)',
                  maskImage:
                    'radial-gradient(ellipse 84% 86% at 50% 48%, black 58%, rgba(0,0,0,0.65) 78%, transparent 100%)',
                }}
              >
                <img
                  src={ASSETS.twinSisters}
                  alt="Twin sisters Dr. Chris Susan Joe and Dr. Carol Susan Joe smiling side by side in pastel buttercup yellow and blush pink floral lace gowns"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />

                {/* Soft matching #FCF6EC edge melts on all four sides so there is zero hard border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#FCF6EC] via-[#FCF6EC]/45 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FCF6EC] via-[#FCF6EC]/70 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-16 bg-gradient-to-r from-[#FCF6EC] via-[#FCF6EC]/45 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-16 bg-gradient-to-l from-[#FCF6EC] via-[#FCF6EC]/45 to-transparent"
                />
              </div>
            </button>
          </motion.div>

          {/* Editorial Bride's Side Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <p className="text-xs sm:text-sm tracking-[0.22em] text-[#9E7120] font-semibold">
              Introducing the Twin Brides · Bride&apos;s Side
            </p>

            <h2 className="mt-3 font-display font-semibold text-[#280D1B] text-[clamp(2rem,4.4vw,3.35rem)] leading-[1.12]">
              <span className="block whitespace-nowrap">Dr. Chris Susan Joe</span>
              <span className="block font-display italic text-[clamp(1.3rem,2.6vw,2rem)] text-[#9E7120] my-1">
                &amp;
              </span>
              <span className="block whitespace-nowrap">Dr. Carol Susan Joe</span>
            </h2>

            <p className="mt-5 text-sm sm:text-base text-[#5C3649] leading-relaxed max-w-xl mx-auto lg:mx-0">
              Beloved twin daughters of{' '}
              <span className="font-semibold text-[#280D1B] whitespace-nowrap">
                {BRIDE_FAMILY.father}
              </span>{' '}
              &amp;{' '}
              <span className="font-semibold text-[#280D1B] whitespace-nowrap">
                {BRIDE_FAMILY.mother}
              </span>
              , lovingly celebrated by their brother{' '}
              <span className="font-semibold text-[#280D1B] whitespace-nowrap">
                {BRIDE_FAMILY.brother}
              </span>{' '}
              &amp;{' '}
              <span className="font-semibold text-[#280D1B] whitespace-nowrap">
                {BRIDE_FAMILY.sisterInLaw}
              </span>
              .
            </p>

            <p className="mt-3 text-xs sm:text-sm tracking-[0.14em] text-[#9E7120] font-medium">
              {BRIDE_FAMILY.fullAddress}
            </p>

            <div className="mt-6 flex items-center justify-center lg:justify-start gap-3 text-xs sm:text-sm text-[#613C4E]">
              <span className="h-px w-10 bg-[#C69538]/60" aria-hidden="true" />
              <span className="font-display italic text-base sm:text-lg text-[#4A1128]">
                Two sisters, one shared blessing
              </span>
            </div>
          </motion.div>
        </div>

        {/* Scroll-drawn golden botanical arch flourish transitioning into the Twin Quote */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 90"
          className="mx-auto mt-14 mb-6 sm:mt-20 sm:mb-8 h-12 sm:h-16 w-full max-w-2xl text-[#B88930]"
        >
          <motion.path
            d="M 40 65 Q 200 10, 400 48 T 760 65"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            style={{ pathLength: vineProgress }}
          />
          <motion.path
            d="M 120 72 Q 260 30, 400 48 T 680 72"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeLinecap="round"
            style={{ pathLength: vineProgress }}
          />
          <motion.circle
            cx="400"
            cy="48"
            r="5"
            fill="currentColor"
            style={{ scale: vineProgress, opacity: vineProgress }}
          />
        </svg>

        {/* Notable User Twin Sisters Quote */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="text-xs sm:text-sm tracking-[0.22em] text-[#9E7120] font-semibold"
          >
            Two Hearts Born Together · One Shared Celebration
          </motion.p>

          <blockquote className="mt-6 sm:mt-8 space-y-4">
            {quoteSentences.map((sentence, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.8,
                  delay: idx * 0.16,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display italic text-[clamp(1.4rem,3.3vw,2.45rem)] leading-[1.35] text-[#280D1B] text-balance"
              >
                {idx === 0 ? `“${sentence}` : sentence}
                {idx === quoteSentences.length - 1 ? '”' : ''}
              </motion.p>
            ))}
          </blockquote>

          {/* Rotating twin-ring gold emblem divider */}
          <div className="my-12 sm:my-14 flex items-center justify-center gap-5">
            <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#C69538]/60" />
            <motion.svg
              style={{ rotate: crestRotate }}
              viewBox="0 0 64 40"
              className="h-8 w-12 text-[#B88930] shrink-0"
              aria-hidden="true"
            >
              <circle cx="23" cy="20" r="13" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="41" cy="20" r="13" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </motion.svg>
            <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#C69538]/60" />
          </div>

          {/* Matching Wedding-Related Bible Scriptures */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 text-left">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75 }}
              className="rounded-2xl border border-[#C69538]/25 bg-[#F5ECDF] p-7 sm:p-9"
            >
              <p className="text-xs tracking-[0.2em] text-[#9E7120] font-semibold">
                Sacred Covenant · {SCRIPTURE_QUOTES.main.reference}
              </p>
              <p className="mt-4 font-display italic text-2xl sm:text-3xl leading-snug text-[#280D1B]">
                “{SCRIPTURE_QUOTES.main.verse}”
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: 0.14 }}
              className="rounded-2xl border border-[#C69538]/25 bg-[#F5ECDF] p-7 sm:p-9"
            >
              <p className="text-xs tracking-[0.2em] text-[#9E7120] font-semibold">
                Holy Scripture · {SCRIPTURE_QUOTES.twinCompanion.reference}
              </p>
              <p className="mt-4 font-display italic text-xl sm:text-2xl leading-relaxed text-[#280D1B]">
                “{SCRIPTURE_QUOTES.twinCompanion.verse}”
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
