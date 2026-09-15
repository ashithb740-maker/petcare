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
  VetClinic, 
  KnowledgeArticle 
} from './types';

export const mockProfile: Profile = {
  id: 'usr-demo-101',
  full_name: 'Alex Morgan',
  email: 'alex.morgan@petcare.app',
  phone: '+1 (555) 382-9014',
  avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
  address: '742 Evergreen Terrace, Springfield, OR',
  emergency_contact: 'Dr. Sarah Jenkins (+1 555-019-2834)',
  preferred_language: 'en',
  notification_preferences: {
    email: true,
    push: true,
    sms: false
  },
  created_at: '2025-01-10T08:00:00Z'
};

export const mockPets: Pet[] = [
  {
    id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    name: 'Bruno',
    species: 'Dog',
    breed: 'Golden Retriever',
    gender: 'Male',
    date_of_birth: '2024-03-15',
    weight: 24.0,
    height: 58.0,
    color: 'Warm Golden',
    microchip_number: '985141002345112',
    neutered: true,
    photo_url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&auto=format&fit=crop&q=80',
    medical_notes: 'High energy, loves swimming, mild seasonal grass allergy in spring.',
    existing_conditions: 'Seasonal skin allergy (spring)',
    allergies: 'Chicken meal (causes slight itching), Rye grass pollen',
    previous_surgeries: 'Neutering (October 2024) - fully healed',
    current_medications: 'NexGard Flea & Tick (Monthly), Omega-3 Skin & Coat',
    special_requirements: 'Needs daily joint supplements after high-intensity fetch.',
    vet_name: 'Dr. Sarah Jenkins',
    vet_clinic: 'Paws & Claws Veterinary Hospital',
    created_at: '2025-01-10T08:30:00Z'
  },
  {
    id: 'pet-luna-2',
    user_id: 'usr-demo-101',
    name: 'Luna',
    species: 'Cat',
    breed: 'Persian Cat',
    gender: 'Female',
    date_of_birth: '2023-06-20',
    weight: 4.2,
    height: 25.0,
    color: 'Pure White & Silver',
    microchip_number: '985141009841234',
    neutered: true,
    photo_url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&auto=format&fit=crop&q=80',
    medical_notes: 'Requires daily facial grooming and tear duct cleaning.',
    existing_conditions: 'Sensitive digestive tract, epiphora (tear staining)',
    allergies: 'Artificial dyes, corn gluten',
    previous_surgeries: 'Spayed (December 2023)',
    current_medications: 'Hairball control malt paste, L-Lysine immune chews',
    special_requirements: 'Strict indoor cat. Ceramic water fountain preferred.',
    vet_name: 'Dr. Marcus Vance',
    vet_clinic: 'City Feline Wellness Center',
    created_at: '2025-01-12T10:15:00Z'
  },
  {
    id: 'pet-coco-3',
    user_id: 'usr-demo-101',
    name: 'Coco',
    species: 'Rabbit',
    breed: 'Holland Lop',
    gender: 'Male',
    date_of_birth: '2024-09-10',
    weight: 1.8,
    height: 20.0,
    color: 'Toffee & Cream',
    microchip_number: '985141004456789',
    neutered: true,
    photo_url: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=600&auto=format&fit=crop&q=80',
    medical_notes: 'Unlimited orchard grass and timothy hay mandatory for dental health.',
    existing_conditions: 'Monitored for molar spurs during routine vet exams',
    allergies: 'None known',
    previous_surgeries: 'Neutered (March 2025)',
    current_medications: 'Bene-Bac Plus Prebiotic gel (seasonal)',
    special_requirements: 'Needs bunny-proofed room for 3 hours daily free roam.',
    vet_name: 'Dr. Elena Rostova',
    vet_clinic: 'Exotic & Small Animal Care Clinic',
    created_at: '2025-02-01T14:20:00Z'
  }
];

