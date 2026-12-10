import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Maximize2, Home, Heart } from 'lucide-react';
import { ASSETS, BRIDE_FAMILY } from '../data/engagementData';

interface FamilyPortraitSectionProps {
  onOpenLightbox: (src: string, title: string, caption: string) => void;
}

export function FamilyPortraitSection({ onOpenLightbox }: FamilyPortraitSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const portraitScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.03]);
  const frameY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  const familyRoles = [
    {
      role: 'Twin Brides',
      members: ['Dr. Chris Susan Joe', 'Dr. Carol Susan Joe'],
      note: 'Side by side from childhood into forever',
    },
    {
      role: 'Beloved Parents',
      members: [BRIDE_FAMILY.father, BRIDE_FAMILY.mother],
      note: 'Honoring the eternal blessing and loving memory of Late Mr. Joseph Samuel',
    },
    {
      role: 'Brother & Sister-in-Law',
      members: [BRIDE_FAMILY.brother, BRIDE_FAMILY.sisterInLaw],
      note: 'With warmest love and joyful hospitality',
    },
  ];

  return (
    <section
      id="family"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAF5ED] text-[#280D1B] py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 45% at 50% 35%, rgba(223, 181, 91, 0.16) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-20 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs sm:text-sm tracking-[0.22em] text-[#9E7120] font-semibold">
            With Love &amp; Gratitude · Bride&apos;s Family
          </p>
          <h2 className="mt-2 font-display text-[clamp(2.2rem,4.6vw,3.7rem)] font-semibold text-[#280D1B] text-balance">
            The Kochumackel Family Portrait
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5C3649] leading-relaxed">
            Gathered beneath a wreath of blossoms and candlelight—cherishing every loved one
            who shaped Dr. Chris and Dr. Carol&apos;s journey to this joyous day.
          </p>
        </motion.div>

        {/* ENLARGED, NOTABLE FAMILY PORTRAIT SHOWCASE */}
        <motion.div
          style={{ y: frameY }}
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-12 sm:mt-16 max-w-5xl"
        >
          {/* Warm gilded glow aura */}
          <div
            aria-hidden="true"
            className="animate-shimmer-gold pointer-events-none absolute -inset-3 sm:-inset-5 rounded-[32px] bg-gradient-to-tr from-[#DFB55B]/30 via-[#F5C6CE]/20 to-[#F4E2A1]/30 blur-2xl"
          />

          <div className="relative overflow-hidden rounded-3xl border-2 border-[#C69538]/45 bg-[#FFFDF9] p-2.5 sm:p-4 shadow-2xl shadow-[#361227]/15">
            <div className="relative overflow-hidden rounded-2xl bg-[#F6EFE6]">
              <motion.img
                style={{ scale: portraitScale }}
                src={ASSETS.familyPortrait}
                alt="Illustrated portrait of the Kochumackel family: twin sisters Dr. Chris Susan Joe and Dr. Carol Susan Joe seated with their parents Late Mr. Joseph Samuel and Mrs. Sosamma VP, with brother Mr. Noel Sam Joe and sister-in-law Mrs. Devija B standing beneath a floral arch"
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[78vh] object-contain mx-auto block"
              />

              {/* Subtle floating enlarge button */}
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    ASSETS.familyPortrait,
                    'The Kochumackel Family Portrait',
                    'Dr. Chris Susan Joe, Dr. Carol Susan Joe, Late Mr. Joseph Samuel, Mrs. Sosamma VP, Mr. Noel Sam Joe & Mrs. Devija B — Kochumackel House, Melukavumattom.'
                  )
                }
                className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 inline-flex items-center gap-2 rounded-lg bg-[#220B19]/88 border border-[#DFB55B]/50 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#F6E2A8] backdrop-blur-sm transition-colors hover:bg-[#DFB55B] hover:text-[#180912] cursor-pointer"
              >
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
                <span>Enlarge Portrait</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Family Honor Roll & Residence */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {familyRoles.map((item, idx) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="rounded-2xl border border-[#C69538]/25 bg-[#FFFDF9] p-6 sm:p-7"
            >
              <p className="text-xs tracking-[0.18em] text-[#9E7120] font-semibold">
                {item.role}
              </p>
              <h3 className="mt-3 space-y-1 font-display text-[clamp(1.3rem,1.9vw,1.6rem)] font-semibold text-[#280D1B] leading-snug">
                {item.members.map((member, mIdx) => (
                  <span key={member} className="block whitespace-nowrap">
                    {mIdx === 1 ? `& ${member}` : member}
                  </span>
                ))}
              </h3>
              <p className="mt-3 text-sm text-[#613C4E] leading-relaxed">{item.note}</p>
            </motion.div>
          ))}
        </div>

        {/* Bride's Residence Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="mt-8 rounded-2xl border border-[#C69538]/30 bg-[#F3E9DC] px-6 py-6 sm:px-9 sm:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3.5">
            <Home className="h-5 w-5 text-[#9E7120] mt-1 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs tracking-[0.18em] text-[#9E7120] font-semibold">
                Family Residence
              </p>
              <p className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#280D1B]">
                {BRIDE_FAMILY.fullAddress}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#5C3649]">
            <Heart className="h-4 w-4 text-[#9E7120] shrink-0" aria-hidden="true" />
            <span>Your prayers &amp; presence are our greatest gift</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
