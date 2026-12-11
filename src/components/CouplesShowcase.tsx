import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { BRIDE_FAMILY, COUPLES, CoupleProfile } from '../data/engagementData';

interface CouplesShowcaseProps {
  onOpenLightbox: (src: string, title: string, caption: string) => void;
}

function CoupleCard({
  couple,
  index,
  parallaxY,
  onOpenLightbox,
}: {
  couple: CoupleProfile;
  index: number;
  parallaxY: ReturnType<typeof useTransform<number, number>>;
  onOpenLightbox: (src: string, title: string, caption: string) => void;
}) {
  const isBlush = couple.accentTheme === 'blush';
  const accentText = isBlush ? 'text-[#8C2F53]' : 'text-[#8A5B12]';
  const accentBorder = isBlush ? 'border-[#C48BA0]/35' : 'border-[#C69538]/35';

  return (
    <motion.article
      style={{ y: parallaxY }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay: index * 0.14, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col rounded-3xl border border-[#B98298]/35 bg-[#FFFDFB]/92 p-5 sm:p-7 lg:p-8 shadow-lg shadow-[#4A1228]/8 backdrop-blur-sm transition-colors hover:border-[#9E6B18]/50"
    >
      {/* Top poetic chapter header — unboxed metadata */}
      <div className="mb-5 flex items-center justify-between text-xs tracking-[0.18em]">
        <span className={`${accentText} font-semibold`}>{couple.orderLabel}</span>
        <span className="font-display italic font-semibold text-base text-[#8A5B12]">
          {couple.monogram}
        </span>
      </div>

      {/* Watercolor Portrait inside arched storybook frame */}
      <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-t-[200px] rounded-b-2xl border border-[#C69538]/40 bg-[#FAF4EC]">
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={couple.image}
            alt={couple.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <button
            type="button"
            onClick={() =>
              onOpenLightbox(
                couple.image,
                `${couple.brideName} & ${couple.groomName}`,
                couple.poeticLine
              )
            }
            aria-label={`View portrait of ${couple.brideName} and ${couple.groomName}`}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#3A0C20]/88 border border-[#DFB55B]/50 px-3 py-2 text-xs font-medium text-[#FDF6EC] backdrop-blur-sm transition-colors hover:bg-[#5A1533] cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5 text-[#F0D28B]" aria-hidden="true" />
            <span>View Portrait</span>
          </button>
        </div>
      </div>

      {/* Couple Names — BRIDE'S NAME FIRST */}
      <div className="mt-7 text-center">
        <h3 className="font-display text-[clamp(1.65rem,3vw,2.4rem)] font-bold leading-tight text-[#360A1E] whitespace-nowrap">
          {couple.brideName}
        </h3>
        <div className="my-2 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#B88930]/75" />
          <span className="font-display italic font-semibold text-2xl text-[#9E6B18]">&amp;</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#B88930]/75" />
        </div>
        <p className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-tight text-[#661A3B] whitespace-nowrap">
          {couple.groomName}
        </p>
        <p className="mt-3 font-display italic text-base sm:text-lg text-[#5E3245]">
          {couple.poeticLine}
        </p>
      </div>

      {/* Lineage & Family Details — every name cleanly aligned on its own single line */}
      <div className={`mt-6 pt-6 border-t ${accentBorder} space-y-5 text-sm text-[#4D2436]`}>
        <div>
          <p className="text-xs tracking-[0.16em] text-[#8A5B12] font-semibold">
            Bride&apos;s Family
          </p>
          <p className="mt-1.5 text-xs text-[#6E3F53]">Daughter of</p>
          <div className="mt-1 space-y-0.5 leading-snug">
            <p className="text-[#2E0A19] font-semibold whitespace-nowrap">
              {BRIDE_FAMILY.father}
            </p>
            <p className="text-[#2E0A19] font-semibold whitespace-nowrap">
              &amp; {BRIDE_FAMILY.mother}
            </p>
          </div>
          <p className="text-xs text-[#663A4D] mt-1.5">{BRIDE_FAMILY.fullAddress}</p>
        </div>

        <div className="pt-4 border-t border-[#C48BA0]/25">
          <p className="text-xs tracking-[0.16em] text-[#8A5B12] font-semibold">
            Groom&apos;s Family
          </p>
          <p className="mt-1.5 text-xs text-[#6E3F53]">Son of</p>
          <div className="mt-1 space-y-0.5 leading-snug">
            <p className="text-[#2E0A19] font-semibold whitespace-nowrap">
              {couple.groomFather}
            </p>
            <p className="text-[#2E0A19] font-semibold whitespace-nowrap">
              &amp; {couple.groomMother}
            </p>
          </div>
          <p className="mt-2 text-[#5E3245]">
            {couple.groomSiblingLabel}{' '}
            <span className="text-[#2E0A19] font-semibold whitespace-nowrap">
              {couple.groomSiblingName}
            </span>
          </p>
          <p className="mt-1.5 text-xs text-[#663A4D]">{couple.groomAddress}</p>
        </div>
      </div>
    </motion.article>
  );
}

export function CouplesShowcase({ onOpenLightbox }: CouplesShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-12, 24]);

  return (
    <section
      id="couples"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5E4EB] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-y border-[#8C3F5E]/12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 30%, rgba(255, 250, 252, 0.7) 0%, transparent 48%), radial-gradient(circle at 82% 70%, rgba(244, 226, 161, 0.22) 0%, transparent 48%)',
        }}
      />

      <div className="relative z-20 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs sm:text-sm tracking-[0.22em] text-[#8A5B12] font-semibold">
            Two Fairytale Beginnings · One Blessed Day
          </p>
          <h2 className="mt-2 font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-bold text-gold-foil text-balance">
            Meet Our Betrothed Couples
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5C293E] leading-relaxed">
            Honoring twin sisters Dr. Chris Susan Joe and Dr. Carol Susan Joe as they step
            into a lifetime of love with Binzon P Thomas and Abilit Joshy.
          </p>
        </motion.div>

        <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          <CoupleCard
            couple={COUPLES[0]}
            index={0}
            parallaxY={leftY}
            onOpenLightbox={onOpenLightbox}
          />
          <CoupleCard
            couple={COUPLES[1]}
            index={1}
            parallaxY={rightY}
            onOpenLightbox={onOpenLightbox}
          />
        </div>
      </div>
    </section>
  );
}
