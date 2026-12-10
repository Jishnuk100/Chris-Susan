import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';
import {
  BRIDE_FAMILY,
  COUPLES,
  ENGAGEMENT_DATE_DISPLAY,
  SCRIPTURE_QUOTES,
} from '../data/engagementData';

interface FooterBlessingProps {
  onSendBlessing: () => void;
}

export function FooterBlessing({ onSendBlessing }: FooterBlessingProps) {
  const [blessingCount, setBlessingCount] = useState(0);

  const handleBlessingClick = () => {
    setBlessingCount((c) => c + 1);
    onSendBlessing();
  };

  return (
    <footer className="relative overflow-hidden bg-[#13060E] text-[#FCF9F4] pt-20 pb-28 sm:pt-28 sm:pb-32 px-4 sm:px-6 lg:px-8 border-t border-[#DFB55B]/20">
      {/* Subtle golden crown vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 100%, rgba(92, 27, 63, 0.45) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-20 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
        >
          <p className="text-xs sm:text-sm tracking-[0.22em] text-[#DFB55B] font-medium">
            {SCRIPTURE_QUOTES.footer.reference}
          </p>
          <p className="mt-3 font-display italic text-[clamp(1.6rem,3.6vw,2.6rem)] leading-snug text-[#FCF9F4] text-balance">
            “{SCRIPTURE_QUOTES.footer.verse}”
          </p>
        </motion.div>

        {/* Interactive Blessing Celebration Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-9 flex flex-col items-center gap-3"
        >
          <button
            type="button"
            onClick={handleBlessingClick}
            className="inline-flex items-center gap-2.5 rounded-lg bg-[#DFB55B] px-6 py-3 text-sm font-semibold text-[#180912] transition-transform duration-150 hover:bg-[#F0D28B] active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>Send a Blessing</span>
          </button>
          {blessingCount > 0 && (
            <motion.p
              key={blessingCount}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs sm:text-sm text-[#F0D28B]"
            >
              Thank you for showering both couples with love and prayers ({blessingCount} sent)
            </motion.p>
          )}
        </motion.div>

        {/* Couples Twin Summary */}
        <div className="mt-14 pt-10 border-t border-[#DFB55B]/20 grid grid-cols-1 sm:grid-cols-2 gap-6 text-center">
          {COUPLES.map((couple) => (
            <div key={couple.id}>
              <p className="font-display text-2xl font-semibold text-gold-foil whitespace-nowrap">
                {couple.brideName}
              </p>
              <p className="font-display italic text-lg text-[#E9DDD0]/85 whitespace-nowrap">
                &amp; {couple.groomName}
              </p>
            </div>
          ))}
        </div>

        {/* Quiet Footer Sign-Off */}
        <div className="mt-12 pt-8 border-t border-[#DFB55B]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9DDD0]/70">
          <p>
            With love from {BRIDE_FAMILY.houseName}, Melukavumattom · {ENGAGEMENT_DATE_DISPLAY}
          </p>
          <div className="flex items-center gap-5">
            <a href="#banner" className="hover:text-[#F6E2A8] transition-colors">
              Banner
            </a>
            <a href="#couples" className="hover:text-[#F6E2A8] transition-colors">
              Couples
            </a>
            <a href="#family" className="hover:text-[#F6E2A8] transition-colors">
              Family
            </a>
            <a href="#directions" className="hover:text-[#F6E2A8] transition-colors">
              Maps
            </a>
            <a
              href="#banner"
              aria-label="Back to top"
              className="inline-flex items-center gap-1 text-[#DFB55B] hover:text-[#F0D28B] transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
