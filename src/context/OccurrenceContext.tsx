import React, { createContext, useContext, useMemo, useState } from 'react';
import { MOCK_OCCURRENCES } from '@/data/mockData';
import { Occurrence, OccurrenceCategory } from '@/types';

interface NewOccurrenceDraft {
  photoUri?: string;
  description: string;
  category?: OccurrenceCategory;
  address?: string;
}

interface OccurrenceContextValue {
  occurrences: Occurrence[];
  draft: NewOccurrenceDraft;
  setDraft: React.Dispatch<React.SetStateAction<NewOccurrenceDraft>>;
  resetDraft: () => void;
  submitDraft: () => Occurrence;
}

const initialDraft: NewOccurrenceDraft = { description: '' };

const OccurrenceContext = createContext<OccurrenceContextValue | undefined>(undefined);

export function OccurrenceProvider({ children }: { children: React.ReactNode }) {
  const [occurrences, setOccurrences] = useState<Occurrence[]>(MOCK_OCCURRENCES);
  const [draft, setDraft] = useState<NewOccurrenceDraft>(initialDraft);

  const resetDraft = () => setDraft(initialDraft);

  const submitDraft = (): Occurrence => {
    const nextNumber = 124 + occurrences.length;
    const newOccurrence: Occurrence = {
      id: String(Date.now()),
      protocol: `#OG2024-000${nextNumber}`,
      category: draft.category ?? 'Outros',
      description: draft.description,
      address: draft.address ?? 'Localização obtida automaticamente',
      city: 'São Paulo - SP',
      status: 'Aberto',
      photoUrl: draft.photoUri,
      createdAt: new Date().toLocaleDateString('pt-BR'),
      history: [{ status: 'Aberto', date: new Date().toLocaleString('pt-BR') }],
    };
    setOccurrences((prev) => [newOccurrence, ...prev]);
    return newOccurrence;
  };

  const value = useMemo(
    () => ({ occurrences, draft, setDraft, resetDraft, submitDraft }),
    [occurrences, draft]
  );

  return <OccurrenceContext.Provider value={value}>{children}</OccurrenceContext.Provider>;
}

export function useOccurrences() {
  const ctx = useContext(OccurrenceContext);
  if (!ctx) throw new Error('useOccurrences deve ser usado dentro de OccurrenceProvider');
  return ctx;
}
