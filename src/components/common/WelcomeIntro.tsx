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
    }, 2200);
    return () => clearTimeout(timer);
  }, [isVisible, onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          onClick={onFinish}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-[#F6F0E6] px-6 text-center text-[#29231F]"
        >
          <div className="relative flex h-68 w-68 items-center justify-center sm:h-76 sm:w-76">
            <svg
              viewBox="0 0 320 320"
              className="h-full w-full text-[#B99A68]"
              aria-label="Rehima Yesuf geometric emblem"
            >
              {/* Outer circle */}
              <motion.circle
                cx="160"
                cy="160"
                r="142"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.4"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
              />

              {/* Inner circle */}
              <motion.circle
                cx="160"
                cy="160"
                r="116"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.55"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.85, delay: 0.15, ease: "easeInOut" }}
              />

              {/* Straight square */}
              <motion.rect
                x="78"
                y="78"
                width="164"
                height="164"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.55"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.3, ease: "easeInOut" }}
              />

              {/* Rotated diamond square */}
              <motion.rect
                x="78"
                y="78"
                width="164"
                height="164"
                transform="rotate(45 160 160)"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.55"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.45, ease: "easeInOut" }}
              />

              {/* Four cardinal dots */}
              {[
                { cx: 160, cy: 18 },
                { cx: 160, cy: 302 },
                { cx: 18, cy: 160 },
                { cx: 302, cy: 160 },
              ].map((dot, index) => (
                <motion.circle
                  key={`${dot.cx}-${dot.cy}`}
                  cx={dot.cx}
                  cy={dot.cy}
                  r="3.2"
                  fill="currentColor"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.85 + index * 0.06,
                  }}
                />
              ))}
            </svg>

            {/* Center RY badge */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.65, ease: "easeOut" }}
              className="absolute flex h-36 w-36 flex-col items-center justify-center rounded-full border border-[#B99A68]/70 bg-[#EFE8DC] text-center shadow-sm"
            >
              <span className="font-serif text-3xl tracking-wide text-[#29231F]">
                RY
              </span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#29231F]/65">
                CODE · CRAFT
              </span>
            </motion.div>
          </div>

          {/* Attention-grabbing signature line */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.95 }}
            className="mt-4 space-y-1.5"
          >
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[#29231F]/65">
              Rehima Yesuf
            </p>
            <p className="font-serif text-lg italic tracking-normal text-[#29231F] sm:text-xl">
              Turning bold ideas into thoughtful software.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}