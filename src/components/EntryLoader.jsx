import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSite } from '../context/SiteContext.jsx';

const EASE = [0.22, 1, 0.36, 1];

export default function EntryLoader({ onComplete }) {
  const { settings } = useSite();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return undefined;
    }

    const stepInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(stepInterval);
          return 100;
        }
        return prev + 4;
      });
    }, 52);

    const exitTimer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onComplete?.(), 750);
    }, 1850);

    return () => {
      clearInterval(stepInterval);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setVisible(false);
    setTimeout(() => onComplete?.(), 400);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cdh-loader"
          role="status"
          aria-label="Loading Chaar Deewar Homes"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.78, ease: EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F7F3ED] paper-texture overflow-hidden"
        >
          {/* Outer architectural gold corner ticks */}
          <div className="pointer-events-none fixed inset-5 sm:inset-8 border border-[#C0A573]/30" />

          {/* Animated Four-Walls ("Chaar Deewar") Frame */}
          <div className="relative flex flex-col items-center justify-center px-10 py-12 sm:px-16 sm:py-14 max-w-[90vw]">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 440 250"
              preserveAspectRatio="none"
              fill="none"
            >
              <motion.rect
                x="1"
                y="1"
                width="438"
                height="248"
                stroke="#C0A573"
                strokeWidth="1.25"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.05, ease: EASE }}
              />
              <motion.rect
                x="9"
                y="9"
                width="422"
                height="232"
                stroke="#133227"
                strokeOpacity="0.16"
                strokeWidth="0.9"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.15, delay: 0.12, ease: EASE }}
              />
            </svg>

            {/* City eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
              className="mb-5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.34em] text-[#9C7E4B]"
            >
              Jaipur • 17 Years • Resale Flat Advisory
            </motion.p>

            {/* Official Light Logo reveal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.25, ease: EASE }}
              className="relative"
            >
              <img
                src={settings.logoFullUrl || settings.logoUrl || '/images/logo-light-full.png'}
                alt="Chaar Deewar Homes"
                className="w-[260px] sm:w-[340px] h-auto object-contain select-none"
              />
            </motion.div>

            {/* Fine gold loading bar */}
            <div className="mt-7 w-48 sm:w-64">
              <div className="h-[1.5px] w-full bg-[#133227]/15 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#133227] via-[#C0A573] to-[#133227]"
                  initial={{ width: '0%' }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ ease: 'linear', duration: 0.08 }}
                />
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-3 text-center text-[10px] uppercase tracking-[0.26em] text-[#53625B] tabular-nums"
              >
                Preparing Curated Portfolio · {Math.min(progress, 100)}%
              </motion.p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-8 text-[11px] uppercase tracking-[0.24em] text-[#53625B] hover:text-[#133227] transition-colors border-b border-transparent hover:border-[#C0A573] pb-0.5"
          >
            Enter Site
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