export const mockHealthRecords: HealthRecord[] = [
  {
    id: 'rec-1',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    record_date: '2025-08-15',
    record_type: 'checkup',
    title: 'Annual Comprehensive Physical Exam',
    description: 'General vitals excellent. Heart rate 84 bpm, lungs clear, joints supple. Weight steady at 24.0 kg.',
    veterinarian: 'Dr. Sarah Jenkins',
    clinic: 'Paws & Claws Veterinary Hospital',
    notes: 'Recommended adding daily salmon oil to support shiny coat before shedding season.',
    created_at: '2025-08-15T10:00:00Z'
  },
  {
    id: 'rec-2',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    record_date: '2025-05-10',
    record_type: 'vaccination',
    title: 'Core Booster Inoculations',
    description: 'Administered Rabies 3-year booster and DHPP booster subcutaneously with zero adverse reaction.',
    veterinarian: 'Dr. Sarah Jenkins',
    clinic: 'Paws & Claws Veterinary Hospital',
    notes: 'Next Bordetella due in October 2026.',
    created_at: '2025-05-10T11:30:00Z'
  },
  {
    id: 'rec-3',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    record_date: '2025-02-20',
    record_type: 'dental',
    title: 'Preventive Ultrasonic Dental Cleaning',
    description: 'Stage 1 tartar removed from molars. Gums healthy with no periodontal pockets.',
    veterinarian: 'Dr. Sarah Jenkins',
    clinic: 'Paws & Claws Veterinary Hospital',
    notes: 'Use enzymatic dog toothpaste twice weekly.',
    created_at: '2025-02-20T09:15:00Z'
  },
  {
    id: 'rec-4',
    pet_id: 'pet-luna-2',
    user_id: 'usr-demo-101',
    record_date: '2025-07-12',
    record_type: 'checkup',
    title: 'Feline Senior Preventative Wellness Check',
    description: 'Eyes and ears inspected. Blood panel shows optimal kidney and liver values. Weight stable at 4.2 kg.',
    veterinarian: 'Dr. Marcus Vance',
    clinic: 'City Feline Wellness Center',
    notes: 'Tear duct flush performed comfortably. Keep up daily eye wipes.',
    created_at: '2025-07-12T14:00:00Z'
  },
  {
    id: 'rec-5',
    pet_id: 'pet-coco-3',
    user_id: 'usr-demo-101',
    record_date: '2025-06-04',
    record_type: 'checkup',
    title: 'Exotic Pet Molar & Gastrointestinal Exam',
    description: 'Incisors aligned properly, molars wear is even. Cecotrope production healthy.',
    veterinarian: 'Dr. Elena Rostova',
    clinic: 'Exotic & Small Animal Care Clinic',
    notes: 'Excellent gut motility. Continue 85% timothy hay diet.',
    created_at: '2025-06-04T16:00:00Z'
  }
];

export const mockVaccinations: Vaccination[] = [
  {
    id: 'vac-1',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    vaccine_name: 'Rabies (3-Year Core)',
    administered_date: '2025-05-10',
    next_due_date: '2028-05-10',
    veterinarian: 'Dr. Sarah Jenkins',
    clinic: 'Paws & Claws Veterinary Hospital',
    status: 'completed',
    notes: 'Batch #RB-2025-9981. No swelling noted.',
    created_at: '2025-05-10T11:00:00Z'
  },
  {
    id: 'vac-2',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    vaccine_name: 'DHPP (Distemper, Hepatitis, Parvo, Parainfluenza)',
    administered_date: '2025-05-10',
    next_due_date: '2027-05-10',
    veterinarian: 'Dr. Sarah Jenkins',
    clinic: 'Paws & Claws Veterinary Hospital',
    status: 'completed',
    notes: 'Core canine combo booster.',
    created_at: '2025-05-10T11:05:00Z'
  },
  {
    id: 'vac-3',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    vaccine_name: 'Bordetella (Kennel Cough - Oral)',
    administered_date: '2024-10-15',
    next_due_date: '2026-10-15',
    veterinarian: 'Dr. Sarah Jenkins',
    clinic: 'Paws & Claws Veterinary Hospital',
    status: 'due_soon',
    notes: 'Recommended before boarding or dog park visits.',
    created_at: '2024-10-15T11:00:00Z'
  },
  {
    id: 'vac-4',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    vaccine_name: 'Leptospirosis 4-Way',
    administered_date: '2025-05-10',
    next_due_date: '2026-05-10',
    veterinarian: 'Dr. Sarah Jenkins',
    clinic: 'Paws & Claws Veterinary Hospital',
    status: 'completed',
    notes: 'Protection against waterborne bacteria.',
    created_at: '2025-05-10T11:10:00Z'
  },
  {
    id: 'vac-5',
    pet_id: 'pet-luna-2',
    user_id: 'usr-demo-101',
    vaccine_name: 'FVRCP (Feline Viral Rhinotracheitis, Calicivirus, Panleukopenia)',
    administered_date: '2025-03-14',
    next_due_date: '2028-03-14',
    veterinarian: 'Dr. Marcus Vance',
    clinic: 'City Feline Wellness Center',
    status: 'completed',
    notes: 'Standard 3-year indoor booster.',
    created_at: '2025-03-14T10:00:00Z'
  },
  {
    id: 'vac-6',
    pet_id: 'pet-coco-3',
    user_id: 'usr-demo-101',
    vaccine_name: 'Myxomatosis & RHDV Plus',
    administered_date: '2024-10-28',
    next_due_date: '2026-10-28',
    veterinarian: 'Dr. Elena Rostova',
    clinic: 'Exotic & Small Animal Care Clinic',
    status: 'due_soon',
    notes: 'Essential annual vaccine for pet rabbits against viral hemorrhagic disease.',
    created_at: '2024-10-28T10:00:00Z'
  }
];

