'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Heart, 
  Syringe, 
  Utensils, 
  Scissors, 
  Calendar, 
  MapPin, 
  Sparkles, 
  ShieldCheck, 
  Activity, 
  Bot, 
  CheckCircle2, 
  ArrowRight, 
  Star 
} from 'lucide-react';
import FloatingCard from '@/components/ui/FloatingCard';
import CareScoreCircle from '@/components/ui/CareScoreCircle';
import Footer from '@/components/layout/Footer';

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 pb-16 flex flex-col items-center text-center">
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-bold mb-6 animate-pulse-soft">
          <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
          <span>Next-Gen Pet Wellness & Management Platform</span>
        </div>

        {/* Heading & Subtitle */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-white max-w-4xl leading-[1.1] mb-6">
          Everything your pet needs, <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500 bg-clip-text text-transparent">
            in one place.
          </span>
        </h1>

        <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed mb-8">
          Track health, nutrition, vaccinations, appointments and everyday care — all from one simple, beautiful app designed for devoted pet parents.
        </p>

        {/* Hero CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-16 w-full sm:w-auto">
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-lg shadow-emerald-600/30 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group"
          >
            <span>Get Started Free</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl glass-panel hover:bg-white/80 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-base transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          >
            <span>Explore PetCare Demo</span>
          </Link>
        </div>

        {/* Hero Visual: Center Pet surrounded by Floating Feature Cards */}
        <div className="relative w-full max-w-3xl flex items-center justify-center py-8">
          {/* Main Pet Center Image with Organic Blob Backing */}
          <div className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-white/90 dark:border-slate-800 shadow-2xl shadow-emerald-500/15 bg-slate-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&auto=format&fit=crop&q=80"
              alt="Happy Dog Bruno"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-4 inset-x-4 flex justify-center">
              <div className="px-4 py-1.5 rounded-2xl bg-black/60 backdrop-blur-md border border-white/20 shadow-lg text-center text-white">
                <p className="text-base sm:text-lg font-black tracking-wide">🐶 Bruno</p>
                <p className="text-xs text-white/90 font-medium">Golden Retriever • 2 yrs</p>
              </div>
            </div>
          </div>

          {/* Floating Card 1: Health (Top Left) */}
          <FloatingCard 
            glow
            className="absolute -top-4 left-0 sm:left-4 z-20 flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl animate-float-slow shadow-xl select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-500 flex items-center justify-center text-lg">
              <Heart className="w-5 h-5 fill-rose-500" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Health Status</div>
              <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">98% Optimal</div>
            </div>
          </FloatingCard>

          {/* Floating Card 2: Vaccination (Top Right) */}
          <FloatingCard 
            glow
            className="absolute -top-2 right-0 sm:right-4 z-20 flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl animate-float-gentle shadow-xl select-none"
            style={{ animationDelay: '1s' }}
          >
            <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950/60 text-teal-600 flex items-center justify-center text-lg">
              <Syringe className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Vaccination</div>
              <div className="text-[11px] text-slate-600 dark:text-slate-300 font-semibold">Rabies & DHPP ✓</div>
            </div>
          </FloatingCard>

          {/* Floating Card 3: Nutrition (Middle Left) */}
          <FloatingCard 
            className="absolute top-1/2 -left-4 sm:left-2 -translate-y-1/2 z-20 flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl animate-float-gentle shadow-xl select-none hidden sm:flex"
            style={{ animationDelay: '2.5s' }}
          >
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center text-lg">
              <Utensils className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Nutrition</div>
              <div className="text-[11px] text-slate-600 dark:text-slate-300 font-semibold">2 / 3 Meals Logged</div>
            </div>
          </FloatingCard>

          {/* Floating Card 4: Grooming (Middle Right) */}
          <FloatingCard 
            className="absolute top-1/2 -right-4 sm:right-2 -translate-y-1/2 z-20 flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl animate-float-slow shadow-xl select-none hidden sm:flex"
            style={{ animationDelay: '1.8s' }}
          >
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center text-lg">
              <Scissors className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Grooming</div>
              <div className="text-[11px] text-slate-600 dark:text-slate-300 font-semibold">Bath in 5 days</div>
            </div>
          </FloatingCard>

          {/* Floating Card 5: Reminders (Bottom Left) */}
          <FloatingCard 
            glow
            className="absolute -bottom-4 left-2 sm:left-12 z-20 flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl animate-float-slow shadow-xl select-none"
            style={{ animationDelay: '3s' }}
          >
            <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 flex items-center justify-center text-lg">
              <Calendar className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Reminders</div>
              <div className="text-[11px] text-slate-600 dark:text-slate-300 font-semibold">8:00 PM Medicine</div>
            </div>
          </FloatingCard>

          {/* Floating Card 6: Nearby Vet (Bottom Right) */}
          <FloatingCard 
            glow
            className="absolute -bottom-4 right-2 sm:right-12 z-20 flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl animate-float-gentle shadow-xl select-none"
            style={{ animationDelay: '0.8s' }}
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center text-lg">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">Nearby Vet</div>
              <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">1.2 km away (24/7)</div>
            </div>
          </FloatingCard>
        </div>
      </section>

      {/* Interactive Care Status Feature Showcase */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="glass-panel-glow rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4 text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                <Activity className="w-3.5 h-3.5" />
                <span>Daily Care Status</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Turn pet wellness into an effortless daily habit.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Log meals, walks, medications, and hydration with one tap. Watch your pet’s daily care score update in real-time, giving you peace of mind that nothing ever slips through the cracks.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Personalized to your pet’s species & age',
                  'Separate records for unlimited pets',
                  'Smart reminders for doses & boosters',
                  'Instant veterinary medical record exports'
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="p-8 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-xl flex flex-col items-center">
                <CareScoreCircle score={85} size={160} />
                <div className="mt-4 text-center">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    Bruno’s Daily Care Score
                  </span>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                    3 of 4 routine activities completed today
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Core Modules Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
            Designed for every aspect of your pet’s life.
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            From puppyhood inoculations to senior arthritis comfort, PetCare coordinates all records and daily care seamlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {[
            {
              icon: '❤️',
              title: 'Complete Health History',
              description: 'Chronological clinical records, surgeries, vet visit diagnoses, lab reports, and medication histories in one secure vault.',
              link: '/health'
            },
            {
              icon: '💉',
              title: 'Vaccine Timeline',
              description: 'Never miss a booster. Automatic status badges (Completed, Due Soon, Overdue) and species-specific inoculation roadmaps.',
              link: '/vaccinations'
            },
            {
              icon: '🐾',
              title: 'Multi-Pet Switching',
              description: 'Manage Bruno the Golden Retriever, Luna the Persian Cat, and Coco the Rabbit with separate profiles and instant 1-tap switching.',
              link: '/pets'
            },
            {
              icon: '🤖',
              title: 'PetCare AI 🐾 Assistant',
              description: 'Context-aware pet care guidance powered by Gemini. Ask nutrition safety, symptom questions, and receive rapid educational triage.',
              link: '/ai-assistant'
            },
            {
              icon: '📍',
              title: 'Veterinary Locator',
              description: 'Find top-rated veterinary hospitals, clinics, 24/7 emergency centers, and pet pharmacies nearby with real-time distance and directions.',
              link: '/vets'
            },
            {
              icon: '🚨',
              title: 'Emergency Care Hub',
              description: 'One-tap access to 11 critical life-threatening signs, immediate first-aid protocols, and instant connection to 24/7 emergency vets.',
              link: '/emergency'
            },
          ].map((item, i) => (
            <Link key={i} href={item.link}>
              <FloatingCard className="h-full flex flex-col justify-between hover:border-emerald-500/50 group cursor-pointer">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform">
                  <span>Explore feature</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </FloatingCard>
            </Link>
          ))}
        </div>
      </section>

      {/* Species Supported Carousel */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="glass-panel rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Catering to every companion in your family
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Customized nutrition, medical schedules, and vaccine frameworks for all pet species.
            </p>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 overflow-x-auto pb-2">
            {[
              { label: 'Dogs', emoji: '🐶' },
              { label: 'Cats', emoji: '🐱' },
              { label: 'Rabbits', emoji: '🐰' },
              { label: 'Birds', emoji: '🦜' },
              { label: 'Fish', emoji: '🐠' },
              { label: 'Other', emoji: '🐾' }
            ].map((s, idx) => (
              <div key={idx} className="flex flex-col items-center px-4 py-2.5 rounded-2xl bg-white/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm text-center shrink-0">
                <span className="text-2xl mb-0.5">{s.emoji}</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-emerald-600 via-teal-600 to-sky-700 text-white shadow-2xl shadow-emerald-700/30 flex flex-col items-center">
          <span className="text-4xl mb-3">🐾</span>
          <h2 className="text-2xl sm:text-4xl font-black mb-3">
            Give your best friend the care they deserve.
          </h2>
          <p className="text-sm sm:text-base text-emerald-100 max-w-xl mb-8 leading-relaxed">
            Join thousands of loving pet parents who keep their companions healthy, happy, and thriving with PetCare.
          </p>
          <Link
            href="/dashboard"
            className="px-8 py-3.5 rounded-2xl bg-white text-emerald-700 hover:bg-emerald-50 font-extrabold text-sm shadow-lg transition-all hover:scale-105 active:scale-95"
          >
            Launch PetCare Dashboard
          </Link>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
