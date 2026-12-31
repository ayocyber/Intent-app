import { createContext, ReactNode, useContext, useMemo, useState } from 'react';

import { BizResponse, initialResponses, upcomingDays, viewingTimes } from './business';
import type { Interpretation } from './interpret';
import type { AccountType, Visibility } from './types';

interface Draft {
  text: string;
  city: string;
  parsed?: Interpretation;
  visibility: Visibility;
}

export interface Viewing {
  day: string;
  time: string;
  status: 'proposed' | 'confirmed' | 'cancelled';
}

export interface Prefs {
  reach: string;
  currency: string;
  appearance: string;
  language: string;
  region: string;
}

interface AppState {
  account: AccountType | null;
  setAccount: (a: AccountType | null) => void;
  /** Account types created or signed into during this session. */
  accounts: AccountType[];
  removeAccount: (a: AccountType) => void;
  prefs: Prefs;
  setPrefs: (p: Partial<Prefs>) => void;
  /** Home route for the signed-in account type. */
  home: '/home' | '/business';
  draft: Draft;
  setDraft: (d: Partial<Draft>) => void;
  resetDraft: () => void;
  responses: BizResponse[];
  addResponse: (r: BizResponse) => void;
  /** Viewings keyed by customer Intent id. */
  viewings: Record<string, Viewing>;
  setViewing: (demandId: string, v: Viewing) => void;
}

const emptyDraft: Draft = { text: '', city: 'Lagos', visibility: 'matched' };

const defaultPrefs: Prefs = { reach: 'Local', currency: 'NGN (₦)', appearance: 'Light', language: 'English', region: 'Nigeria' };

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<AccountType | null>(null);
  const [accounts, setAccounts] = useState<AccountType[]>([]);
  const [prefs, setPrefsState] = useState<Prefs>(defaultPrefs);
  const [draft, setDraftState] = useState<Draft>(emptyDraft);
  const [responses, setResponses] = useState<BizResponse[]>(initialResponses);
  const [viewings, setViewings] = useState<Record<string, Viewing>>(() => ({
    d1: { day: upcomingDays(3)[2], time: viewingTimes[0], status: 'proposed' },
  }));

  const value = useMemo<AppState>(
    () => ({
      account,
      setAccount: (a) => {
        setAccount(a);
        if (a) setAccounts((prev) => (prev.includes(a) ? prev : [...prev, a]));
      },
      accounts,
      removeAccount: (a) => {
        setAccounts((prev) => prev.filter((x) => x !== a));
        setAccount(null);
        setDraftState(emptyDraft);
        setPrefsState(defaultPrefs);
      },
      prefs,
      setPrefs: (p) => setPrefsState((prev) => ({ ...prev, ...p })),
      home: account === 'business' ? '/business' : '/home',
      draft,
      setDraft: (d) => setDraftState((prev) => ({ ...prev, ...d })),
      resetDraft: () => setDraftState(emptyDraft),
      responses,
      addResponse: (r) => setResponses((prev) => (prev.some((x) => x.id === r.id) ? prev : [r, ...prev])),
      viewings,
      setViewing: (id, v) => setViewings((prev) => ({ ...prev, [id]: v })),
    }),
    [account, accounts, prefs, draft, responses, viewings],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp must be used inside AppProvider');
  return v;
}
