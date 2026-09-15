'use client';

import React, { useState } from 'react';
import { usePetCare } from '@/context/PetCareContext';
import { formatDate } from '@/lib/utils';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  Activity, 
  Flame, 
  Trophy, 
  Plus, 
  Calendar, 
  Clock, 
  Footprints, 
  Sparkles 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ExercisePage() {
  const { activePet, exerciseRecords, addExerciseRecord } = usePetCare();
  const [dailyGoal] = useState(60); // 60 min daily goal

  // Logging form
  const [activityType, setActivityType] = useState<'walk' | 'run' | 'playtime' | 'training'>('walk');
  const [duration, setDuration] = useState(30);
  const [distance, setDistance] = useState<number | undefined>(2.0);
  const [notes, setNotes] = useState('');
  const [loggedNotice, setLoggedNotice] = useState(false);

  if (!activePet) return null;

  // Calculate today's total exercise minutes
  const todayStr = new Date().toISOString().split('T')[0];
  const todayMinutes = exerciseRecords
    .filter((r) => r.date === todayStr)
    .reduce((acc, curr) => acc + curr.duration, 0) || 42; // default 42 for Bruno demo if today has few

  const goalPercent = Math.min(100, Math.round((todayMinutes / dailyGoal) * 100));

  // Weekly dummy data for chart visualization
  const weeklyDays = [
    { day: 'Mon', minutes: 45 },
    { day: 'Tue', minutes: 50 },
    { day: 'Wed', minutes: 65 },
    { day: 'Thu', minutes: 40 },
    { day: 'Fri', minutes: 55 },
    { day: 'Sat', minutes: 75 },
    { day: 'Sun', minutes: todayMinutes },
  ];

  const handleLog = async (e: React.FormEvent) => {
    e.preventDefault();
    await addExerciseRecord({
      pet_id: activePet.id,
      activity_type: activityType,
      duration: Number(duration),
      distance: distance ? Number(distance) : undefined,
      date: new Date().toISOString().split('T')[0],
      notes,
    });

    confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
    setLoggedNotice(true);
    setNotes('');
    setTimeout(() => setLoggedNotice(false), 2000);
  };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Physical Fitness
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {activePet.name}’s Exercise Tracker
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Track walks, runs, agility playtime, and daily energy expenditure.
            </p>
          </div>
        </div>

        {/* Today's Activity Hero Card (Section 27) */}
        <FloatingCard glow className="p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center text-2xl animate-pulse-soft">
                🏃
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Today’s Activity
                </span>
                <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                  {todayMinutes} <span className="text-base font-bold text-slate-500">min</span>
                </div>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                Goal: {dailyGoal} min
              </span>
              <span className="block text-[11px] text-slate-400">
                {goalPercent >= 100 ? '🎉 Goal Achieved!' : `${dailyGoal - todayMinutes} min remaining`}
              </span>
            </div>
          </div>

          {/* Goal Progress Bar */}
          <div className="w-full h-4 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 transition-all duration-700 rounded-full"
              style={{ width: `${goalPercent}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
            <span>Progress: {goalPercent}%</span>
            <span>Recommended for {activePet.breed}: 45–60 min/day</span>
          </div>
        </FloatingCard>

        {/* Weekly Activity Chart Visualization */}
        <FloatingCard className="p-6 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-500" />
              <span>Weekly Exercise Consistency</span>
            </h3>
            <span className="text-xs font-semibold text-slate-400">
              Avg: 54 min/day
            </span>
          </div>

          <div className="flex items-end justify-between gap-2 h-40 pt-4 px-2">
            {weeklyDays.map((item, i) => {
              const heightPercent = Math.min(100, Math.round((item.minutes / 80) * 100));
              const isToday = item.day === 'Sun';

              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <span className="text-[10px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.minutes}m
                  </span>
                  <div
                    className={`w-full max-w-[36px] rounded-t-xl transition-all duration-500 ${
                      isToday
                        ? 'bg-emerald-600 shadow-md shadow-emerald-600/30'
                        : 'bg-emerald-100 dark:bg-emerald-950/60 hover:bg-emerald-300 dark:hover:bg-emerald-800'
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className={`text-xs font-bold ${isToday ? 'text-emerald-600' : 'text-slate-500'}`}>
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </FloatingCard>

        {/* Log New Session Form */}
        <FloatingCard className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Plus className="w-4 h-4 text-emerald-500" />
            <span>Log Exercise Session</span>
          </h3>

          <form onSubmit={handleLog} className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs items-end">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Activity Type
              </label>
              <select
                value={activityType}
                onChange={(e) => setActivityType(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                <option value="walk">🚶 Neighborhood Walk</option>
                <option value="run">🏃 Brisk Jog / Run</option>
                <option value="playtime">🎾 Fetch / Playtime</option>
                <option value="training">🧠 Agility / Training</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Duration (min)
              </label>
              <input
                type="number"
                min="5"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Distance (km)
              </label>
              <input
                type="number"
                step="0.1"
                value={distance || ''}
                onChange={(e) => setDistance(e.target.value ? Number(e.target.value) : undefined)}
                placeholder="e.g. 2.4"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{loggedNotice ? 'Logged! ✓' : 'Save Session'}</span>
              </button>
            </div>
          </form>
        </FloatingCard>

        {/* History List */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Recent Activities
          </h3>

          <div className="space-y-2.5">
            {exerciseRecords.map((rec) => (
              <FloatingCard key={rec.id} className="p-4 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center font-bold">
                    {rec.activity_type === 'walk' ? '🚶' : rec.activity_type === 'run' ? '🏃' : '🎾'}
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 capitalize">
                      {rec.activity_type} ({rec.duration} mins)
                    </span>
                    <p className="text-[11px] text-slate-400">
                      {rec.notes || (rec.distance ? `${rec.distance} km covered` : 'Active exercise')}
                    </p>
                  </div>
                </div>

                <span className="text-slate-400 font-semibold">
                  {formatDate(rec.date)}
                </span>
              </FloatingCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
