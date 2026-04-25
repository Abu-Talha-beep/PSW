'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        'bg-surface border border-border',
        hover && 'hover:border-foreground transition-colors duration-300',
        className
      )}
    >
      {children}
    </div>
  );
}

interface BadgeProps {
  type: 'sale' | 'new' | 'featured' | 'top';
  className?: string;
}

const badgeColors = {
  sale: 'bg-black text-white',
  new: 'bg-black text-white',
  featured: 'bg-black text-white',
  top: 'bg-black text-white',
};

export function Badge({ type, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block px-2 py-1 text-[9px] font-medium uppercase tracking-[0.2em] border border-black',
        badgeColors[type],
        className
      )}
    >
      {type === 'sale' ? 'Sale' : type === 'new' ? 'New' : type === 'featured' ? 'Featured' : 'Top'}
    </span>
  );
}