export const mockMedications: Medication[] = [
  {
    id: 'med-1',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    medication_name: 'NexGard Chewable (Afoxolaner)',
    instructions: 'Administer 1 beef-flavored soft chew with food on the 1st of every month.',
    dosage: '68mg chew',
    frequency: 'Once monthly',
    start_date: '2025-01-01',
    end_date: '2026-12-31',
    veterinarian: 'Dr. Sarah Jenkins',
    notes: 'Flea and tick preventive. Bruno eats it readily as a treat.',
    status: 'active',
    created_at: '2025-01-01T08:00:00Z'
  },
  {
    id: 'med-2',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    medication_name: 'Nordic Naturals Omega-3 Pet',
    instructions: 'Pump 2 mL over evening dinner kibble for joint lubricity and coat sheen.',
    dosage: '2 mL (1 pump)',
    frequency: 'Once daily',
    start_date: '2025-02-01',
    veterinarian: 'Dr. Sarah Jenkins',
    notes: 'Dietary supplement. Reduces seasonal paw licking.',
    status: 'active',
    created_at: '2025-02-01T09:00:00Z'
  },
  {
    id: 'med-3',
    pet_id: 'pet-luna-2',
    user_id: 'usr-demo-101',
    medication_name: 'Laxatone Maple Hairball Gel',
    instructions: 'Apply 1/2 inch ribbon to front paw or tip of nose twice weekly.',
    dosage: '1/2 inch',
    frequency: 'Twice weekly',
    start_date: '2025-01-15',
    veterinarian: 'Dr. Marcus Vance',
    notes: 'Assists natural passage of ingested Persian hair.',
    status: 'active',
    created_at: '2025-01-15T12:00:00Z'
  }
];

export const mockFeedingSchedules: FeedingSchedule[] = [
  {
    id: 'feed-1',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    meal_name: 'Breakfast',
    time: '08:00',
    food_type: 'Salmon & Sweet Potato Kibble',
    portion: '1.5 cups',
    notes: 'Add fresh filtered water to soften.',
    recurring: true,
    created_at: '2025-01-10T08:00:00Z'
  },
  {
    id: 'feed-2',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    meal_name: 'Dinner',
    time: '19:30',
    food_type: 'Salmon Kibble + Steamed Carrots',
    portion: '1.5 cups',
    notes: 'Mix in 1 pump Omega-3 supplement.',
    recurring: true,
    created_at: '2025-01-10T08:00:00Z'
  },
  {
    id: 'feed-3',
    pet_id: 'pet-luna-2',
    user_id: 'usr-demo-101',
    meal_name: 'Breakfast',
    time: '07:30',
    food_type: 'Royal Canin Persian Wet Pate',
    portion: '85g pouch',
    notes: 'Room temperature only.',
    recurring: true,
    created_at: '2025-01-12T08:00:00Z'
  },
  {
    id: 'feed-4',
    pet_id: 'pet-coco-3',
    user_id: 'usr-demo-101',
    meal_name: 'Morning Greens & Hay',
    time: '08:30',
    food_type: 'Timothy Hay + Fresh Romaine & Cilantro',
    portion: 'Unlimited hay + 1 cup leafy greens',
    notes: 'Refill hay rack and fresh water bowl.',
    recurring: true,
    created_at: '2025-02-01T08:00:00Z'
  }
];

