'use client';

import React from 'react';

export default function OrganicBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Top Right Mint Blob */}
      <div 
        className="absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-br from-emerald-200/40 via-teal-100/30 to-transparent dark:from-emerald-950/20 dark:via-teal-900/10 rounded-full blur-3xl animate-blob" 
      />

      {/* Bottom Left Sky Blue Blob */}
      <div 
        className="absolute -bottom-40 -left-40 w-[30rem] h-[30rem] bg-gradient-to-tr from-sky-200/40 via-blue-100/30 to-transparent dark:from-sky-950/20 dark:via-blue-900/10 rounded-full blur-3xl animate-blob"
        style={{ animationDelay: '3s' }}
      />

      {/* Center Subtle Lavender Accent */}
      <div 
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 bg-gradient-to-r from-purple-200/25 via-pink-100/20 to-transparent dark:from-purple-950/15 rounded-full blur-3xl animate-float-slow"
        style={{ animationDelay: '1.5s' }}
      />

      {/* Floating Decorative Paw Prints */}
      <div className="absolute top-24 left-[10%] opacity-15 dark:opacity-5 text-emerald-600 animate-float-gentle text-4xl select-none">
        🐾
      </div>
      <div className="absolute top-1/2 right-[8%] opacity-10 dark:opacity-5 text-sky-500 animate-float-slow text-3xl select-none" style={{ animationDelay: '2s' }}>
        🐾
      </div>
      <div className="absolute bottom-28 left-[15%] opacity-15 dark:opacity-5 text-purple-500 animate-float-gentle text-3xl select-none" style={{ animationDelay: '4s' }}>
        🐾
      </div>
      <div className="absolute top-1/4 right-[25%] opacity-10 dark:opacity-5 text-rose-400 animate-float-slow text-2xl select-none" style={{ animationDelay: '1s' }}>
        ❤️
      </div>
    </div>
  );
}
