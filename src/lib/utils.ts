import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateAge(dobString: string): { years: number; months: number; text: string } {
  if (!dobString) return { years: 0, months: 0, text: 'Unknown' };
  
  const birth = new Date(dobString);
  const now = new Date();
  
  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  
  if (now.getDate() < birth.getDate()) {
    months--;
  }
  
  if (months < 0) {
    years--;
    months += 12;
  }
  
  if (years < 0) return { years: 0, months: 0, text: 'Newborn' };
  
  if (years === 0) {
    if (months === 0) return { years: 0, months: 0, text: 'Under 1 month' };
    return { years: 0, months, text: `${months} ${months === 1 ? 'month' : 'months'}` };
  }
  
  if (months === 0) {
    return { years, months: 0, text: `${years} ${years === 1 ? 'year' : 'years'}` };
  }
  
  return {
    years,
    months,
    text: `${years} ${years === 1 ? 'yr' : 'yrs'} ${months} ${months === 1 ? 'mo' : 'mos'}`
  };
}

export function formatDate(dateString: string): string {
  if (!dateString) return '';
  const d = new Date(dateString);
  return d.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

export function formatTime(timeString: string): string {
  if (!timeString) return '';
  // If it's already HH:MM or HH:MM:SS
  const parts = timeString.split(':');
  if (parts.length >= 2) {
    let hour = parseInt(parts[0], 10);
    const minute = parts[1];
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12 || 12;
    return `${hour}:${minute} ${ampm}`;
  }
  return timeString;
}

export function getVaccineStatus(dueDate?: string): 'completed' | 'due_soon' | 'overdue' {
  if (!dueDate) return 'completed';
  const now = new Date();
  const due = new Date(dueDate);
  const diffDays = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) return 'overdue';
  if (diffDays <= 30) return 'due_soon';
  return 'completed';
}