export const mockGroomingRecords: GroomingRecord[] = [
  {
    id: 'gro-1',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    grooming_type: 'bath',
    date: '2025-09-02',
    next_due_date: '2025-10-02',
    notes: 'Oatmeal soothing shampoo used. Coat blow-dried and de-shedded.',
    created_at: '2025-09-02T15:00:00Z'
  },
  {
    id: 'gro-2',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    grooming_type: 'nails',
    date: '2025-09-10',
    next_due_date: '2025-09-24',
    notes: 'All 4 paws trimmed and Dremel filed.',
    created_at: '2025-09-10T16:00:00Z'
  },
  {
    id: 'gro-3',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    grooming_type: 'dental',
    date: '2025-09-14',
    next_due_date: '2025-09-16',
    notes: 'Enzymatic poultry flavor paste brushed.',
    created_at: '2025-09-14T20:00:00Z'
  },
  {
    id: 'gro-4',
    pet_id: 'pet-luna-2',
    user_id: 'usr-demo-101',
    grooming_type: 'haircut',
    date: '2025-08-20',
    next_due_date: '2025-10-20',
    notes: 'Sanitary trim and chest comb out.',
    created_at: '2025-08-20T11:00:00Z'
  }
];

export const mockExerciseRecords: ExerciseRecord[] = [
  {
    id: 'exe-1',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    activity_type: 'walk',
    duration: 35,
    distance: 2.4,
    date: '2025-09-15',
    notes: 'Morning neighborhood stroll with good leash manner.',
    created_at: '2025-09-15T09:00:00Z'
  },
  {
    id: 'exe-2',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    activity_type: 'playtime',
    duration: 20,
    date: '2025-09-14',
    notes: 'Tennis ball fetch in the backyard.',
    created_at: '2025-09-14T17:30:00Z'
  },
  {
    id: 'exe-3',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    activity_type: 'run',
    duration: 45,
    distance: 4.1,
    date: '2025-09-13',
    notes: 'Trail jog at Riverfront Park.',
    created_at: '2025-09-13T08:15:00Z'
  }
];

export const mockWeightRecords: WeightRecord[] = [
  {
    id: 'w-1',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    weight: 22.8,
    recorded_at: '2025-04-10',
    notes: 'Spring physical weigh-in',
    created_at: '2025-04-10T10:00:00Z'
  },
  {
    id: 'w-2',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    weight: 23.4,
    recorded_at: '2025-06-15',
    notes: 'Mid-summer check',
    created_at: '2025-06-15T10:00:00Z'
  },
  {
    id: 'w-3',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    weight: 23.9,
    recorded_at: '2025-08-01',
    notes: 'Pre-swim weigh-in',
    created_at: '2025-08-01T10:00:00Z'
  },
  {
    id: 'w-4',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    weight: 24.0,
    recorded_at: '2025-09-10',
    notes: 'Optimal healthy adult weight',
    created_at: '2025-09-10T10:00:00Z'
  },
  {
    id: 'w-5',
    pet_id: 'pet-luna-2',
    user_id: 'usr-demo-101',
    weight: 4.2,
    recorded_at: '2025-09-01',
    notes: 'Stable feline weight',
    created_at: '2025-09-01T10:00:00Z'
  },
  {
    id: 'w-6',
    pet_id: 'pet-coco-3',
    user_id: 'usr-demo-101',
    weight: 1.8,
    recorded_at: '2025-09-01',
    notes: 'Ideal Holland Lop weight',
    created_at: '2025-09-01T10:00:00Z'
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: 'apt-1',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    veterinarian: 'Dr. Sarah Jenkins',
    clinic: 'Paws & Claws Veterinary Hospital',
    appointment_date: '2026-10-20',
    appointment_time: '10:30',
    reason: 'Autumn Preventive Checkup & Bordetella Booster',
    notes: 'Fasting not required. Bring vaccination booklet.',
    status: 'upcoming',
    created_at: '2025-09-01T11:00:00Z'
  },
  {
    id: 'apt-2',
    pet_id: 'pet-luna-2',
    user_id: 'usr-demo-101',
    veterinarian: 'Dr. Marcus Vance',
    clinic: 'City Feline Wellness Center',
    appointment_date: '2026-11-05',
    appointment_time: '14:00',
    reason: 'Dental Tartar Evaluation & Tear Duct Assessment',
    notes: 'Use cat carrier with familiar blanket.',
    status: 'upcoming',
    created_at: '2025-09-05T14:00:00Z'
  }
];

