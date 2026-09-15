'use client';

import React, { useState } from 'react';
import { usePetCare } from '@/context/PetCareContext';
import { formatDate } from '@/lib/utils';
import { GroomingType } from '@/lib/types';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  Scissors, 
  Sparkles, 
  Calendar, 
  Check, 
  Plus, 
  X, 
  Clock 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function GroomingPage() {
  const { activePet, groomingRecords, addGroomingRecord } = usePetCare();
  const [modalOpen, setModalOpen] = useState(false);

  // New record form
  const [groomingType, setGroomingType] = useState<GroomingType>('bath');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [nextDue, setNextDue] = useState('');
  const [notes, setNotes] = useState('');

  if (!activePet) return null;

  const categories = [
    { type: 'bath', label: 'Bath & Shampoo', icon: '🛁', defaultDays: 30 },
    { type: 'haircut', label: 'Hair & De-shed', icon: '✂️', defaultDays: 45 },
    { type: 'dental', label: 'Dental Cleaning', icon: '🦷', defaultDays: 7 },
    { type: 'nails', label: 'Nails & Claws', icon: '🐾', defaultDays: 21 },
    { type: 'ears', label: 'Ear Canal Check', icon: '👂', defaultDays: 14 },
  ];

  const handleQuickComplete = async (type: GroomingType, defaultDays: number) => {
    const today = new Date();
    const nextDate = new Date(today);
    nextDate.setDate(today.getDate() + defaultDays);

    await addGroomingRecord({
      pet_id: activePet.id,
      grooming_type: type,
      date: today.toISOString().split('T')[0],
      next_due_date: nextDate.toISOString().split('T')[0],
      notes: 'Completed routine grooming session',
    });

    confetti({ particleCount: 35, spread: 50, origin: { y: 0.7 } });
  };

  const handleAddCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    await addGroomingRecord({
      pet_id: activePet.id,
      grooming_type: groomingType,
      date,
      next_due_date: nextDue || undefined,
      notes,
    });
    setModalOpen(false);
    setNotes('');
  };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
              Hygiene & Aesthetics
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {activePet.name}’s Grooming Tracker
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Bath schedules, nail trims, dental hygiene, and coat de-shedding intervals.
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-600/20 transition-all hover:scale-105 active:scale-95 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Log Custom Grooming</span>
          </button>
        </div>

        {/* 5 Core Grooming Cards (Section 26) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => {
            const latest = groomingRecords
              .filter((g) => g.grooming_type === cat.type)
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];

            return (
              <FloatingCard key={cat.type} className="p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-2xl flex items-center justify-center animate-pulse-soft">
                      {cat.icon}
                    </div>
                    <span className="text-[11px] font-bold text-purple-600 dark:text-purple-400">
                      Every {cat.defaultDays} days
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-3">
                    {cat.label}
                  </h3>

                  <div className="mt-2 space-y-1 text-xs">
                    <div className="flex justify-between text-slate-500 dark:text-slate-400">
                      <span>Last done:</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        {latest ? formatDate(latest.date) : 'Not recorded'}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-500 dark:text-slate-400">
                      <span>Next due:</span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {latest?.next_due_date ? formatDate(latest.next_due_date) : 'Schedule now'}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleQuickComplete(cat.type as GroomingType, cat.defaultDays)}
                  className="w-full py-2 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/50 dark:hover:bg-purple-900/60 text-purple-700 dark:text-purple-300 font-bold text-xs transition-all flex items-center justify-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Mark Done Today</span>
                </button>
              </FloatingCard>
            );
          })}
        </div>

        {/* Grooming History Log */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>📜</span>
            <span>Grooming History</span>
          </h3>

          <div className="space-y-2.5">
            {groomingRecords.map((rec) => (
              <FloatingCard key={rec.id} className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-xl">
                    {rec.grooming_type === 'bath' ? '🛁' : rec.grooming_type === 'nails' ? '🐾' : rec.grooming_type === 'dental' ? '🦷' : '✂️'}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 capitalize">
                      {rec.grooming_type}
                    </h4>
                    <p className="text-[11px] text-slate-400">
                      {rec.notes || 'Routine grooming care'}
                    </p>
                  </div>
                </div>

                <div className="text-right text-xs">
                  <span className="font-bold text-slate-700 dark:text-slate-300">
                    {formatDate(rec.date)}
                  </span>
                  {rec.next_due_date && (
                    <span className="block text-[10px] text-slate-400">
                      Next: {formatDate(rec.next_due_date)}
                    </span>
                  )}
                </div>
              </FloatingCard>
            ))}
          </div>
        </div>

        {/* Log Custom Grooming Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Log Grooming Record
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddCustom} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Grooming Type *
                  </label>
                  <select
                    value={groomingType}
                    onChange={(e) => setGroomingType(e.target.value as GroomingType)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-purple-500 outline-none"
                  >
                    <option value="bath">🛁 Bath & Coat Shampoo</option>
                    <option value="haircut">✂️ Haircut / De-shed</option>
                    <option value="dental">🦷 Dental Cleaning</option>
                    <option value="nails">🐾 Nail Dremel Trim</option>
                    <option value="ears">👂 Ear Cleaning</option>
                    <option value="full_service">✨ Full Professional Spa Service</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Date Done *
                    </label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Next Due Date
                    </label>
                    <input
                      type="date"
                      value={nextDue}
                      onChange={(e) => setNextDue(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-purple-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Grooming Notes
                  </label>
                  <input
                    type="text"
                    placeholder="Products used, shampoo type, behavior notes..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-purple-500 outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold"
                  >
                    Save Record
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
