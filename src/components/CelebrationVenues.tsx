import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CalendarDays, Church, UtensilsCrossed } from 'lucide-react';
import { ASSETS, ENGAGEMENT_DATE_DISPLAY } from '../data/engagementData';

export function CelebrationVenues() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const churchY = useTransform(scrollYProgress, [0, 1], [-26, 26]);
  const churchScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.02, 1.06]);

  return (
    <section
      id="venues"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F3E1E8] text-[#3A0C20] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-y border-[#8C3F5E]/12"
    >
      <div className="relative z-20 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs sm:text-sm tracking-[0.22em] text-[#8A5B12] font-semibold">
            The Celebration Day · {ENGAGEMENT_DATE_DISPLAY}
          </p>
          <h2 className="mt-2 font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-bold text-gold-foil text-balance">
            Sanctuary &amp; Reception
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5C293E] leading-relaxed">
            Nestled in the verdant hills of Melukavumattom, Kottayam—join us as sacred vows
            are blessed and two joyful unions are celebrated together.
          </p>
        </motion.div>

        {/* Enchanted Kerala CSI Church Storybook Panorama */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="relative mt-12 sm:mt-16 overflow-hidden rounded-3xl border border-[#C69538]/40 bg-[#FFFDFB] p-2 sm:p-3 shadow-xl shadow-[#4A1228]/12"
        >
          <div className="relative aspect-[16/9] sm:aspect-[21/10] overflow-hidden rounded-2xl">
            <motion.img
              style={{ y: churchY, scale: churchScale }}
              src={ASSETS.venueSanctuary}
              alt="Fairytale watercolor illustration of a serene Kerala heritage CSI church nestled among misty green Kottayam hills with blooming jasmine and glowing lanterns"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#220915]/90 via-[#220915]/30 to-transparent"
            />

            {/* Overlay caption over dark measured scrim */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs tracking-[0.2em] text-[#F0D28B] font-medium">
                  Save the Date
                </p>
                <p className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-[#FCF9F4]">
                  {ENGAGEMENT_DATE_DISPLAY}
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#F6E2A8]">
                <CalendarDays className="h-4 w-4 text-[#DFB55B] shrink-0" aria-hidden="true" />
                <span>Caleyland &amp; Melukavumattom, Kottayam</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Two Sacred Gatherings Itinerary */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75 }}
            className="rounded-2xl border border-[#B98298]/35 bg-[#FFFDFB]/92 p-7 sm:p-9 shadow-sm shadow-[#4A1228]/6"
          >
            <div className="flex items-center justify-between text-xs tracking-[0.2em] text-[#8C2F53] font-semibold">
              <span>01. Betrothal Ceremony</span>
              <Church className="h-5 w-5 text-[#9E6B18]" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-[#360A1E]">
              St. Luke&apos;s CSI Church
            </h3>
            <p className="mt-1.5 text-base font-semibold text-[#8A5B12]">Caleyland</p>
            <p className="mt-4 text-sm sm:text-base text-[#522B3B] leading-relaxed">
              The solemn betrothal service uniting{' '}
              <span className="text-[#2E0A19] font-semibold whitespace-nowrap">
                Dr. Chris Susan Joe
              </span>{' '}
              &amp;{' '}
              <span className="text-[#2E0A19] font-semibold whitespace-nowrap">
                Binzon P Thomas
              </span>{' '}
              and{' '}
              <span className="text-[#2E0A19] font-semibold whitespace-nowrap">
                Dr. Carol Susan Joe
              </span>{' '}
              &amp;{' '}
              <span className="text-[#2E0A19] font-semibold whitespace-nowrap">Abilit Joshy</span>{' '}
              before God, family, and congregation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="rounded-2xl border border-[#B98298]/35 bg-[#FFFDFB]/92 p-7 sm:p-9 shadow-sm shadow-[#4A1228]/6"
          >
            <div className="flex items-center justify-between text-xs tracking-[0.2em] text-[#8A5B12] font-semibold">
              <span>02. Engagement Reception</span>
              <UtensilsCrossed className="h-5 w-5 text-[#9E6B18]" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-[#360A1E]">
              HRDT Centre
            </h3>
            <p className="mt-1.5 text-base font-semibold text-[#8A5B12]">Melukavumattom</p>
            <p className="mt-4 text-sm sm:text-base text-[#522B3B] leading-relaxed">
              Following the church ceremony, gather with the Kochumackel, Thannimundackel, and
              Kurinjamkulam families for joyous congratulations, portraits, and a festive
              celebration banquet.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
