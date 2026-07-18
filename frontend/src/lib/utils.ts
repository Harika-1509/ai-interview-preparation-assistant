import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date) {
  return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function scoreColor(score: number) {
  if (score >= 80) return 'text-accent-teal';
  if (score >= 60) return 'text-accent-amber';
  return 'text-accent-rose';
}

export function scoreLabel(score: number) {
  if (score >= 80) return 'Strong';
  if (score >= 60) return 'Needs Work';
  return 'Weak';
}

export function initials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}
