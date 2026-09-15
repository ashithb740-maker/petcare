'use client';

import React, { useState } from 'react';
import { usePetCare } from '@/context/PetCareContext';
import { formatDate } from '@/lib/utils';
import { HealthRecordType } from '@/lib/types';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  HeartPulse, 
  Stethoscope, 
  Syringe, 
  Scissors, 
  AlertTriangle, 
  FileText, 
  Plus, 
  Filter, 
  Calendar, 
  Building2, 
  User, 
  X 
} from 'lucide-react';

export default function HealthPage() {
  const { activePet, healthRecords, addHealthRecord } = usePetCare();
  const [filterType, setFilterType] = useState<string>('all');
  const [modalOpen, setModalOpen] = useState(false);

  // New record form state
  const [title, setTitle] = useState('');
  const [recordType, setRecordType] = useState<HealthRecordType>('checkup');
  const [recordDate, setRecordDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [vet, setVet] = useState(activePet?.vet_name || 'Dr. Sarah Jenkins');
  const [clinic, setClinic] = useState(activePet?.vet_clinic || 'Paws & Claws Veterinary Hospital');
  const [notes, setNotes] = useState('');

  if (!activePet) return null;

  const filteredRecords = healthRecords
    .filter((r) => filterType === 'all' || r.record_type === filterType)
    .sort((a, b) => new Date(b.record_date).getTime() - new Date(a.record_date).getTime());

  const handleAddRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    await addHealthRecord({
      pet_id: activePet.id,
      title,
      record_type: recordType,
      record_date: recordDate,
      description,
      veterinarian: vet,
      clinic,
      notes,
    });
    setModalOpen(false);
    setTitle('');
    setDescription('');
    setNotes('');
  };

  const getRecordBadge = (type: HealthRecordType) => {
    switch (type) {
      case 'checkup':
        return { label: 'Physical Checkup', bg: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' };
      case 'surgery':
        return { label: 'Surgery', bg: 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300' };
      case 'lab_test':
        return { label: 'Lab Test', bg: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300' };
      case 'vaccination':
        return { label: 'Vaccination', bg: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300' };
      case 'dental':
        return { label: 'Dental', bg: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300' };
      case 'emergency':
        return { label: 'Emergency', bg: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' };
      case 'symptom':
        return { label: 'Symptom Log', bg: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300' };
      default:
        return { label: 'General Record', bg: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' };
    }
  };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Header with Title & Add Record Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Clinical Vault
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {activePet.name}’s Health Records
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Comprehensive chronological medical history, diagnoses, and lab results.
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all hover:scale-105 active:scale-95 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Medical Record</span>
          </button>
        </div>

        {/* Quick Health Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FloatingCard className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-500 flex items-center justify-center">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block font-medium">Allergies</span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {activePet.allergies || 'None Known'}
              </span>
            </div>
          </FloatingCard>

          <FloatingCard className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-500 flex items-center justify-center">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block font-medium">Conditions</span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {activePet.existing_conditions || 'None Recorded'}
              </span>
            </div>
          </FloatingCard>

          <FloatingCard className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-500 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block font-medium">Primary Clinic</span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate block max-w-[170px]">
                {activePet.vet_clinic || 'Not Assigned'}
              </span>
            </div>
          </FloatingCard>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs font-bold">
          <span className="text-slate-400 flex items-center gap-1 shrink-0 mr-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          {[
            { id: 'all', label: 'All Records' },
            { id: 'checkup', label: 'Checkups' },
            { id: 'vaccination', label: 'Vaccines' },
            { id: 'dental', label: 'Dental' },
            { id: 'surgery', label: 'Surgeries' },
            { id: 'lab_test', label: 'Lab Tests' },
            { id: 'symptom', label: 'Symptoms' },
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

        {/* Chronological Health Timeline */}
        <div className="space-y-4">
          {filteredRecords.length === 0 ? (
            <FloatingCard className="p-8 text-center text-slate-400 text-xs">
              No health records matching this category.
            </FloatingCard>
          ) : (
            filteredRecords.map((record) => {
              const badge = getRecordBadge(record.record_type);
              return (
                <FloatingCard key={record.id} className="p-5 sm:p-6 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${badge.bg}`}>
                        {badge.label}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {record.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formatDate(record.record_date)}</span>
                    </div>
                  </div>

                  {record.description && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {record.description}
                    </p>
                  )}

                  {record.notes && (
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="font-bold text-slate-700 dark:text-slate-300">Doctor’s Note: </span>
                      {record.notes}
                    </div>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                    <div className="flex items-center gap-3">
                      {record.veterinarian && (
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3 text-slate-400" />
                          <span>{record.veterinarian}</span>
                        </span>
                      )}
                      {record.clinic && (
                        <span className="flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-slate-400" />
                          <span>{record.clinic}</span>
                        </span>
                      )}
                    </div>

                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                      Verified Clinical Record ✓
                    </span>
                  </div>
                </FloatingCard>
              );
            })
          )}
        </div>

        {/* Add Record Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Add Health Record for {activePet.name}
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddRecord} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Record Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Annual Blood Panel & Wellness Exam"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Type *
                    </label>
                    <select
                      value={recordType}
                      onChange={(e) => setRecordType(e.target.value as HealthRecordType)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                      <option value="checkup">Physical Checkup</option>
                      <option value="vaccination">Vaccination</option>
                      <option value="dental">Dental Exam / Cleaning</option>
                      <option value="surgery">Surgery / Procedure</option>
                      <option value="lab_test">Lab Test / Bloodwork</option>
                      <option value="emergency">Emergency Visit</option>
                      <option value="symptom">Symptom Note</option>
                      <option value="other">Other</option>
                    </select>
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
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Description & Findings
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Observations, vital signs, diagnostic results..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Veterinarian
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Dr. Sarah Jenkins"
                      value={vet}
                      onChange={(e) => setVet(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Clinic
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Paws & Claws Veterinary Hospital"
                      value={clinic}
                      onChange={(e) => setClinic(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Special Advice or Follow-up
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Recheck in 6 months"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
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
