'use client';

import React from 'react';
import Link from 'next/link';
import { usePetCare } from '@/context/PetCareContext';
import { calculateAge } from '@/lib/utils';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { Plus, Check, Trash2, ArrowRight } from 'lucide-react';

export default function PetsPage() {
  const { pets, activePetId, setActivePetId, deletePet } = usePetCare();

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              My Pets
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Manage your companions, switch active profiles, and update medical details.
            </p>
          </div>

          <Link
            href="/pets/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all hover:scale-105 active:scale-95 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Pet</span>
          </Link>
        </div>

        {/* Pets Grid */}
        {pets.length === 0 ? (
          <FloatingCard className="p-10 text-center space-y-4">
            <div className="text-4xl">🐾</div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              No Pets Added Yet
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              Create a profile for your dog, cat, rabbit, or other companion to begin tracking health records, vaccines, meals, and local clinics.
            </p>
            <Link
              href="/pets/new"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Add Your First Pet</span>
            </Link>
          </FloatingCard>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pets.map((pet) => {
            const isActive = pet.id === activePetId;
            const age = calculateAge(pet.date_of_birth);

            return (
              <FloatingCard
                key={pet.id}
                glow={isActive}
                className={`relative overflow-hidden flex flex-col justify-between transition-all ${
                  isActive ? 'ring-2 ring-emerald-500/60' : ''
                }`}
              >
                {/* Active Badge */}
                {isActive && (
                  <div className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold tracking-wide uppercase shadow-sm flex items-center gap-1">
                    <Check className="w-3 h-3 stroke-[3]" />
                    <span>Active</span>
                  </div>
                )}

                <div>
                  {/* Pet Photo Container with Organic Gradient Blob */}
                  <div className="relative w-full h-44 rounded-2xl overflow-hidden mb-4 bg-gradient-to-tr from-emerald-100 to-sky-100 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center">
                    {pet.photo_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={pet.photo_url}
                        alt={pet.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <span className="text-6xl select-none">🐾</span>
                    )}

                    <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-xl bg-black/50 backdrop-blur-md text-white text-xs font-bold">
                      {pet.species}
                    </div>
                  </div>

                  {/* Info Header */}
                  <div className="space-y-1 mb-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-black text-slate-900 dark:text-white">
                        {pet.name}
                      </h3>
                      <span className="text-xs text-slate-400 font-semibold">
                        {pet.gender}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      {pet.breed}
                    </p>
                  </div>

                  {/* Quick Specs */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] mb-4">
                    <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300">
                      <span className="text-slate-400 block text-[10px]">Age</span>
                      <span className="font-bold">{age.text}</span>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300">
                      <span className="text-slate-400 block text-[10px]">Weight</span>
                      <span className="font-bold">{pet.weight} kg</span>
                    </div>
                  </div>

                  {pet.allergies && (
                    <div className="text-[11px] text-amber-700 dark:text-amber-400 p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 mb-4 truncate">
                      ⚠️ Allergy: {pet.allergies}
                    </div>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  {!isActive ? (
                    <button
                      onClick={() => setActivePetId(pet.id)}
                      className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold transition-all"
                    >
                      Make Active
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      Currently Selected
                    </span>
                  )}

                  <div className="flex items-center gap-1">
                    <Link
                      href={`/pets/${pet.id}`}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
                    >
                      <span>Profile</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    {pets.length > 1 && (
                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete ${pet.name}'s profile?`)) {
                            deletePet(pet.id);
                          }
                        }}
                        title="Delete Pet"
                        className="p-2 rounded-xl hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </FloatingCard>
            );
          })}
        </div>
        )}
      </div>
    </div>
  );
}
