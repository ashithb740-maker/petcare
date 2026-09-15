# 🐾 PetCare — Complete Pet Care Management & Assistance Platform

> **"Everything your pet needs, in one place."**

PetCare is a modern, production-ready full-stack Pet Care Management & Assistance web application designed for pet parents who want to give their companions the highest standard of preventive care. Built with **Next.js (App Router, React 19, TypeScript, Tailwind CSS)**, powered by **Supabase** (PostgreSQL, Auth, RLS, Storage), integrated with **Google Maps Platform** for 24/7 veterinary & emergency discovery, and equipped with **PetCare AI 🐾** (powered by Gemini API) for context-aware pet health guidance and emergency triage.

---

## 🌟 Key Features

1. **Multi-Pet Management & Switching**
   - Manage unlimited dogs, cats, rabbits, birds, and other companions.
   - 1-click active pet switcher in navbar, desktop sidebar, and carousel.
   - Synchronized health records, vaccinations, nutrition plans, and timelines for each pet.

2. **Personalized Main Dashboard**
   - Greeting & active pet hero card (breed, age, weight, neutered status).
   - Animated circular **Care Status (e.g. 85%)** progress indicator.
   - Interactive **Today’s Care Routine** checklist (Breakfast, Walk, Water, Medicine) with confetti celebrations.
   - Upcoming booster vaccines and vet visit milestone cards.
   - 6 Quick Action cards (Health Check, Vaccines, Medicine, Food, Find Vet, Emergency).

3. **Daily Pet Care & Behavioral Vitals**
   - Feeding tracker: Breakfast, Lunch, Dinner, and Treats with portions.
   - Hydration tracker with target calculation based on body weight.
   - Hygiene checklist: Brushing, Bathing, Dental cleaning, Ear cleaning, Nail trimming.
   - Behavioral logging: Appetite, Mood, Energy level, Sleep hours, Bathroom activity.

4. **Clinical Health Records Vault**
   - Chronological health events, physical checkups, surgeries, lab tests, dental procedures.
   - Filter by record category.
   - Modals to log diagnoses, veterinarian notes, and clinic details.

5. **Today's Care Timeline**
   - Interactive vertical timeline showing morning (🌅), midday (☀️), afternoon (🌤️), and evening (🌙) tasks.
   - Real-time completion toggles.

6. **Vaccination Tracker**
   - Complete tracking of core and non-core vaccines (Rabies, DHPP, Bordetella, Leptospirosis, FVRCP, etc.).
   - Status indicators: **Completed**, **Due Soon**, and **Overdue**.
   - Species life-stage immunization roadmap (Puppy/Kitten, Adult, Senior).
   - Prominent veterinary confirmation notice.

7. **Medication & Dosage Tracker**
   - Active prescriptions, frequencies, instructions, start/end dates.
   - 1-click "Mark Dose Given Today" compliance logging.
   - Non-prescriptive safety disclaimers.

8. **Nutrition & Food Guide**
   - Meal progress bar (e.g. 2 / 3 completed).
   - Balanced food categories (Protein, Vegetables, Healthy Treats).
   - **Severe Toxic Foods Hazard Alert** (Chocolate, Xylitol, Grapes, Onions, Garlic, Macadamia nuts).
   - Water hydration calculator by pet weight.

9. **Grooming Tracker**
   - 5 core routines: Bath (🛁), Hair (✂️), Dental (🦷), Nails (🐾), Ears (👂).
   - Recommended interval reminders and last-completed logs.

10. **Physical Exercise Tracker**
    - Daily duration vs goal progress bar (e.g. 42 / 60 min).
    - Weekly consistency bar chart (Mon–Sun).
    - Session logging for walks, runs, backyard fetch, and agility training.

11. **Weight Tracker**
    - Current weight, previous weigh-in, delta difference (+/- kg), and trajectory trend.
    - Smooth interactive animated SVG trend line chart.

12. **Interactive Symptom Checker**
    - Floating selectable symptom bubbles (Itching, Redness, Vomiting, Lethargy, Limping, Eye discharge, Ear shaking, etc.).
    - Dynamic urgency assessment (Low, Moderate, High/Emergency).
    - Cautious educational possible causes without diagnostic overreach.

13. **Skin & Allergy Assistant**
    - Dedicated visual guide for pruritus, hot spots, fleas, food sensitivities, and atopy.
    - Safe supportive care tips vs toxic substances to avoid.

