'use client';

import React, { useState } from 'react';
import { usePetCare } from '@/context/PetCareContext';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  Utensils, 
  Droplet, 
  Activity, 
  Sparkles, 
  Smile, 
  Check, 
  Plus, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DailyCarePage() {
  const { activePet, addExerciseRecord } = usePetCare();

  // Local daily care state
  const [meals, setMeals] = useState([
    { id: 'm-1', name: 'Breakfast', time: '08:00 AM', portion: '1.5 cups kibble', completed: true },
    { id: 'm-2', name: 'Lunch Snack', time: '01:00 PM', portion: 'Dental chew & carrot', completed: true },
    { id: 'm-3', name: 'Dinner', time: '07:30 PM', portion: '1.5 cups kibble + broth', completed: false },
    { id: 'm-4', name: 'Treats', time: 'Throughout day', portion: 'Training bites', completed: true },
  ]);

  const [waterBowls, setWaterBowls] = useState(4);
  const [waterTarget] = useState(6);
  const [waterNotes, setWaterNotes] = useState('Refilled cool filtered water at 8:00 AM and 2:00 PM');

  const [hygieneItems, setHygieneItems] = useState([
    { id: 'h-1', name: 'Coat Brushing / De-shedding', icon: '✂️', completed: true },
    { id: 'h-2', name: 'Tooth Brushing (Enzymatic)', icon: '🦷', completed: false },
    { id: 'h-3', name: 'Ear Cleaning Check', icon: '👂', completed: true },
    { id: 'h-4', name: 'Paw & Nail Inspection', icon: '🐾', completed: false },
    { id: 'h-5', name: 'Gentle Bathing', icon: '🛁', completed: false },
  ]);

  // Behavior state
  const [appetite, setAppetite] = useState('Great');
  const [mood, setMood] = useState('Happy');
  const [energy, setEnergy] = useState('High');
  const [sleepHours, setSleepHours] = useState('12');
  const [bathroom, setBathroom] = useState('Normal');

  // Exercise log form
  const [exerciseType, setExerciseType] = useState<'walk' | 'run' | 'playtime'>('walk');
  const [exerciseDuration, setExerciseDuration] = useState(30);
  const [exerciseNotes, setExerciseNotes] = useState('');
  const [exerciseSuccess, setExerciseSuccess] = useState(false);

  const toggleMeal = (id: string) => {
    setMeals(meals.map((m) => (m.id === id ? { ...m, completed: !m.completed } : m)));
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
  };

  const toggleHygiene = (id: string) => {
    setHygieneItems(hygieneItems.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h)));
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
  };

  const handleLogExercise = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePet) return;

    await addExerciseRecord({
      pet_id: activePet.id,
      activity_type: exerciseType,
      duration: Number(exerciseDuration),
      date: new Date().toISOString().split('T')[0],
      notes: exerciseNotes,
    });

    setExerciseSuccess(true);
    setExerciseNotes('');
    setTimeout(() => setExerciseSuccess(false), 2000);
  };

  if (!activePet) return null;

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        <div>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            Daily Routine
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Daily Care for {activePet.name}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Track meals, water intake, exercise sessions, hygiene tasks, and behavioral vitals.
          </p>
        </div>

        {/* 1. Nutrition & Meals Tracker */}
        <FloatingCard className="p-6 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center">
                <Utensils className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Meals & Feeding Schedule
                </h3>
                <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                  {meals.filter(m => m.completed).length} of {meals.length} meals served today
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {meals.map((meal) => (
              <div
                key={meal.id}
                onClick={() => toggleMeal(meal.id)}
                className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer select-none ${
                  meal.completed
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-400 shadow-xs'
                }`}
              >
                <div>
                  <span className={`text-xs font-bold ${meal.completed ? 'line-through text-slate-500 dark:text-slate-400' : 'text-slate-900 dark:text-slate-100'}`}>
                    {meal.name}
                  </span>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                    {meal.portion} • {meal.time}
                  </p>
                </div>
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                    meal.completed ? 'bg-emerald-600 text-white' : 'border-2 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {meal.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>
            ))}
          </div>
        </FloatingCard>

        {/* 2. Hydration & Water Tracker */}
        <FloatingCard className="p-6 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 flex items-center justify-center">
                <Droplet className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Hydration Tracker
                </h3>
                <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                  Target: ~{waterTarget * 250} ml based on {activePet.weight} kg body weight
                </span>
              </div>
            </div>

            <div className="text-xs font-bold text-sky-600 dark:text-sky-400">
              {waterBowls} / {waterTarget} Bowls Refreshed
            </div>
          </div>

          <div className="flex items-center gap-2">
            {Array.from({ length: waterTarget }).map((_, i) => (
              <button
                key={i}
                onClick={() => setWaterBowls(i + 1)}
                className={`flex-1 py-3 rounded-2xl flex flex-col items-center justify-center transition-all ${
                  i < waterBowls
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20 scale-105'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-sky-50'
                }`}
              >
                <Droplet className={`w-4 h-4 ${i < waterBowls ? 'fill-white' : ''}`} />
                <span className="text-[10px] font-bold mt-1">Bowl {i + 1}</span>
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-600 dark:text-slate-300 font-medium italic">
            💧 {waterNotes}
          </div>
        </FloatingCard>

        {/* 3. Hygiene & Grooming Tasks */}
        <FloatingCard className="p-6 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center text-sm">
              ✨
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Hygiene & Coat Care
              </h3>
              <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                Daily maintenance to prevent matting, plaque, and ear infections
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {hygieneItems.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleHygiene(item.id)}
                className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer select-none ${
                  item.completed
                    ? 'bg-purple-50/70 dark:bg-purple-950/40 border-purple-200 dark:border-purple-900/60 text-purple-950 dark:text-purple-200'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-purple-400 shadow-xs'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">{item.icon}</span>
                  <span className={`text-xs font-bold ${item.completed ? 'line-through text-slate-500 dark:text-slate-400' : 'text-slate-900 dark:text-slate-100'}`}>
                    {item.name}
                  </span>
                </div>
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                    item.completed ? 'bg-purple-600 text-white' : 'border-2 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {item.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>
            ))}
          </div>
        </FloatingCard>

        {/* 4. Exercise Session Logger */}
        <FloatingCard className="p-6 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Log Exercise & Playtime
                </h3>
                <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                  Keep {activePet.name} physically stimulated and happy
                </span>
              </div>
            </div>
          </div>

          <form onSubmit={handleLogExercise} className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs items-end">
            <div>
              <label className="block font-bold text-slate-800 dark:text-slate-200 mb-1">
                Activity
              </label>
              <select
                value={exerciseType}
                onChange={(e) => setExerciseType(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                <option value="walk" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">🚶 Leash Walk</option>
                <option value="run" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">🏃 Brisk Run / Jog</option>
                <option value="playtime" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">🎾 Backyard Fetch / Play</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Duration (minutes)
              </label>
              <input
                type="number"
                min="5"
                max="180"
                value={exerciseDuration}
                onChange={(e) => setExerciseDuration(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Notes
              </label>
              <input
                type="text"
                placeholder="e.g. Riverfront Park trail"
                value={exerciseNotes}
                onChange={(e) => setExerciseNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{exerciseSuccess ? 'Logged! ✓' : 'Save Session'}</span>
              </button>
            </div>
          </form>
        </FloatingCard>

        {/* 5. General Behavior & Well-being Vitals */}
        <FloatingCard className="p-6 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <div className="w-8 h-8 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center">
              <Smile className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Behavior & Vitals Log
              </h3>
              <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                Early detection of illness through subtle behavioral shifts
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
              <span className="text-slate-600 dark:text-slate-300 font-semibold block text-[11px] mb-1">Appetite</span>
              <select
                value={appetite}
                onChange={(e) => setAppetite(e.target.value)}
                className="w-full bg-transparent font-bold text-slate-800 dark:text-slate-200 outline-none"
              >
                <option value="Great">🍖 Great (Eager)</option>
                <option value="Normal">Normal</option>
                <option value="Low">Low (Picky)</option>
                <option value="None">None (Warning)</option>
              </select>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
              <span className="text-slate-600 dark:text-slate-300 font-semibold block text-[11px] mb-1">Mood</span>
              <select
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full bg-transparent font-bold text-slate-800 dark:text-slate-200 outline-none"
              >
                <option value="Happy">😊 Happy & Alert</option>
                <option value="Playful">🎾 Playful</option>
                <option value="Calm">😌 Calm / Relaxed</option>
                <option value="Lethargic">😴 Lethargic</option>
                <option value="Anxious">😰 Anxious</option>
              </select>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
              <span className="text-slate-600 dark:text-slate-300 font-semibold block text-[11px] mb-1">Energy</span>
              <select
                value={energy}
                onChange={(e) => setEnergy(e.target.value)}
                className="w-full bg-transparent font-bold text-slate-800 dark:text-slate-200 outline-none"
              >
                <option value="High">⚡ High</option>
                <option value="Moderate">Moderate</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
              <span className="text-slate-600 dark:text-slate-300 font-semibold block text-[11px] mb-1">Sleep (Hours)</span>
              <input
                type="number"
                value={sleepHours}
                onChange={(e) => setSleepHours(e.target.value)}
                className="w-full bg-transparent font-bold text-slate-800 dark:text-slate-200 outline-none"
              />
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
              <span className="text-slate-600 dark:text-slate-300 font-semibold block text-[11px] mb-1">Bathroom</span>
              <select
                value={bathroom}
                onChange={(e) => setBathroom(e.target.value)}
                className="w-full bg-transparent font-bold text-slate-800 dark:text-slate-200 outline-none"
              >
                <option value="Normal">✓ Normal Stool & Urination</option>
                <option value="Soft">Soft Stool</option>
                <option value="Constipated">Constipated</option>
                <option value="Frequent">Frequent Urination</option>
              </select>
            </div>
          </div>
        </FloatingCard>
      </div>
    </div>
  );
}
