'use client';

import React, { useState } from 'react';
import { usePetCare } from '@/context/PetCareContext';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  Utensils, 
  Droplet, 
  AlertTriangle, 
  Check, 
  Plus, 
  Info, 
  ShieldAlert, 
  Sparkles 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function NutritionPage() {
  const { activePet, feedingSchedules, addFeedingSchedule } = usePetCare();
  const [modalOpen, setModalOpen] = useState(false);

  // New meal form state
  const [mealName, setMealName] = useState('Lunch');
  const [mealTime, setMealTime] = useState('13:00');
  const [foodType, setFoodType] = useState('High-protein Kibble');
  const [portion, setPortion] = useState('1 cup');

  // Meal progress
  const [completedMeals, setCompletedMeals] = useState<Record<string, boolean>>({
    'feed-1': true,
    'feed-2': false,
    'feed-3': true,
    'feed-4': true,
  });

  if (!activePet) return null;

  const currentSchedules = feedingSchedules.length > 0 ? feedingSchedules : [
    { id: 'f-1', pet_id: activePet.id, user_id: '1', meal_name: 'Breakfast', time: '08:00', food_type: 'Salmon & Brown Rice Kibble', portion: '1.5 cups', recurring: true, created_at: '' },
    { id: 'f-2', pet_id: activePet.id, user_id: '1', meal_name: 'Dinner', time: '19:30', food_type: 'Salmon Kibble + Warm Bone Broth', portion: '1.5 cups', recurring: true, created_at: '' },
  ];

  const completedCount = currentSchedules.filter((s) => completedMeals[s.id]).length;
  const progressPercent = Math.round((completedCount / currentSchedules.length) * 100);

  const toggleMealDone = (id: string) => {
    const nextState = !completedMeals[id];
    setCompletedMeals((prev) => ({ ...prev, [id]: nextState }));
    if (nextState) {
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
    }
  };

  const handleAddSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    await addFeedingSchedule({
      pet_id: activePet.id,
      meal_name: mealName,
      time: mealTime,
      food_type: foodType,
      portion,
      recurring: true,
    });
    setModalOpen(false);
  };

  // Water calculation (approx 50-60ml per kg)
  const estimatedWaterMl = Math.round(activePet.weight * 55);

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
              Dietary Wellness
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {activePet.name}’s Nutrition & Feeding
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Customized portion guidance, feeding routines, healthy treats, and toxic food warnings.
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md shadow-amber-600/20 transition-all hover:scale-105 active:scale-95 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Feeding Schedule</span>
          </button>
        </div>

        {/* Meal Progress Bar (Section 25) */}
        <FloatingCard glow className="p-6 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">🥣</span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Today’s Meals
              </h3>
            </div>
            <span className="text-xs font-black text-amber-600 dark:text-amber-400">
              {completedCount} / {currentSchedules.length} Completed ({progressPercent}%)
            </span>
          </div>

          {/* Progress track */}
          <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-700 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {currentSchedules.map((schedule) => {
              const isDone = !!completedMeals[schedule.id];

              return (
                <div
                  key={schedule.id}
                  onClick={() => toggleMealDone(schedule.id)}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer select-none ${
                    isDone
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/60'
                      : 'bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 hover:border-amber-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{schedule.meal_name.includes('Break') ? '🌅' : '🌙'}</span>
                    <div>
                      <h4 className={`text-xs font-bold ${isDone ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-200'}`}>
                        {schedule.meal_name} ({schedule.time})
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        {schedule.portion} • {schedule.food_type}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                      isDone ? 'bg-emerald-600 text-white' : 'border-2 border-slate-300'
                    }`}
                  >
                    {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </div>
              );
            })}
          </div>
        </FloatingCard>

        {/* Food Categories & Portions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FloatingCard className="p-5 space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center text-xl">
              🍖
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">
              Protein Sources
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              High bio-availability salmon, lean chicken (if tolerated), turkey, and whole eggs for muscle repair and amino acid synthesis.
            </p>
          </FloatingCard>

          <FloatingCard className="p-5 space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center text-xl">
              🥕
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">
              Vegetables & Fiber
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Steamed carrots, pumpkin puree (great for digestion), green beans, and sweet potatoes for healthy prebiotic gut flora.
            </p>
          </FloatingCard>

          <FloatingCard className="p-5 space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 flex items-center justify-center text-xl">
              💧
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">
              Hydration Requirement
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Target for {activePet.name} ({activePet.weight} kg): ~{estimatedWaterMl} mL daily. Keep water bowls refreshed twice a day.
            </p>
          </FloatingCard>
        </div>

        {/* Critical Toxic Foods Alert (Section 25) */}
        <FloatingCard className="p-6 border-rose-200 dark:border-rose-900/60 bg-rose-50/30 dark:bg-rose-950/20 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-rose-200/60 dark:border-rose-900/40 text-rose-700 dark:text-rose-400">
            <ShieldAlert className="w-5 h-5" />
            <h3 className="text-sm font-bold">
              Foods to Avoid (Severe Household Pet Hazards)
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {[
              { name: 'Chocolate & Cocoa', effect: 'Theobromine toxicity causing arrhythmias & tremors.' },
              { name: 'Xylitol (Birch Sweetener)', effect: 'Rapid hypoglycemia & acute liver necrosis.' },
              { name: 'Grapes & Raisins', effect: 'Sudden, irreversible acute kidney failure.' },
              { name: 'Onions & Garlic (Alliums)', effect: 'Oxidative damage destroying red blood cells.' },
              { name: 'Macadamia Nuts', effect: 'Posterior limb paralysis, hypothermia & vomiting.' },
              { name: 'Cooked Bones', effect: 'Splinters cause gastrointestinal perforations.' },
            ].map((hazard, i) => (
              <div key={i} className="p-3 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-rose-100 dark:border-rose-900/40">
                <span className="font-bold text-rose-600 dark:text-rose-400 block mb-0.5">
                  ❌ {hazard.name}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {hazard.effect}
                </span>
              </div>
            ))}
          </div>
        </FloatingCard>

        {/* Add Feeding Schedule Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Add Meal Schedule for {activePet.name}
              </h3>

              <form onSubmit={handleAddSchedule} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Meal Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Afternoon Snack / Breakfast"
                    value={mealName}
                    onChange={(e) => setMealName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Time *
                    </label>
                    <input
                      type="time"
                      required
                      value={mealTime}
                      onChange={(e) => setMealTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Portion (e.g. 1.5 cups)
                    </label>
                    <input
                      type="text"
                      required
                      value={portion}
                      onChange={(e) => setPortion(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Food Description
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Salmon Kibble with carrots"
                    value={foodType}
                    onChange={(e) => setFoodType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-amber-500 outline-none"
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
                    className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold"
                  >
                    Save Meal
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