14. **PetCare AI 🐾 Assistant**
    - Conversational AI powered by Google Gemini (`/api/ai/chat`).
    - Injects active pet profile (species, breed, age, weight, allergies) into system context.
    - Emergency triage warnings and non-diagnostic educational advice.
    - Intelligent offline veterinary rule engine fallback when API keys are not configured.

15. **Emergency Care Hub**
    - High-visibility red alert interface.
    - 11 life-threatening red-flag signs.
    - 1-tap direct call to 24/7 emergency veterinary hospital and ASPCA Animal Poison Control.
    - Life-saving immediate first-aid protocols (bleeding, choking, heatstroke, poisoning).

16. **Google Maps Veterinary & Clinic Locator**
    - Integrated with Google Maps Platform (`@vis.gl/react-google-maps`).
    - Browser geolocation detection with search fallback.
    - Category filtering (24/7 Emergency, Hospitals, Clinics, Pharmacies, Grooming).
    - Floating glass clinic cards with ratings, distance, direct phone call (`tel:`), and Google Maps turn-by-turn directions.

17. **Appointment Management & Centralized Reminders**
    - Manage upcoming and past appointments with clinic details.
    - Centralized recurring and one-time reminders (daily, weekly, monthly) grouped by today, tomorrow, and completed.

18. **Pet Document Storage**
    - Encrypted document storage for certificates, prescriptions, and lab reports.
    - Document preview and download support.

19. **Knowledge Center**
    - 13 educational categories with search, reading times, and clinically reviewed article reader.

20. **Premium Glassmorphic Design & Dark Mode**
    - Organic floating SVG background blobs, animated paw prints.
    - Seamless Light and Dark mode with persistent theme provider.
    - Mobile-first bottom navigation bar and desktop sidebar.

---

## 🏗️ Architecture

```
                    PETCARE

                     Next.js
                        │
        ┌───────────────┼────────────────┐
        │               │                │
     Supabase        Google Maps       Gemini AI API
        │
 ┌──────┼──────────────┐
 │      │              │
Auth  Database       Storage
 │      │              │
 └──────┴──────────────┘

                    ↓
                  Vercel
                    ↓
               Production
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18+ (tested on Node.js v22)
- npm 9+

### 2. Installation
```bash
git clone https://github.com/your-username/petcare.git
cd petcare
npm install
```

### 3. Environment Configuration
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Configure your environment variables:
```env
# Supabase Backend (Optional for local demo mode)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Google Maps Platform (Optional for interactive visual fallback)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-api-key

# Google Gemini AI (Optional for smart veterinary fallback)
GEMINI_API_KEY=your-gemini-api-key
```

> **Zero-Friction Demo Mode**: If you run PetCare without setting API keys in `.env.local`, the platform automatically activates **Demo Mode** pre-loaded with Bruno (Golden Retriever), Luna (Persian Cat), and Coco (Rabbit), enabling full end-to-end interactive review immediately!

### 4. Supabase Database Migration
When connecting to a live Supabase instance:
1. Open your Supabase Project Dashboard.
2. Navigate to the **SQL Editor**.
3. Copy and run the entire contents of [`supabase/schema.sql`](./supabase/schema.sql).
4. All 13 tables, foreign keys, indexes, Row Level Security (RLS) policies, signup triggers, and Storage buckets (`pet-photos`, `pet-documents`) will be set up automatically!

### 5. Running the Application
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔒 Row Level Security & Storage Security

All tables in `supabase/schema.sql` have Row Level Security enabled:
- `auth.uid() = user_id` restricts SELECT, INSERT, UPDATE, and DELETE operations exclusively to the authenticated user.
- Storage buckets `pet-photos` (public read, authenticated upload) and `pet-documents` (private read/write restricted to file path owner `auth.uid()`) safeguard pet records and medical certificates.

---

## 🚢 Deployment on Vercel

1. Push your repository to GitHub / GitLab.
2. Import the repository into [Vercel](https://vercel.com).
3. Set the Environment Variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`, `GEMINI_API_KEY`).
4. Click **Deploy**. Vercel will build and publish your Next.js application worldwide.

---

## 🐾 License & Disclaimers

PetCare is an educational, organizational, and triage wellness platform. Information provided through care scores, symptom checking, or PetCare AI does not constitute veterinary medical diagnoses. Always consult a qualified, licensed veterinarian for clinical decisions and prescriptions.
