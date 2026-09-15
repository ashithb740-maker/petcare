'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { mockVetClinics } from '@/lib/mockData';
import { VetClinic } from '@/lib/types';
import { 
  MapPin, 
  Phone, 
  Navigation, 
  Star, 
  Search, 
  Filter, 
  Clock, 
  Building2, 
  ExternalLink, 
  AlertTriangle 
} from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

export default function VetsPage() {
  const [clinics, setClinics] = useState<VetClinic[]>(mockVetClinics);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedClinic, setSelectedClinic] = useState<VetClinic | null>(mockVetClinics[0]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  // Attempt browser geolocation on user intent
  const requestLocation = () => {
    if ('geolocation' in navigator) {
      setLocating(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setLocating(false);
        },
        (error) => {
          console.warn('Geolocation denied or unavailable:', error);
          setLocating(false);
        }
      );
    }
  };

  const filteredClinics = clinics.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || 
      (categoryFilter === 'emergency' && c.isEmergency24x7) ||
      c.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const centerCoords = userLocation || { lat: 44.0521, lng: -123.0868 };

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Geolocation Directory
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Veterinary & Clinic Locator
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Locate 24/7 animal emergency hospitals, primary clinics, and pet pharmacies nearby.
            </p>
          </div>

          <button
            onClick={requestLocation}
            disabled={locating}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all hover:scale-105 active:scale-95 self-start sm:self-auto"
          >
            <Navigation className="w-4 h-4" />
            <span>{locating ? 'Locating...' : 'Use My Exact Location'}</span>
          </button>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search veterinary clinic, hospital name, or street..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 text-xs font-bold">
            {[
              { id: 'all', label: 'All Places' },
              { id: 'emergency', label: '🚨 24/7 Emergency' },
              { id: 'hospital', label: 'Hospitals' },
              { id: 'clinic', label: 'Clinics' },
              { id: 'pharmacy', label: 'Pharmacies' },
              { id: 'grooming', label: 'Grooming' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-3 py-2 rounded-xl transition-all shrink-0 ${
                  categoryFilter === tab.id
                    ? 'bg-slate-900 dark:bg-emerald-600 text-white shadow-sm'
                    : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Map Container Interface (Section 33) */}
        <div className="relative w-full h-[450px] sm:h-[500px] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-xl bg-slate-100 dark:bg-slate-950">
          {apiKey ? (
            <APIProvider apiKey={apiKey}>
              <Map
                mapId="DEMO_MAP_ID"
                defaultCenter={centerCoords}
                defaultZoom={13}
                gestureHandling="greedy"
                disableDefaultUI={false}
                style={{ width: '100%', height: '100%' }}
              >
                {filteredClinics.map((clinic) => (
                  <AdvancedMarker
                    key={clinic.id}
                    position={{ lat: clinic.lat, lng: clinic.lng }}
                    onClick={() => setSelectedClinic(clinic)}
                  >
                    <Pin
                      background={clinic.isEmergency24x7 ? '#e11d48' : '#059669'}
                      glyphColor="#ffffff"
                      borderColor="#ffffff"
                    />
                  </AdvancedMarker>
                ))}
              </Map>
            </APIProvider>
          ) : (
            /* Interactive Visual Fallback Map with Realistic Topography & Markers */
            <div className="w-full h-full relative bg-gradient-to-br from-emerald-950/20 via-slate-900/30 to-sky-950/20 dark:bg-slate-950 flex flex-col justify-between p-6">
              {/* Decorative Map Grid & Streets */}
              <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:20px_20px]" />

              <div className="relative z-10 flex items-center justify-between">
                <div className="px-3.5 py-1.5 rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/60 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-500" />
                  <span>Showing {filteredClinics.length} Verified Centers</span>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=veterinary+clinic+emergency+near+me`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Pins placed across visual canvas */}
              <div className="relative z-10 flex-1 flex items-center justify-around px-4">
                {filteredClinics.slice(0, 4).map((clinic, idx) => (
                  <button
                    key={clinic.id}
                    onClick={() => setSelectedClinic(clinic)}
                    className={`flex flex-col items-center group transition-all duration-300 ${
                      selectedClinic?.id === clinic.id ? 'scale-125 z-20' : 'hover:scale-110'
                    }`}
                  >
                    <div className={`p-2.5 rounded-2xl shadow-xl flex items-center justify-center text-white ${
                      clinic.isEmergency24x7 ? 'bg-rose-600 animate-bounce' : 'bg-emerald-600'
                    }`}>
                      {clinic.isEmergency24x7 ? '🚨' : '🩺'}
                    </div>
                    <span className="mt-1 px-2 py-0.5 rounded-lg bg-white/90 dark:bg-slate-900/90 text-[10px] font-bold text-slate-800 dark:text-white shadow-sm max-w-[100px] truncate">
                      {clinic.name.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Floating Glass Clinic Card (Section 33) */}
          {selectedClinic && (
            <div className="absolute bottom-4 inset-x-4 sm:left-6 sm:max-w-md z-30 animate-slide-up">
              <FloatingCard glow className="p-5 shadow-2xl border border-white/60 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-black text-slate-900 dark:text-white">
                        {selectedClinic.name}
                      </h3>
                      {selectedClinic.isEmergency24x7 && (
                        <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-extrabold uppercase tracking-wide">
                          24/7 Emergency
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {selectedClinic.address}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1 text-xs font-extrabold text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{selectedClinic.rating}</span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        ({selectedClinic.reviewCount})
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      {selectedClinic.distanceKm} km away
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{selectedClinic.openStatus}</span>
                </div>

                {/* Direct Action Buttons */}
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                  <a
                    href={`tel:${selectedClinic.phone}`}
                    className="flex-1 py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(selectedClinic.name + ' ' + selectedClinic.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all border border-emerald-500/20"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Directions</span>
                  </a>
                </div>
              </FloatingCard>
            </div>
          )}
        </div>

        {/* Directory List of Clinics */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Available Clinics & Facilities ({filteredClinics.length})
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredClinics.map((clinic) => (
              <FloatingCard
                key={clinic.id}
                onClick={() => setSelectedClinic(clinic)}
                className={`p-4 cursor-pointer transition-all ${
                  selectedClinic?.id === clinic.id ? 'ring-2 ring-emerald-500' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                      {clinic.name}
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium mt-0.5">
                      {clinic.address}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {clinic.distanceKm} km
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    {clinic.phone}
                  </span>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.name + ' ' + clinic.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 hover:underline"
                  >
                    <span>View on Map</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </FloatingCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
