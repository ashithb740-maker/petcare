'use client';

import React from 'react';

interface LoadingScreenProps {
  message?: string;
}

export default function LoadingScreen({
  message = "Taking care of what matters most...",
}: LoadingScreenProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-stone-50/90 dark:bg-slate-950/90 backdrop-blur-md">
      <div className="flex flex-col items-center max-w-xs text-center px-4 animate-float-gentle">
        <div className="relative mb-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-3xl shadow-inner animate-pulse-soft">
            🐾
          </div>
          <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-sky-400 dark:bg-sky-500 animate-ping opacity-75" />
        </div>

        <h2 className="text-2xl font-black tracking-tight text-slate-800 dark:text-slate-100 mb-1">
          PetCare<span className="text-emerald-500">.</span>
        </h2>
        
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {message}
        </p>

        <div className="mt-6 flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 rounded-full bg-sky-500 animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}
