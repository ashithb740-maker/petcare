'use client';

import React, { useState } from 'react';
import { usePetCare } from '@/context/PetCareContext';
import { ReminderType, RecurrenceType } from '@/lib/types';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  Bell, 
  Check, 
  Plus, 
  Filter, 
  Calendar, 
  Clock, 
  Utensils, 
  Pill, 
  Syringe, 
  Scissors, 
  Activity, 
  Scale, 
  Stethoscope, 
  X 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function RemindersPage() {
  const { activePet, reminders, toggleReminder, addReminder } = usePetCare();
  const [filterType, setFilterType] = useState<string>('all');
  const [modalOpen, setModalOpen] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [reminderType, setReminderType] = useState<ReminderType>('medicine');
  const [reminderTime, setReminderTime] = useState('08:00');
  const [recurrence, setRecurrence] = useState<RecurrenceType>('daily');

  if (!activePet) return null;

  const getCategoryIcon = (type: ReminderType) => {
    switch (type) {
      case 'feeding': return '🍖';
      case 'medicine': return '💊';
      case 'vaccination': return '💉';
      case 'grooming': return '🛁';
      case 'exercise': return '🏃';
      case 'vet': return '🩺';
      case 'weight': return '⚖️';
      default: return '🔔';
    }
  };

  const filteredReminders = reminders.filter((r) => filterType === 'all' || r.reminder_type === filterType);

  const todayList = filteredReminders.filter((r) => !r.completed);
  const completedList = filteredReminders.filter((r) => r.completed);

  const handleToggle = (id: string) => {
    toggleReminder(id);
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await addReminder({
      pet_id: activePet.id,
      title,
      description,
      reminder_type: reminderType,
      reminder_time: new Date().toISOString(),
      recurrence,
      completed: false,
    });
    setModalOpen(false);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Notification Hub
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Centralized Reminders
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Active schedules for feeding, medications, grooming, and appointments for {activePet.name}.
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all hover:scale-105 active:scale-95 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Create Reminder</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs font-bold">
          <span className="text-slate-400 flex items-center gap-1 shrink-0 mr-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          {[
            { id: 'all', label: 'All' },
            { id: 'feeding', label: '🍖 Feeding' },
            { id: 'medicine', label: '💊 Medicine' },
            { id: 'vaccination', label: '💉 Vaccine' },
            { id: 'grooming', label: '🛁 Grooming' },
            { id: 'exercise', label: '🏃 Exercise' },
            { id: 'vet', label: '🩺 Vet' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 rounded-xl transition-all shrink-0 ${
                filterType === tab.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TODAY Section (Section 35) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Active Schedule
            </h2>
            <span className="text-xs font-bold text-emerald-600">
              {todayList.length} Pending
            </span>
          </div>

          <div className="space-y-3">
            {todayList.map((rem) => (
              <FloatingCard
                key={rem.id}
                onClick={() => handleToggle(rem.id)}
                className="p-4 sm:p-5 flex items-center justify-between cursor-pointer hover:border-emerald-400 transition-all select-none"
              >
                <div className="flex items-center gap-3.5">
                  <span className="text-2xl">{getCategoryIcon(rem.reminder_type)}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {rem.title}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-500 capitalize">
                        {rem.recurrence}
                      </span>
                    </div>
                    {rem.description && (
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {rem.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-500 hidden sm:inline">
                    Tap to complete
                  </span>
                  <div className="w-7 h-7 rounded-xl border-2 border-slate-300 dark:border-slate-700 flex items-center justify-center hover:border-emerald-500 transition-colors" />
                </div>
              </FloatingCard>
            ))}
          </div>
        </div>

        {/* COMPLETED Section */}
        {completedList.length > 0 && (
          <div className="space-y-3 pt-4">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Completed Today ({completedList.length})
            </h2>

            <div className="space-y-2">
              {completedList.map((rem) => (
                <FloatingCard
                  key={rem.id}
                  onClick={() => handleToggle(rem.id)}
                  className="p-4 flex items-center justify-between bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200/60 dark:border-emerald-900/40 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl opacity-60">{getCategoryIcon(rem.reminder_type)}</span>
                    <span className="text-xs font-bold line-through text-slate-400">
                      {rem.title}
                    </span>
                  </div>

                  <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                </FloatingCard>
              ))}
            </div>
          </div>
        )}

        {/* Create Reminder Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Create Reminder
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreate} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Reminder Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Evening Omega-3 Drops"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Category *
                    </label>
                    <select
                      value={reminderType}
                      onChange={(e) => setReminderType(e.target.value as ReminderType)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                      <option value="feeding">🍖 Feeding</option>
                      <option value="medicine">💊 Medicine</option>
                      <option value="vaccination">💉 Vaccination</option>
                      <option value="grooming">🛁 Grooming</option>
                      <option value="exercise">🏃 Exercise</option>
                      <option value="vet">🩺 Vet Appointment</option>
                      <option value="weight">⚖️ Weight Check</option>
                      <option value="custom">🔔 Custom</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Recurrence *
                    </label>
                    <select
                      value={recurrence}
                      onChange={(e) => setRecurrence(e.target.value as RecurrenceType)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                      <option value="once">One-time</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Details / Instructions
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Mix 2 drops into evening kibble"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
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
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                  >
                    Save Reminder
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
