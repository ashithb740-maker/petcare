'use client';

import React from 'react';
import Link from 'next/link';
import { usePetCare } from '@/context/PetCareContext';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { 
  AlertTriangle, 
  PhoneCall, 
  MapPin, 
  HeartCrack, 
  ShieldAlert, 
  ArrowRight, 
  Phone, 
  Activity 
} from 'lucide-react';

const EMERGENCY_SIGNS = [
  'Difficulty breathing, choking, or continuous coughing',
  'Severe bleeding or open lacerations that do not stop with pressure',
  'Loss of consciousness or unresponsiveness',
  'Active seizures or tremors lasting more than 2 minutes',
  'Suspected poisoning, toxic food ingestion, or chemical exposure',
  'Major traumatic injury, hit-by-car, or high fall',
  'Severe acute allergic reaction with facial or throat swelling',
  'Visible, intense acute pain (crying out, shaking, aggression when touched)',
  'Sudden inability to stand, walk, or paralysis of back limbs',
  'Severe abdominal swelling, distension, or unproductive retching (GDV / Bloat)',
  'Inability to urinate or straining painfully (Feline urinary blockage emergency)',
];

export default function EmergencyPage() {
  const { activePet, emergencyContacts } = usePetCare();

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* High Visibility Emergency Banner (Section 32) */}
        <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-rose-600 via-red-600 to-rose-700 text-white shadow-2xl shadow-rose-600/30 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-black uppercase tracking-wider animate-pulse">
            <AlertTriangle className="w-4 h-4" />
            <span>24/7 Critical Veterinary Triage</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            Seek Emergency Veterinary Care Immediately
          </h1>

          <p className="text-sm text-rose-100 max-w-2xl leading-relaxed">
            If {activePet?.name || 'your pet'} is showing any of the life-threatening signs below, do not wait for regular clinic hours. Minutes can save their life.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <Link
              href="/vets"
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white text-rose-700 hover:bg-rose-50 font-black text-sm shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4 text-rose-600" />
              <span>FIND EMERGENCY VET</span>
            </Link>

            <a
              href="tel:+15559117387"
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-black/30 hover:bg-black/40 text-white font-bold text-sm backdrop-blur-md transition-all flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>CALL 24/7 EMERGENCY HOSPITAL</span>
            </a>
          </div>
        </div>

        {/* 11 Critical Emergency Signs (Section 32) */}
        <FloatingCard className="p-6 sm:p-8 border-rose-300 dark:border-rose-900/60 bg-rose-50/20 dark:bg-rose-950/10 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-rose-200 dark:border-rose-900/40">
            <span className="text-xl">🚨</span>
            <h2 className="text-base font-black text-slate-900 dark:text-white">
              11 Life-Threatening Red-Flag Signs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {EMERGENCY_SIGNS.map((sign, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-rose-200 dark:border-rose-900/50 flex items-start gap-3 shadow-sm"
              >
                <span className="text-base mt-0.5 select-none">🚨</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-relaxed">
                  {sign}
                </span>
              </div>
            ))}
          </div>
        </FloatingCard>

        {/* Emergency Contacts Strip */}
        <FloatingCard className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Phone className="w-4 h-4 text-rose-500" />
            <span>Emergency Contacts & Hotlines</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {emergencyContacts.map((contact) => (
              <a
                key={contact.id}
                href={`tel:${contact.phone}`}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-rose-400 flex flex-col justify-between transition-all group"
              >
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-rose-600 dark:text-rose-400 block mb-1">
                    {contact.relationship || 'Emergency Contact'}
                  </span>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-rose-600 transition-colors">
                    {contact.name}
                  </h4>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <span>{contact.phone}</span>
                  <PhoneCall className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>
        </FloatingCard>

        {/* Vital First-Aid Protocols While En Route */}
        <FloatingCard className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-500" />
            <span>Essential First-Aid Steps (While in Transit)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-1.5">
              <span className="font-bold text-rose-600 dark:text-rose-400 block">
                1. Severe Bleeding
              </span>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px]">
                Apply continuous direct pressure using sterile gauze or a clean towel. Do NOT release pressure to check the wound. Elevate the limb if possible.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-1.5">
              <span className="font-bold text-rose-600 dark:text-rose-400 block">
                2. Choking & Airway Obstruction
              </span>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px]">
                Check mouth carefully. Only remove visible foreign objects if easily grasped. Perform gentle abdominal compressions behind the ribcage.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-1.5">
              <span className="font-bold text-rose-600 dark:text-rose-400 block">
                3. Toxic Ingestion
              </span>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px]">
                Bring product container or packaging with you. Do NOT induce vomiting with hydrogen peroxide unless specifically directed by toxicologist or vet.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 space-y-1.5">
              <span className="font-bold text-rose-600 dark:text-rose-400 block">
                4. Heatstroke Cooling
              </span>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px]">
                Move immediately to air conditioning. Apply cool (not ice-cold) water to paws and belly. Ice water causes vasoconstriction which traps lethal heat inside.
              </p>
            </div>
          </div>
        </FloatingCard>
      </div>
    </div>
  );
}
