import { useEffect, useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrandMark } from './BrandLogo';

const EASE = [0.22, 1, 0.36, 1] as const;

export function PageTransition({ routeKey, children }: { routeKey: string; children: ReactNode }) {
  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.42, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function BrandedLoader() {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem('bc_intro_seen');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('bc_intro_seen', '1');
      } catch {
        // ignore storage restrictions
      }
    }, 680);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading BETTIAH CITY"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[#F4F8FD] dark:bg-[#061529]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="flex flex-col items-center"
          >
            <div className="rounded-2xl bg-white p-3 shadow-lg shadow-[#072D5B]/10">
              <BrandMark className="h-28 w-auto sm:h-32" />
            </div>
            <div className="mt-2.5 h-1 w-24 overflow-hidden rounded-full bg-[#DCE7F3] dark:bg-[#1D3B60]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#072D5B] via-[#1D7EC9] to-[#FFC914]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SkeletonCard({ className = 'h-32' }: { className?: string }) {
  return <div className={`bc-skeleton rounded-2xl ${className}`} aria-hidden="true" />;
}
