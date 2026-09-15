'use client';

import React, { useState } from 'react';
import { usePetCare } from '@/context/PetCareContext';
import { formatDate, formatTime } from '@/lib/utils';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  Stethoscope, 
  Calendar, 
  Clock, 
  Building2, 
  User, 
  Plus, 
  Check, 
  X, 
  Bell 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AppointmentsPage() {
  const { activePet, appointments, addAppointment, addReminder } = usePetCare();
  const [modalOpen, setModalOpen] = useState(false);

  // Form state
  const [clinic, setClinic] = useState(activePet?.vet_clinic || 'Paws & Claws Veterinary Hospital');
  const [vet, setVet] = useState(activePet?.vet_name || 'Dr. Sarah Jenkins');
  const [date, setDate] = useState('2026-10-20');
  const [time, setTime] = useState('10:30');
  const [reason, setReason] = useState('Annual Physical & Preventive Wellness Exam');
  const [notes, setNotes] = useState('');
  const [createReminder, setCreateReminder] = useState(true);

  if (!activePet) return null;

  const upcomingList = appointments.filter((a) => a.status === 'upcoming');
  const pastList = appointments.filter((a) => a.status !== 'upcoming');

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    await addAppointment({
      pet_id: activePet.id,
      clinic,
      veterinarian: vet,
      appointment_date: date,
      appointment_time: time,
      reason,
      notes,
      status: 'upcoming',
    });

    if (createReminder) {
      await addReminder({
        pet_id: activePet.id,
        reminder_type: 'vet',
        title: `Vet Appointment: ${reason}`,
        description: `Clinic: ${clinic} at ${time}`,
        reminder_time: `${date}T${time}:00Z`,
        recurrence: 'once',
        completed: false,
      });
    }

    confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } });
    setModalOpen(false);
  };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
              Clinical Visits
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {activePet.name}’s Vet Appointments
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Schedule, track, and sync upcoming checkups and specialist consultations.
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20 transition-all hover:scale-105 active:scale-95 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Schedule Appointment</span>
          </button>
        </div>

        {/* Upcoming Appointments Section */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-sky-500" />
            <span>Upcoming Appointments ({upcomingList.length})</span>
          </h2>

          {upcomingList.length === 0 ? (
            <FloatingCard className="p-8 text-center text-slate-400 text-xs">
              No upcoming appointments booked. Keep your pet’s checkups up to date by scheduling one!
            </FloatingCard>
          ) : (
            upcomingList.map((apt) => (
              <FloatingCard key={apt.id} glow className="p-6 space-y-4 border-sky-200 dark:border-sky-900/60">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-xl bg-sky-500 text-white shadow-sm">
                      <Stethoscope className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {apt.reason}
                      </h3>
                      <p className="text-xs text-sky-600 dark:text-sky-400 font-semibold">
                        {apt.clinic}
                      </p>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 text-xs font-extrabold uppercase tracking-wide self-start sm:self-auto">
                    Confirmed
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <Calendar className="w-4 h-4 text-sky-500" />
                    <span><strong>Date:</strong> {formatDate(apt.appointment_date)}</span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <Clock className="w-4 h-4 text-sky-500" />
                    <span><strong>Time:</strong> {apt.appointment_time}</span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <User className="w-4 h-4 text-sky-500" />
                    <span><strong>Doctor:</strong> {apt.veterinarian || 'Staff Clinician'}</span>
                  </div>
                </div>

                {apt.notes && (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-500 dark:text-slate-400">
                    <strong>Pre-visit Instructions: </strong>{apt.notes}
                  </div>
                )}
              </FloatingCard>
            ))
          )}
        </div>

        {/* Past Appointments History */}
        <div className="space-y-4 pt-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>Past Appointment History</span>
          </h2>

          <div className="space-y-2.5">
            {pastList.map((apt) => (
              <FloatingCard key={apt.id} className="p-4 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">
                    {apt.reason}
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    {apt.clinic} • {apt.veterinarian}
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {formatDate(apt.appointment_date)}
                  </span>
                  <span className="block text-[10px] text-emerald-600 font-bold uppercase">
                    Completed ✓
                  </span>
                </div>
              </FloatingCard>
            ))}
          </div>
        </div>

        {/* Schedule Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Schedule Vet Appointment
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1 rounded-xl text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleBook} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Reason for Visit *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Annual Checkup / Dental evaluation"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-sky-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Time *
                    </label>
                    <input
                      type="time"
                      required
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-sky-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Veterinary Clinic *
                    </label>
                    <input
                      type="text"
                      required
                      value={clinic}
                      onChange={(e) => setClinic(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-sky-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Doctor / Vet
                    </label>
                    <input
                      type="text"
                      value={vet}
                      onChange={(e) => setVet(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-sky-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Special Notes / Fasting Requirements
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Fasting 8 hours prior / bring stool sample"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={createReminder}
                    onChange={(e) => setCreateReminder(e.target.checked)}
                    className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500 border-slate-300"
                  />
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Sync to Centralized Reminders
                  </span>
                </label>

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
                    className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold"
                  >
                    Confirm Booking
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
