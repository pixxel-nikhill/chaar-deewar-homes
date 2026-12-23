import React from 'react';
import { motion } from 'framer-motion';

export const LUXURY_EASE = [0.22, 1, 0.36, 1];

export function ArchReveal({
  children,
  delay = 0,
  duration = 0.72,
  y = 26,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GoldLineDraw({ className = '', delay = 0.1 }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.9, delay, ease: LUXURY_EASE }}
      className={`origin-left h-[1px] bg-gradient-to-r from-[#C0A573] via-[#C0A573]/75 to-transparent ${className}`}
    />
  );
}

export function StaggerGroup({ children, className = '', stagger = 0.09 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.68, ease: LUXURY_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionEyebrow({ children, light = false, centered = false }) {
  return (
    <div className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
      <span className={`inline-block h-[1px] w-7 ${light ? 'bg-[#D9C398]' : 'bg-[#C0A573]'}`} />
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.26em] ${
          light ? 'text-[#D9C398]' : 'text-[#9C7E4B]'
        }`}
      >
        {children}
      </span>
      {centered && (
        <span className={`inline-block h-[1px] w-7 ${light ? 'bg-[#D9C398]' : 'bg-[#C0A573]'}`} />
      )}
    </div>
  );
}
