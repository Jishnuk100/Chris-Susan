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
  const accentText = isBlush ? 'text-[#F5C6CE]' : 'text-[#F4E2A1]';
  const accentBorder = isBlush ? 'border-[#F5C6CE]/30' : 'border-[#F4E2A1]/30';
  const accentGlow = isBlush
    ? 'from-[#F5C6CE]/25 via-transparent to-[#DFB55B]/15'
    : 'from-[#F4E2A1]/25 via-transparent to-[#DFB55B]/15';

  return (
    <motion.article
      style={{ y: parallaxY }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay: index * 0.14, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col rounded-3xl border border-[#DFB55B]/25 bg-[#230B1A]/85 p-5 sm:p-7 lg:p-8 backdrop-blur-sm transition-colors hover:border-[#DFB55B]/50"
    >
      {/* Top poetic chapter header — unboxed metadata */}
      <div className="mb-5 flex items-center justify-between text-xs tracking-[0.18em]">
        <span className={`${accentText} font-semibold`}>{couple.orderLabel}</span>
        <span className="font-display italic text-base text-[#DFB55B]">{couple.monogram}</span>
      </div>

      {/* Fairytale Portrait inside arched storybook frame */}
      <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-t-[200px] rounded-b-2xl border border-[#DFB55B]/35 bg-[#150710]">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-4 bg-gradient-to-b ${accentGlow} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
        />
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={couple.image}
            alt={couple.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#150710]/85 via-[#150710]/30 to-transparent"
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
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#150710]/80 border border-[#DFB55B]/40 px-3 py-2 text-xs font-medium text-[#F6E2A8] backdrop-blur-sm transition-colors hover:bg-[#DFB55B] hover:text-[#150710] cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Portrait</span>
          </button>
        </div>
      </div>

      {/* Couple Names — BRIDE'S NAME FIRST */}
      <div className="mt-7 text-center">
        <h3 className="font-display text-[clamp(1.65rem,3vw,2.4rem)] font-semibold leading-tight text-[#FCF9F4] whitespace-nowrap">
          {couple.brideName}
        </h3>
        <div className="my-2 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#DFB55B]/70" />
          <span className="font-display italic text-2xl text-[#DFB55B]">&amp;</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#DFB55B]/70" />
        </div>
        <p className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-medium leading-tight text-[#F6E2A8] whitespace-nowrap">
          {couple.groomName}
        </p>
        <p className="mt-3 font-display italic text-base sm:text-lg text-[#E9DDD0]/80">
          {couple.poeticLine}
        </p>
      </div>

      {/* Lineage & Family Details — every name cleanly aligned on its own single line */}
      <div className={`mt-6 pt-6 border-t ${accentBorder} space-y-5 text-sm text-[#E9DDD0]/90`}>
        <div>
          <p className="text-xs tracking-[0.16em] text-[#DFB55B] font-medium">
            Bride&apos;s Family
          </p>
          <p className="mt-1.5 text-xs text-[#E9DDD0]/70">Daughter of</p>
          <div className="mt-1 space-y-0.5 leading-snug">
            <p className="text-[#FCF9F4] font-medium whitespace-nowrap">
              {BRIDE_FAMILY.father}
            </p>
            <p className="text-[#FCF9F4] font-medium whitespace-nowrap">
              &amp; {BRIDE_FAMILY.mother}
            </p>
          </div>
          <p className="text-xs text-[#E9DDD0]/75 mt-1.5">{BRIDE_FAMILY.fullAddress}</p>
        </div>

        <div className="pt-4 border-t border-[#DFB55B]/15">
          <p className="text-xs tracking-[0.16em] text-[#DFB55B] font-medium">
            Groom&apos;s Family
          </p>
          <p className="mt-1.5 text-xs text-[#E9DDD0]/70">Son of</p>
          <div className="mt-1 space-y-0.5 leading-snug">
            <p className="text-[#FCF9F4] font-medium whitespace-nowrap">
              {couple.groomFather}
            </p>
            <p className="text-[#FCF9F4] font-medium whitespace-nowrap">
              &amp; {couple.groomMother}
            </p>
          </div>
          <p className="mt-2 text-[#E9DDD0]/85">
            {couple.groomSiblingLabel}{' '}
            <span className="text-[#FCF9F4] font-medium whitespace-nowrap">
              {couple.groomSiblingName}
            </span>
          </p>
          <p className="mt-1.5 text-xs text-[#E9DDD0]/75">{couple.groomAddress}</p>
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
      className="relative overflow-hidden bg-[#160711] py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 35%, rgba(245, 198, 206, 0.08) 0%, transparent 45%), radial-gradient(circle at 80% 65%, rgba(244, 226, 161, 0.08) 0%, transparent 45%)',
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
          <p className="text-xs sm:text-sm tracking-[0.22em] text-[#DFB55B] font-medium">
            Two Fairytale Beginnings · One Blessed Day
          </p>
          <h2 className="mt-2 font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-semibold text-gold-foil text-balance">
            Meet Our Betrothed Couples
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#E9DDD0]/80 leading-relaxed">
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
