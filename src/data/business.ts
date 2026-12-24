// Sample data for the business side. Replaced by Supabase queries in Steps 3-6 of docs/BUILD_PLAN.md.

export const business = {
  name: 'GreenHomes Real Estate',
  initials: 'GH',
  category: 'Real Estate',
  city: 'Lagos, Nigeria',
  locations: 'Lagos, Abuja',
  description: 'Premium real estate solutions for homes and investments.',
};

export type DemandStatus = 'new' | 'progress' | 'viewed' | 'fulfilled';

export interface Demand {
  id: string;
  ref: string;
  customer: string;
  initials: string;
  title: string;
  quote: string;
  location: string;
  budget: string;
  timeline: string;
  ago: string;
  status: DemandStatus;
  fit: number;
  icon: 'home' | 'business' | 'map';
  prefs: { icon: string; label: string; value: string; must: boolean }[];
}

export const demands: Demand[] = [
  {
    id: 'd1', ref: '#CI-7845', customer: 'Chioma Okafor', initials: 'CO',
    title: '3-Bedroom Apartment in Lekki',
    quote: 'Looking for a 3-bedroom apartment in Lekki, preferably with parking space.',
    location: 'Lekki, Lagos', budget: '₦100M – ₦200M', timeline: 'Within 1 month', ago: '2m ago', status: 'new', fit: 98, icon: 'home',
    prefs: [
      { icon: 'home-outline', label: 'Property type', value: 'Apartment', must: true },
      { icon: 'bed-outline', label: 'Bedrooms', value: '3', must: true },
      { icon: 'location-outline', label: 'Location', value: 'Lekki, Lagos', must: true },
      { icon: 'car-outline', label: 'Parking', value: 'Preferred', must: false },
    ],
  },
  {
    id: 'd2', ref: '#CI-7712', customer: 'Emeka Nwosu', initials: 'EN',
    title: 'Office Space for Rent', quote: 'Need a 200sqm office space in VI.',
    location: 'Victoria Island, Lagos', budget: '₦20M – ₦35M / year', timeline: 'Within 2 months', ago: '12m ago', status: 'progress', fit: 91, icon: 'business',
    prefs: [
      { icon: 'business-outline', label: 'Property type', value: 'Office', must: true },
      { icon: 'resize-outline', label: 'Size', value: '200 sqm', must: true },
      { icon: 'location-outline', label: 'Location', value: 'Victoria Island', must: true },
    ],
  },
  {
    id: 'd3', ref: '#CI-7689', customer: 'Ngozi Adeyemi', initials: 'NA',
    title: 'Land in Ajah', quote: 'Looking for 500sqm land in Ajah.',
    location: 'Ajah, Lagos', budget: 'Up to ₦80M', timeline: 'Flexible', ago: '1h ago', status: 'viewed', fit: 84, icon: 'map',
    prefs: [
      { icon: 'map-outline', label: 'Property type', value: 'Land', must: true },
      { icon: 'resize-outline', label: 'Size', value: '500 sqm', must: true },
      { icon: 'location-outline', label: 'Location', value: 'Ajah, Lagos', must: true },
    ],
  },
  {
    id: 'd4', ref: '#CI-7654', customer: 'Tunde Balogun', initials: 'TB',
    title: 'Luxury 4-Bedroom Duplex', quote: 'Interested in a luxury 4-bedroom duplex in Ikoyi.',
    location: 'Ikoyi, Lagos', budget: 'Up to ₦600M', timeline: 'Completed', ago: '5 days ago', status: 'fulfilled', fit: 95, icon: 'home',
    prefs: [
      { icon: 'home-outline', label: 'Property type', value: 'Duplex', must: true },
      { icon: 'bed-outline', label: 'Bedrooms', value: '4', must: true },
      { icon: 'location-outline', label: 'Location', value: 'Ikoyi, Lagos', must: true },
    ],
  },
];

export interface Property {
  id: string;
  title: string;
  price: number;
  per?: string;
  deal: 'For Sale' | 'For Rent';
  location: string;
  beds: number;
  baths: number;
  sqm: number;
}

