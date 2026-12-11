import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus } from 'lucide-react';
import {
  ENGAGEMENT_DATE_DISPLAY,
  ENGAGEMENT_DATE_ISO,
  downloadCalendarInvite,
} from '../data/engagementData';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function getTimeRemaining(): TimeRemaining {
  const target = new Date(ENGAGEMENT_DATE_ISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    completed: false,
  };
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() => getTimeRemaining());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-[#F2E0E8] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-[#8C3F5E]/15"
    >
      {/* Rotating twin-halo celestial ornament behind countdown */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] opacity-20"
      >
        <svg viewBox="0 0 400 400" className="h-full w-full animate-orbit-reverse">
          <ellipse
            cx="175"
            cy="200"
            rx="125"
            ry="125"
            fill="none"
            stroke="#8C3B5C"
            strokeWidth="1"
          />
          <ellipse
            cx="225"
            cy="200"
            rx="125"
            ry="125"
            fill="none"
            stroke="#9E6B18"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative z-20 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs sm:text-sm tracking-[0.22em] text-[#8A5B12] font-semibold">
            Counting Every Heartbeat Until
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold text-[#3A0C20] text-balance">
            {ENGAGEMENT_DATE_DISPLAY}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5E3044]">
            St. Luke&apos;s CSI Church, Caleyland · HRDT Centre, Melukavumattom
          </p>
        </motion.div>

        {timeLeft.completed ? (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-10 font-display italic text-3xl sm:text-4xl text-gold-foil"
          >
            Today is the Joyous Celebration!
          </motion.p>
        ) : (
          <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-6 max-w-3xl mx-auto">
            {units.map((unit, idx) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="relative rounded-2xl border border-[#B0738B]/35 bg-[#FFFDFB]/88 px-4 py-6 sm:py-8 shadow-sm shadow-[#4A1228]/8 backdrop-blur-sm"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-1/2 bg-gradient-to-r from-transparent via-[#C69538]/75 to-transparent"
                />
                <div className="font-display text-[clamp(2.4rem,6vw,4rem)] font-bold leading-none text-[#4A1228] tabular-nums">
                  {unit.value}
                </div>
                <div className="mt-2.5 text-xs sm:text-sm tracking-[0.18em] text-[#7D3A55] font-medium">
                  {unit.label}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-9 sm:mt-11 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={downloadCalendarInvite}
            className="inline-flex items-center gap-2.5 rounded-lg bg-[#4A1228] px-6 py-3 text-sm font-semibold text-[#FDF7F0] transition-all duration-150 hover:bg-[#611936] active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <CalendarPlus className="h-4 w-4 text-[#F0D28B] shrink-0" aria-hidden="true" />
            <span>Add 23 Jan 2027 to Calendar</span>
          </button>
          <a
            href="#directions"
            className="inline-flex items-center rounded-lg border border-[#8C3F5E]/40 bg-[#FFFDFB]/60 px-6 py-3 text-sm font-semibold text-[#4A1228] transition-colors hover:bg-[#FFFDFB] whitespace-nowrap"
          >
            View Venue Locations
          </a>
        </motion.div>
      </div>
    </section>
  );
}