export const mockReminders: Reminder[] = [
  {
    id: 'rem-1',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    reminder_type: 'feeding',
    title: 'Breakfast Kibble & Water',
    description: '1.5 cups Salmon & Rice Kibble with fresh water',
    reminder_time: '2026-09-15T08:00:00Z',
    recurrence: 'daily',
    completed: true,
    created_at: '2025-09-01T08:00:00Z'
  },
  {
    id: 'rem-2',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    reminder_type: 'exercise',
    title: 'Morning Park Walk',
    description: '35 min brisk walk & socialization',
    reminder_time: '2026-09-15T09:00:00Z',
    recurrence: 'daily',
    completed: true,
    created_at: '2025-09-01T08:00:00Z'
  },
  {
    id: 'rem-3',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    reminder_type: 'feeding',
    title: 'Hydration Bowl Refresh',
    description: 'Empty, rinse, and refill 2 liters of cool filtered water',
    reminder_time: '2026-09-15T14:00:00Z',
    recurrence: 'daily',
    completed: true,
    created_at: '2025-09-01T08:00:00Z'
  },
  {
    id: 'rem-4',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    reminder_type: 'medicine',
    title: 'Omega-3 Skin & Joint Oil',
    description: 'Pump 2 mL over evening dinner',
    reminder_time: '2026-09-15T20:00:00Z',
    recurrence: 'daily',
    completed: false,
    created_at: '2025-09-01T08:00:00Z'
  },
  {
    id: 'rem-5',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    reminder_type: 'vaccination',
    title: 'Bordetella Vaccine Booster Due',
    description: 'Due on 15 October at Paws & Claws Veterinary Hospital',
    reminder_time: '2026-10-15T09:00:00Z',
    recurrence: 'once',
    completed: false,
    created_at: '2025-09-01T08:00:00Z'
  },
  {
    id: 'rem-6',
    pet_id: 'pet-bruno-1',
    user_id: 'usr-demo-101',
    reminder_type: 'grooming',
    title: 'Bi-weekly Nail Dremel Trim',
    description: 'Keep claws trimmed to prevent joint strain',
    reminder_time: '2026-09-24T16:00:00Z',
    recurrence: 'weekly',
    completed: false,
    created_at: '2025-09-01T08:00:00Z'
  }
];

export const mockEmergencyContacts: EmergencyContact[] = [
  {
    id: 'em-1',
    user_id: 'usr-demo-101',
    name: 'Metropolitan 24/7 Animal Emergency & Trauma',
    phone: '+1 (555) 911-PETS',
    relationship: 'Primary 24/7 Emergency Hospital',
    is_primary: true,
    created_at: '2025-01-10T08:00:00Z'
  },
  {
    id: 'em-2',
    user_id: 'usr-demo-101',
    name: 'ASPCA Animal Poison Control Center',
    phone: '+1 (888) 426-4435',
    relationship: 'National Poison Hotline (24/7)',
    is_primary: false,
    created_at: '2025-01-10T08:00:00Z'
  },
  {
    id: 'em-3',
    user_id: 'usr-demo-101',
    name: 'Dr. Sarah Jenkins (Direct Clinic)',
    phone: '+1 (555) 019-2834',
    relationship: 'Family Veterinarian',
    is_primary: false,
    created_at: '2025-01-10T08:00:00Z'
  }
];

