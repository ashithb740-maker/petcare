'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ShieldCheck, MapPin, PhoneCall } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full mt-16 border-t border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-950/40 backdrop-blur-md transition-colors pb-24 lg:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Mission */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🐾</span>
              <span className="text-xl font-black tracking-tight text-slate-800 dark:text-slate-100">
                PetCare<span className="text-emerald-500">.</span>
              </span>
            </div>
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Everything your pet needs, in one place.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-md">
              A comprehensive pet care management platform combining preventative health records, nutrition schedules, vaccination timelines, AI triage assistance, and veterinary discovery.
            </p>

            {/* Emergency Hotline Strip */}
            <div className="inline-flex items-center gap-2 p-2.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 text-xs font-bold">
              <PhoneCall className="w-4 h-4 text-rose-500" />
              <span>Pet Emergency? Call ASPCA Poison Control: +1 (888) 426-4435</span>
            </div>
          </div>

          {/* Quick Features */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Pet Health & Care
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <li><Link href="/dashboard" className="hover:text-emerald-600">Daily Dashboard</Link></li>
              <li><Link href="/health" className="hover:text-emerald-600">Medical Records</Link></li>
              <li><Link href="/vaccinations" className="hover:text-emerald-600">Vaccine Tracker</Link></li>
              <li><Link href="/medications" className="hover:text-emerald-600">Medications & Doses</Link></li>
              <li><Link href="/nutrition" className="hover:text-emerald-600">Nutrition & Diet</Link></li>
              <li><Link href="/symptoms" className="hover:text-emerald-600">Symptom Checker</Link></li>
            </ul>
          </div>

          {/* Platform & Emergency */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Support & Discovery
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <li><Link href="/vets" className="hover:text-emerald-600">Veterinary Clinic Locator</Link></li>
              <li><Link href="/ai-assistant" className="hover:text-emerald-600">PetCare AI 🐾 Assistant</Link></li>
              <li><Link href="/emergency" className="hover:text-rose-600 text-rose-500 font-semibold">🚨 Emergency Hub</Link></li>
              <li><Link href="/knowledge" className="hover:text-emerald-600">Knowledge Center</Link></li>
              <li><Link href="/documents" className="hover:text-emerald-600">Document Storage</Link></li>
            </ul>
          </div>
        </div>

        {/* Veterinary Medical Disclaimer & Copyright */}
        <div className="mt-10 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-[11px] text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            <span className="font-bold text-slate-700 dark:text-slate-300">Veterinary Disclaimer:</span> PetCare is an educational and organizational tool. Care scores, symptom evaluations, and AI recommendations are not intended as veterinary medical diagnoses. Always confirm health decisions with a qualified, licensed veterinarian.
          </p>
          <div className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
            © {new Date().getFullYear()} PetCare. Built with love for pets everywhere.
          </div>
        </div>
      </div>
    </footer>
  );
}
