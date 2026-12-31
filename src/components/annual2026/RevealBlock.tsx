'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export default function RevealBlock({
  children,
  delay = 0,
  y = 26,
  className = '',
}: RevealBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(6px)', scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
