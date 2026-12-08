import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface WelcomeIntroProps {
  isVisible: boolean;
  onFinish: () => void;
}

export function WelcomeIntro({ isVisible, onFinish }: WelcomeIntroProps) {
  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      onFinish();
    }, 1800);

    return () => clearTimeout(timer);
  }, [isVisible, onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F6F0E6] px-6 text-[#29231F]"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center max-w-md"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#B99A68] bg-[#D9C8B0] text-lg font-bold tracking-widest text-[#29231F]">
              RY
            </div>

            <p className="text-xs uppercase tracking-[0.28em] text-[#684B3A]">
              Rehima Yesuf · Full-Stack Developer
            </p>

            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#29231F] sm:text-3xl">
              Editorial Systems &amp; Web Craft
            </h1>

            <button
              type="button"
              onClick={onFinish}
              className="mt-7 rounded-full border border-[#684B3A]/40 bg-[#D9C8B0]/60 px-5 py-2 text-xs font-medium uppercase tracking-widest text-[#29231F] transition hover:border-[#29231F] hover:bg-[#D9C8B0]"
            >
              Enter Portfolio
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}