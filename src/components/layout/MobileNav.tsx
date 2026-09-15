'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  PawPrint, 
  Heart, 
  Bell, 
  MapPin, 
  Menu, 
  X, 
  Bot, 
  Syringe, 
  Utensils, 
  Scissors, 
  Activity, 
  AlertCircle, 
  Stethoscope, 
  FileText, 
  BookOpen, 
  Scale, 
  CheckSquare 
} from 'lucide-react';

const primaryTabs = [
  { label: 'Home', href: '/dashboard', icon: Home },
  { label: 'Pets', href: '/pets', icon: PawPrint },
  { label: 'Health', href: '/health', icon: Heart },
  { label: 'Reminders', href: '/reminders', icon: Bell },
  { label: 'Nearby', href: '/vets', icon: MapPin },
];

const secondaryLinks = [
  { label: 'PetCare AI 🐾', href: '/ai-assistant', icon: Bot, badge: 'Smart' },
  { label: 'Daily Care', href: '/daily-care', icon: CheckSquare },
  { label: 'Vaccinations', href: '/vaccinations', icon: Syringe },
  { label: 'Medications', href: '/medications', icon: Heart },
  { label: 'Nutrition & Food', href: '/nutrition', icon: Utensils },
  { label: 'Grooming', href: '/grooming', icon: Scissors },
  { label: 'Exercise', href: '/exercise', icon: Activity },
  { label: 'Weight Tracker', href: '/weight', icon: Scale },
  { label: 'Symptom Checker', href: '/symptoms', icon: AlertCircle },
  { label: 'Vet Appointments', href: '/appointments', icon: Stethoscope },
  { label: 'Documents', href: '/documents', icon: FileText },
  { label: 'Knowledge Center', href: '/knowledge', icon: BookOpen },
];

export default function MobileNav() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Hide on landing page
  if (pathname === '/') return null;

  return (
    <>
      {/* Slide-over Drawer for extra features */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex flex-col justify-end transition-opacity">
          <div 
            className="w-full max-h-[80vh] bg-white dark:bg-slate-900 rounded-t-3xl p-6 overflow-y-auto shadow-2xl border-t border-slate-200 dark:border-slate-800 animate-slide-up"
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xl">🐾</span>
                <h3 className="font-bold text-base text-slate-800 dark:text-slate-100">
                  PetCare Features
                </h3>
              </div>
              <button 
                onClick={() => setDrawerOpen(false)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-4">
              {secondaryLinks.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`flex items-center gap-2.5 p-3 rounded-2xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="truncate">{link.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Floating Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-3 inset-x-3 z-40 max-w-md mx-auto">
        <div className="glass-panel-glow rounded-3xl p-2 px-3 flex items-center justify-around shadow-2xl border border-white/40 dark:border-slate-700/60 bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl">
          {primaryTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = pathname === tab.href;

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all duration-200 relative ${
                  isActive
                    ? 'text-emerald-600 dark:text-emerald-400 font-bold scale-105'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 font-medium'
                }`}
              >
                <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'stroke-[2.5]' : ''}`} />
                <span className="text-[10px] leading-tight">{tab.label}</span>
                {isActive && (
                  <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-emerald-500" />
                )}
              </Link>
            );
          })}

          {/* More Sheet Trigger */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl text-slate-500 hover:text-slate-700 dark:text-slate-400 font-medium transition-all"
          >
            <Menu className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] leading-tight">More</span>
          </button>
        </div>
      </nav>
    </>
  );
}
