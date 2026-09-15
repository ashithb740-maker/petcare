'use client';

import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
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
  TodayCareItem 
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
  mockEmergencyContacts 
} from '@/lib/mockData';
import { createClient } from '@/lib/supabase/client';

interface PetCareContextType {
  isDemoMode: boolean;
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

  loginDemoUser: () => void;
  logout: () => Promise<void>;
}

const PetCareContext = createContext<PetCareContextType | undefined>(undefined);

export function PetCareProvider({ children }: { children: React.ReactNode }) {
  const supabase = useMemo(() => createClient(), []);
  const isDemoMode = !supabase;

  // Global states
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [profile, setProfile] = useState<Profile>(mockProfile);
  const [pets, setPets] = useState<Pet[]>(mockPets);
  const [activePetId, setActivePetIdState] = useState<string>('pet-bruno-1');

  // Sub-records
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

  // Today's Care Items for active pet
  const [careStates, setCareStates] = useState<Record<string, TodayCareItem[]>>({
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
  });

  // Load from localStorage or Supabase on mount
  useEffect(() => {
    // Check if user is logged in
    const savedUser = localStorage.getItem('petcare_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error(e);
      }
    } else {
      // Default to logged-in demo user for seamless first load
      setUser({ id: mockProfile.id, email: mockProfile.email });
    }

    const savedActivePet = localStorage.getItem('petcare_active_pet');
    if (savedActivePet) {
      setActivePetIdState(savedActivePet);
    }

    // Load persisted pets if in localStorage
    const savedPets = localStorage.getItem('petcare_pets');
    if (savedPets) {
      try {
        setPets(JSON.parse(savedPets));
      } catch (e) {
        console.error(e);
      }
    }

    const savedCareStates = localStorage.getItem('petcare_care_states');
    if (savedCareStates) {
      try {
        setCareStates(JSON.parse(savedCareStates));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const setActivePetId = (id: string) => {
    setActivePetIdState(id);
    localStorage.setItem('petcare_active_pet', id);
  };

  const activePet = useMemo(() => {
    return pets.find((p) => p.id === activePetId) || pets[0];
  }, [pets, activePetId]);

  const todayCareItems = useMemo(() => {
    const currentId = activePet?.id || activePetId;
    return careStates[currentId] || [
      { id: 'gen-1', type: 'breakfast', title: 'Morning Meal', time: '08:00 AM', completed: false, icon: '🍖' },
      { id: 'gen-2', type: 'water', title: 'Fresh Water', time: '12:00 PM', completed: false, icon: '💧' },
      { id: 'gen-3', type: 'walk', title: 'Activity & Play', time: '05:00 PM', completed: false, icon: '🐾' },
      { id: 'gen-4', type: 'dinner', title: 'Evening Meal', time: '07:30 PM', completed: false, icon: '🥣' },
    ];
  }, [careStates, activePet, activePetId]);

  const careScore = useMemo(() => {
    if (!todayCareItems || todayCareItems.length === 0) return 100;
    const completedCount = todayCareItems.filter((item) => item.completed).length;
    return Math.round((completedCount / todayCareItems.length) * 100);
  }, [todayCareItems]);

  const toggleCareItem = (id: string) => {
    const currentPetId = activePet?.id || activePetId;
    const currentItems = todayCareItems.map((item) => {
      if (item.id === id) {
        const nextState = !item.completed;
        if (nextState) {
          // Play confetti micro-celebration
          confetti({
            particleCount: 40,
            spread: 60,
            origin: { y: 0.8 },
            colors: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b']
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
    localStorage.setItem('petcare_care_states', JSON.stringify(updatedMap));
  };

  // CRUD for pets
  const addPet = async (petData: Omit<Pet, 'id' | 'user_id' | 'created_at'>): Promise<Pet> => {
    const newPet: Pet = {
      ...petData,
      id: `pet-${Date.now()}`,
      user_id: user?.id || mockProfile.id,
      created_at: new Date().toISOString(),
    };
    const updated = [newPet, ...pets];
    setPets(updated);
    localStorage.setItem('petcare_pets', JSON.stringify(updated));
    setActivePetId(newPet.id);

    // Initialize daily care for new pet
    setCareStates((prev) => ({
      ...prev,
      [newPet.id]: [
        { id: `c-${Date.now()}-1`, type: 'breakfast', title: 'Breakfast Meal', time: '08:00 AM', completed: false, icon: '🍖' },
        { id: `c-${Date.now()}-2`, type: 'water', title: 'Fresh Water', time: '12:00 PM', completed: false, icon: '💧' },
        { id: `c-${Date.now()}-3`, type: 'walk', title: 'Daily Exercise', time: '04:00 PM', completed: false, icon: '🐾' },
        { id: `c-${Date.now()}-4`, type: 'dinner', title: 'Dinner Meal', time: '07:30 PM', completed: false, icon: '🥣' },
      ]
    }));

    return newPet;
  };

  const updatePet = async (id: string, updates: Partial<Pet>) => {
    const updated = pets.map((p) => (p.id === id ? { ...p, ...updates } : p));
    setPets(updated);
    localStorage.setItem('petcare_pets', JSON.stringify(updated));
  };

  const deletePet = async (id: string) => {
    const updated = pets.filter((p) => p.id !== id);
    setPets(updated);
    localStorage.setItem('petcare_pets', JSON.stringify(updated));
    if (activePetId === id && updated.length > 0) {
      setActivePetId(updated[0].id);
    }
  };

  const updateProfile = async (updated: Partial<Profile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  // Sub-record operations (filtered for active pet)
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
    const newRec: HealthRecord = {
      ...rec,
      id: `rec-${Date.now()}`,
      user_id: user?.id || mockProfile.id,
      created_at: new Date().toISOString()
    };
    setHealthRecords((prev) => [newRec, ...prev]);
  };

  const addVaccination = async (vac: Omit<Vaccination, 'id' | 'user_id' | 'created_at'>) => {
    const newVac: Vaccination = {
      ...vac,
      id: `vac-${Date.now()}`,
      user_id: user?.id || mockProfile.id,
      created_at: new Date().toISOString()
    };
    setVaccinations((prev) => [newVac, ...prev]);
  };

  const addMedication = async (med: Omit<Medication, 'id' | 'user_id' | 'created_at'>) => {
    const newMed: Medication = {
      ...med,
      id: `med-${Date.now()}`,
      user_id: user?.id || mockProfile.id,
      created_at: new Date().toISOString()
    };
    setMedications((prev) => [newMed, ...prev]);
  };

  const updateMedicationStatus = async (id: string, status: Medication['status']) => {
    setMedications((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
  };

  const addFeedingSchedule = async (feed: Omit<FeedingSchedule, 'id' | 'user_id' | 'created_at'>) => {
    const newFeed: FeedingSchedule = {
      ...feed,
      id: `feed-${Date.now()}`,
      user_id: user?.id || mockProfile.id,
      created_at: new Date().toISOString()
    };
    setFeedingSchedules((prev) => [...prev, newFeed]);
  };

  const addGroomingRecord = async (rec: Omit<GroomingRecord, 'id' | 'user_id' | 'created_at'>) => {
    const newRec: GroomingRecord = {
      ...rec,
      id: `gro-${Date.now()}`,
      user_id: user?.id || mockProfile.id,
      created_at: new Date().toISOString()
    };
    setGroomingRecords((prev) => [newRec, ...prev]);
  };

  const addExerciseRecord = async (rec: Omit<ExerciseRecord, 'id' | 'user_id' | 'created_at'>) => {
    const newRec: ExerciseRecord = {
      ...rec,
      id: `exe-${Date.now()}`,
      user_id: user?.id || mockProfile.id,
      created_at: new Date().toISOString()
    };
    setExerciseRecords((prev) => [newRec, ...prev]);
  };

  const addWeightRecord = async (rec: Omit<WeightRecord, 'id' | 'user_id' | 'created_at'>) => {
    const newRec: WeightRecord = {
      ...rec,
      id: `w-${Date.now()}`,
      user_id: user?.id || mockProfile.id,
      created_at: new Date().toISOString()
    };
    setWeightRecords((prev) => [...prev, newRec]);
    // Also update pet's current weight
    if (activePet) {
      updatePet(activePet.id, { weight: rec.weight });
    }
  };

  const addAppointment = async (apt: Omit<Appointment, 'id' | 'user_id' | 'created_at'>) => {
    const newApt: Appointment = {
      ...apt,
      id: `apt-${Date.now()}`,
      user_id: user?.id || mockProfile.id,
      created_at: new Date().toISOString()
    };
    setAppointments((prev) => [newApt, ...prev]);
  };

  const toggleReminder = (id: string) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, completed: !r.completed } : r))
    );
  };

  const addReminder = async (rem: Omit<Reminder, 'id' | 'user_id' | 'created_at'>) => {
    const newRem: Reminder = {
      ...rem,
      id: `rem-${Date.now()}`,
      user_id: user?.id || mockProfile.id,
      created_at: new Date().toISOString()
    };
    setReminders((prev) => [newRem, ...prev]);
  };

  const addEmergencyContact = async (contact: Omit<EmergencyContact, 'id' | 'user_id' | 'created_at'>) => {
    const newContact: EmergencyContact = {
      ...contact,
      id: `em-${Date.now()}`,
      user_id: user?.id || mockProfile.id,
      created_at: new Date().toISOString()
    };
    setEmergencyContacts((prev) => [...prev, newContact]);
  };

  const loginDemoUser = () => {
    const demo = { id: mockProfile.id, email: mockProfile.email };
    setUser(demo);
    localStorage.setItem('petcare_user', JSON.stringify(demo));
  };

  const logout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    localStorage.removeItem('petcare_user');
  };

  return (
    <PetCareContext.Provider
      value={{
        isDemoMode,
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
