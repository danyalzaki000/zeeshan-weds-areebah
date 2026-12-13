import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface RevealItemProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const RevealItem: React.FC<RevealItemProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost';
  children: React.ReactNode;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  variant = 'primary',
  children,
  className = '',
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-display uppercase tracking-[0.14em] text-[11px] px-5 py-3 rounded-[2px] border transition-all duration-300 cursor-pointer select-none active:scale-[0.98]';

  const variants = {
    primary:
      'border-[#b89a61] text-[#fff8ef] bg-gradient-to-br from-[#8b3d4e] to-[#632838] shadow-[0_6px_18px_rgba(103,44,59,0.22)] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(103,44,59,0.3)]',
    ghost:
      'border-[#b89a61]/80 text-[#762b3c] bg-[#fffaf4]/70 hover:bg-[#fffaf4] hover:border-[#b89a61] hover:-translate-y-0.5',
  };

  return (
    <button
      type="button"
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
