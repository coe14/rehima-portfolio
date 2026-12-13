import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface WelcomeIntroProps {
  isVisible: boolean;
  onFinish: () => void;
}

export function WelcomeIntro({ isVisible, onFinish }: WelcomeIntroProps) {
  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => {
      onFinish();
    }, 2600);
    return () => clearTimeout(timer);
  }, [isVisible, onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F6F0E6] px-6 text-center text-[#29231F]"
        >
          {/* Animated Monogram Circle + Stroke-Drawn RY */}
          <div className="relative mb-5 flex h-20 w-20 items-center justify-center">
            <svg
              viewBox="0 0 100 100"
              className="h-full w-full overflow-visible"
              aria-label="RY Monogram"
            >
              {/* Subtle warm fill */}
              <motion.circle
                cx="50"
                cy="50"
                r="44"
                fill="#B99A68"
                initial={{ fillOpacity: 0 }}
                animate={{ fillOpacity: 0.16 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />

              {/* Animated outer border ring */}
              <motion.circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#B99A68"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, rotate: -90 }}
                animate={{ pathLength: 1, rotate: -90 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
                style={{ transformOrigin: "50px 50px" }}
              />

              {/* Letter R drawn with stroke motion */}
              <motion.path
                d="M 28 65 L 28 35 L 40 35 C 46 35 48 39 48 43.5 C 48 48 45 51 40 51 L 28 51 M 39 51 L 48 65"
                fill="none"
                stroke="#29231F"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.35, ease: "easeInOut" }}
              />

              {/* Letter Y drawn with stroke motion */}
              <motion.path
                d="M 55 35 L 64 50 L 73 35 M 64 50 L 64 65"
                fill="none"
                stroke="#29231F"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.85, ease: "easeInOut" }}
              />
            </svg>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.5 }}
            className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#29231F]/70"
          >
            REHIMA YESUF · FULL-STACK DEVELOPER
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.55 }}
            className="mt-2.5 text-2xl font-bold tracking-tight text-[#29231F] sm:text-4xl"
          >
            Editorial Systems &amp; Web Craft
          </motion.h1>

          {/* Enter Portfolio Button */}
          <motion.button
            type="button"
            onClick={onFinish}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ delay: 1.45, duration: 0.45 }}
            className="mt-6 rounded-full border border-[#B99A68] bg-[#B99A68]/20 px-6 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#29231F] transition hover:bg-[#B99A68]/35"
          >
            Enter Portfolio
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}