'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePetCare } from '@/context/PetCareContext';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  AlertTriangle, 
  Info, 
  Check, 
  Sparkles, 
  Bot, 
  ArrowRight, 
  RefreshCw 
} from 'lucide-react';

interface SymptomBubble {
  id: string;
  name: string;
  emoji: string;
  urgency: 'low' | 'moderate' | 'high';
  causes: string[];
}

const SYMPTOMS: SymptomBubble[] = [
  { id: 'itching', name: 'Itching / Scratching', emoji: '🩹', urgency: 'low', causes: ['Flea allergy dermatitis', 'Atopic environmental allergy', 'Dry skin / shedding', 'Food protein sensitivity'] },
  { id: 'redness', name: 'Redness / Hot Spots', emoji: '🔴', urgency: 'moderate', causes: ['Bacterial pyoderma', 'Contact irritation', 'Yeast overgrowth', 'Insect bites'] },
  { id: 'vomiting', name: 'Vomiting', emoji: '🤢', urgency: 'high', causes: ['Dietary indiscretion / spoiled food', 'Gastrointestinal obstruction', 'Viral or bacterial gastritis', 'Toxic ingestion'] },
  { id: 'lethargy', name: 'Lethargy / Weakness', emoji: '😴', urgency: 'moderate', causes: ['Systemic infection / fever', 'Dehydration', 'Pain or joint discomfort', 'Anemia'] },
  { id: 'appetite', name: 'Loss of Appetite', emoji: '🍖', urgency: 'moderate', causes: ['Nausea or stomach upset', 'Dental disease or tooth pain', 'Stress / routine change', 'Kidney or liver strain'] },
  { id: 'diarrhea', name: 'Diarrhea', emoji: '💧', urgency: 'moderate', causes: ['Sudden food change', 'Intestinal parasites (Giardia, worms)', 'Stress colitis', 'Bacterial imbalance'] },
  { id: 'limping', name: 'Limping / Lameness', emoji: '🐾', urgency: 'moderate', causes: ['Muscle strain or sprain', 'Torn cruciate ligament (CCL)', 'Pawn pad thorn or cut', 'Osteoarthritis flare-up'] },
  { id: 'eye_discharge', name: 'Eye Discharge', emoji: '👁️', urgency: 'low', causes: ['Conjunctivitis', 'Corneal scratch or ulcer', 'Dust / foreign particle', 'Blocked nasolacrimal tear duct'] },
  { id: 'ear_problems', name: 'Ear Problems / Head Shaking', emoji: '👂', urgency: 'moderate', causes: ['Otitis externa (yeast or bacteria)', 'Ear mites', 'Trapped foxtail or water after bath'] },
  { id: 'sneezing', name: 'Sneezing / Coughing', emoji: '🤧', urgency: 'low', causes: ['Upper respiratory infection', 'Kennel cough complex', 'Allergens or aerosol irritants', 'Nasal foreign body'] },
];

