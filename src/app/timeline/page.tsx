'use client';

import React, { useState } from 'react';
import { usePetCare } from '@/context/PetCareContext';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { Check, Clock, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function TimelinePage() {
  const { activePet, todayCareItems, toggleCareItem, careScore } = usePetCare();
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  if (!activePet) return null;

  const filteredItems = todayCareItems.filter((item) => {
    if (filter === 'pending') return !item.completed;
    if (filter === 'completed') return item.completed;
    return true;
  });

  const getPeriodIcon = (timeStr: string) => {
    if (timeStr.includes('AM')) {
      const hour = parseInt(timeStr);
      return hour < 9 ? '🌅' : '☀️';
    } else {
      const hour = parseInt(timeStr);
      return hour >= 6 && hour < 12 ? '🌙' : '🌤️';
    }
  };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Chronological Routine
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Today’s Care Timeline
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Vertical schedule of meals, exercise, hydration, and medications for {activePet.name}.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Care Status:
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
              {careScore}% On Track
            </span>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 text-xs font-bold">
          <button
            onClick={() => setFilter('all')}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              filter === 'all'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300'
            }`}
          >
            All Items ({todayCareItems.length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              filter === 'pending'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300'
            }`}
          >
            Pending ({todayCareItems.filter((i) => !i.completed).length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              filter === 'completed'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300'
            }`}
          >
            Completed ({todayCareItems.filter((i) => i.completed).length})
          </button>
        </div>

        {/* Vertical Animated Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-emerald-200 dark:border-slate-800 space-y-6 ml-2 sm:ml-4 my-8">
          {filteredItems.map((item, index) => {
            const periodEmoji = getPeriodIcon(item.time);

            return (
              <div key={item.id} className="relative group">
                {/* Timeline Dot Indicator */}
                <div
                  onClick={() => toggleCareItem(item.id)}
                  className={`absolute -left-[35px] sm:-left-[43px] top-4 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 shadow-md ${
                    item.completed
                      ? 'bg-emerald-600 text-white scale-110'
                      : 'bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 text-slate-400 hover:border-emerald-500'
                  }`}
                >
                  {item.completed ? (
                    <Check className="w-4 h-4 stroke-[3]" />
                  ) : (
                    <Clock className="w-3.5 h-3.5" />
                  )}
                </div>

                {/* Timeline Card */}
                <FloatingCard
                  onClick={() => toggleCareItem(item.id)}
                  className={`cursor-pointer transition-all ${
                    item.completed
                      ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/60 dark:border-emerald-900/40'
                      : 'hover:border-emerald-400'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl select-none">{item.icon}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                            <span>{periodEmoji}</span>
                            <span>{item.time}</span>
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                              item.completed
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                : 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                            }`}
                          >
                            {item.completed ? '✓ Completed' : 'Pending'}
                          </span>
                        </div>
                        <h3 className={`text-sm font-bold mt-0.5 ${item.completed ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100'}`}>
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <span className="text-[11px] font-semibold text-slate-400 sm:text-right">
                      {item.completed ? 'Tap to undo' : 'Tap to mark done ✓'}
                    </span>
                  </div>
                </FloatingCard>
              </div>
            );
          })}
        </div>

        {/* Quick link to Daily Care settings */}
        <div className="pt-2 text-center">
          <Link
            href="/daily-care"
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            <span>Manage Daily Care schedules & hydration targets</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
