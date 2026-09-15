'use client';

import React from 'react';
import Link from 'next/link';
import { usePetCare } from '@/context/PetCareContext';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { calculateAge } from '@/lib/utils';

export default function PetSwitcher() {
  const { pets, activePetId, setActivePetId, activePet } = usePetCare();

  if (!pets || pets.length === 0) return null;

  const currentIndex = pets.findIndex((p) => p.id === activePetId);

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + pets.length) % pets.length;
    setActivePetId(pets[prevIndex].id);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % pets.length;
    setActivePetId(pets[nextIndex].id);
  };

  const getSpeciesEmoji = (species: string) => {
    switch (species) {
      case 'Dog': return '🐶';
      case 'Cat': return '🐱';
      case 'Rabbit': return '🐰';
      case 'Bird': return '🦜';
      case 'Fish': return '🐠';
      default: return '🐾';
    }
  };

  return (
    <div className="flex items-center gap-2 p-1.5 rounded-2xl glass-panel shadow-sm">
      {/* Arrow Left */}
      {pets.length > 1 && (
        <button
          onClick={handlePrev}
          aria-label="Previous Pet"
          className="p-1.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      )}

      {/* Pet Chips Carousel */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        {pets.map((pet) => {
          const isActive = pet.id === activePetId;
          const age = calculateAge(pet.date_of_birth);

          return (
            <button
              key={pet.id}
              onClick={() => setActivePetId(pet.id)}
              className={`flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-left transition-all duration-300 select-none shrink-0 ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25 scale-[1.02]'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {/* Pet Photo or Emoji */}
              <div className="relative w-8 h-8 rounded-lg overflow-hidden bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center shrink-0 border border-white/20">
                {pet.photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={pet.photo_url}
                    alt={pet.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-base">{getSpeciesEmoji(pet.species)}</span>
                )}
              </div>

              {/* Pet Name & Breed */}
              <div className="flex flex-col pr-1">
                <div className="flex items-center gap-1.5 leading-tight">
                  <span className="text-xs font-bold">{pet.name}</span>
                  <span className="text-[11px] opacity-80">{getSpeciesEmoji(pet.species)}</span>
                </div>
                <span className={`text-[10px] leading-tight truncate max-w-[90px] ${isActive ? 'text-emerald-100' : 'text-slate-600 dark:text-slate-400 font-medium'}`}>
                  {pet.breed}
                </span>
              </div>
            </button>
          );
        })}

        {/* Add Pet Button */}
        <Link
          href="/pets/new"
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-dashed border-slate-400 dark:border-slate-700 hover:border-emerald-500 text-slate-700 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400 text-xs font-semibold shrink-0 transition-colors"
          title="Add New Pet"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Add</span>
        </Link>
      </div>

      {/* Arrow Right */}
      {pets.length > 1 && (
        <button
          onClick={handleNext}
          aria-label="Next Pet"
          className="p-1.5 rounded-xl hover:bg-slate-200/50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
