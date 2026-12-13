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
    <footer className="relative overflow-hidden bg-[#EEDCE3] text-[#3A0C20] pt-20 pb-28 sm:pt-28 sm:pb-32 px-4 sm:px-6 lg:px-8 border-t border-[#8C3F5E]/20">
      {/* Subtle sunlit rose vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 55% at 50% 100%, rgba(255, 250, 252, 0.55) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-20 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
        >
          <p className="text-xs sm:text-sm tracking-[0.22em] text-[#8A5B12] font-semibold">
            {SCRIPTURE_QUOTES.footer.reference}
          </p>
          <p className="mt-3 font-display italic font-medium text-[clamp(1.6rem,3.6vw,2.6rem)] leading-snug text-[#360A1E] text-balance">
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
            className="inline-flex items-center gap-2.5 rounded-lg bg-[#4A1228] px-6 py-3 text-sm font-semibold text-[#FDF7F0] transition-all duration-150 hover:bg-[#611936] active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <Heart className="h-4 w-4 text-[#F0D28B] fill-current" aria-hidden="true" />
            <span>Send a Blessing</span>
          </button>
          {blessingCount > 0 && (
            <motion.p
              key={blessingCount}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs sm:text-sm font-medium text-[#661A3B]"
            >
              Thank you for showering both couples with love and prayers ({blessingCount} sent)
            </motion.p>
          )}
        </motion.div>

        {/* Couples Twin Summary */}
        <div className="mt-14 pt-10 border-t border-[#8C3F5E]/20 grid grid-cols-1 sm:grid-cols-2 gap-6 text-center">
          {COUPLES.map((couple) => (
            <div key={couple.id}>
              <p className="font-display text-2xl font-bold text-[#360A1E] whitespace-nowrap">
                {couple.brideName}
              </p>
              <p className="font-display italic font-medium text-lg text-[#661A3B] whitespace-nowrap">
                &amp; {couple.groomName}
              </p>
            </div>
          ))}
        </div>

        {/* Quiet Footer Sign-Off */}
        <div className="mt-12 pt-8 border-t border-[#8C3F5E]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C293E]">
          <p>
            With love from {BRIDE_FAMILY.houseName}, Melukavumattom · {ENGAGEMENT_DATE_DISPLAY}
          </p>
          <div className="flex items-center gap-5">
            <a href="#banner" className="hover:text-[#360A1E] transition-colors">
              Banner
            </a>
            <a href="#couples" className="hover:text-[#360A1E] transition-colors">
              Couples
            </a>
            <a href="#family" className="hover:text-[#360A1E] transition-colors">
              Family
            </a>
            <a href="#venues" className="hover:text-[#360A1E] transition-colors">
              Venues &amp; Maps
            </a>
            <a
              href="#banner"
              aria-label="Back to top"
              className="inline-flex items-center gap-1 font-semibold text-[#8A5B12] hover:text-[#4A1228] transition-colors"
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
