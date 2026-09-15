'use client';

import React, { useState } from 'react';
import { usePetCare } from '@/context/PetCareContext';
import { formatDate } from '@/lib/utils';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  Pill, 
  Clock, 
  Check, 
  Plus, 
  AlertCircle, 
  Info, 
  X, 
  Calendar, 
  User, 
  CheckCircle2 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function MedicationsPage() {
  const { activePet, medications, addMedication, updateMedicationStatus } = usePetCare();
  const [modalOpen, setModalOpen] = useState(false);
  const [doseSuccess, setDoseSuccess] = useState<string | null>(null);

  // New medication form state
  const [medName, setMedName] = useState('');
  const [instructions, setInstructions] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState('Once daily');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState('');
  const [vet, setVet] = useState(activePet?.vet_name || 'Dr. Sarah Jenkins');
  const [notes, setNotes] = useState('');

  if (!activePet) return null;

  const handleAddMedication = async (e: React.FormEvent) => {
    e.preventDefault();
    await addMedication({
      pet_id: activePet.id,
      medication_name: medName,
      instructions,
      dosage,
      frequency,
      start_date: startDate,
      end_date: endDate || undefined,
      veterinarian: vet,
      notes,
      status: 'active',
    });

    confetti({ particleCount: 40, spread: 50, origin: { y: 0.6 } });
    setModalOpen(false);
    setMedName('');
    setInstructions('');
    setDosage('');
  };

  const handleGiveDose = (id: string, name: string) => {
    setDoseSuccess(id);
    confetti({ particleCount: 30, spread: 40, origin: { y: 0.7 } });
    setTimeout(() => setDoseSuccess(null), 2500);
  };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Prescription & Dosage Vault
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {activePet.name}’s Medications
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Active schedules, dosage directions, and compliance records.
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all hover:scale-105 active:scale-95 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Medication</span>
          </button>
        </div>

        {/* Prescription Safety Notice */}
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
            <span className="font-bold">Important Prescription Safety: </span>
            PetCare does not prescribe medications or calculate medical dosages. Never administer human pharmaceuticals or adjust dosages without explicit veterinary prescription.
          </div>
        </div>

        {/* Medications List */}
        <div className="space-y-4">
          {medications.length === 0 ? (
            <FloatingCard className="p-8 text-center text-slate-400 text-xs">
              No active medications recorded for {activePet.name}.
            </FloatingCard>
          ) : (
            medications.map((med) => {
              const isDoneToday = doseSuccess === med.id;

              return (
                <FloatingCard key={med.id} className="p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-600 flex items-center justify-center">
                        <Pill className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          {med.medication_name}
                        </h3>
                        <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                          {med.frequency} {med.dosage ? `• ${med.dosage}` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleGiveDose(med.id, med.medication_name)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                          isDoneToday
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                        <span>{isDoneToday ? 'Dose Logged ✓' : 'Mark Dose Given Today'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Instructions */}
                  {med.instructions && (
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-700 dark:text-slate-300">
                      <span className="font-bold block text-slate-400 text-[10px] uppercase tracking-wider mb-0.5">
                        Instructions
                      </span>
                      {med.instructions}
                    </div>
                  )}

                  {/* Timing & Vet Meta */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <div>
                      <span className="text-slate-400 block">Started:</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{formatDate(med.start_date)}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">End / Refill:</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{med.end_date ? formatDate(med.end_date) : 'Ongoing'}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Prescribing Vet:</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{med.veterinarian || 'Dr. Sarah Jenkins'}</span>
                    </div>
                  </div>
                </FloatingCard>
              );
            })
          )}
        </div>

        {/* Add Medication Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Add Medication for {activePet.name}
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddMedication} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Medication Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Amoxicillin / NexGard / Prednisone"
                    value={medName}
                    onChange={(e) => setMedName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Dosage (e.g. 50mg / 1 tablet)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 1 chewable tablet"
                      value={dosage}
                      onChange={(e) => setDosage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Frequency *
                    </label>
                    <select
                      value={frequency}
                      onChange={(e) => setFrequency(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                      <option value="Once daily">Once daily</option>
                      <option value="Twice daily">Twice daily</option>
                      <option value="Every 8 hours">Every 8 hours</option>
                      <option value="Every other day">Every other day</option>
                      <option value="Once monthly">Once monthly</option>
                      <option value="As needed">As needed (PRN)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Administration Instructions
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Give with food in the morning"
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Start Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      End Date
                    </label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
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
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold"
                  >
                    Save Medication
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
