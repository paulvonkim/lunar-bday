import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function GlassCard({ children, className = '', delay = 0 }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`backdrop-blur-[30px] bg-white/40 border border-white/60 rounded-[28px] shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] ${className}`}
    >
      {children}
    </motion.div>
  );
}
