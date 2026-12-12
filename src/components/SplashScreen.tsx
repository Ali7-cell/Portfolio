import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg-primary)] px-6"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="clay-card px-8 py-10 sm:px-12 sm:py-12 text-center max-w-[480px] w-full"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="w-14 h-14 mx-auto mb-5 rounded-[16px] bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] text-white font-extrabold text-lg flex items-center justify-center shadow-lg"
            >
              MA
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15 }}
              className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight mb-2"
            >
              Muhammad <span className="text-accent-gradient">Ali</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.28 }}
              className="text-[15px] sm:text-[16px] font-semibold text-[var(--accent-primary)] mb-1"
            >
              AI Engineer &amp; Startup Founder
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.4 }}
              className="text-[14px] font-medium text-[var(--text-secondary)]"
            >
              CalmSteps Product Manager
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, delay: 0.35, ease: 'easeInOut' }}
              className="mt-6 h-1 w-full origin-left rounded-full bg-gradient-to-r from-[#2563EB] to-[#0EA5E9]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
