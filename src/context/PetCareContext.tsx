'use client';

import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  Pet,
  Profile,
  HealthRecord,
  Vaccination,
  Medication,
  FeedingSchedule,
  GroomingRecord,
  ExerciseRecord,
  WeightRecord,
  Appointment,
  Reminder,
  EmergencyContact,
  TodayCareItem,
} from '@/lib/types';
import {
  mockPets,
  mockProfile,
  mockHealthRecords,
  mockVaccinations,
  mockMedications,
  mockFeedingSchedules,
  mockGroomingRecords,
  mockExerciseRecords,
  mockWeightRecords,
  mockAppointments,
  mockReminders,
  mockEmergencyContacts,
} from '@/lib/mockData';
import { createClient } from '@/lib/supabase/client';

export type DataMode = 'demo' | 'real' | 'supabase';

const STORAGE_KEYS = {
  dataMode: 'petcare_data_mode',
  user: 'petcare_user',
  profile: 'petcare_profile',
  pets: 'petcare_pets',
  activePet: 'petcare_active_pet',
  careStates: 'petcare_care_states',
  healthRecords: 'petcare_health_records',
  vaccinations: 'petcare_vaccinations',
  medications: 'petcare_medications',
  feedingSchedules: 'petcare_feeding_schedules',
  groomingRecords: 'petcare_grooming_records',
  exerciseRecords: 'petcare_exercise_records',
  weightRecords: 'petcare_weight_records',
  appointments: 'petcare_appointments',
  reminders: 'petcare_reminders',
  emergencyContacts: 'petcare_emergency_contacts',
};

const DEFAULT_DEMO_CARE_STATES: Record<string, TodayCareItem[]> = {
  'pet-bruno-1': [
    { id: 'c-1', type: 'breakfast', title: 'Breakfast (1.5 cups Kibble)', time: '08:00 AM', completed: true, icon: '🍖' },
    { id: 'c-2', type: 'walk', title: 'Morning Walk (35 min)', time: '09:00 AM', completed: true, icon: '🚶' },
    { id: 'c-3', type: 'water', title: 'Fresh Water Bowl Refresh', time: '02:00 PM', completed: true, icon: '💧' },
    { id: 'c-4', type: 'medicine', title: 'Omega-3 Supplement', time: '08:00 PM', completed: false, icon: '💊' },
  ],
  'pet-luna-2': [
    { id: 'c-11', type: 'breakfast', title: 'Salmon Pate Breakfast', time: '07:30 AM', completed: true, icon: '🍖' },
    { id: 'c-12', type: 'water', title: 'Fountain Filter Inspection', time: '11:00 AM', completed: true, icon: '💧' },
    { id: 'c-13', type: 'grooming', title: 'Tear Duct Wipe & Face Comb', time: '01:00 PM', completed: true, icon: '✂️' },
    { id: 'c-14', type: 'medicine', title: 'Hairball Relief Paste', time: '07:00 PM', completed: false, icon: '💊' },
  ],
  'pet-coco-3': [
    { id: 'c-21', type: 'breakfast', title: 'Timothy Hay & Greens', time: '08:30 AM', completed: true, icon: '🥕' },
    { id: 'c-22', type: 'walk', title: 'Free Roam Hop (1 hour)', time: '10:00 AM', completed: true, icon: '🐾' },
    { id: 'c-23', type: 'water', title: 'Water Crock Refill', time: '02:00 PM', completed: false, icon: '💧' },
    { id: 'c-24', type: 'medicine', title: 'Digestive Probiotic Gel', time: '08:00 PM', completed: false, icon: '💊' },
  ],
};

function createEmptyRealProfile(overrides?: Partial<Profile>): Profile {
  return {
    id: overrides?.id || `usr-real-${Date.now()}`,
    full_name: overrides?.full_name || 'Pet Parent',
    email: overrides?.email || '',
    phone: overrides?.phone || '',
    avatar_url: overrides?.avatar_url || '',
    address: overrides?.address || '',
    emergency_contact: overrides?.emergency_contact || '',
    preferred_language: overrides?.preferred_language || 'en',
    notification_preferences: overrides?.notification_preferences || {
      email: true,
      push: true,
      sms: false,
    },
    created_at: new Date().toISOString(),
  };
}

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn(`Failed to save ${key} to localStorage:`, e);
  }
}

interface PetCareContextType {
  isDemoMode: boolean;
  isSupabaseConnected: boolean;
  dataMode: DataMode;
  user: { id: string; email: string } | null;
  profile: Profile;
  updateProfile: (updated: Partial<Profile>) => Promise<void>;

