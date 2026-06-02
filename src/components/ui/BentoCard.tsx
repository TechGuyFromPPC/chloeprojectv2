// src/components/ui/BentoCard.tsx
"use client";
import { motion } from 'framer-motion';

export default function BentoCard({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.01 }}
      /* Changed bg-white to border and shadow-md for more depth */
      className={`bg-white rounded-3xl p-6 border border-neutral-200 shadow-lg ${className}`}
    >
      {children}
    </motion.div>
  );
}