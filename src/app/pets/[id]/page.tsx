'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { usePetCare } from '@/context/PetCareContext';
import { calculateAge, formatDate } from '@/lib/utils';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  ArrowLeft, 
  Heart, 
  ShieldAlert, 
  Stethoscope, 
  FileText, 
  Phone, 
  Camera, 
  Check, 
  Edit3, 
  Activity 
} from 'lucide-react';

export default function PetProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { pets, updatePet, setActivePetId } = usePetCare();
  const petId = params.id as string;

  const pet = pets.find((p) => p.id === petId) || pets[0];
  const [editing, setEditing] = useState(false);
  const [photoUrlInput, setPhotoUrlInput] = useState(pet?.photo_url || '');

  if (!pet) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-center">
        <p className="text-sm text-slate-500">Pet profile not found.</p>
      </div>
    );
  }

  const age = calculateAge(pet.date_of_birth);

  const handleSavePhoto = () => {
    if (photoUrlInput.trim()) {
      updatePet(pet.id, { photo_url: photoUrlInput.trim() });
    }
    setEditing(false);
  };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Back Link */}
        <div className="flex items-center justify-between">
          <Link
            href="/pets"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Pets</span>
          </Link>

          <button
            onClick={() => {
              setActivePetId(pet.id);
              router.push('/dashboard');
            }}
            className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-500/20 hover:scale-105 transition-all"
          >
            Select as Active Pet
          </button>
        </div>

        {/* Unique Pet Visual Hero Header (Section 43) */}
        <div className="relative rounded-3xl p-8 sm:p-10 glass-panel-glow overflow-hidden flex flex-col items-center text-center">
          {/* Organic Gradient Blob Behind Pet */}
          <div className="absolute -top-10 -left-10 w-72 h-72 bg-gradient-to-br from-emerald-300/40 to-sky-300/30 dark:from-emerald-900/30 dark:to-sky-900/20 rounded-full blur-3xl animate-blob" />
          <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-gradient-to-tr from-purple-300/30 to-pink-200/20 dark:from-purple-900/20 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }} />

          {/* Floating Paw Accents */}
          <div className="absolute top-6 left-8 text-3xl opacity-20 select-none animate-float-gentle">🐾</div>
          <div className="absolute top-8 right-8 text-2xl opacity-20 select-none animate-float-slow">❤️</div>

          {/* Large Pet Image */}
          <div className="relative z-10 group mb-4">
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl bg-emerald-100 dark:bg-emerald-950/60">
              {pet.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={pet.photo_url}
                  alt={pet.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-5xl">
                  {pet.species === 'Dog' ? '🐶' : pet.species === 'Cat' ? '🐱' : '🐰'}
                </div>
              )}
            </div>

            <button
              onClick={() => setEditing(!editing)}
              title="Change Photo URL"
              className="absolute bottom-1 right-1 p-2 rounded-full bg-slate-900/80 hover:bg-emerald-600 text-white shadow-lg transition-all"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Photo URL editor */}
          {editing && (
            <div className="relative z-20 flex items-center gap-2 max-w-sm w-full mb-4 animate-slide-up">
              <input
                type="url"
                placeholder="Paste image URL here..."
                value={photoUrlInput}
                onChange={(e) => setPhotoUrlInput(e.target.value)}
                className="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <button
                onClick={handleSavePhoto}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs"
              >
                Save
              </button>
            </div>
          )}

          {/* Name & Title */}
          <div className="relative z-10 space-y-1">
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
              {pet.name}
            </h1>
            <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
              {pet.breed} • {pet.species}
            </p>

            <div className="pt-2 flex items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                <Heart className="w-3.5 h-3.5 fill-emerald-500" />
                <span>Healthy Care Routine</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold">
                {age.text} • {pet.weight} kg
              </span>
            </div>
          </div>
        </div>

        {/* Floating Sections: Basic & Medical Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Basic Information Section */}
          <FloatingCard className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-lg">📋</span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Basic Information
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3.5 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-slate-400 block text-[11px]">Species</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{pet.species}</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-slate-400 block text-[11px]">Breed</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{pet.breed}</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-slate-400 block text-[11px]">Gender</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{pet.gender}</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-slate-400 block text-[11px]">Date of Birth</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{formatDate(pet.date_of_birth)}</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-slate-400 block text-[11px]">Weight</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{pet.weight} kg</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-slate-400 block text-[11px]">Height</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{pet.height ? `${pet.height} cm` : 'Not recorded'}</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-slate-400 block text-[11px]">Color</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{pet.color || 'Standard'}</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-slate-400 block text-[11px]">Neutered / Spayed</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{pet.neutered ? 'Yes ✓' : 'No'}</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 text-xs">
              <span className="text-slate-400 block text-[11px]">Microchip Identification #</span>
              <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{pet.microchip_number || 'None on file'}</span>
            </div>
          </FloatingCard>

          {/* Medical Information Section */}
          <FloatingCard className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <span className="text-lg">🩺</span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Medical & Clinical Profile
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-slate-400 block text-[11px] mb-0.5">Known Allergies</span>
                <span className="font-semibold text-rose-600 dark:text-rose-400">
                  {pet.allergies || 'No known drug or environmental allergies'}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-slate-400 block text-[11px] mb-0.5">Existing Conditions</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {pet.existing_conditions || 'None recorded'}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-slate-400 block text-[11px] mb-0.5">Previous Surgeries</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {pet.previous_surgeries || 'None'}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-slate-400 block text-[11px] mb-0.5">Active Medications</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {pet.current_medications || 'None currently active'}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-900/50">
                <span className="text-emerald-800 dark:text-emerald-300 block text-[11px] font-bold mb-1">
                  Primary Veterinarian & Clinic
                </span>
                <p className="font-bold text-slate-800 dark:text-slate-100">
                  {pet.vet_name || 'Dr. Sarah Jenkins'}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {pet.vet_clinic || 'Paws & Claws Veterinary Hospital'}
                </p>
              </div>
            </div>
          </FloatingCard>
        </div>
      </div>
    </div>
  );
}
