'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface FloatingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
  hoverLift?: boolean;
}

export default function FloatingCard({
  children,
  className,
  glow = false,
  hoverLift = true,
  ...props
}: FloatingCardProps) {
  return (
    <div
      className={cn(
        'rounded-3xl p-5 md:p-6 transition-all duration-300',
        glow ? 'glass-panel-glow' : 'glass-panel',
        hoverLift && 'hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-black/40',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
