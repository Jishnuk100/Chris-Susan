import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export interface LightboxImage {
  src: string;
  title: string;
  caption: string;
}

interface LightboxModalProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function LightboxModal({ image, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!image) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={image.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0409]/92 p-4 sm:p-8 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full flex flex-col items-center"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="absolute -top-12 right-0 inline-flex items-center gap-1.5 rounded-lg border border-[#DFB55B]/45 bg-[#1D0915] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#F6E2A8] hover:bg-[#DFB55B] hover:text-[#180912] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Close</span>
            </button>

            <div className="overflow-hidden rounded-2xl border border-[#DFB55B]/40 bg-[#180812] shadow-2xl">
              <img
                src={image.src}
                alt={image.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full object-contain block"
              />
            </div>

            <div className="mt-4 text-center max-w-2xl">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F6E2A8]">
                {image.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#E9DDD0]/80">{image.caption}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
