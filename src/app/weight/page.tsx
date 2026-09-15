'use client';

import React, { useState } from 'react';
import { usePetCare } from '@/context/PetCareContext';
import { formatDate } from '@/lib/utils';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  Scale, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Plus, 
  Info, 
  Calendar 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function WeightPage() {
  const { activePet, weightRecords, addWeightRecord } = usePetCare();
  const [newWeight, setNewWeight] = useState(activePet?.weight || 24);
  const [recordDate, setRecordDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [logged, setLogged] = useState(false);

  if (!activePet) return null;

  const sortedRecords = [...weightRecords].sort(
    (a, b) => new Date(a.recorded_at).getTime() - new Date(b.recorded_at).getTime()
  );

  const current = sortedRecords.length > 0 ? sortedRecords[sortedRecords.length - 1].weight : activePet.weight;
  const previous = sortedRecords.length > 1 ? sortedRecords[sortedRecords.length - 2].weight : current;
  const difference = +(current - previous).toFixed(2);

  const handleAddWeight = async (e: React.FormEvent) => {
    e.preventDefault();
    await addWeightRecord({
      pet_id: activePet.id,
      weight: Number(newWeight),
      recorded_at: recordDate,
      notes: notes || 'Routine weigh-in',
    });

    confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
    setLogged(true);
    setNotes('');
    setTimeout(() => setLogged(false), 2000);
  };

  // SVG Chart calculation
  const minWeight = Math.min(...sortedRecords.map((r) => r.weight), 0) * 0.9;
  const maxWeight = Math.max(...sortedRecords.map((r) => r.weight), 30) * 1.1;
  const chartHeight = 160;
  const chartWidth = 500;

  const points = sortedRecords.map((r, i) => {
    const x = (i / (sortedRecords.length - 1 || 1)) * (chartWidth - 60) + 30;
    const y = chartHeight - ((r.weight - minWeight) / (maxWeight - minWeight || 1)) * (chartHeight - 40) - 20;
    return { x, y, weight: r.weight, date: r.recorded_at };
  });

  const pathD = points.length > 0 
    ? `M ${points.map((p) => `${p.x} ${p.y}`).join(' L ')}` 
    : '';

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Header */}
        <div>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            Body Condition & Growth
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {activePet.name}’s Weight Tracker
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Monitor growth velocity, maintenance trends, and body mass stability.
          </p>
        </div>

        {/* Diagnostic Disclaimer Notice (Section 28) */}
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
            <span className="font-bold">Medical Note: </span>
            Do not diagnose medical conditions based only on weight. Weight fluctuations can be caused by hydration, diet, exercise, or underlying issues. Always consult a veterinarian regarding sudden changes.
          </div>
        </div>

        {/* Current vs Previous Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FloatingCard className="p-5 flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block font-medium">Current Weight</span>
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                {current} kg
              </span>
            </div>
          </FloatingCard>

          <FloatingCard className="p-5 flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block font-medium">Previous Weigh-in</span>
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                {previous} kg
              </span>
            </div>
          </FloatingCard>

          <FloatingCard className="p-5 flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
              difference > 0 ? 'bg-amber-50 text-amber-600 dark:bg-amber-950' : difference < 0 ? 'bg-blue-50 text-blue-600 dark:bg-blue-950' : 'bg-emerald-50 text-emerald-600'
            }`}>
              {difference > 0 ? <TrendingUp className="w-6 h-6" /> : difference < 0 ? <TrendingDown className="w-6 h-6" /> : <Minus className="w-6 h-6" />}
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block font-medium">Net Difference</span>
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                {difference > 0 ? `+${difference}` : difference} kg
              </span>
            </div>
          </FloatingCard>
        </div>

        {/* Animated SVG Trend Line Chart */}
        <FloatingCard glow className="p-6 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>📈</span>
              <span>Weight Trajectory</span>
            </h3>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Optimal Adult Range (22–26 kg)
            </span>
          </div>

          <div className="w-full overflow-x-auto py-2">
            <div className="min-w-[500px]">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-48">
                {/* Horizontal guide lines */}
                <line x1="20" y1="30" x2={chartWidth - 20} y2="30" stroke="currentColor" className="text-slate-100 dark:text-slate-800" strokeDasharray="4" />
                <line x1="20" y1="80" x2={chartWidth - 20} y2="80" stroke="currentColor" className="text-slate-100 dark:text-slate-800" strokeDasharray="4" />
                <line x1="20" y1="130" x2={chartWidth - 20} y2="130" stroke="currentColor" className="text-slate-100 dark:text-slate-800" strokeDasharray="4" />

                {/* Trend Path */}
                {pathD && (
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="drop-shadow-md"
                  />
                )}

                {/* Coordinate Dots */}
                {points.map((pt, idx) => (
                  <g key={idx} className="group cursor-pointer">
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="6"
                      className="fill-emerald-500 stroke-4 stroke-white dark:stroke-slate-900 transition-all group-hover:scale-125"
                    />
                    <text
                      x={pt.x}
                      y={pt.y - 12}
                      textAnchor="middle"
                      className="text-[10px] font-extrabold fill-slate-700 dark:fill-slate-200"
                    >
                      {pt.weight} kg
                    </text>
                    <text
                      x={pt.x}
                      y={chartHeight - 4}
                      textAnchor="middle"
                      className="text-[9px] font-semibold fill-slate-400"
                    >
                      {formatDate(pt.date).split(' ')[0]} {formatDate(pt.date).split(' ')[1]}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </FloatingCard>

        {/* Log Weigh-in Form */}
        <FloatingCard className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Plus className="w-4 h-4 text-emerald-500" />
            <span>Record New Weight</span>
          </h3>

          <form onSubmit={handleAddWeight} className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs items-end">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Weight (kg) *
              </label>
              <input
                type="number"
                step="0.1"
                required
                value={newWeight}
                onChange={(e) => setNewWeight(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Date *
              </label>
              <input
                type="date"
                required
                value={recordDate}
                onChange={(e) => setRecordDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Notes
              </label>
              <input
                type="text"
                placeholder="e.g. Pre-meal vet weigh-in"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{logged ? 'Logged! ✓' : 'Save Weigh-in'}</span>
              </button>
            </div>
          </form>
        </FloatingCard>

        {/* History Entries */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Weigh-in History
          </h3>

          <div className="space-y-2">
            {[...sortedRecords].reverse().map((rec) => (
              <FloatingCard key={rec.id} className="p-4 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-lg">⚖️</span>
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-100">
                      {rec.weight} kg
                    </span>
                    <p className="text-[11px] text-slate-400">
                      {rec.notes || 'Recorded weigh-in'}
                    </p>
                  </div>
                </div>

                <span className="text-slate-400 font-semibold">
                  {formatDate(rec.recorded_at)}
                </span>
              </FloatingCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
