'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { usePetCare } from '@/context/PetCareContext';
import { useTheme } from '@/context/ThemeContext';
import PetSwitcher from '@/components/ui/PetSwitcher';
import { 
  Sun, 
  Moon, 
  AlertTriangle, 
  User, 
  Sparkles, 
  LogOut, 
  LogIn 
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { user, profile, isDemoMode, dataMode, logout, loginDemoUser } = usePetCare();
  const { theme, toggleTheme } = useTheme();

  // If on landing page, show simpler navbar
  const isLanding = pathname === '/';

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/90 dark:bg-slate-900/90 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo & Brand */}
        <div className="flex items-center gap-6">
          <Link href={user ? '/dashboard' : '/'} className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-sky-500 flex items-center justify-center text-xl shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              🐾
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
                PetCare
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 -mt-0.5 hidden sm:inline">
                Everything your pet needs
              </span>
            </div>
          </Link>

          {/* If authenticated & not on landing, show Pet Switcher */}
          {!isLanding && (
            <div className="hidden md:block">
              <PetSwitcher />
            </div>
          )}
        </div>

        {/* Right Action Icons & Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Data Mode Badge */}
          {isDemoMode ? (
            <Link
              href="/profile"
              title="Viewing sample demo pets. Click to switch to your own real pet data."
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 text-xs font-bold hover:bg-amber-500/25 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Demo Mode</span>
            </Link>
          ) : (
            <Link
              href="/profile"
              title={dataMode === 'supabase' ? 'Synced with Supabase PostgreSQL' : 'Saved locally for your real pets'}
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 text-xs font-bold hover:bg-emerald-500/25 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{dataMode === 'supabase' ? 'Live Cloud' : 'My Pet Data'}</span>
            </Link>
          )}

          {/* Emergency Fast Action */}
          <Link
            href="/emergency"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/30 text-xs font-bold transition-all hover:scale-105 shadow-sm"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
            <span>Emergency</span>
          </Link>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* User Profile / Auth */}
          {user ? (
            <div className="flex items-center gap-2">
              <Link
                href="/profile"
                className="flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="w-7 h-7 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-700 border border-white/40">
                  {profile.avatar_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={profile.avatar_url}
                      alt={profile.full_name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-full h-full p-1 text-slate-500" />
                  )}
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 hidden sm:inline max-w-[100px] truncate">
                  {profile.full_name}
                </span>
              </Link>

              <button
                onClick={logout}
                title="Log Out"
                className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-all"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Log In</span>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile pet switcher row if authenticated and not on landing */}
      {!isLanding && (
        <div className="md:hidden px-4 pb-2 pt-1 border-t border-slate-100 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40">
          <PetSwitcher />
        </div>
      )}
    </header>
  );
}
