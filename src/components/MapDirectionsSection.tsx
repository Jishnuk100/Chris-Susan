import { motion } from 'framer-motion';
import { MapPin, ExternalLink } from 'lucide-react';
import { DEFAULT_VENUES } from '../data/engagementData';

export function MapDirectionsSection() {
  return (
    <section
      id="directions"
      className="relative overflow-hidden bg-[#FCF9F4] text-[#280D1B] py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="relative z-20 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs sm:text-sm tracking-[0.22em] text-[#9E7120] font-semibold">
            Find Your Way · Google Maps Navigation
          </p>
          <h2 className="mt-2 font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-semibold text-[#280D1B] text-balance">
            Directions to the Celebration
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5C3649] leading-relaxed">
            Tap any venue below to open turn-by-turn directions directly in Google Maps.
          </p>
        </motion.div>

        {/* Venue Map Cards */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {DEFAULT_VENUES.map((venue, idx) => (
              <motion.div
                key={venue.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-2xl border border-[#C69538]/30 bg-[#FFFDF9] p-6 sm:p-7 transition-shadow hover:shadow-lg hover:shadow-[#361227]/10"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs tracking-[0.16em] text-[#9E7120] font-semibold">
                    <span>{venue.role}</span>
                    <MapPin className="h-4 w-4 text-[#C69538] shrink-0" aria-hidden="true" />
                  </div>

                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#280D1B]">
                    {venue.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#613C4E]">{venue.place}</p>
                  <p className="mt-1 text-xs text-[#9E7120]">{venue.timingNote}</p>
                  <p className="mt-4 text-sm text-[#5C3649] leading-relaxed">
                    {venue.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#C69538]/20">
                  <a
                    href={venue.defaultMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#280D1B] px-4 py-3 text-xs sm:text-sm font-semibold text-[#F6E2A8] transition-colors hover:bg-[#41162D] whitespace-nowrap"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