  // Pets
  pets: Pet[];
  activePetId: string;
  activePet: Pet | undefined;
  setActivePetId: (id: string) => void;
  addPet: (pet: Omit<Pet, 'id' | 'user_id' | 'created_at'>) => Promise<Pet>;
  updatePet: (id: string, updates: Partial<Pet>) => Promise<void>;
  deletePet: (id: string) => Promise<void>;

  // Daily Care & Care Status
  todayCareItems: TodayCareItem[];
  toggleCareItem: (id: string) => void;
  careScore: number;

  // Records for active pet
  healthRecords: HealthRecord[];
  addHealthRecord: (rec: Omit<HealthRecord, 'id' | 'user_id' | 'created_at'>) => Promise<void>;

  vaccinations: Vaccination[];
  addVaccination: (vac: Omit<Vaccination, 'id' | 'user_id' | 'created_at'>) => Promise<void>;

  medications: Medication[];
  addMedication: (med: Omit<Medication, 'id' | 'user_id' | 'created_at'>) => Promise<void>;
  updateMedicationStatus: (id: string, status: Medication['status']) => Promise<void>;

  feedingSchedules: FeedingSchedule[];
  addFeedingSchedule: (feed: Omit<FeedingSchedule, 'id' | 'user_id' | 'created_at'>) => Promise<void>;

  groomingRecords: GroomingRecord[];
  addGroomingRecord: (rec: Omit<GroomingRecord, 'id' | 'user_id' | 'created_at'>) => Promise<void>;

  exerciseRecords: ExerciseRecord[];
  addExerciseRecord: (rec: Omit<ExerciseRecord, 'id' | 'user_id' | 'created_at'>) => Promise<void>;

  weightRecords: WeightRecord[];
  addWeightRecord: (rec: Omit<WeightRecord, 'id' | 'user_id' | 'created_at'>) => Promise<void>;

  appointments: Appointment[];
  addAppointment: (apt: Omit<Appointment, 'id' | 'user_id' | 'created_at'>) => Promise<void>;

  reminders: Reminder[];
  toggleReminder: (id: string) => void;
  addReminder: (rem: Omit<Reminder, 'id' | 'user_id' | 'created_at'>) => Promise<void>;

  emergencyContacts: EmergencyContact[];
  addEmergencyContact: (contact: Omit<EmergencyContact, 'id' | 'user_id' | 'created_at'>) => Promise<void>;

  startFresh: (customProfile?: Partial<Profile>) => void;
  restoreDemoData: () => void;
  loginDemoUser: () => void;
  logout: () => Promise<void>;
}

const PetCareContext = createContext<PetCareContextType | undefined>(undefined);

