'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { usePetCare } from '@/context/PetCareContext';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import {
  User,
  Save,
  CheckCircle2,
  Sparkles,
  Navigation,
  Trash2,
  RotateCcw,
  Loader2,
  Database,
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ProfilePage() {
  const router = useRouter();
  const {
    profile,
    updateProfile,
    isDemoMode,
    dataMode,
    startFresh,
    restoreDemoData,
    pets,
  } = usePetCare();

  const [fullName, setFullName] = useState(profile.full_name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone || '');
  const [avatarUrl, setAvatarUrl] = useState(profile.avatar_url || '');
  const [address, setAddress] = useState(profile.address || '');
  const [emergencyContact, setEmergencyContact] = useState(profile.emergency_contact || '');
  const [language, setLanguage] = useState(profile.preferred_language || 'en');

  const [emailNotif, setEmailNotif] = useState(profile.notification_preferences?.email ?? true);
  const [pushNotif, setPushNotif] = useState(profile.notification_preferences?.push ?? true);
  const [smsNotif, setSmsNotif] = useState(profile.notification_preferences?.sms ?? false);

  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [detectingAddress, setDetectingAddress] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  useEffect(() => {
    setFullName(profile.full_name || '');
    setEmail(profile.email || '');
    setPhone(profile.phone || '');
    setAvatarUrl(profile.avatar_url || '');
    setAddress(profile.address || '');
    setEmergencyContact(profile.emergency_contact || '');
    setLanguage(profile.preferred_language || 'en');
    setEmailNotif(profile.notification_preferences?.email ?? true);
    setPushNotif(profile.notification_preferences?.push ?? true);
    setSmsNotif(profile.notification_preferences?.sms ?? false);
  }, [profile]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({
      full_name: fullName,
      email,
      phone,
      avatar_url: avatarUrl,
      address,
      emergency_contact: emergencyContact,
      preferred_language: language,
      notification_preferences: {
        email: emailNotif,
        push: pushNotif,
        sms: smsNotif,
      },
    });

    confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
    setSavedNotice('Profile and notification preferences saved successfully!');
    setTimeout(() => setSavedNotice(null), 2500);
  };

  const handleDetectAddress = () => {
    if (!('geolocation' in navigator)) {
      setGeoError('Browser geolocation is unavailable.');
      return;
    }
    setDetectingAddress(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(
            `/api/vets/nearby?onlyGeocode=1&lat=${pos.coords.latitude}&lng=${pos.coords.longitude}`
          );
          const data = await res.json();
          if (data.locationName) {
            setAddress(data.locationName);
          } else {
            setAddress(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`);
          }
        } catch {
          setGeoError('Could not look up street/city name for your coordinates.');
        } finally {
          setDetectingAddress(false);
        }
      },
      () => {
        setDetectingAddress(false);
        setGeoError('Location permission denied. You can type your city or address manually.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleClearDemo = () => {
    startFresh();
    setSavedNotice('Demo data cleared! Switched to Real User Mode. Add your first pet to begin.');
    setTimeout(() => {
      router.push('/pets/new');
    }, 800);
  };

  const handleRestoreDemo = () => {
    restoreDemoData();
    setSavedNotice('Sample demo pets (Bruno, Luna & Coco) restored.');
    setTimeout(() => setSavedNotice(null), 2500);
  };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        <div>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            Account &amp; Preferences
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            User Profile &amp; Real Data Settings
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
            Manage your guardian credentials, real home location for nearby vets, and workspace data mode.
          </p>
        </div>

        {/* Backend & Data Mode Control Card */}
        <FloatingCard className="p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs">
              <Database className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">
                  {dataMode === 'supabase'
                    ? 'Connected to Supabase PostgreSQL & Auth'
                    : dataMode === 'real'
                    ? 'Real User Mode (Persisted Locally in Browser)'
                    : 'Sample Demo Mode (Bruno, Luna & Coco)'}
                </span>
                <span className="text-[11px] text-slate-600 dark:text-slate-300">
                  {dataMode === 'supabase'
                    ? 'All pets, records, and profile details sync to your live cloud database.'
                    : dataMode === 'real'
                    ? `Currently tracking ${pets.length} custom pet${pets.length === 1 ? '' : 's'} with full local persistence.`
                    : 'Switch cleanly to Real User Mode to wipe demo profiles and enter your own pets & location.'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {dataMode !== 'supabase' && (
                <>
                  {isDemoMode ? (
                    <button
                      type="button"
                      onClick={handleClearDemo}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Clear Demo &amp; Use My Real Data</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleRestoreDemo}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs transition-all"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Load Sample Demo Data</span>
                    </button>
                  )}
                </>
              )}
              <span
                className={`font-bold text-[10px] uppercase px-2.5 py-1 rounded-full ${
                  isDemoMode
                    ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                    : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                {dataMode === 'supabase' ? 'Live Cloud' : dataMode === 'real' ? 'Real Mode' : 'Demo Preview'}
              </span>
            </div>
          </div>
        </FloatingCard>

        {savedNotice && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 flex items-center gap-2 text-emerald-700 dark:text-emerald-300 text-xs font-bold animate-fade-in">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{savedNotice}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          {/* Identity & Contact Card */}
          <FloatingCard className="p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
              Personal Information
            </h3>

            <div className="flex flex-col sm:flex-row items-center gap-4 pb-2">
              <div className="w-20 h-20 rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800 border-2 border-white dark:border-slate-700 shadow-md flex items-center justify-center shrink-0">
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarUrl}
                    alt={fullName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-8 h-8 text-slate-400" />
                )}
              </div>
              <div className="flex-1 w-full text-xs">
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Avatar Image URL
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="+1 (555) 382-9014"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Preferred Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish (Español)</option>
                  <option value="fr">French (Français)</option>
                  <option value="de">German (Deutsch)</option>
                </select>
              </div>
            </div>

            <div className="text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block font-bold text-slate-700 dark:text-slate-300">
                  Home City / Address (Used for Nearby Vets)
                </label>
                <button
                  type="button"
                  onClick={handleDetectAddress}
                  disabled={detectingAddress}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline disabled:opacity-50"
                >
                  {detectingAddress ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Navigation className="w-3 h-3" />
                  )}
                  <span>{detectingAddress ? 'Detecting...' : 'Detect My GPS City'}</span>
                </button>
              </div>
              <input
                type="text"
                placeholder="e.g. Bengaluru, India or Austin, TX"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              {geoError && (
                <p className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">{geoError}</p>
              )}
            </div>
          </FloatingCard>

          {/* Emergency Contact Card */}
          <FloatingCard className="p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
              Emergency Contact
            </h3>

            <div className="text-xs">
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Primary Emergency Contact &amp; Phone
              </label>
              <input
                type="text"
                placeholder="e.g. Dr. Patel (+91 98765-43210) or Partner"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </FloatingCard>

          {/* Notification Preferences */}
          <FloatingCard className="p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
              Notification Preferences
            </h3>

            <div className="space-y-3 text-xs">
              <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer select-none">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block">
                    Email Notifications
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Receive booster reminders and health summary reports via email
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={emailNotif}
                  onChange={(e) => setEmailNotif(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer select-none">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block">
                    Push Notifications
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Timely alerts for today’s scheduled medication doses and feeding times
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={pushNotif}
                  onChange={(e) => setPushNotif(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer select-none">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block">
                    SMS Emergency Alerts
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Urgent notices regarding recalled pet foods and veterinary appointments
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={smsNotif}
                  onChange={(e) => setSmsNotif(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                />
              </label>
            </div>
          </FloatingCard>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
