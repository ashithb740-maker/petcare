import { NextRequest, NextResponse } from 'next/server';
import { VetClinic } from '@/lib/types';

function getDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

async function reverseGeocode(lat: number, lng: number): Promise<string | null> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`,
      {
        headers: { 'User-Agent': 'PetCare-Platform/1.0' },
        signal: AbortSignal.timeout(5000),
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const addr = data.address || {};
    const locality =
      addr.suburb ||
      addr.neighbourhood ||
      addr.city ||
      addr.town ||
      addr.village ||
      addr.county;
    const region = addr.state || addr.country;
    if (locality && region) return `${locality}, ${region}`;
    return data.display_name || null;
  } catch {
    return null;
  }
}

async function forwardGeocode(
  query: string
): Promise<{ lat: number; lng: number; locationName: string } | null> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(query)}&limit=1`,
      {
        headers: { 'User-Agent': 'PetCare-Platform/1.0' },
        signal: AbortSignal.timeout(6000),
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
        locationName: data[0].display_name,
      };
    }
    return null;
  } catch {
    return null;
  }
}

async function queryNominatimPois(
  lat: number,
  lng: number,
  radiusMeters: number
): Promise<VetClinic[]> {
  // Convert radius in meters to approximate lat/lng degrees
  const latDelta = Math.max(radiusMeters / 111320, 0.04);
  const cosLat = Math.max(Math.cos((lat * Math.PI) / 180), 0.2);
  const lngDelta = Math.max(radiusMeters / (111320 * cosLat), 0.04);
  const viewbox = `${lng - lngDelta},${lat + latDelta},${lng + lngDelta},${lat - latDelta}`;

  const queries = [
    { tag: '[amenity=veterinary]', defaultCategory: 'clinic' as const },
    { tag: '[shop=pet_grooming]', defaultCategory: 'grooming' as const },
    { tag: '[shop=pet]', defaultCategory: 'pharmacy' as const },
  ];

  const seen = new Set<string>();
  const clinics: VetClinic[] = [];

  const responses = await Promise.all(
    queries.map(async ({ tag, defaultCategory }) => {
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
          tag
        )}&bounded=1&limit=30&addressdetails=1&extratags=1&viewbox=${viewbox}`;
        const res = await fetch(url, {
          headers: { 'User-Agent': 'PetCare-Platform/1.0' },
          signal: AbortSignal.timeout(6500),
        });
        if (!res.ok) return { items: [], defaultCategory };
        const items = await res.json();
        return { items: Array.isArray(items) ? items : [], defaultCategory };
      } catch {
        return { items: [], defaultCategory };
      }
    })
  );

  for (const { items, defaultCategory } of responses) {
    for (const item of items) {
      const cLat = parseFloat(item.lat);
      const cLng = parseFloat(item.lon);
      if (Number.isNaN(cLat) || Number.isNaN(cLng)) continue;

      const distanceKm = getDistanceKm(lat, lng, cLat, cLng);
      if (distanceKm > radiusMeters / 1000 + 2) continue;

      const name = (item.name || item.display_name?.split(',')[0] || '').trim();
      if (!name) continue;

      const dedupeKey = `${name.toLowerCase()}-${cLat.toFixed(4)}-${cLng.toFixed(4)}`;
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);

      const addr = item.address || {};
      const street = addr.road
        ? `${addr.house_number ? addr.house_number + ' ' : ''}${addr.road}`
        : '';
      const locality = addr.suburb || addr.neighbourhood || addr.city || addr.town || addr.village || '';
      const postcode = addr.postcode || '';
      const formattedAddr =
        [street, locality, addr.state, postcode].filter(Boolean).join(', ') ||
        item.display_name ||
        `${cLat.toFixed(4)}, ${cLng.toFixed(4)}`;

      const extra = item.extratags || {};
      const phone =
        extra.phone ||
        extra['contact:phone'] ||
        extra['phone:mobile'] ||
        extra['contact:mobile'] ||
        undefined;
      const website = extra.website || extra['contact:website'] || extra.url || undefined;
      const lowerName = name.toLowerCase();

      const isEmergency =
        extra.emergency === 'yes' ||
        extra.opening_hours === '24/7' ||
        lowerName.includes('emergency') ||
        lowerName.includes('24/7') ||
        lowerName.includes('24 hour') ||
        lowerName.includes('urgent');

      let category: VetClinic['category'] = defaultCategory;
      if (isEmergency) category = 'emergency';
      else if (
        defaultCategory === 'clinic' &&
        (lowerName.includes('hospital') || lowerName.includes('medical center'))
      ) {
        category = 'hospital';
      }

      clinics.push({
        id: `osm-${item.osm_type || 'n'}-${item.osm_id || item.place_id}`,
        name,
        address: formattedAddr,
        phone,
        distanceKm,
        openStatus: extra.opening_hours
          ? `Hours: ${extra.opening_hours}`
          : isEmergency
          ? '24/7 Emergency Services'
          : 'Open • Verify hours with clinic',
        isEmergency24x7: isEmergency,
        category,
        lat: cLat,
        lng: cLng,
        website,
        source: 'openstreetmap',
      });
    }
  }

  return clinics.sort((a, b) => a.distanceKm - b.distanceKm);
}

async function queryOverpass(lat: number, lng: number, radiusMeters: number): Promise<VetClinic[]> {
  const overpassQuery = `
    [out:json][timeout:10];
    (
      node[amenity=veterinary](around:${radiusMeters},${lat},${lng});
      way[amenity=veterinary](around:${radiusMeters},${lat},${lng});
    );
    out center 25;
  `;

  try {
    const res = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'PetCare-Platform/1.0',
      },
      body: 'data=' + encodeURIComponent(overpassQuery),
      signal: AbortSignal.timeout(7000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data.elements)) return [];

    const mapped: VetClinic[] = [];
    for (const el of data.elements) {
      const cLat = el.lat ?? el.center?.lat;
      const cLng = el.lon ?? el.center?.lon;
      if (typeof cLat !== 'number' || typeof cLng !== 'number') continue;
      const tags = el.tags || {};
      const name = tags.name || tags['name:en'] || tags.brand;
      if (!name) continue;

      const street = tags['addr:street']
        ? `${tags['addr:housenumber'] ? tags['addr:housenumber'] + ' ' : ''}${tags['addr:street']}`
        : '';
      const city = tags['addr:suburb'] || tags['addr:city'] || '';
      const fullAddr =
        [street, city, tags['addr:postcode']].filter(Boolean).join(', ') ||
        `${cLat.toFixed(4)}, ${cLng.toFixed(4)}`;

      const lowerName = name.toLowerCase();
      const isEmergency =
        tags.emergency === 'yes' ||
        tags.opening_hours === '24/7' ||
        lowerName.includes('emergency') ||
        lowerName.includes('24/7');

      mapped.push({
        id: `overpass-${el.id}`,
        name,
        address: fullAddr,
        phone: tags.phone || tags['contact:phone'] || undefined,
        distanceKm: getDistanceKm(lat, lng, cLat, cLng),
        openStatus: tags.opening_hours
          ? `Hours: ${tags.opening_hours}`
          : isEmergency
          ? '24/7 Emergency Services'
          : 'Open • Verify hours with clinic',
        isEmergency24x7: isEmergency,
        category: isEmergency ? 'emergency' : lowerName.includes('hospital') ? 'hospital' : 'clinic',
        lat: cLat,
        lng: cLng,
        website: tags.website || tags['contact:website'] || undefined,
        source: 'openstreetmap',
      });
    }
    return mapped.sort((a, b) => a.distanceKm - b.distanceKm);
  } catch {
    return [];
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const latStr = searchParams.get('lat');
  const lngStr = searchParams.get('lng');
  const radiusStr = searchParams.get('radius');
  const queryStr = searchParams.get('query')?.trim();
  const onlyGeocode = searchParams.get('onlyGeocode') === '1';

  let lat = latStr ? parseFloat(latStr) : NaN;
  let lng = lngStr ? parseFloat(lngStr) : NaN;
  const radius = radiusStr
    ? Math.min(Math.max(parseInt(radiusStr, 10) || 15000, 1000), 50000)
    : 15000;

  let resolvedLocationName: string | null = null;

  if (queryStr && (Number.isNaN(lat) || Number.isNaN(lng))) {
    const geocoded = await forwardGeocode(queryStr);
    if (!geocoded) {
      return NextResponse.json(
        {
          source: 'not_found',
          error: `Could not locate "${queryStr}". Try entering a city name, neighborhood, or postal code.`,
          clinics: [],
        },
        { status: 404 }
      );
    }
    lat = geocoded.lat;
    lng = geocoded.lng;
    resolvedLocationName = geocoded.locationName;
  }

  if (Number.isNaN(lat) || Number.isNaN(lng)) {
    return NextResponse.json(
      {
        source: 'missing_location',
        error: 'Latitude/longitude or a location query is required.',
        clinics: [],
      },
      { status: 400 }
    );
  }

  if (!resolvedLocationName) {
    resolvedLocationName = await reverseGeocode(lat, lng);
  }

  if (onlyGeocode) {
    return NextResponse.json({
      source: 'nominatim',
      center: { lat, lng },
      locationName: resolvedLocationName,
      clinics: [],
    });
  }

  // 1. Google Places API (New) if configured
  const googleApiKey =
    process.env.GOOGLE_MAPS_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (
    googleApiKey &&
    !googleApiKey.includes('your_google_maps') &&
    googleApiKey.trim().length > 10
  ) {
    try {
      const placesRes = await fetch('https://places.googleapis.com/v1/places:searchNearby', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': googleApiKey,
          'X-Goog-FieldMask':
            'places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.userRatingCount,places.internationalPhoneNumber,places.currentOpeningHours,places.websiteUri,places.types',
        },
        body: JSON.stringify({
          includedTypes: ['veterinary_care'],
          maxResultCount: 20,
          locationRestriction: {
            circle: {
              center: { latitude: lat, longitude: lng },
              radius,
            },
          },
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (placesRes.ok) {
        const placesData = await placesRes.json();
        if (Array.isArray(placesData.places) && placesData.places.length > 0) {
          const results: VetClinic[] = placesData.places.map((place: any, index: number) => {
            const placeLat = place.location?.latitude ?? lat;
            const placeLng = place.location?.longitude ?? lng;
            const name = place.displayName?.text || 'Veterinary Clinic';
            const lowerName = name.toLowerCase();
            const isEmergency =
              lowerName.includes('emergency') ||
              lowerName.includes('24/7') ||
              lowerName.includes('urgent') ||
              Boolean(place.types?.includes('emergency_service'));

            return {
              id: place.id || `g-${index}`,
              name,
              address: place.formattedAddress || 'Address available in Google Maps',
              phone: place.internationalPhoneNumber || undefined,
              rating: typeof place.rating === 'number' ? place.rating : undefined,
              reviewCount:
                typeof place.userRatingCount === 'number' ? place.userRatingCount : undefined,
              distanceKm: getDistanceKm(lat, lng, placeLat, placeLng),
              openStatus:
                place.currentOpeningHours?.openNow === true
                  ? 'Open Now'
                  : place.currentOpeningHours?.openNow === false
                  ? 'Currently Closed'
                  : 'Hours available in Maps',
              isEmergency24x7: isEmergency,
              category: isEmergency
                ? 'emergency'
                : lowerName.includes('hospital')
                ? 'hospital'
                : 'clinic',
              lat: placeLat,
              lng: placeLng,
              website: place.websiteUri || undefined,
              source: 'google_places',
            };
          });

          return NextResponse.json({
            source: 'google_places',
            center: { lat, lng },
            locationName: resolvedLocationName,
            radiusKm: Math.round(radius / 1000),
            clinics: results.sort((a, b) => a.distanceKm - b.distanceKm),
          });
        }
      }
    } catch (gErr) {
      console.warn('Google Places API failed, falling back to OpenStreetMap:', gErr);
    }
  }

  // 2. OpenStreetMap Nominatim real POI search (fast, global, no Overpass 502 bottlenecks)
  let usedRadius = radius;
  let osmClinics = await queryNominatimPois(lat, lng, usedRadius);

  if (osmClinics.length === 0 && usedRadius < 35000) {
    usedRadius = 35000;
    osmClinics = await queryNominatimPois(lat, lng, usedRadius);
  }

  // 3. Fallback to Overpass only if Nominatim returned nothing
  if (osmClinics.length === 0) {
    osmClinics = await queryOverpass(lat, lng, usedRadius);
  }

  if (osmClinics.length > 0) {
    return NextResponse.json({
      source: 'openstreetmap',
      center: { lat, lng },
      locationName: resolvedLocationName,
      radiusKm: Math.round(usedRadius / 1000),
      clinics: osmClinics,
    });
  }

  return NextResponse.json({
    source: 'no_results',
    center: { lat, lng },
    locationName: resolvedLocationName,
    radiusKm: Math.round(usedRadius / 1000),
    clinics: [],
  });
}