export function PetCareProvider({ children }: { children: React.ReactNode }) {
  const supabase = useMemo(() => createClient(), []);
  const isSupabaseConnected = Boolean(supabase);

  const [dataMode, setDataMode] = useState<DataMode>('demo');
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [profile, setProfile] = useState<Profile>(mockProfile);
  const [pets, setPets] = useState<Pet[]>(mockPets);
  const [activePetId, setActivePetIdState] = useState<string>('pet-bruno-1');

  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>(mockHealthRecords);
  const [vaccinations, setVaccinations] = useState<Vaccination[]>(mockVaccinations);
  const [medications, setMedications] = useState<Medication[]>(mockMedications);
  const [feedingSchedules, setFeedingSchedules] = useState<FeedingSchedule[]>(mockFeedingSchedules);
  const [groomingRecords, setGroomingRecords] = useState<GroomingRecord[]>(mockGroomingRecords);
  const [exerciseRecords, setExerciseRecords] = useState<ExerciseRecord[]>(mockExerciseRecords);
  const [weightRecords, setWeightRecords] = useState<WeightRecord[]>(mockWeightRecords);
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [reminders, setReminders] = useState<Reminder[]>(mockReminders);
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>(mockEmergencyContacts);
  const [careStates, setCareStates] = useState<Record<string, TodayCareItem[]>>(DEFAULT_DEMO_CARE_STATES);

  const loadLocalRecords = useCallback((mode: 'demo' | 'real') => {
    const empty = mode === 'real';
    const storedProfile = readJson<Profile>(STORAGE_KEYS.profile);
    const storedPets = readJson<Pet[]>(STORAGE_KEYS.pets);
    const storedCare = readJson<Record<string, TodayCareItem[]>>(STORAGE_KEYS.careStates);
    const storedHealth = readJson<HealthRecord[]>(STORAGE_KEYS.healthRecords);
    const storedVacc = readJson<Vaccination[]>(STORAGE_KEYS.vaccinations);
    const storedMeds = readJson<Medication[]>(STORAGE_KEYS.medications);
    const storedFeed = readJson<FeedingSchedule[]>(STORAGE_KEYS.feedingSchedules);
    const storedGroom = readJson<GroomingRecord[]>(STORAGE_KEYS.groomingRecords);
    const storedExer = readJson<ExerciseRecord[]>(STORAGE_KEYS.exerciseRecords);
    const storedWeight = readJson<WeightRecord[]>(STORAGE_KEYS.weightRecords);
    const storedAppts = readJson<Appointment[]>(STORAGE_KEYS.appointments);
    const storedRems = readJson<Reminder[]>(STORAGE_KEYS.reminders);
    const storedEm = readJson<EmergencyContact[]>(STORAGE_KEYS.emergencyContacts);
    const savedActivePet = localStorage.getItem(STORAGE_KEYS.activePet);

    const nextProfile = storedProfile || (empty ? createEmptyRealProfile() : mockProfile);
    const nextPets = storedPets ?? (empty ? [] : mockPets);

    setProfile(nextProfile);
    setPets(nextPets);
    setCareStates(storedCare ?? (empty ? {} : DEFAULT_DEMO_CARE_STATES));
    setHealthRecords(storedHealth ?? (empty ? [] : mockHealthRecords));
    setVaccinations(storedVacc ?? (empty ? [] : mockVaccinations));
    setMedications(storedMeds ?? (empty ? [] : mockMedications));
    setFeedingSchedules(storedFeed ?? (empty ? [] : mockFeedingSchedules));
    setGroomingRecords(storedGroom ?? (empty ? [] : mockGroomingRecords));
    setExerciseRecords(storedExer ?? (empty ? [] : mockExerciseRecords));
    setWeightRecords(storedWeight ?? (empty ? [] : mockWeightRecords));
    setAppointments(storedAppts ?? (empty ? [] : mockAppointments));
    setReminders(storedRems ?? (empty ? [] : mockReminders));
    setEmergencyContacts(storedEm ?? (empty ? [] : mockEmergencyContacts));

    if (savedActivePet && nextPets.some((p) => p.id === savedActivePet)) {
      setActivePetIdState(savedActivePet);
    } else if (nextPets.length > 0) {
      setActivePetIdState(nextPets[0].id);
    } else {
      setActivePetIdState('');
    }
  }, []);

  const loadSupabaseData = useCallback(
    async (authUser: { id: string; email?: string; user_metadata?: any }) => {
      if (!supabase) return;
      setDataMode('supabase');
      setUser({ id: authUser.id, email: authUser.email || '' });

      try {
        const [
          profileRes,
          petsRes,
          healthRes,
          vaccRes,
          medsRes,
          feedRes,
          groomRes,
          exerRes,
          weightRes,
          apptRes,
          remRes,
          emRes,
        ] = await Promise.all([
          supabase.from('profiles').select('*').eq('id', authUser.id).maybeSingle(),
          supabase.from('pets').select('*').eq('user_id', authUser.id).order('created_at', { ascending: false }),
          supabase.from('health_records').select('*').eq('user_id', authUser.id).order('record_date', { ascending: false }),
          supabase.from('vaccinations').select('*').eq('user_id', authUser.id).order('administered_date', { ascending: false }),
          supabase.from('medications').select('*').eq('user_id', authUser.id).order('created_at', { ascending: false }),
          supabase.from('feeding_schedules').select('*').eq('user_id', authUser.id).order('time', { ascending: true }),
          supabase.from('grooming_records').select('*').eq('user_id', authUser.id).order('date', { ascending: false }),
          supabase.from('exercise_records').select('*').eq('user_id', authUser.id).order('date', { ascending: false }),
          supabase.from('weight_records').select('*').eq('user_id', authUser.id).order('recorded_at', { ascending: true }),
          supabase.from('appointments').select('*').eq('user_id', authUser.id).order('appointment_date', { ascending: true }),
          supabase.from('reminders').select('*').eq('user_id', authUser.id).order('reminder_time', { ascending: true }),
          supabase.from('emergency_contacts').select('*').eq('user_id', authUser.id).order('created_at', { ascending: true }),
        ]);

        if (profileRes.data) {
          setProfile(profileRes.data as Profile);
        } else {
          const initialProfile = createEmptyRealProfile({
            id: authUser.id,
            email: authUser.email || '',
            full_name: authUser.user_metadata?.full_name || 'Pet Parent',
          });
          setProfile(initialProfile);
          await supabase.from('profiles').upsert({
            id: authUser.id,
            email: initialProfile.email,
            full_name: initialProfile.full_name,
          });
        }

        const loadedPets = (petsRes.data as Pet[]) || [];
        setPets(loadedPets);
        const savedActive = localStorage.getItem(STORAGE_KEYS.activePet);
        if (savedActive && loadedPets.some((p) => p.id === savedActive)) {
          setActivePetIdState(savedActive);
        } else {
          setActivePetIdState(loadedPets[0]?.id || '');
        }

        setHealthRecords((healthRes.data as HealthRecord[]) || []);
        setVaccinations((vaccRes.data as Vaccination[]) || []);
        setMedications((medsRes.data as Medication[]) || []);
        setFeedingSchedules((feedRes.data as FeedingSchedule[]) || []);
        setGroomingRecords((groomRes.data as GroomingRecord[]) || []);
        setExerciseRecords((exerRes.data as ExerciseRecord[]) || []);
        setWeightRecords((weightRes.data as WeightRecord[]) || []);
        setAppointments((apptRes.data as Appointment[]) || []);
        setReminders((remRes.data as Reminder[]) || []);
        setEmergencyContacts((emRes.data as EmergencyContact[]) || []);

        const storedCare = readJson<Record<string, TodayCareItem[]>>(STORAGE_KEYS.careStates);
        setCareStates(storedCare || {});
      } catch (err) {
        console.error('Error loading user data from Supabase:', err);
      }
    },
    [supabase]
  );

  useEffect(() => {
    let subscription: { unsubscribe: () => void } | null = null;

    const bootstrap = async () => {
      if (supabase) {
        const { data } = await supabase.auth.getUser();
        if (data?.user) {
          await loadSupabaseData(data.user);
          const listener = supabase.auth.onAuthStateChange((_event, session) => {
            if (session?.user) {
              loadSupabaseData(session.user);
            } else {
              const savedMode = (localStorage.getItem(STORAGE_KEYS.dataMode) as DataMode) || 'real';
              const mode = savedMode === 'demo' ? 'demo' : 'real';
              setDataMode(mode);
              setUser(null);
              loadLocalRecords(mode);
            }
          });
          subscription = listener.data.subscription;
          return;
        }
      }

      const savedModeRaw = localStorage.getItem(STORAGE_KEYS.dataMode);
      const mode: 'demo' | 'real' = savedModeRaw === 'real' ? 'real' : 'demo';
      setDataMode(mode);

      const savedUser = readJson<{ id: string; email: string }>(STORAGE_KEYS.user);
      if (savedUser) {
        setUser(savedUser);
      } else if (mode === 'demo') {
        setUser({ id: mockProfile.id, email: mockProfile.email });
      } else {
        const storedProf = readJson<Profile>(STORAGE_KEYS.profile);
        setUser({
          id: storedProf?.id || 'usr-real-local',
          email: storedProf?.email || '',
        });
      }

      loadLocalRecords(mode);
    };

    bootstrap();

    return () => {
      subscription?.unsubscribe();
    };
  }, [supabase, loadLocalRecords, loadSupabaseData]);

  const setActivePetId = (id: string) => {
    setActivePetIdState(id);
    localStorage.setItem(STORAGE_KEYS.activePet, id);
  };

  const activePet = useMemo(() => {
    return pets.find((p) => p.id === activePetId) || pets[0];
  }, [pets, activePetId]);

  const todayCareItems = useMemo(() => {
    const currentId = activePet?.id || activePetId;
    if (!currentId) return [];
    return (
      careStates[currentId] || [
        { id: `gen-1-${currentId}`, type: 'breakfast', title: 'Morning Meal', time: '08:00 AM', completed: false, icon: '🍖' },
        { id: `gen-2-${currentId}`, type: 'water', title: 'Fresh Water', time: '12:00 PM', completed: false, icon: '💧' },
        { id: `gen-3-${currentId}`, type: 'walk', title: 'Activity & Play', time: '05:00 PM', completed: false, icon: '🐾' },
        { id: `gen-4-${currentId}`, type: 'dinner', title: 'Evening Meal', time: '07:30 PM', completed: false, icon: '🥣' },
      ]
    );
  }, [careStates, activePet, activePetId]);

  const careScore = useMemo(() => {
    if (!todayCareItems || todayCareItems.length === 0) return 100;
    const completedCount = todayCareItems.filter((item) => item.completed).length;
    return Math.round((completedCount / todayCareItems.length) * 100);
  }, [todayCareItems]);

  const toggleCareItem = (id: string) => {
    const currentPetId = activePet?.id || activePetId;
    if (!currentPetId) return;
    const currentItems = todayCareItems.map((item) => {
      if (item.id === id) {
        const nextState = !item.completed;
        if (nextState) {
          confetti({
            particleCount: 40,
            spread: 60,
            origin: { y: 0.8 },
            colors: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'],
          });
        }
        return { ...item, completed: nextState };
      }
      return item;
    });

    const updatedMap = {
      ...careStates,
      [currentPetId]: currentItems,
    };
    setCareStates(updatedMap);
    writeJson(STORAGE_KEYS.careStates, updatedMap);
  };

  const startFresh = (customProfile?: Partial<Profile>) => {
    const realProf = createEmptyRealProfile(customProfile);
    const localUser = { id: realProf.id, email: realProf.email };

    setDataMode('real');
    setUser(localUser);
    setProfile(realProf);
    setPets([]);
    setActivePetIdState('');
    setCareStates({});
    setHealthRecords([]);
    setVaccinations([]);
    setMedications([]);
    setFeedingSchedules([]);
    setGroomingRecords([]);
    setExerciseRecords([]);
    setWeightRecords([]);
    setAppointments([]);
    setReminders([]);
    setEmergencyContacts([]);

    localStorage.setItem(STORAGE_KEYS.dataMode, 'real');
    localStorage.setItem(STORAGE_KEYS.activePet, '');
    writeJson(STORAGE_KEYS.user, localUser);
    writeJson(STORAGE_KEYS.profile, realProf);
    writeJson(STORAGE_KEYS.pets, []);
    writeJson(STORAGE_KEYS.careStates, {});
    writeJson(STORAGE_KEYS.healthRecords, []);
    writeJson(STORAGE_KEYS.vaccinations, []);
    writeJson(STORAGE_KEYS.medications, []);
    writeJson(STORAGE_KEYS.feedingSchedules, []);
    writeJson(STORAGE_KEYS.groomingRecords, []);
    writeJson(STORAGE_KEYS.exerciseRecords, []);
    writeJson(STORAGE_KEYS.weightRecords, []);
    writeJson(STORAGE_KEYS.appointments, []);
    writeJson(STORAGE_KEYS.reminders, []);
    writeJson(STORAGE_KEYS.emergencyContacts, []);
  };

  const restoreDemoData = () => {
    const demoUser = { id: mockProfile.id, email: mockProfile.email };
    setDataMode('demo');
    setUser(demoUser);
    setProfile(mockProfile);
    setPets(mockPets);
    setActivePetIdState('pet-bruno-1');
    setCareStates(DEFAULT_DEMO_CARE_STATES);
    setHealthRecords(mockHealthRecords);
    setVaccinations(mockVaccinations);
    setMedications(mockMedications);
    setFeedingSchedules(mockFeedingSchedules);
    setGroomingRecords(mockGroomingRecords);
    setExerciseRecords(mockExerciseRecords);
    setWeightRecords(mockWeightRecords);
    setAppointments(mockAppointments);
    setReminders(mockReminders);
    setEmergencyContacts(mockEmergencyContacts);

    localStorage.setItem(STORAGE_KEYS.dataMode, 'demo');
    localStorage.setItem(STORAGE_KEYS.activePet, 'pet-bruno-1');
    writeJson(STORAGE_KEYS.user, demoUser);
    writeJson(STORAGE_KEYS.profile, mockProfile);
    writeJson(STORAGE_KEYS.pets, mockPets);
    writeJson(STORAGE_KEYS.careStates, DEFAULT_DEMO_CARE_STATES);
    writeJson(STORAGE_KEYS.healthRecords, mockHealthRecords);
    writeJson(STORAGE_KEYS.vaccinations, mockVaccinations);
    writeJson(STORAGE_KEYS.medications, mockMedications);
    writeJson(STORAGE_KEYS.feedingSchedules, mockFeedingSchedules);
    writeJson(STORAGE_KEYS.groomingRecords, mockGroomingRecords);
    writeJson(STORAGE_KEYS.exerciseRecords, mockExerciseRecords);
    writeJson(STORAGE_KEYS.weightRecords, mockWeightRecords);
    writeJson(STORAGE_KEYS.appointments, mockAppointments);
    writeJson(STORAGE_KEYS.reminders, mockReminders);
    writeJson(STORAGE_KEYS.emergencyContacts, mockEmergencyContacts);
  };

  const addPet = async (petData: Omit<Pet, 'id' | 'user_id' | 'created_at'>): Promise<Pet> => {
    if (supabase && user && dataMode === 'supabase') {
      const { data, error } = await supabase
        .from('pets')
        .insert({ ...petData, user_id: user.id })
        .select()
        .single();
      if (!error && data) {
        const created = data as Pet;
        const updated = [created, ...pets];
        setPets(updated);
        setActivePetId(created.id);
        return created;
      }
    }

    const newPet: Pet = {
      ...petData,
      id: `pet-${Date.now()}`,
      user_id: user?.id || profile.id,
      created_at: new Date().toISOString(),
    };
    const updated = [newPet, ...pets];
    setPets(updated);
    writeJson(STORAGE_KEYS.pets, updated);
    setActivePetId(newPet.id);

    const nextCareStates: Record<string, TodayCareItem[]> = {
      ...careStates,
      [newPet.id]: [
        { id: `c-${Date.now()}-1`, type: 'breakfast', title: 'Breakfast Meal', time: '08:00 AM', completed: false, icon: '🍖' },
        { id: `c-${Date.now()}-2`, type: 'water', title: 'Fresh Water', time: '12:00 PM', completed: false, icon: '💧' },
        { id: `c-${Date.now()}-3`, type: 'walk', title: 'Daily Exercise', time: '04:00 PM', completed: false, icon: '🐾' },
        { id: `c-${Date.now()}-4`, type: 'dinner', title: 'Dinner Meal', time: '07:30 PM', completed: false, icon: '🥣' },
      ],
    };
    setCareStates(nextCareStates);
    writeJson(STORAGE_KEYS.careStates, nextCareStates);

    return newPet;
  };

  const updatePet = async (id: string, updates: Partial<Pet>) => {
    if (supabase && user && dataMode === 'supabase') {
      await supabase.from('pets').update(updates).eq('id', id).eq('user_id', user.id);
    }
    const updated = pets.map((p) => (p.id === id ? { ...p, ...updates } : p));
    setPets(updated);
    if (dataMode !== 'supabase') {
      writeJson(STORAGE_KEYS.pets, updated);
    }
  };

  const deletePet = async (id: string) => {
    if (supabase && user && dataMode === 'supabase') {
      await supabase.from('pets').delete().eq('id', id).eq('user_id', user.id);
    }
    const updated = pets.filter((p) => p.id !== id);
    setPets(updated);
    if (dataMode !== 'supabase') {
      writeJson(STORAGE_KEYS.pets, updated);
    }
    if (activePetId === id) {
      setActivePetId(updated[0]?.id || '');
    }
  };

  const updateProfile = async (updated: Partial<Profile>) => {
    const next = { ...profile, ...updated };
    setProfile(next);
    if (supabase && user && dataMode === 'supabase') {
      await supabase.from('profiles').upsert({
        id: user.id,
        full_name: next.full_name,
        email: next.email,
        phone: next.phone,
        avatar_url: next.avatar_url,
        address: next.address,
        emergency_contact: next.emergency_contact,
        preferred_language: next.preferred_language,
        notification_preferences: next.notification_preferences,
      });
    } else {
      writeJson(STORAGE_KEYS.profile, next);
      if (updated.email !== undefined) {
        const nextUser = { id: user?.id || next.id, email: next.email };
        setUser(nextUser);
        writeJson(STORAGE_KEYS.user, nextUser);
      }
    }
  };

  const activeHealthRecords = useMemo(
    () => healthRecords.filter((r) => r.pet_id === activePet?.id),
    [healthRecords, activePet]
  );
  const activeVaccinations = useMemo(
    () => vaccinations.filter((v) => v.pet_id === activePet?.id),
    [vaccinations, activePet]
  );
  const activeMedications = useMemo(
    () => medications.filter((m) => m.pet_id === activePet?.id),
    [medications, activePet]
  );
  const activeFeedingSchedules = useMemo(
    () => feedingSchedules.filter((f) => f.pet_id === activePet?.id),
    [feedingSchedules, activePet]
  );
  const activeGroomingRecords = useMemo(
    () => groomingRecords.filter((g) => g.pet_id === activePet?.id),
    [groomingRecords, activePet]
  );
  const activeExerciseRecords = useMemo(
    () => exerciseRecords.filter((e) => e.pet_id === activePet?.id),
    [exerciseRecords, activePet]
  );
  const activeWeightRecords = useMemo(
    () => weightRecords.filter((w) => w.pet_id === activePet?.id),
    [weightRecords, activePet]
  );
  const activeAppointments = useMemo(
    () => appointments.filter((a) => a.pet_id === activePet?.id),
    [appointments, activePet]
  );

  const addHealthRecord = async (rec: Omit<HealthRecord, 'id' | 'user_id' | 'created_at'>) => {
    if (supabase && user && dataMode === 'supabase') {
      const { data } = await supabase
        .from('health_records')
        .insert({ ...rec, user_id: user.id })
        .select()
        .single();
      if (data) {
        setHealthRecords((prev) => [data as HealthRecord, ...prev]);
        return;
      }
    }
    const newRec: HealthRecord = {
      ...rec,
      id: `rec-${Date.now()}`,
      user_id: user?.id || profile.id,
      created_at: new Date().toISOString(),
    };
    const next = [newRec, ...healthRecords];
    setHealthRecords(next);
    writeJson(STORAGE_KEYS.healthRecords, next);
  };

  const addVaccination = async (vac: Omit<Vaccination, 'id' | 'user_id' | 'created_at'>) => {
    if (supabase && user && dataMode === 'supabase') {
      const { data } = await supabase
        .from('vaccinations')
        .insert({ ...vac, user_id: user.id })
        .select()
        .single();
      if (data) {
        setVaccinations((prev) => [data as Vaccination, ...prev]);
        return;
      }
    }
    const newVac: Vaccination = {
      ...vac,
      id: `vac-${Date.now()}`,
      user_id: user?.id || profile.id,
      created_at: new Date().toISOString(),
    };
    const next = [newVac, ...vaccinations];
    setVaccinations(next);
    writeJson(STORAGE_KEYS.vaccinations, next);
  };

  const addMedication = async (med: Omit<Medication, 'id' | 'user_id' | 'created_at'>) => {
    if (supabase && user && dataMode === 'supabase') {
      const { data } = await supabase
        .from('medications')
        .insert({ ...med, user_id: user.id })
        .select()
        .single();
      if (data) {
        setMedications((prev) => [data as Medication, ...prev]);
        return;
      }
    }
    const newMed: Medication = {
      ...med,
      id: `med-${Date.now()}`,
      user_id: user?.id || profile.id,
      created_at: new Date().toISOString(),
    };
    const next = [newMed, ...medications];
    setMedications(next);
    writeJson(STORAGE_KEYS.medications, next);
  };

  const updateMedicationStatus = async (id: string, status: Medication['status']) => {
    if (supabase && user && dataMode === 'supabase') {
      await supabase.from('medications').update({ status }).eq('id', id).eq('user_id', user.id);
    }
    const next = medications.map((m) => (m.id === id ? { ...m, status } : m));
    setMedications(next);
    if (dataMode !== 'supabase') {
      writeJson(STORAGE_KEYS.medications, next);
    }
  };

  const addFeedingSchedule = async (feed: Omit<FeedingSchedule, 'id' | 'user_id' | 'created_at'>) => {
    if (supabase && user && dataMode === 'supabase') {
      const { data } = await supabase
        .from('feeding_schedules')
        .insert({ ...feed, user_id: user.id })
        .select()
        .single();
      if (data) {
        setFeedingSchedules((prev) => [...prev, data as FeedingSchedule]);
        return;
      }
    }
    const newFeed: FeedingSchedule = {
      ...feed,
      id: `feed-${Date.now()}`,
      user_id: user?.id || profile.id,
      created_at: new Date().toISOString(),
    };
    const next = [...feedingSchedules, newFeed];
    setFeedingSchedules(next);
    writeJson(STORAGE_KEYS.feedingSchedules, next);
  };

  const addGroomingRecord = async (rec: Omit<GroomingRecord, 'id' | 'user_id' | 'created_at'>) => {
    if (supabase && user && dataMode === 'supabase') {
      const { data } = await supabase
        .from('grooming_records')
        .insert({ ...rec, user_id: user.id })
        .select()
        .single();
      if (data) {
        setGroomingRecords((prev) => [data as GroomingRecord, ...prev]);
        return;
      }
    }
    const newRec: GroomingRecord = {
      ...rec,
      id: `gro-${Date.now()}`,
      user_id: user?.id || profile.id,
      created_at: new Date().toISOString(),
    };
    const next = [newRec, ...groomingRecords];
    setGroomingRecords(next);
    writeJson(STORAGE_KEYS.groomingRecords, next);
  };

  const addExerciseRecord = async (rec: Omit<ExerciseRecord, 'id' | 'user_id' | 'created_at'>) => {
    if (supabase && user && dataMode === 'supabase') {
      const { data } = await supabase
        .from('exercise_records')
        .insert({ ...rec, user_id: user.id })
        .select()
        .single();
      if (data) {
        setExerciseRecords((prev) => [data as ExerciseRecord, ...prev]);
        return;
      }
    }
    const newRec: ExerciseRecord = {
      ...rec,
      id: `exe-${Date.now()}`,
      user_id: user?.id || profile.id,
      created_at: new Date().toISOString(),
    };
    const next = [newRec, ...exerciseRecords];
    setExerciseRecords(next);
    writeJson(STORAGE_KEYS.exerciseRecords, next);
  };

  const addWeightRecord = async (rec: Omit<WeightRecord, 'id' | 'user_id' | 'created_at'>) => {
    if (supabase && user && dataMode === 'supabase') {
      const { data } = await supabase
        .from('weight_records')
        .insert({ ...rec, user_id: user.id })
        .select()
        .single();
      if (data) {
        setWeightRecords((prev) => [...prev, data as WeightRecord]);
        if (activePet) {
          await updatePet(activePet.id, { weight: rec.weight });
        }
        return;
      }
    }
    const newRec: WeightRecord = {
      ...rec,
      id: `w-${Date.now()}`,
      user_id: user?.id || profile.id,
      created_at: new Date().toISOString(),
    };
    const next = [...weightRecords, newRec];
    setWeightRecords(next);
    writeJson(STORAGE_KEYS.weightRecords, next);
    if (activePet) {
      await updatePet(activePet.id, { weight: rec.weight });
    }
  };

  const addAppointment = async (apt: Omit<Appointment, 'id' | 'user_id' | 'created_at'>) => {
    if (supabase && user && dataMode === 'supabase') {
      const { data } = await supabase
        .from('appointments')
        .insert({ ...apt, user_id: user.id })
        .select()
        .single();
      if (data) {
        setAppointments((prev) => [data as Appointment, ...prev]);
        return;
      }
    }
    const newApt: Appointment = {
      ...apt,
      id: `apt-${Date.now()}`,
      user_id: user?.id || profile.id,
      created_at: new Date().toISOString(),
    };
    const next = [newApt, ...appointments];
    setAppointments(next);
    writeJson(STORAGE_KEYS.appointments, next);
  };

  const toggleReminder = (id: string) => {
    const target = reminders.find((r) => r.id === id);
    const nextCompleted = target ? !target.completed : true;
    const next = reminders.map((r) => (r.id === id ? { ...r, completed: nextCompleted } : r));
    setReminders(next);

    if (supabase && user && dataMode === 'supabase') {
      supabase
        .from('reminders')
        .update({ completed: nextCompleted })
        .eq('id', id)
        .eq('user_id', user.id)
        .then(() => {});
    } else {
      writeJson(STORAGE_KEYS.reminders, next);
    }
  };

  const addReminder = async (rem: Omit<Reminder, 'id' | 'user_id' | 'created_at'>) => {
    if (supabase && user && dataMode === 'supabase') {
      const { data } = await supabase
        .from('reminders')
        .insert({ ...rem, user_id: user.id })
        .select()
        .single();
      if (data) {
        setReminders((prev) => [data as Reminder, ...prev]);
        return;
      }
    }
    const newRem: Reminder = {
      ...rem,
      id: `rem-${Date.now()}`,
      user_id: user?.id || profile.id,
      created_at: new Date().toISOString(),
    };
    const next = [newRem, ...reminders];
    setReminders(next);
    writeJson(STORAGE_KEYS.reminders, next);
  };

  const addEmergencyContact = async (contact: Omit<EmergencyContact, 'id' | 'user_id' | 'created_at'>) => {
    if (supabase && user && dataMode === 'supabase') {
      const { data } = await supabase
        .from('emergency_contacts')
        .insert({ ...contact, user_id: user.id })
        .select()
        .single();
      if (data) {
        setEmergencyContacts((prev) => [...prev, data as EmergencyContact]);
        return;
      }
    }
    const newContact: EmergencyContact = {
      ...contact,
      id: `em-${Date.now()}`,
      user_id: user?.id || profile.id,
      created_at: new Date().toISOString(),
    };
    const next = [...emergencyContacts, newContact];
    setEmergencyContacts(next);
    writeJson(STORAGE_KEYS.emergencyContacts, next);
  };

  const loginDemoUser = () => {
    restoreDemoData();
  };

  const logout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.user);
  };

  return (
    <PetCareContext.Provider
      value={{
        isDemoMode: dataMode === 'demo',
        isSupabaseConnected,
        dataMode,
        user,
        profile,
        updateProfile,
        pets,
        activePetId,
        activePet,
        setActivePetId,
        addPet,
        updatePet,
        deletePet,
        todayCareItems,
        toggleCareItem,
        careScore,
        healthRecords: activeHealthRecords,
        addHealthRecord,
        vaccinations: activeVaccinations,
        addVaccination,
        medications: activeMedications,
        addMedication,
        updateMedicationStatus,
        feedingSchedules: activeFeedingSchedules,
        addFeedingSchedule,
        groomingRecords: activeGroomingRecords,
        addGroomingRecord,
        exerciseRecords: activeExerciseRecords,
        addExerciseRecord,
        weightRecords: activeWeightRecords,
        addWeightRecord,
        appointments: activeAppointments,
        addAppointment,
        reminders,
        toggleReminder,
        addReminder,
        emergencyContacts,
        addEmergencyContact,
        startFresh,
        restoreDemoData,
        loginDemoUser,
        logout,
      }}
    >
      {children}
    </PetCareContext.Provider>
  );
}

export function usePetCare() {
  const context = useContext(PetCareContext);
  if (!context) {
    throw new Error('usePetCare must be used within a PetCareProvider');
  }
  return context;
}
