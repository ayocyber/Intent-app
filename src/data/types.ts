// Early shape of the "Intent Protocol" objects. These will mirror the backend schema.

export type AccountType = 'personal' | 'business';

export type IntentCategory =
  | 'real_estate'
  | 'automobile'
  | 'electronics'
  | 'services'
  | 'employment'
  | 'business'
  | 'other';

export type Visibility = 'matched' | 'private';
export type GeoScope = 'local' | 'national' | 'international';
export type IntentStatus = 'draft' | 'matching' | 'active' | 'fulfilled' | 'closed';

export interface Requirement {
  key: string; // e.g. "bedrooms"
  label: string; // e.g. "Bedrooms"
  value: string; // e.g. "4"
  mandatory: boolean; // mandatory vs flexible preference
}

export interface Intent {
  id: string;
  title: string;
  rawText: string;
  category: IntentCategory;
  location?: string;
  geoScope: GeoScope;
  budgetMin?: number;
  budgetMax?: number;
  currency: 'NGN';
  timeline?: string;
  requirements: Requirement[];
  visibility: Visibility;
  status: IntentStatus;
  matches: number;
  responses: number;
  lastActivity: string;
}

export interface Respondent {
  id: string;
  name: string;
  kind: string; // "Real Estate Agency"
  city: string;
  verified: boolean;
  rating: number;
  reviews: number;
  initials: string;
}

export type MatchStrength = 'exact' | 'strong' | 'partial';

export interface Offer {
  id: string;
  intentId: string;
  respondent: Respondent;
  title: string;
  price: number;
  location: string;
  availability: string;
  score: number; // 0–100
  strength: MatchStrength;
  photos: number;
  specs: { icon: string; label: string }[];
  description: string;
  highlights: string[];
}

export interface ChatMessage {
  id: string;
  from: 'me' | 'them' | 'ai';
  text: string;
  time: string;
  offerId?: string;
  options?: string[];
}