export const mockVetClinics: VetClinic[] = [
  {
    id: 'clinic-1',
    name: 'Happy Paws 24/7 Veterinary Hospital',
    address: '1420 Oakridge Blvd, Suite 100',
    phone: '+1 (555) 911-7297',
    rating: 4.9,
    reviewCount: 428,
    distanceKm: 1.2,
    openStatus: 'Open 24 Hours • Emergency Ready',
    isEmergency24x7: true,
    category: 'emergency',
    lat: 44.0489,
    lng: -123.0868,
    website: 'https://example.com/happypaws'
  },
  {
    id: 'clinic-2',
    name: 'Paws & Claws Veterinary Hospital',
    address: '882 Evergreen Terrace',
    phone: '+1 (555) 382-9014',
    rating: 4.8,
    reviewCount: 312,
    distanceKm: 2.1,
    openStatus: 'Open • Closes at 7:00 PM',
    isEmergency24x7: false,
    category: 'hospital',
    lat: 44.0535,
    lng: -123.0921,
    website: 'https://example.com/pawsclaws'
  },
  {
    id: 'clinic-3',
    name: 'City Feline Wellness & Surgery Center',
    address: '405 Riverfront Plaza',
    phone: '+1 (555) 746-3228',
    rating: 4.9,
    reviewCount: 195,
    distanceKm: 3.4,
    openStatus: 'Open • Closes at 6:00 PM',
    isEmergency24x7: false,
    category: 'clinic',
    lat: 44.0612,
    lng: -123.0784
  },
  {
    id: 'clinic-4',
    name: 'Valley Pet Pharmacy & Compounding',
    address: '120 West 11th Ave',
    phone: '+1 (555) 624-9102',
    rating: 4.7,
    reviewCount: 140,
    distanceKm: 2.8,
    openStatus: 'Open • Closes at 8:00 PM',
    isEmergency24x7: false,
    category: 'pharmacy',
    lat: 44.0441,
    lng: -123.0995
  },
  {
    id: 'clinic-5',
    name: 'Bark & Bubble Spa & Grooming Lounge',
    address: '675 Willamette St',
    phone: '+1 (555) 839-4411',
    rating: 4.8,
    reviewCount: 264,
    distanceKm: 1.8,
    openStatus: 'Open • Closes at 6:30 PM',
    isEmergency24x7: false,
    category: 'grooming',
    lat: 44.0498,
    lng: -123.0945
  }
];

