import type { IntentCategory, Requirement } from './types';

/**
 * TEMPORARY on-device interpreter so the UI flow works end-to-end.
 * In production this is replaced by a backend call (Claude) that returns the
 * same structure: category, location, budget, requirements and any missing
 * fields that need a clarifying question.
 */
export interface Interpretation {
  title: string;
  category: IntentCategory;
  categoryLabel: string;
  location?: string;
  budgetMin?: number;
  budgetMax?: number;
  timeline?: string;
  requirements: Requirement[];
  missing: ('budget' | 'area' | 'timeline')[];
}

const categories: { cat: IntentCategory; label: string; words: RegExp }[] = [
  { cat: 'real_estate', label: 'Real Estate', words: /\b(house|apartment|flat|duplex|land|bedroom|property|rent)\b/i },
  { cat: 'automobile', label: 'Automobile', words: /\b(car|toyota|honda|lexus|benz|prado|corolla|vehicle|suv)\b/i },
  { cat: 'electronics', label: 'Electronics', words: /\b(iphone|samsung|laptop|macbook|phone|tv|playstation)\b/i },
  { cat: 'employment', label: 'Employment', words: /\b(job|hire|recruit|role|career|vacancy)\b/i },
  { cat: 'services', label: 'Services', words: /\b(plumber|lawyer|photographer|caterer|electrician|instructor|tutor)\b/i },
  { cat: 'business', label: 'Business', words: /\b(investor|partner|distributor|supplier|joint venture)\b/i },
];

const places = ['Lekki', 'Ikoyi', 'Victoria Island', 'Ikeja', 'Ajah', 'Yaba', 'Surulere', 'Abuja', 'Port Harcourt', 'Ibadan', 'Chevron', 'Ikate'];

function parseAmount(num: string, unit?: string) {
  const n = parseFloat(num.replace(/,/g, ''));
  const u = (unit || '').toLowerCase();
  if (u.startsWith('b')) return n * 1_000_000_000;
  if (u.startsWith('m')) return n * 1_000_000;
  if (u.startsWith('k')) return n * 1_000;
  return n;
}

export function interpret(text: string, defaultCity = 'Lagos'): Interpretation {
  const found = categories.find((c) => c.words.test(text));
  const category = found?.cat ?? 'other';
  const categoryLabel = found?.label ?? 'General';

  const place = places.find((p) => new RegExp(`\\b${p}\\b`, 'i').test(text));
  const location = place ? `${place}, ${place === 'Abuja' ? 'FCT' : defaultCity}` : undefined;

  const amounts = [...text.matchAll(/₦?\s?(\d[\d,.]*)\s?(m|million|b|billion|k)?\b/gi)]
    .filter((m) => m[2] || m[0].includes('₦'))
    .map((m) => parseAmount(m[1], m[2]));
  const budgetMax = amounts.length ? Math.max(...amounts) : undefined;
  const budgetMin = amounts.length > 1 ? Math.min(...amounts) : undefined;

  const requirements: Requirement[] = [];
  const beds = text.match(/(\d+)\s?-?\s?(bed|bedroom)/i);
  if (beds) requirements.push({ key: 'bedrooms', label: 'Bedrooms', value: beds[1], mandatory: true });
  if (/gated/i.test(text)) requirements.push({ key: 'estate', label: 'Gated estate', value: 'Preferred', mandatory: false });
  if (/mortgage/i.test(text)) requirements.push({ key: 'financing', label: 'Financing', value: 'Mortgage', mandatory: true });

  const clean = text.replace(/^(i (want|need)( to (buy|get|find))?|find me|help me find|looking for)\s*(a|an)?\s*/i, '').trim();
  const title = clean.charAt(0).toUpperCase() + clean.slice(1).replace(/[.!]+$/, '');

  const missing: Interpretation['missing'] = [];
  if (!budgetMax && category !== 'employment') missing.push('budget');
  if (category === 'real_estate' && !/ikate|chevron|ajah|phase|vgc|osapa/i.test(text)) missing.push('area');

  return { title: title.length > 48 ? title.slice(0, 45) + '…' : title, category, categoryLabel, location, budgetMin, budgetMax, requirements, missing };
}

export const categoryIcon: Record<IntentCategory, string> = {
  real_estate: 'home',
  automobile: 'car-sport',
  electronics: 'phone-portrait',
  services: 'construct',
  employment: 'briefcase',
  business: 'people',
  other: 'sparkles',
};
