import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SCRIPTURE_QUOTES, TWIN_SISTERS_QUOTE } from '../data/engagementData';

export function TwinStoryQuote() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const vineProgress = useTransform(scrollYProgress, [0.1, 0.55], [0, 1]);
  const crestRotate = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  const quoteSentences = TWIN_SISTERS_QUOTE.split(/(?<=[.!])\s+/);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FCF9F4] text-[#280D1B] py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      {/* Subtle botanical gold vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 0%, rgba(223, 181, 91, 0.16) 0%, transparent 70%)',
        }}
      />

      {/* Scroll-drawn golden botanical arch flourish */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 110"
        className="mx-auto mb-8 h-16 sm:h-20 w-full max-w-2xl text-[#B88930]"
      >
        <motion.path
          d="M 40 75 Q 200 10, 400 55 T 760 75"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{ pathLength: vineProgress }}
        />
        <motion.path
          d="M 120 82 Q 260 36, 400 55 T 680 82"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeLinecap="round"
          style={{ pathLength: vineProgress }}
        />
        <motion.circle
          cx="400"
          cy="55"
          r="5"
          fill="currentColor"
          style={{ scale: vineProgress, opacity: vineProgress }}
        />
      </svg>

      <div className="relative z-20 mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="text-xs sm:text-sm tracking-[0.22em] text-[#9E7120] font-semibold"
        >
          Two Hearts Born Together · One Shared Celebration
        </motion.p>

        {/* Notable User Twin Sisters Quote */}
        <blockquote className="mt-7 sm:mt-9 space-y-4">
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
              className="font-display italic text-[clamp(1.45rem,3.4vw,2.55rem)] leading-[1.35] text-[#280D1B] text-balance"
            >
              {idx === 0 ? `“${sentence}` : sentence}
              {idx === quoteSentences.length - 1 ? '”' : ''}
            </motion.p>
          ))}
        </blockquote>

        {/* Rotating twin-ring gold emblem divider */}
        <div className="my-12 sm:my-16 flex items-center justify-center gap-5">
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
            className="rounded-2xl border border-[#C69538]/25 bg-[#F6EFE6] p-7 sm:p-9"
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
            className="rounded-2xl border border-[#C69538]/25 bg-[#F6EFE6] p-7 sm:p-9"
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
    </section>
  );
}
