'use client';

import React, { useState } from 'react';
import { usePetCare } from '@/context/PetCareContext';
import { formatDate, getVaccineStatus } from '@/lib/utils';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  Syringe, 
  ShieldCheck, 
  AlertTriangle, 
  Clock, 
  Plus, 
  Building2, 
  User, 
  Info, 
  X, 
  CheckCircle2 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function VaccinationsPage() {
  const { activePet, vaccinations, addVaccination } = usePetCare();
  const [modalOpen, setModalOpen] = useState(false);

  // New vaccine form state
  const [vaccineName, setVaccineName] = useState('');
  const [administeredDate, setAdministeredDate] = useState(new Date().toISOString().split('T')[0]);
  const [nextDueDate, setNextDueDate] = useState('');
  const [vet, setVet] = useState(activePet?.vet_name || 'Dr. Sarah Jenkins');
  const [clinic, setClinic] = useState(activePet?.vet_clinic || 'Paws & Claws Veterinary Hospital');
  const [notes, setNotes] = useState('');

  if (!activePet) return null;

  const completedList = vaccinations.filter((v) => getVaccineStatus(v.next_due_date) === 'completed');
  const dueSoonList = vaccinations.filter((v) => getVaccineStatus(v.next_due_date) === 'due_soon');
  const overdueList = vaccinations.filter((v) => getVaccineStatus(v.next_due_date) === 'overdue');

  const handleAddVaccine = async (e: React.FormEvent) => {
    e.preventDefault();
    await addVaccination({
      pet_id: activePet.id,
      vaccine_name: vaccineName,
      administered_date: administeredDate,
      next_due_date: nextDueDate || undefined,
      veterinarian: vet,
      clinic,
      notes,
    });

    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    setModalOpen(false);
    setVaccineName('');
    setNotes('');
  };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
              Immunization Records
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {activePet.name}’s Vaccinations
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Core inoculations, booster schedules, and verified immunization roadmaps.
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition-all hover:scale-105 active:scale-95 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Vaccine</span>
          </button>
        </div>

        {/* Mandatory Medical Disclaimer Notice */}
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
            <span className="font-bold">Veterinary Notice: </span>
            Vaccination schedules vary by species, age, geographic lifestyle, and overall health status.{' '}
            <span className="font-extrabold underline">
              Confirm your pet’s vaccination schedule with a qualified veterinarian.
            </span>
          </div>
        </div>

        {/* Vaccine Status Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FloatingCard className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block font-medium">Up to Date</span>
                <span className="text-base font-black text-slate-800 dark:text-slate-100">
                  {completedList.length} Vaccines
                </span>
              </div>
            </div>
            <span className="px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
              Protected
            </span>
          </FloatingCard>

          <FloatingCard className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block font-medium">Due Soon</span>
                <span className="text-base font-black text-slate-800 dark:text-slate-100">
                  {dueSoonList.length} Vaccines
                </span>
              </div>
            </div>
            <span className="px-2 py-1 rounded-full bg-amber-100 text-amber-700 text-[10px] font-bold">
              Action Soon
            </span>
          </FloatingCard>

          <FloatingCard className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-600 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block font-medium">Overdue</span>
                <span className="text-base font-black text-slate-800 dark:text-slate-100">
                  {overdueList.length} Vaccines
                </span>
              </div>
            </div>
            <span className="px-2 py-1 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
              {overdueList.length > 0 ? 'Urgent' : 'Clear'}
            </span>
          </FloatingCard>
        </div>

        {/* Life-Stage Inoculation Roadmap */}
        <FloatingCard className="p-6 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-lg">🗺️</span>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {activePet.species} Life-Stage Immunization Roadmap
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
              <span className="text-xs font-bold text-teal-600 dark:text-teal-400 block">
                Stage 1: Puppy / Kitten (6–16 Weeks)
              </span>
              <ul className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px] list-disc list-inside">
                <li>Core DHPP (Canine) / FVRCP (Feline) initial series</li>
                <li>Deworming and microchip implantation</li>
                <li>First Rabies vaccine at ~12–16 weeks</li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block">
                Stage 2: Adult Boosers (1–3 Years)
              </span>
              <ul className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px] list-disc list-inside">
                <li>1-Year Rabies booster, transitioning to 3-Year protocol</li>
                <li>Bordetella (Kennel Cough) annual or bi-annual booster</li>
                <li>Leptospirosis annual protection</li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
              <span className="text-xs font-bold text-purple-600 dark:text-purple-400 block">
                Stage 3: Senior Maintenance (7+ Years)
              </span>
              <ul className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px] list-disc list-inside">
                <li>Antibody titer testing to evaluate existing immunity</li>
                <li>Rabies legal compliance booster</li>
                <li>Individual risk assessment based on exposure</li>
              </ul>
            </div>
          </div>
        </FloatingCard>

        {/* Current Vaccines List */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>💉</span>
            <span>Recorded Vaccinations ({vaccinations.length})</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vaccinations.map((vac) => {
              const status = getVaccineStatus(vac.next_due_date);
              let statusBadge = { label: 'Up to Date', bg: 'bg-emerald-100 text-emerald-700' };
              if (status === 'due_soon') statusBadge = { label: 'Due Soon', bg: 'bg-amber-100 text-amber-700' };
              if (status === 'overdue') statusBadge = { label: 'Overdue', bg: 'bg-rose-100 text-rose-700' };

              return (
                <FloatingCard key={vac.id} className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {vac.vaccine_name}
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        Administered: {formatDate(vac.administered_date)}
                      </p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${statusBadge.bg}`}>
                      {statusBadge.label}
                    </span>
                  </div>

                  <div className="text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Next Due Date:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {vac.next_due_date ? formatDate(vac.next_due_date) : 'N/A'}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-400">Clinic / Provider:</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        {vac.clinic || 'Paws & Claws Veterinary Hospital'}
                      </span>
                    </div>

                    {vac.notes && (
                      <div className="pt-2 text-[11px] text-slate-500 italic">
                        &ldquo;{vac.notes}&rdquo;
                      </div>
                    )}
                  </div>
                </FloatingCard>
              );
            })}
          </div>
        </div>

        {/* Add Vaccine Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Add Vaccine for {activePet.name}
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddVaccine} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Vaccine Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rabies 3-Year / DHPP / Bordetella"
                    value={vaccineName}
                    onChange={(e) => setVaccineName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-teal-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Administered Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={administeredDate}
                      onChange={(e) => setAdministeredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-teal-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Next Due Date
                    </label>
                    <input
                      type="date"
                      value={nextDueDate}
                      onChange={(e) => setNextDueDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-teal-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Veterinarian
                    </label>
                    <input
                      type="text"
                      placeholder="Dr. Sarah Jenkins"
                      value={vet}
                      onChange={(e) => setVet(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-teal-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Clinic
                    </label>
                    <input
                      type="text"
                      placeholder="Paws & Claws Veterinary Hospital"
                      value={clinic}
                      onChange={(e) => setClinic(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-teal-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Batch # / Notes
                  </label>
                  <input
                    type="text"
                    placeholder="Batch #, injection site, notes..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-teal-500 outline-none"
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
                    className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold"
                  >
                    Save Vaccine Record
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
