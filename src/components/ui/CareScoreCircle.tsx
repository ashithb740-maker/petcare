'use client';

import React from 'react';
import { Heart, Info } from 'lucide-react';

interface CareScoreCircleProps {
  score: number; // 0 to 100
  size?: number;
  strokeWidth?: number;
  showSubtitle?: boolean;
}

export default function CareScoreCircle({
  score,
  size = 140,
  strokeWidth = 10,
  showSubtitle = true,
}: CareScoreCircleProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedScore = Math.min(100, Math.max(0, score));
  const offset = circumference - (clampedScore / 100) * circumference;

  // Determine color based on score
  let strokeColor = 'stroke-emerald-500';
  let badgeColor = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300';
  if (clampedScore < 50) {
    strokeColor = 'stroke-amber-500';
    badgeColor = 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300';
  } else if (clampedScore < 75) {
    strokeColor = 'stroke-sky-500';
    badgeColor = 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300';
  }

  return (
    <div className="flex flex-col items-center justify-center relative">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg
          className="transform -rotate-90 transition-all duration-700 ease-out"
          width={size}
          height={size}
        >
          {/* Background Track */}
          <circle
            className="text-slate-100 dark:text-slate-800"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
          {/* Animated Progress Stroke */}
          <circle
            className={`${strokeColor} transition-all duration-1000 ease-out drop-shadow-sm`}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
        </svg>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center select-none">
          <div className="flex items-center gap-1 text-xs font-semibold text-rose-500">
            <Heart className="w-3.5 h-3.5 fill-rose-500" />
            <span>Care Status</span>
          </div>
          <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
            {clampedScore}%
          </span>
          <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            {clampedScore >= 80 ? 'Excellent' : clampedScore >= 50 ? 'On Track' : 'Needs Care'}
          </span>
        </div>
      </div>

      {showSubtitle && (
        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300 max-w-[200px] text-center font-medium">
          <Info className="w-3.5 h-3.5 shrink-0 text-slate-500 dark:text-slate-400" />
          <span>Informational daily routine score, not a medical diagnosis.</span>
        </div>
      )}
    </div>
  );
}