export const properties: Property[] = [
  { id: 'p1', title: 'Luxury 3-Bedroom Apartment, Lekki', price: 180_000_000, deal: 'For Sale', location: 'Lekki Phase 1, Lagos', beds: 3, baths: 3, sqm: 180 },
  { id: 'p2', title: '3-Bedroom Apartment, Lekki Gardens', price: 4_000_000, per: ' / year', deal: 'For Rent', location: 'Lekki Gardens, Lagos', beds: 3, baths: 3, sqm: 150 },
];

export type ResponseStatus = 'sent' | 'viewed' | 'shortlisted' | 'accepted';

export interface BizResponse {
  id: string;
  demandId: string;
  title: string;
  location: string;
  price: number;
  per?: string;
  status: ResponseStatus;
  ago: string;
}

export const initialResponses: BizResponse[] = [
  { id: 'r1', demandId: 'd4', title: '4-Bedroom Duplex', location: 'Ikoyi, Lagos', price: 600_000_000, status: 'accepted', ago: '5 days ago' },
  { id: 'r2', demandId: 'd2', title: 'Office Space, 210 sqm', location: 'Victoria Island, Lagos', price: 30_000_000, per: ' / year', status: 'shortlisted', ago: '1 day ago' },
  { id: 'r3', demandId: 'd3', title: 'Land, 500 sqm', location: 'Ajah, Lagos', price: 75_000_000, status: 'viewed', ago: '2 days ago' },
];

export const conversations = [
  { demandId: 'd1', last: 'Great! Can we schedule a viewing this weekend?', ago: '2m ago', unread: 2, state: 'active' as const },
  { demandId: 'd2', last: 'Is the price negotiable?', ago: '15m ago', unread: 0, state: 'active' as const },
  { demandId: 'd3', last: 'When can I see the land?', ago: '1h ago', unread: 1, state: 'active' as const },
  { demandId: 'd4', last: 'Thank you, we are happy with the house.', ago: '5 days ago', unread: 0, state: 'closed' as const },
];

export type AlertKind = 'Match' | 'Message' | 'Billing' | 'Milestone';

export const alerts = [
  { id: 'a1', kind: 'Match' as AlertKind, icon: 'locate', title: 'New match found', body: 'A customer is looking for a 3-bedroom apartment in Lekki.', ago: '2m ago', to: 'intent' as const },
  { id: 'a2', kind: 'Message' as AlertKind, icon: 'chatbubble-ellipses', title: 'New message received', body: 'Chioma asked to schedule a viewing.', ago: '12m ago', to: 'chat' as const },
  { id: 'a3', kind: 'Billing' as AlertKind, icon: 'card', title: 'Free trial active', body: 'Choose a plan to keep receiving matched customers.', ago: '2h ago', to: 'plans' as const },
  { id: 'a4', kind: 'Milestone' as AlertKind, icon: 'trophy', title: 'Intent fulfilled', body: 'You completed a deal for a duplex in Ikoyi.', ago: '5 days ago', to: 'insights' as const },
];

// Prices from the client's December 2026 mockups.
export const plans = [
  { id: 'starter', name: 'Starter', price: 9_999, icon: 'rocket-outline', blurb: 'For small businesses.', perks: ['Basic demand matching', 'Standard insights', 'Up to 1 location'] },
  { id: 'premium', name: 'Premium', price: 49_999, icon: 'diamond-outline', blurb: 'For growing businesses.', perks: ['Advanced matching', 'Personalised insights', 'Multiple locations', 'Higher response limits'], popular: true },
  { id: 'enterprise', name: 'Enterprise', price: 99_999, icon: 'business-outline', blurb: 'For large businesses.', perks: ['Advanced intelligence', 'Priority support', 'Multiple users', 'Custom solutions'] },
];

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Labels such as "Sat, 26 Dec" for the next `n` days, starting tomorrow. */
export function upcomingDays(n: number) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]}`;
  });
}

export const viewingTimes = ['10:00 AM', '11:30 AM', '2:00 PM'];
