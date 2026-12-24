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

interface AppState {
  account: AccountType | null;
  setAccount: (a: AccountType | null) => void;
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

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<AccountType | null>(null);
  const [draft, setDraftState] = useState<Draft>(emptyDraft);
  const [responses, setResponses] = useState<BizResponse[]>(initialResponses);
  const [viewings, setViewings] = useState<Record<string, Viewing>>(() => ({
    d1: { day: upcomingDays(3)[2], time: viewingTimes[0], status: 'proposed' },
  }));

  const value = useMemo<AppState>(
    () => ({
      account,
      setAccount,
      home: account === 'business' ? '/business' : '/home',
      draft,
      setDraft: (d) => setDraftState((prev) => ({ ...prev, ...d })),
      resetDraft: () => setDraftState(emptyDraft),
      responses,
      addResponse: (r) => setResponses((prev) => (prev.some((x) => x.id === r.id) ? prev : [r, ...prev])),
      viewings,
      setViewing: (id, v) => setViewings((prev) => ({ ...prev, [id]: v })),
    }),
    [account, draft, responses, viewings],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp must be used inside AppProvider');
  return v;
}
