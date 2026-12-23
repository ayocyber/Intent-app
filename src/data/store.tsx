import { createContext, ReactNode, useContext, useMemo, useState } from 'react';

import type { Interpretation } from './interpret';
import type { AccountType, Visibility } from './types';

interface Draft {
  text: string;
  city: string;
  parsed?: Interpretation;
  visibility: Visibility;
}

interface AppState {
  account: AccountType | null;
  setAccount: (a: AccountType | null) => void;
  draft: Draft;
  setDraft: (d: Partial<Draft>) => void;
  resetDraft: () => void;
}

const emptyDraft: Draft = { text: '', city: 'Lagos', visibility: 'matched' };

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<AccountType | null>(null);
  const [draft, setDraftState] = useState<Draft>(emptyDraft);

  const value = useMemo<AppState>(
    () => ({
      account,
      setAccount,
      draft,
      setDraft: (d) => setDraftState((prev) => ({ ...prev, ...d })),
      resetDraft: () => setDraftState(emptyDraft),
    }),
    [account, draft],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp must be used inside AppProvider');
  return v;
}
