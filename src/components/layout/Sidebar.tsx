'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { usePetCare } from '@/context/PetCareContext';
import { calculateAge } from '@/lib/utils';
import { 
  LayoutDashboard, 
  PawPrint, 
  HeartPulse, 
  Syringe, 
  Utensils, 
  Pill, 
  Scissors, 
  Activity, 
  Scale, 
  Stethoscope, 
  CheckSquare, 
  AlertCircle, 
  ShieldAlert, 
  Bot, 
  MapPin, 
  Bell, 
  FileText, 
  BookOpen, 
  Settings 
} from 'lucide-react';

export const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My Pets', href: '/pets', icon: PawPrint },
  { label: 'Daily Care', href: '/daily-care', icon: CheckSquare },
  { label: 'Health Records', href: '/health', icon: HeartPulse },
  { label: 'Today’s Timeline', href: '/timeline', icon: Activity },
  { label: 'Vaccinations', href: '/vaccinations', icon: Syringe },
  { label: 'Medications', href: '/medications', icon: Pill },
  { label: 'Nutrition & Food', href: '/nutrition', icon: Utensils },
  { label: 'Grooming', href: '/grooming', icon: Scissors },
  { label: 'Exercise', href: '/exercise', icon: Activity },
  { label: 'Weight Tracker', href: '/weight', icon: Scale },
  { label: 'Symptom Checker', href: '/symptoms', icon: AlertCircle },
  { label: 'Skin & Allergy', href: '/skin-allergy', icon: ShieldAlert },
  { label: 'AI Assistant', href: '/ai-assistant', icon: Bot, badge: 'AI' },
  { label: 'Nearby Vets', href: '/vets', icon: MapPin },
  { label: 'Appointments', href: '/appointments', icon: Stethoscope },
  { label: 'Reminders', href: '/reminders', icon: Bell },
  { label: 'Pet Documents', href: '/documents', icon: FileText },
  { label: 'Knowledge Center', href: '/knowledge', icon: BookOpen },
  { label: 'Settings', href: '/profile', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { activePet, careScore } = usePetCare();

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 h-[calc(100vh-4rem)] sticky top-16 p-4 border-r border-slate-200/50 dark:border-slate-800/50 bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl justify-between overflow-y-auto">
      {/* Navigation Links */}
      <div className="space-y-1">
        <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Platform Menu
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-3 py-2 rounded-2xl text-xs font-semibold transition-all duration-200 group ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon
                  className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-white' : 'text-slate-500 group-hover:text-emerald-500'
                  }`}
                />
                <span>{item.label}</span>
              </div>

              {item.badge && (
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                }`}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Active Pet Card Bottom Widget */}
      {activePet && (
        <div className="mt-4 p-3.5 rounded-2xl glass-panel shadow-sm border border-slate-200/60 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-emerald-100 dark:bg-emerald-950 shrink-0 border border-white/20 shadow-sm">
              {activePet.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activePet.photo_url}
                  alt={activePet.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-lg">
                  🐾
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                  {activePet.name}
                </span>
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  {careScore}% Care
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate">
                {activePet.breed} • {calculateAge(activePet.date_of_birth).text}
              </p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
