'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import FloatingCard from '@/components/ui/FloatingCard';
import { mockVetClinics } from '@/lib/mockData';
import { usePetCare } from '@/context/PetCareContext';
import { VetClinic } from '@/lib/types';
import {
  MapPin,
  Phone,
  Navigation,
  Star,
  Search,
  Clock,
  ExternalLink,
  Globe,
  Loader2,
  AlertCircle,
  Compass,
} from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

type DataSourceType = 'demo' | 'google_places' | 'openstreetmap' | 'no_results';

export default function VetsPage() {
  const { profile, dataMode } = usePetCare();

  const [clinics, setClinics] = useState<VetClinic[]>(
    dataMode === 'demo' ? mockVetClinics : []
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [locationInput, setLocationInput] = useState('');
  const [radiusMeters, setRadiusMeters] = useState(15000);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedClinic, setSelectedClinic] = useState<VetClinic | null>(
    dataMode === 'demo' ? mockVetClinics[0] : null
  );
  const [centerCoords, setCenterCoords] = useState<{ lat: number; lng: number }>({
    lat: 44.0521,
    lng: -123.0868,
  });
  const [userGpsCoords, setUserGpsCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locationLabel, setLocationLabel] = useState<string>('');
  const [dataSource, setDataSource] = useState<DataSourceType>(
    dataMode === 'demo' ? 'demo' : 'no_results'
  );
  const [locating, setLocating] = useState(false);
  const [fetchingClinics, setFetchingClinics] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  const fetchNearbyVets = useCallback(
    async (params: { lat?: number; lng?: number; query?: string; radius?: number }) => {
      setFetchingClinics(true);
      setErrorMsg(null);

      try {
        const sp = new URLSearchParams();
        if (typeof params.lat === 'number' && typeof params.lng === 'number') {
          sp.set('lat', String(params.lat));
          sp.set('lng', String(params.lng));
        }
        if (params.query) {
          sp.set('query', params.query);
        }
        sp.set('radius', String(params.radius || radiusMeters));

        const res = await fetch(`/api/vets/nearby?${sp.toString()}`);
        const data = await res.json();

        if (!res.ok) {
          setErrorMsg(data.error || 'Could not retrieve veterinary facilities for that location.');
          setFetchingClinics(false);
          return;
        }

        if (data.center) {
          setCenterCoords(data.center);
        }
        if (data.locationName) {
          setLocationLabel(data.locationName);
        }

        const fetchedClinics: VetClinic[] = Array.isArray(data.clinics) ? data.clinics : [];
        setClinics(fetchedClinics);
        setSelectedClinic(fetchedClinics[0] || null);
        setDataSource(data.source || 'openstreetmap');
      } catch (err) {
        console.error('Failed to fetch nearby vets:', err);
        setErrorMsg('Network error while querying live clinic locations. Please try again.');
      } finally {
        setFetchingClinics(false);
      }
    },
    [radiusMeters]
  );

  const requestLocation = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setErrorMsg('Geolocation is not supported by your browser. Search by city or ZIP code below.');
      return;
    }

    setLocating(true);
    setErrorMsg(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setUserGpsCoords(coords);
        setCenterCoords(coords);
        setLocating(false);
        fetchNearbyVets({ lat: coords.lat, lng: coords.lng, radius: radiusMeters });
      },
      (error) => {
        console.warn('Geolocation denied or unavailable:', error);
        setLocating(false);
        setErrorMsg(
          'Location access was denied or unavailable. Enter your city, neighborhood, or ZIP code below to find real clinics near you.'
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [fetchNearbyVets, radiusMeters]);

  // On initial mount: auto-detect if permission already granted, or use saved real address
  useEffect(() => {
    let cancelled = false;

    const initLocation = async () => {
      if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
        try {
          const perm = await navigator.permissions.query({ name: 'geolocation' });
          if (!cancelled && perm.state === 'granted') {
            requestLocation();
            return;
          }
        } catch {
          // Permissions API not supported in all browsers
        }
      }

      if (
        !cancelled &&
        profile.address &&
        profile.address !== '742 Evergreen Terrace, Springfield, OR' &&
        profile.address.trim().length > 2
      ) {
        setLocationInput(profile.address);
        fetchNearbyVets({ query: profile.address, radius: radiusMeters });
      }
    };

    initLocation();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCitySearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!locationInput.trim()) return;
    setUserGpsCoords(null);
    fetchNearbyVets({ query: locationInput.trim(), radius: radiusMeters });
  };

  const handleRadiusChange = (newRadius: number) => {
    setRadiusMeters(newRadius);
    if (userGpsCoords) {
      fetchNearbyVets({ lat: userGpsCoords.lat, lng: userGpsCoords.lng, radius: newRadius });
    } else if (locationInput.trim()) {
      fetchNearbyVets({ query: locationInput.trim(), radius: newRadius });
    } else if (dataSource !== 'demo') {
      fetchNearbyVets({ lat: centerCoords.lat, lng: centerCoords.lng, radius: newRadius });
    }
  };

  const filteredClinics = clinics.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      categoryFilter === 'all' ||
      (categoryFilter === 'emergency' && c.isEmergency24x7) ||
      c.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Compute OpenStreetMap embed bounding box around active clinic or center
  const mapTarget = selectedClinic
    ? { lat: selectedClinic.lat, lng: selectedClinic.lng }
    : centerCoords;
  const delta = 0.035;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    mapTarget.lng - delta
  }%2C${mapTarget.lat - delta}%2C${mapTarget.lng + delta}%2C${
    mapTarget.lat + delta
  }&layer=mapnik&marker=${mapTarget.lat}%2C${mapTarget.lng}`;

  const isLive = dataSource === 'google_places' || dataSource === 'openstreetmap';

  return (
    <div className="flex-1 flex max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 gap-6">
      <Sidebar />

      <div className="flex-1 min-w-0 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                Live Geolocation Directory
              </span>
              {isLive && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold border border-emerald-500/30">
                  📍 Real Clinics Near You ({dataSource === 'google_places' ? 'Google Places' : 'OpenStreetMap Live'})
                </span>
              )}
              {dataSource === 'demo' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-extrabold border border-amber-500/30">
                  Sample Locations — Tap GPS or enter your city for live clinics
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-0.5">
              Veterinary & Clinic Locator
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              {locationLabel
                ? `Showing real-world veterinary hospitals, clinics, and pet care near ${locationLabel}.`
                : 'Discover real veterinary hospitals, 24/7 emergency clinics, and pet pharmacies near your exact GPS location or city.'}
            </p>
          </div>

          <button
            onClick={requestLocation}
            disabled={locating || fetchingClinics}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all hover:scale-105 active:scale-95 self-start sm:self-auto shrink-0"
          >
            {locating || fetchingClinics ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Navigation className="w-4 h-4" />
            )}
            <span>{locating ? 'Getting GPS...' : fetchingClinics ? 'Searching...' : 'Use My Exact Location'}</span>
          </button>
        </div>

        {/* Real Location Search Form (City / Area / Postal Code + Radius) */}
        <FloatingCard className="p-4 space-y-3">
          <form onSubmit={handleCitySearch} className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Compass className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-500" />
              <input
                type="text"
                placeholder="Enter your real city, neighborhood, or postal code (e.g. Bengaluru, Austin TX, London)..."
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <select
              value={radiusMeters}
              onChange={(e) => handleRadiusChange(Number(e.target.value))}
              aria-label="Search radius"
              className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value={5000}>Within 5 km</option>
              <option value={15000}>Within 15 km</option>
              <option value={30000}>Within 30 km</option>
              <option value={50000}>Within 50 km</option>
            </select>

            <button
              type="submit"
              disabled={fetchingClinics || !locationInput.trim()}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-xs transition-all shrink-0"
            >
              Find Real Vets
            </button>
          </form>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </FloatingCard>

        {/* Filter Within Results */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Filter loaded clinics by name or street..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 text-xs font-bold">
            {[
              { id: 'all', label: 'All Places' },
              { id: 'emergency', label: '🚨 24/7 Emergency' },
              { id: 'hospital', label: 'Hospitals' },
              { id: 'clinic', label: 'Clinics' },
              { id: 'pharmacy', label: 'Pet Care / Pharmacy' },
              { id: 'grooming', label: 'Grooming' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-3 py-2 rounded-xl transition-all shrink-0 ${
                  categoryFilter === tab.id
                    ? 'bg-slate-900 dark:bg-emerald-600 text-white shadow-sm'
                    : 'bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Map Container */}
        <div className="relative w-full h-[450px] sm:h-[500px] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-xl bg-slate-100 dark:bg-slate-950">
          {apiKey ? (
            <APIProvider apiKey={apiKey}>
              <Map
                key={`${centerCoords.lat.toFixed(4)}-${centerCoords.lng.toFixed(4)}`}
                mapId="DEMO_MAP_ID"
                defaultCenter={centerCoords}
                defaultZoom={13}
                gestureHandling="greedy"
                disableDefaultUI={false}
                style={{ width: '100%', height: '100%' }}
              >
                {userGpsCoords && (
                  <AdvancedMarker position={userGpsCoords} title="Your Location">
                    <Pin background="#0284c7" glyphColor="#ffffff" borderColor="#ffffff" />
                  </AdvancedMarker>
                )}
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
            <div className="w-full h-full relative">
              <iframe
                title="Live Veterinary Clinics Map"
                src={osmEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
              />

              {/* Top Map Status Bar */}
              <div className="absolute top-3 inset-x-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
                <div className="pointer-events-auto px-3.5 py-1.5 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 shadow-md">
                  <MapPin className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    {filteredClinics.length} {isLive ? 'Real Clinics Found' : 'Facilities Shown'}
                  </span>
                </div>

                <a
                  href={`https://www.google.com/maps/search/veterinary+clinic/@${centerCoords.lat},${centerCoords.lng},13z`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* Floating Glass Clinic Card */}
          {selectedClinic && (
            <div className="absolute bottom-4 inset-x-4 sm:left-6 sm:max-w-md z-30 animate-slide-up">
              <FloatingCard glow className="p-5 shadow-2xl border border-white/60 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-black text-slate-900 dark:text-white">
                        {selectedClinic.name}
                      </h3>
                      {selectedClinic.isEmergency24x7 && (
                        <span className="px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[10px] font-extrabold uppercase tracking-wide">
                          24/7 Emergency
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      {selectedClinic.address}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    {typeof selectedClinic.rating === 'number' ? (
                      <div className="flex items-center justify-end gap-1 text-xs font-extrabold text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{selectedClinic.rating}</span>
                        {selectedClinic.reviewCount && (
                          <span className="text-[10px] text-slate-400 font-normal">
                            ({selectedClinic.reviewCount})
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                        Live Map
                      </span>
                    )}
                    <span className="block text-[11px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                      {selectedClinic.distanceKm} km away
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{selectedClinic.openStatus}</span>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                  {selectedClinic.phone ? (
                    <a
                      href={`tel:${selectedClinic.phone}`}
                      className="flex-1 py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Now</span>
                    </a>
                  ) : selectedClinic.website ? (
                    <a
                      href={selectedClinic.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>Visit Website</span>
                    </a>
                  ) : null}

                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${selectedClinic.lat},${selectedClinic.lng}`}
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

          {filteredClinics.length === 0 ? (
            <FloatingCard className="p-8 text-center space-y-3">
              <div className="text-3xl">📍</div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {fetchingClinics
                  ? 'Searching live veterinary registry...'
                  : 'No clinics found for the current filters or location'}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                Click &ldquo;Use My Exact Location&rdquo; or enter your city above, increase the search radius, or open Google Maps directly.
              </p>
              <a
                href={`https://www.google.com/maps/search/veterinary+clinic/@${centerCoords.lat},${centerCoords.lng},12z`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                <span>Search Veterinary Clinics in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </FloatingCard>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredClinics.map((clinic) => (
                <FloatingCard
                  key={clinic.id}
                  onClick={() => setSelectedClinic(clinic)}
                  className={`p-4 cursor-pointer transition-all ${
                    selectedClinic?.id === clinic.id ? 'ring-2 ring-emerald-500' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                          {clinic.name}
                        </h4>
                        {clinic.isEmergency24x7 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[9px] font-extrabold uppercase">
                            24/7
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium mt-0.5">
                        {clinic.address}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                      {clinic.distanceKm} km
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate max-w-[180px]">
                      {clinic.phone || clinic.openStatus}
                    </span>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        clinic.name + ' ' + clinic.address
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline shrink-0"
                    >
                      <span>View on Map</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </FloatingCard>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