export const mockKnowledgeArticles: KnowledgeArticle[] = [
  {
    id: 'art-1',
    title: 'Essential Puppy Care: The First 90 Days',
    category: 'Puppy care',
    readingTime: '5 min read',
    summary: 'A complete foundational roadmap covering crate training, puppy vaccinations, socialization windows, and nutritional milestones.',
    content: [
      'Welcoming a new puppy into your home is one of life’s greatest joys, but the first 90 days are critical for behavioral and physical development.',
      'Veterinary visits should begin between weeks 6 to 8 for initial core inoculations (DHPP) and deworming protocols.',
      'Positive reinforcement crate training provides a secure den environment while teaching bladder control. Never use the crate as a form of punishment.',
      'The prime socialization window closes around 14 to 16 weeks. Safely expose your puppy to diverse sounds, walking surfaces, controlled dogs, and friendly humans.'
    ],
    tips: [
      'Rule of thumb: A puppy can hold their bladder for their age in months plus one hour.',
      'Introduce toothbrushing early using dog-safe poultry or vanilla flavored paste.',
      'Feed high-protein, DHA-fortified puppy kibble designed for growing brains and bones.'
    ],
    tags: ['Puppy', 'Training', 'Vaccines', 'Socialization']
  },
  {
    id: 'art-2',
    title: 'Feline Hydration: Why Cats Avoid Water Bowls',
    category: 'Kitten care',
    readingTime: '4 min read',
    summary: 'Understand wild feline instincts, the role of circulating water fountains, and how moisture-rich diets protect against kidney disease.',
    content: [
      'Domestic felines evolved from desert-dwelling wildcats that obtained almost all their hydration directly from prey.',
      'Consequently, cats have a remarkably low natural thirst drive. Feeding exclusively dry kibble can lead to chronic low-grade dehydration and urinary crystals.',
      'In nature, still water near a food source often signifies contamination. This is why many cats paw at their water bowl or demand running tap water.',
      'Switching to circulating stainless steel or ceramic fountains significantly increases daily fluid consumption.'
    ],
    tips: [
      'Keep water bowls at least 5 feet away from litter boxes and food bowls.',
      'Incorporate quality wet food or bone broth to elevate hydration levels naturally.'
    ],
    tags: ['Cats', 'Hydration', 'Kidney Health', 'Nutrition']
  },
  {
    id: 'art-3',
    title: 'Toxic Foods Alert: 10 Household Hazards for Dogs and Cats',
    category: 'Nutrition',
    readingTime: '6 min read',
    summary: 'Immediate identification of toxic foods including xylitol, chocolate, grapes, garlic, onions, and macadamia nuts.',
    content: [
      'Xylitol (Birch Bark Extract / Wood Sugar): Found in sugar-free gum, peanut butter, and baked goods. Causes life-threatening hypoglycemia within 30 minutes and acute liver failure.',
      'Chocolate & Caffeine: Contains theobromine. Dark cocoa and baker’s chocolate are particularly toxic, causing tachycardia, muscle tremors, and seizures.',
      'Grapes and Raisins: Can induce sudden, irreversible acute renal failure in dogs even in tiny quantities. The toxic mechanism is linked to tartaric acid.',
      'Allium Family (Garlic, Onions, Chives, Leeks): Contains thiosulfates that oxidize hemoglobin, destroying red blood cells and precipitating hemolytic anemia.',
      'Macadamia Nuts: Ingestion causes posterior weakness, hypothermia, vomiting, and tremors in canines.'
    ],
    tips: [
      'Save the ASPCA Poison Control hotline (+1 888-426-4435) in your phone contacts right now.',
      'Never attempt to induce vomiting with hydrogen peroxide unless explicitly instructed by a licensed veterinarian.'
    ],
    tags: ['Nutrition', 'Toxicity', 'Safety', 'Emergency']
  },
  {
    id: 'art-4',
    title: 'Pet First Aid: Triage for Bleeding, Choking & Heatstroke',
    category: 'First aid',
    readingTime: '7 min read',
    summary: 'Life-saving protocols every pet parent should memorize before reaching an emergency hospital.',
    content: [
      'Severe Bleeding: Apply direct, steady pressure using clean sterile gauze or a clean towel. Elevate the wounded limb if possible. Do NOT apply a tourniquet unless trained, as it cuts off entire tissue viability.',
      'Choking Signs: Pawing frantically at mouth, blue-tinged gums, coughing, inability to inhale. Safely open the mouth and inspect the pharynx; only remove visible objects with pliers/fingers if you can grasp them without pushing deeper.',
      'Heatstroke Protocol: Heavy panting, drooling thick saliva, vomiting, glazed eyes. Immediately move the animal to air conditioning. Apply cool (NOT ice-cold) tap water to the paws, belly, and groin. Never submerge in ice water, as peripheral vasoconstriction traps core heat.'
    ],
    tips: [
      'Always call the emergency veterinary hospital while en route so their trauma team can prep oxygen cages and IV lines.',
      'Keep an emergency travel crate and muzzle in your vehicle.'
    ],
    tags: ['First Aid', 'Emergency', 'CPR', 'Safety']
  },
  {
    id: 'art-5',
    title: 'Senior Pet Wellness: Recognizing Subtle Signs of Arthritis',
    category: 'Senior pet care',
    readingTime: '5 min read',
    summary: 'Detecting joint degeneration, gentle home modifications, orthopedic bedding, and multimodal pain management.',
    content: [
      'Pets rarely cry out or whimper from chronic osteoarthritis. Instead, they exhibit subtle compensatory behavioral changes.',
      'Watch for reluctance to leap into the car, hesitation at staircases, bunny-hopping while trotting, or sleeping more deeply.',
      'Modern veterinary medicine offers breakthrough monoclonal antibody injections (like Librela for dogs and Solensia for cats) that target Nerve Growth Factor (NGF) with minimal organ strain.',
      'Provide non-slip area rugs over slick hardwood floors and orthopedic memory-foam beds.'
    ],
    tips: [
      'Maintaining an optimal slim body condition is the single most effective way to protect arthritic joints.',
      'Incorporate Omega-3 fatty acids (EPA & DHA) to modulate inflammatory pathways.'
    ],
    tags: ['Senior', 'Arthritis', 'Joints', 'Pain Management']
  }
];
