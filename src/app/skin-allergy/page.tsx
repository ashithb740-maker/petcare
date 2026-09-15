'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePetCare } from '@/context/PetCareContext';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  ShieldAlert, 
  AlertCircle, 
  Info, 
  CheckCircle2, 
  Sparkles, 
  Bot, 
  Stethoscope 
} from 'lucide-react';

const DERM_SYMPTOMS = [
  'Itching & Pruritus',
  'Skin Redness / Erythema',
  'Pustular Rash',
  'Hair Loss / Alopecia',
  'Dry & Flaking Skin',
  'Dander & Scaling',
  'Facial / Paw Swelling',
  'Acute Moist Hot Spots',
  'Excessive Paw Licking',
  'Chronic Ear Scratching',
];

const POSSIBLE_CAUSES = [
  { name: 'Flea Allergy Dermatitis (FAD)', desc: 'Even a single flea bite can trigger hypersensitive systemic histamine cascades and severe tail-base pruritus.' },
  { name: 'Food Protein Sensitivity', desc: 'Adverse food reactions most commonly triggered by chicken, beef, dairy, or wheat proteins, manifesting as itchy ears and paws.' },
  { name: 'Environmental / Atopic Allergies', desc: 'Seasonal reaction to pollens, mold spores, storage mites, or Bermuda/rye grass.' },
  { name: 'Contact Dermatitis Irritation', desc: 'Topical irritation from lawn fertilizers, household carpet cleaners, or synthetic floor detergents.' },
  { name: 'Parasites (Mange / Mites)', desc: 'Demodex or Sarcoptic scabiei mites burrowing into hair follicles causing crusting and hair loss.' },
  { name: 'Secondary Bacterial Infection', desc: 'Staphylococcal pyoderma taking advantage of broken skin barriers from persistent scratching.' },
  { name: 'Fungal / Malassezia Yeast', desc: 'Yeast proliferation causing musty odor, greasy rust-colored coat, and severe ear and paw redness.' },
];

export default function SkinAllergyPage() {
  const { activePet } = usePetCare();
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['Itching & Pruritus', 'Skin Redness / Erythema']);

  const toggleSymptom = (s: string) => {
    if (selectedSymptoms.includes(s)) {
      setSelectedSymptoms(selectedSymptoms.filter((item) => item !== s));
    } else {
      setSelectedSymptoms([...selectedSymptoms, s]);
    }
  };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Header */}
        <div>
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
            Dermatology & Immunology
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Skin & Allergy Assistant
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Identify common dermatological signs, explore triggers, and learn safe barrier support.
          </p>
        </div>

        {/* Cautious Disclaimer Notice (Section 30) */}
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
            <span className="font-bold">Dermatology Safety Notice: </span>
            Never apply human hydrocortisone or steroid creams without explicit veterinary direction. Pets frequently lick topical ointments, risking gastrointestinal ulceration. A veterinarian must conduct skin scrapes or cytology to confirm underlying microbial causes.
          </div>
        </div>

        {/* Interactive Signs Observed */}
        <FloatingCard glow className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Common Signs Observed in {activePet?.name || 'Your Pet'}
          </h3>
          <div className="flex flex-wrap gap-2">
            {DERM_SYMPTOMS.map((symptom) => {
              const active = selectedSymptoms.includes(symptom);

              return (
                <button
                  key={symptom}
                  onClick={() => toggleSymptom(symptom)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 select-none ${
                    active
                      ? 'bg-teal-600 text-white shadow-md shadow-teal-600/25 scale-105'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-teal-50'
                  }`}
                >
                  <span>{active ? '✓ ' : ''}{symptom}</span>
                </button>
              );
            })}
          </div>
        </FloatingCard>

        {/* 7 Possible Root Causes (Section 30) */}
        <FloatingCard className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>🔬</span>
            <span>Possible Dermatological Triggers</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {POSSIBLE_CAUSES.map((cause, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 space-y-1.5"
              >
                <h4 className="font-bold text-teal-700 dark:text-teal-400">
                  {cause.name}
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {cause.desc}
                </p>
              </div>
            ))}
          </div>
        </FloatingCard>

        {/* 2-Column: Safe General Care vs Things to Avoid (Section 30) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Safe General Home Care */}
          <FloatingCard className="p-6 space-y-4 border-emerald-200 dark:border-emerald-900/60">
            <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Safe Supportive Care</span>
            </h3>

            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                <span><strong>Paw Wipe Protocol:</strong> Wipe paws with hypoallergenic damp cloths immediately after walks to remove grass pollens.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                <span><strong>Colloidal Oatmeal Baths:</strong> Use lukewarm water and veterinary-approved oatmeal shampoo to soothe inflamed cutaneous barriers.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                <span><strong>Omega-3 Supplements:</strong> EPA and DHA fish oils dampen inflammatory leukotriene pathways over 4–6 weeks.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                <span><strong>Protective E-Collar:</strong> Prevent the traumatic itch-scratch-infection cycle during acute flare-ups.</span>
              </li>
            </ul>
          </FloatingCard>

          {/* Things to Avoid */}
          <FloatingCard className="p-6 space-y-4 border-rose-200 dark:border-rose-900/60">
            <h3 className="text-sm font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-500" />
              <span>Things to Strictly Avoid</span>
            </h3>

            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">✕</span>
                <span><strong>Human Steroid / Hydrocortisone Creams:</strong> Ingestion by licking induces gastric ulcers and adrenal suppression.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">✕</span>
                <span><strong>Hot Water Baths:</strong> Heat stimulates mast cell degranulation, aggravating itching immediately after drying.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">✕</span>
                <span><strong>Fragrant Shampoos or Detergents:</strong> Artificial dyes and perfumes intensify allergic contact dermatitis.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">✕</span>
                <span><strong>Tea Tree or Essential Oils:</strong> Highly toxic to felines and can cause neurotoxicity in dogs when absorbed transdermally.</span>
              </li>
            </ul>
          </FloatingCard>
        </div>

        {/* When to Contact a Veterinarian Immediately */}
        <FloatingCard className="p-6 bg-rose-50/50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/60 space-y-3">
          <h3 className="text-sm font-bold text-rose-800 dark:text-rose-300 flex items-center gap-2">
            <Stethoscope className="w-4 h-4" />
            <span>When to Contact a Veterinarian Immediately</span>
          </h3>
          <p className="text-xs text-rose-700 dark:text-rose-400 leading-relaxed">
            Schedule an urgent clinical evaluation if you notice: sudden facial or throat swelling (anaphylaxis warning), weeping open bloody lesions, severe foul or yeasty odor from ear canals, intense pain when touching the skin, or visible lethargy accompanying skin lesions.
          </p>
          <div className="pt-2">
            <Link
              href="/vets"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition-all"
            >
              <span>Locate Dermatologist or Vet Clinic</span>
            </Link>
          </div>
        </FloatingCard>
      </div>
    </div>
  );
}
