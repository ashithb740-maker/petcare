// ==============================================================================
// 🐾 PETCARE CORE TYPES
// ==============================================================================

export type Species = 'Dog' | 'Cat' | 'Rabbit' | 'Bird' | 'Fish' | 'Other';
export type Gender = 'Male' | 'Female' | 'Unknown';

export interface Pet {
  id: string;
  user_id: string;
  name: string;
  photo_url?: string;
  species: Species;
  breed: string;
  gender: Gender;
  date_of_birth: string; // ISO format: YYYY-MM-DD
  weight: number; // in kg
  height?: number; // in cm
  color?: string;
  microchip_number?: string;
  neutered: boolean;
  medical_notes?: string;
  existing_conditions?: string;
  allergies?: string;
  previous_surgeries?: string;
  current_medications?: string;
  special_requirements?: string;
  vet_name?: string;
  vet_clinic?: string;
  created_at: string;
  updated_at?: string;
}

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  avatar_url?: string;
  address?: string;
  emergency_contact?: string;
  preferred_language?: string;
  notification_preferences?: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
  created_at?: string;
}

export type HealthRecordType = 
  | 'checkup' 
  | 'surgery' 
  | 'lab_test' 
  | 'vaccination' 
  | 'dental' 
  | 'emergency' 
  | 'symptom' 
  | 'other';

export interface HealthRecord {
  id: string;
  pet_id: string;
  user_id: string;
  record_date: string;
  record_type: HealthRecordType;
  title: string;
  description?: string;
  veterinarian?: string;
  clinic?: string;
  notes?: string;
  document_url?: string;
  created_at: string;
}

export type VaccineStatus = 'completed' | 'due_soon' | 'overdue';

export interface Vaccination {
  id: string;
  pet_id: string;
  user_id: string;
  vaccine_name: string;
  administered_date: string;
  next_due_date?: string;
  veterinarian?: string;
  clinic?: string;
  notes?: string;
  document_url?: string;
  status?: VaccineStatus;
  created_at: string;
}

export type MedicationStatus = 'active' | 'completed' | 'paused' | 'discontinued';

export interface Medication {
  id: string;
  pet_id: string;
  user_id: string;
  medication_name: string;
  instructions?: string;
  dosage?: string;
  frequency: string; // e.g., 'Once daily', 'Twice daily', 'Every 8 hours'
  start_date: string;
  end_date?: string;
  veterinarian?: string;
  notes?: string;
  status: MedicationStatus;
  created_at: string;
}

export interface FeedingSchedule {
  id: string;
  pet_id: string;
  user_id: string;
  meal_name: string; // Breakfast, Lunch, Dinner, Treats
  time: string; // e.g., '08:00'
  food_type?: string; // Kibble, Wet food, Raw, Prescription
  portion?: string; // '1.5 cups', '100g'
  notes?: string;
  recurring: boolean;
  created_at: string;
}

export interface FeedingLog {
  id: string;
  pet_id: string;
  user_id: string;
  schedule_id?: string;
  meal_name: string;
  completed_at: string;
  notes?: string;
}

export type GroomingType = 'bath' | 'haircut' | 'dental' | 'nails' | 'ears' | 'full_service';

export interface GroomingRecord {
  id: string;
  pet_id: string;
  user_id: string;
  grooming_type: GroomingType;
  date: string;
  next_due_date?: string;
  notes?: string;
  created_at: string;
}

export type ExerciseActivityType = 'walk' | 'run' | 'playtime' | 'training' | 'swimming' | 'agility' | 'other';

export interface ExerciseRecord {
  id: string;
  pet_id: string;
  user_id: string;
  activity_type: ExerciseActivityType;
  duration: number; // minutes
  distance?: number; // km
  date: string;
  notes?: string;
  created_at: string;
}

export interface WeightRecord {
  id: string;
  pet_id: string;
  user_id: string;
  weight: number; // kg
  recorded_at: string;
  notes?: string;
  created_at: string;
}

export type AppointmentStatus = 'upcoming' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  pet_id: string;
  user_id: string;
  veterinarian?: string;
  clinic: string;
  appointment_date: string;
  appointment_time: string;
  reason: string;
  notes?: string;
  status: AppointmentStatus;
  created_at: string;
}

export type ReminderType = 
  | 'feeding' 
  | 'medicine' 
  | 'vaccination' 
  | 'grooming' 
  | 'exercise' 
  | 'vet' 
  | 'weight' 
  | 'custom';

export type RecurrenceType = 'once' | 'daily' | 'weekly' | 'monthly';

export interface Reminder {
  id: string;
  pet_id: string;
  user_id: string;
  reminder_type: ReminderType;
  title: string;
  description?: string;
  reminder_time: string;
  recurrence: RecurrenceType;
  completed: boolean;
  created_at: string;
}

export interface EmergencyContact {
  id: string;
  user_id: string;
  name: string;
  phone: string;
  relationship?: string;
  is_primary: boolean;
  created_at: string;
}

export interface TodayCareItem {
  id: string;
  type: 'breakfast' | 'walk' | 'water' | 'medicine' | 'dinner' | 'grooming';
  title: string;
  time: string;
  completed: boolean;
  icon: string;
}

export interface VetClinic {
  id: string;
  name: string;
  address: string;
  phone?: string;
  rating?: number;
  reviewCount?: number;
  distanceKm: number;
  openStatus: string;
  isEmergency24x7: boolean;
  category: 'hospital' | 'clinic' | 'emergency' | 'pharmacy' | 'grooming';
  lat: number;
  lng: number;
  website?: string;
  source?: 'google_places' | 'openstreetmap' | 'demo';
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: string;
  readingTime: string;
  summary: string;
  content: string[];
  tips?: string[];
  tags: string[];
}