export default function SymptomsPage() {
  const { activePet } = usePetCare();
  const [selectedIds, setSelectedIds] = useState<string[]>(['itching', 'redness']);

  const toggleSymptom = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const selectedSymptoms = SYMPTOMS.filter((s) => selectedIds.includes(s.id));

  // Determine aggregate urgency
  const hasHighUrgency = selectedSymptoms.some((s) => s.urgency === 'high');
  const hasModerateUrgency = selectedSymptoms.some((s) => s.urgency === 'moderate');
  const aggregateUrgency = hasHighUrgency ? 'High' : hasModerateUrgency ? 'Moderate' : 'Low';

  // Aggregate possible causes
  const allPossibleCauses = Array.from(new Set(selectedSymptoms.flatMap((s) => s.causes)));

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Header */}
        <div>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            Interactive Triage Guide
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Pet Symptom Checker
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Observe signs, review associated considerations, and understand when to consult your veterinarian.
          </p>
        </div>

        {/* Cautious Veterinary Disclaimer Notice (Section 29) */}
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
            <span className="font-bold">Informational Guidance Only: </span>
            This tool does not provide medical diagnoses. &ldquo;Possible causes include...&rdquo; and &ldquo;This may be associated with...&rdquo; are educational considerations. <span className="font-extrabold underline">A licensed veterinarian must confirm the cause and prescribe treatment.</span>
          </div>
        </div>

        {/* Section: What are you noticing? (Section 29) */}
        <FloatingCard glow className="p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                What are you noticing with {activePet?.name || 'your pet'}?
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                Tap on any symptoms currently visible ({selectedIds.length} selected)
              </p>
            </div>

            {selectedIds.length > 0 && (
              <button
                onClick={() => setSelectedIds([])}
                className="text-xs font-bold text-slate-400 hover:text-rose-500 flex items-center gap-1 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Floating Symptom Bubbles */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            {SYMPTOMS.map((symptom) => {
              const isSelected = selectedIds.includes(symptom.id);

              return (
                <button
                  key={symptom.id}
                  onClick={() => toggleSymptom(symptom.id)}
                  className={`px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-300 flex items-center gap-2 select-none ${
                    isSelected
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 scale-105 ring-2 ring-emerald-400'
                      : 'bg-white/80 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700'
                  }`}
                >
                  <span className="text-lg">{symptom.emoji}</span>
                  <span>{symptom.name}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3] ml-1" />}
                </button>
              );
            })}
          </div>
        </FloatingCard>

        {/* Triage Evaluation & Possible Causes Results */}
        {selectedSymptoms.length > 0 ? (
          <div className="space-y-6 animate-fade-in">
            {/* Urgency Assessment Strip */}
            <div className={`p-5 rounded-3xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              aggregateUrgency === 'High'
                ? 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 text-rose-900 dark:text-rose-200'
                : aggregateUrgency === 'Moderate'
                ? 'bg-amber-50/80 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200'
                : 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60 text-emerald-900 dark:text-emerald-200'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-900 shadow-sm flex items-center justify-center text-xl shrink-0">
                  {aggregateUrgency === 'High' ? '🚨' : aggregateUrgency === 'Moderate' ? '⚠️' : 'ℹ️'}
                </div>
                <div>
                  <h3 className="text-sm font-bold">
                    Suggested Urgency Level: {aggregateUrgency} Attention
                  </h3>
                  <p className="text-xs opacity-90 leading-relaxed">
                    {aggregateUrgency === 'High'
                      ? 'Severe symptoms observed. We recommend contacting an emergency veterinary facility promptly.'
                      : aggregateUrgency === 'Moderate'
                      ? 'Symptoms warrant monitoring. If persisting beyond 24–48 hours, schedule a vet visit.'
                      : 'Mild signs. Keep comfortable and monitor for any sudden worsening.'}
                  </p>
                </div>
              </div>

              {aggregateUrgency === 'High' && (
                <Link
                  href="/emergency"
                  className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md shrink-0 text-center"
                >
                  Emergency Clinic Locator
                </Link>
              )}
            </div>

            {/* Possible Causes Section */}
            <FloatingCard className="p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>🔍</span>
                <span>Possible Associated Causes</span>
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Possible causes include the following conditions. A qualified veterinarian should confirm the cause:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {allPossibleCauses.map((cause, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/50 flex items-start gap-2.5 text-xs font-medium text-slate-800 dark:text-slate-200"
                  >
                    <span className="text-emerald-500 font-bold mt-0.5">•</span>
                    <span>{cause}</span>
                  </div>
                ))}
              </div>
            </FloatingCard>

            {/* AI Assistant Handoff */}
            <FloatingCard glow className="p-6 bg-gradient-to-r from-emerald-50/70 via-teal-50/40 to-sky-50/50 dark:from-emerald-950/20 dark:to-sky-950/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-left">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-xl shadow-md">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Need personalized triage for {activePet?.name}?
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    PetCare AI can contextualize these symptoms with {activePet?.name}’s age ({activePet?.breed}) and medical history.
                  </p>
                </div>
              </div>

              <Link
                href={`/ai-assistant?prompt=${encodeURIComponent(`My pet has ${selectedSymptoms.map(s => s.name).join(', ')}. What should I observe and when should I see a vet?`)}`}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shrink-0 flex items-center gap-1.5 transition-all hover:scale-105"
              >
                <span>Consult PetCare AI 🐾</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </FloatingCard>
          </div>
        ) : (
          <FloatingCard className="p-8 text-center text-slate-600 dark:text-slate-400 text-xs font-medium">
            Select one or more symptoms above to view educational considerations and triage recommendations.
          </FloatingCard>
        )}
      </div>
    </div>
  );
}
