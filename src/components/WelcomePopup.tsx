import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MailOpen, ArrowRight, X } from 'lucide-react';
import { ASSETS, COUPLES } from '../data/engagementData';

interface WelcomePopupProps {
  isOpen: boolean;
  onEnter: () => void;
}

const SPARKLES = [
  { left: '16%', top: '24%', delay: 0, size: 6 },
  { left: '84%', top: '20%', delay: 0.9, size: 5 },
  { left: '22%', top: '56%', delay: 1.5, size: 5 },
  { left: '80%', top: '52%', delay: 0.4, size: 7 },
  { left: '34%', top: '76%', delay: 1.1, size: 5 },
  { left: '70%', top: '74%', delay: 1.9, size: 6 },
];

const FLOATING_PETALS = [
  { left: '18%', delay: 0, duration: 9, tint: '#E9A9B5' },
  { left: '78%', delay: 2.2, duration: 10.5, tint: '#D99BA8' },
  { left: '48%', delay: 4.1, duration: 11, tint: '#F0D28B' },
  { left: '88%', delay: 1.2, duration: 9.5, tint: '#E9A9B5' },
];

export function WelcomePopup({ isOpen, onEnter }: WelcomePopupProps) {
  const [coupleOne, coupleTwo] = COUPLES;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onEnter();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onEnter]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Twin Sisters Engagement Invitation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onClick={onEnter}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12050C]/86 backdrop-blur-md p-3 sm:p-5 overflow-y-auto"
        >
          {/* Enchanted Fairytale Invitation Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -20 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-[420px] sm:max-w-[468px] overflow-hidden rounded-[28px] border border-[#DFB55B]/55 bg-[#FAF4EE] shadow-[0_30px_90px_rgba(0,0,0,0.72)]"
          >
            {/* Outer breathing fairytale gold rim glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-[#C69538]/35 z-30"
            />

            {/* Bespoke Watercolor Florals & Twin Velvet Ring Boxes Backdrop */}
            <img
              src={ASSETS.popupFloral}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
            />

            {/* Soft luminous ivory center veil for effortless reading contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 82% 66% at 50% 44%, rgba(252, 248, 243, 0.78) 0%, rgba(252, 248, 243, 0.36) 62%, rgba(252, 248, 243, 0.04) 100%)',
              }}
            />

            {/* Ambient Twinkling Fairy Sparkles */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
              {SPARKLES.map((s, i) => (
                <motion.svg
                  key={i}
                  viewBox="0 0 24 24"
                  animate={{
                    opacity: [0.15, 0.95, 0.15],
                    scale: [0.65, 1.2, 0.65],
                    rotate: [0, 45, 0],
                  }}
                  transition={{
                    duration: 3.4 + i * 0.4,
                    delay: s.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute text-[#C69538]"
                  style={{
                    left: s.left,
                    top: s.top,
                    width: `${s.size * 2.2}px`,
                    height: `${s.size * 2.2}px`,
                  }}
                >
                  <path
                    fill="currentColor"
                    d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
                  />
                </motion.svg>
              ))}

              {/* Gently Drifting Fairytale Rose Petals */}
              {FLOATING_PETALS.map((petal, idx) => (
                <motion.svg
                  key={idx}
                  viewBox="0 0 24 24"
                  initial={{ y: -24, x: 0, opacity: 0, rotate: 0 }}
                  animate={{
                    y: [0, 480],
                    x: [0, idx % 2 === 0 ? 22 : -22, 0],
                    opacity: [0, 0.7, 0.55, 0],
                    rotate: [0, idx % 2 === 0 ? 220 : -220],
                  }}
                  transition={{
                    duration: petal.duration,
                    delay: petal.delay,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute top-0 h-3 w-3"
                  style={{ left: petal.left }}
                >
                  <path
                    d="M12 2C16.5 5.5 19 10.5 17 16.5C15.5 20.5 12 22 12 22C12 22 8.5 20.5 7 16.5C5 10.5 7.5 5.5 12 2Z"
                    fill={petal.tint}
                  />
                </motion.svg>
              ))}
            </div>

            {/* Quiet Top-Right Close Button */}
            <button
              type="button"
              onClick={onEnter}
              aria-label="Close welcome invitation"
              className="absolute top-3.5 right-3.5 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-[#8E3A55]/25 bg-[#FAF4EE]/85 text-[#4A1128] backdrop-blur-sm transition-colors hover:bg-[#4A1128] hover:text-[#FAF4EE] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9E7120]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Soft top & bottom framing spacing so florals and twin ring boxes shine cleanly around the text panel */}
            <div className="relative z-20 px-4 pt-12 pb-32 sm:px-6 sm:pt-14 sm:pb-40">
              {/* Clean Translucent Ivory Parchment Inner Frame — guarantees 100% readability over watercolor artwork */}
              <div className="relative flex flex-col items-center text-center rounded-2xl border border-[#C69538]/40 bg-[#FDF9F4]/92 px-4 py-5 sm:px-6 sm:py-7 shadow-[0_10px_32px_rgba(42,8,23,0.1)] backdrop-blur-[2px]">
                {/* TOP COUPLE: Bold, High Contrast, Guaranteed Single-Line */}
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full"
                >
                  <p className="font-display font-bold text-[#2A0817] text-[clamp(1.18rem,4.8vw,1.55rem)] leading-tight whitespace-nowrap">
                    {coupleOne.brideName}
                  </p>
                  <p className="mt-0.5 font-display font-bold text-[#5C1534] text-[clamp(1rem,4.1vw,1.28rem)] leading-tight whitespace-nowrap">
                    &amp; {coupleOne.groomName}
                  </p>
                </motion.div>

                {/* Delicate Gold Separator */}
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.28 }}
                  className="my-3 sm:my-3.5 flex items-center justify-center gap-2.5 w-36"
                >
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B88930]/80" />
                  <span aria-hidden="true" className="text-[11px] text-[#9E2A4B]">
                    ♥
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B88930]/80" />
                </motion.div>

                {/* CENTER FAIRYTALE ANNOUNCEMENT ("well... WE SAID Yes. to forever") */}
                <div>
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.32 }}
                    className="font-display italic font-semibold text-[clamp(1rem,3.9vw,1.28rem)] text-[#6B1D3D] leading-none"
                  >
                    well...
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, letterSpacing: '0.3em' }}
                    animate={{ opacity: 1, letterSpacing: '0.2em' }}
                    transition={{ duration: 0.85, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-1.5 font-display font-bold text-[clamp(1.3rem,5.2vw,1.8rem)] text-[#2A0817] leading-tight whitespace-nowrap"
                  >
                    WE SAID
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.84 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.85, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
                    className="relative inline-block"
                  >
                    <span className="block font-display italic font-bold text-[clamp(2.9rem,12.5vw,4.35rem)] leading-[0.88] text-[#3F0C22]">
                      Yes.
                    </span>

                    {/* Hand-drawn fairytale calligraphic swoosh animating underneath "Yes." */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 180 22"
                      className="mx-auto -mt-1 h-4 w-28 sm:w-36 text-[#B88930]"
                    >
                      <motion.path
                        d="M 10 14 Q 65 2, 118 11 T 170 7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.95 }}
                        transition={{ duration: 1.05, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </svg>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.78 }}
                    className="mt-0.5 font-display italic font-semibold text-[clamp(1rem,3.9vw,1.28rem)] tracking-[0.06em] text-[#5C1534] whitespace-nowrap"
                  >
                    to forever
                  </motion.p>
                </div>

                {/* Delicate Gold Separator */}
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.82 }}
                  className="my-3 sm:my-3.5 flex items-center justify-center gap-2.5 w-36"
                >
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B88930]/80" />
                  <span aria-hidden="true" className="text-[11px] text-[#9E2A4B]">
                    ♥
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B88930]/80" />
                </motion.div>

                {/* BOTTOM COUPLE: Bold, High Contrast, Guaranteed Single-Line */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.88, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full"
                >
                  <p className="font-display font-bold text-[#2A0817] text-[clamp(1.18rem,4.8vw,1.55rem)] leading-tight whitespace-nowrap">
                    {coupleTwo.brideName}
                  </p>
                  <p className="mt-0.5 font-display font-bold text-[#5C1534] text-[clamp(1rem,4.1vw,1.28rem)] leading-tight whitespace-nowrap">
                    &amp; {coupleTwo.groomName}
                  </p>
                </motion.div>

                {/* Enchanted Fairytale Invitation Button */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 1.02, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-4 sm:mt-5 flex flex-col items-center"
                >
                  <motion.button
                    type="button"
                    onClick={onEnter}
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#DFB55B]/85 bg-gradient-to-r from-[#3F0C22] via-[#5C1534] to-[#3F0C22] px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide text-[#FDF6EA] shadow-[0_10px_28px_rgba(63,12,34,0.35)] transition-shadow hover:shadow-[0_14px_34px_rgba(198,149,56,0.45)] cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7120]"
                  >
                    {/* Animated fairytale golden shimmer sweep */}
                    <motion.span
                      aria-hidden="true"
                      animate={{ x: ['-120%', '220%'] }}
                      transition={{
                        duration: 3.2,
                        repeat: Infinity,
                        repeatDelay: 1.8,
                        ease: 'easeInOut',
                      }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#F6E2A8]/35 to-transparent"
                    />
                    <MailOpen className="relative h-4 w-4 text-[#F0D28B] shrink-0" aria-hidden="true" />
                    <span className="relative">Open Our Invitation</span>
                    <ArrowRight
                      className="relative h-4 w-4 text-[#F0D28B] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </motion.button>

                  <p className="mt-2.5 text-[11px] sm:text-xs font-semibold text-[#4A1128] whitespace-nowrap">
                    23 January 2027 · Step inside for full details
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
