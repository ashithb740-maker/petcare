'use client';

import React from 'react';
import Link from 'next/link';
import { usePetCare } from '@/context/PetCareContext';
import { calculateAge, formatDate } from '@/lib/utils';
import FloatingCard from '@/components/ui/FloatingCard';
import CareScoreCircle from '@/components/ui/CareScoreCircle';
import Sidebar from '@/components/layout/Sidebar';
import { 
  Heart, 
  Syringe, 
  Utensils, 
  Pill, 
  Scissors, 
  MapPin, 
  AlertTriangle, 
  Check, 
  Calendar, 
  Stethoscope, 
  ChevronRight, 
  Activity, 
  Scale, 
  Clock, 
  Plus, 
  Sparkles 
} from 'lucide-react';

export default function DashboardPage() {
  const { 
    activePet, 
    pets, 
    todayCareItems, 
    toggleCareItem, 
    careScore, 
    vaccinations, 
    appointments, 
    reminders,
    isDemoMode,
    startFresh,
    restoreDemoData,
    profile
  } = usePetCare();

  if (!activePet) {
    return (
      <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 text-center">
          <FloatingCard glow className="max-w-lg p-8 sm:p-10 space-y-5">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-emerald-500 to-sky-500 flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/25">
              🐾
            </div>
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[11px] font-extrabold uppercase tracking-wider">
                Real User Workspace Ready
              </span>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                Welcome to PetCare{profile.full_name && profile.full_name !== 'Pet Parent' ? `, ${profile.full_name.split(' ')[0]}` : ''}!
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Add your first pet to begin tracking everyday wellness, vaccinations, medications, weight history, and nearby veterinary clinics.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/pets/new"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all hover:scale-105"
              >
                <Plus className="w-4 h-4" />
                <span>Add Your First Pet</span>
              </Link>
              <Link
                href="/vets"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs transition-all"
              >
                <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Find Nearby Vets</span>
              </Link>
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={restoreDemoData}
                className="text-[11px] font-semibold text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 underline"
              >
                Or load sample demo pets (Bruno, Luna & Coco) to explore
              </button>
            </div>
          </FloatingCard>
        </div>
      </div>
    );
  }

  const age = calculateAge(activePet.date_of_birth);

  // Time of day greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning! 🌅';
    if (hour < 17) return 'Good Afternoon! ☀️';
    return 'Good Evening! 🌙';
  };

  // Next upcoming items
  const upcomingVaccine = vaccinations.find((v) => v.status === 'due_soon' || new Date(v.next_due_date || '') >= new Date());
  const upcomingAppointment = appointments.find((a) => a.status === 'upcoming');

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Dashboard Content */}
      <div className="flex-1 min-w-0 space-y-6">
        {/* Demo-to-Real Switch Banner */}
        {isDemoMode && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-emerald-50 dark:from-amber-950/40 dark:to-emerald-950/40 border border-amber-200/80 dark:border-amber-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-slate-800 dark:text-slate-100">
              <span className="font-extrabold">👋 Sample Demo Mode:</span>{' '}
              <span className="text-slate-600 dark:text-slate-300">
                You are currently previewing Bruno, Luna &amp; Coco. Ready to use your own real profile and pets?
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/vets"
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs hover:bg-slate-50 transition-colors"
              >
                📍 Find Real Vets
              </Link>
              <button
                onClick={() => startFresh()}
                className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-all"
              >
                Start with My Own Pets
              </button>
            </div>
          </div>
        )}

        {/* Top Greeting Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              {getGreeting()}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Let’s take care of <span className="text-emerald-600 dark:text-emerald-400">{activePet.name}</span> today.
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/ai-assistant"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold transition-all hover:scale-105"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              <span>Ask PetCare AI</span>
            </Link>
          </div>
        </div>

        {/* Hero Pet Card & Care Score */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Pet Info Card */}
          <FloatingCard 
            glow 
            className="md:col-span-7 flex flex-col sm:flex-row items-center gap-6 p-6 relative overflow-hidden"
          >
            {/* Background Soft Glow */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            {/* Pet Photo / Avatar */}
            <div className="relative shrink-0">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl bg-emerald-100 dark:bg-emerald-950/60">
                {activePet.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activePet.photo_url}
                    alt={activePet.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-4xl">
                    🐾
                  </div>
                )}
              </div>
              <span className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 shadow-md text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200/50">
                {activePet.species === 'Dog' ? '🐶 Dog' : activePet.species === 'Cat' ? '🐱 Cat' : '🐰 Rabbit'}
              </span>
            </div>

            {/* Pet Quick Attributes */}
            <div className="flex-1 text-center sm:text-left space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  {activePet.name}
                </h2>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold self-center sm:self-auto">
                  {activePet.neutered ? 'Neutered / Spayed' : 'Intact'}
                </span>
              </div>

              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {activePet.breed}
              </p>

              {/* Stats badges */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                  🎂 {age.text}
                </span>
                <span className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                  ⚖️ {activePet.weight} kg
                </span>
                {activePet.color && (
                  <span className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    🎨 {activePet.color}
                  </span>
                )}
              </div>

              <div className="pt-2">
                <Link
                  href={`/pets/${activePet.id}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  <span>View Complete Medical Profile</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </FloatingCard>

          {/* Care Status Circular Gauge */}
          <FloatingCard className="md:col-span-5 flex flex-col items-center justify-center p-6 text-center">
            <CareScoreCircle score={careScore} size={150} />
            <div className="mt-2 text-center">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {careScore === 100 ? '🎉 All tasks finished!' : `${todayCareItems.filter(i => i.completed).length} of ${todayCareItems.length} tasks completed`}
              </span>
            </div>
          </FloatingCard>
        </div>

        {/* 2-Column: Today's Care Checklist & Upcoming Events */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Today's Care Checklist */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-base">📅</span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Today’s Care Routine
                </h3>
              </div>
              <Link
                href="/timeline"
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                View Full Timeline
              </Link>
            </div>

            <div className="space-y-2.5">
              {todayCareItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleCareItem(item.id)}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer select-none ${
                    item.completed
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-900/60 text-slate-500 dark:text-slate-400'
                      : 'bg-white/80 dark:bg-slate-900/80 border-slate-200/70 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <div className="flex flex-col">
                      <span className={`text-xs font-bold ${item.completed ? 'line-through text-slate-500 dark:text-slate-400' : 'text-slate-800 dark:text-slate-100'}`}>
                        {item.title}
                      </span>
                      <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                        Scheduled for {item.time}
                      </span>
                    </div>
                  </div>

                  {/* Completion Pill */}
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all ${
                      item.completed
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'border-2 border-slate-300 dark:border-slate-700 hover:border-emerald-500'
                    }`}
                  >
                    {item.completed && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Care & Milestones */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-base">⏰</span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Upcoming Events
                </h3>
              </div>
              <Link
                href="/reminders"
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                All Reminders
              </Link>
            </div>

            <div className="space-y-3">
              {/* Vaccine Milestone */}
              {upcomingVaccine ? (
                <div className="p-4 rounded-2xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200/80 dark:border-teal-900/60 flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-teal-500 text-white shrink-0 mt-0.5 shadow-sm">
                    <Syringe className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                        {upcomingVaccine.vaccine_name}
                      </span>
                      <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded-full bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300">
                        Vaccine
                      </span>
                    </div>
                    <p className="text-[11px] text-teal-700 dark:text-teal-400 font-semibold mt-0.5">
                      Due: {formatDate(upcomingVaccine.next_due_date || '')}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium truncate">
                      {upcomingVaccine.clinic || 'Veterinary Clinic'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 font-medium">
                  No overdue vaccines. All core inoculations up to date!
                </div>
              )}

              {/* Appointment Milestone */}
              {upcomingAppointment ? (
                <div className="p-4 rounded-2xl bg-sky-50/70 dark:bg-sky-950/40 border border-sky-200/80 dark:border-sky-900/60 flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-sky-500 text-white shrink-0 mt-0.5 shadow-sm">
                    <Stethoscope className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                        {upcomingAppointment.reason}
                      </span>
                      <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded-full bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300">
                        Visit
                      </span>
                    </div>
                    <p className="text-[11px] text-sky-700 dark:text-sky-400 font-semibold mt-0.5">
                      {formatDate(upcomingAppointment.appointment_date)} at {upcomingAppointment.appointment_time}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium truncate">
                      {upcomingAppointment.clinic}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">No appointments scheduled</span>
                  <Link
                    href="/appointments"
                    className="text-xs font-bold text-emerald-600 hover:underline"
                  >
                    + Schedule
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions Floating Grid */}
        <div className="space-y-3 pt-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>⚡</span>
            <span>Quick Actions</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              {
                label: 'Health Check',
                icon: Heart,
                color: 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400',
                href: '/health'
              },
              {
                label: 'Vaccines',
                icon: Syringe,
                color: 'bg-teal-50 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400',
                href: '/vaccinations'
              },
              {
                label: 'Medications',
                icon: Pill,
                color: 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400',
                href: '/medications'
              },
              {
                label: 'Food & Diet',
                icon: Utensils,
                color: 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400',
                href: '/nutrition'
              },
              {
                label: 'Find Vet',
                icon: MapPin,
                color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400',
                href: '/vets'
              },
              {
                label: 'Emergency',
                icon: AlertTriangle,
                color: 'bg-rose-100 text-rose-700 dark:bg-rose-900/60 dark:text-rose-300 animate-pulse',
                href: '/emergency'
              },
            ].map((action, i) => {
              const Icon = action.icon;
              return (
                <Link key={i} href={action.href}>
                  <div className="p-4 rounded-2xl glass-panel hover:-translate-y-1 hover:shadow-lg transition-all duration-200 flex flex-col items-center text-center group cursor-pointer h-full justify-center">
                    <div className={`w-10 h-10 rounded-xl ${action.color} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform shadow-sm`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 transition-colors">
                      {action.label}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
