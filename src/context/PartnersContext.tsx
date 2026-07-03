import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Partner } from '@/data/partners';
import { partners as defaultPartners } from '@/data/partners';

interface PartnersContextType {
  partners: Partner[];
  addPartner: (partner: Omit<Partner, 'id'>) => void;
  updatePartner: (id: number, updates: Partial<Partner>) => void;
  deletePartner: (id: number) => void;
  resetPartners: () => void;
}

const STORAGE_KEY = 'partners_custom';

const PartnersContext = createContext<PartnersContextType | undefined>(undefined);

export function PartnersProvider({ children }: { children: React.ReactNode }) {
  const [partners, setPartners] = useState<Partner[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultPartners;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(partners));
  }, [partners]);

  const addPartner = useCallback((partner: Omit<Partner, 'id'>) => {
    const newId = Math.max(...partners.map((p) => p.id), 0) + 1;
    setPartners((prev) => [...prev, { ...partner, id: newId }]);
  }, [partners]);

  const updatePartner = useCallback((id: number, updates: Partial<Partner>) => {
    setPartners((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  }, []);

  const deletePartner = useCallback((id: number) => {
    setPartners((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const resetPartners = useCallback(() => {
    setPartners(defaultPartners);
  }, []);

  return (
    <PartnersContext.Provider value={{ partners, addPartner, updatePartner, deletePartner, resetPartners }}>
      {children}
    </PartnersContext.Provider>
  );
}

export function usePartners() {
  const ctx = useContext(PartnersContext);
  if (!ctx) throw new Error('usePartners must be used within PartnersProvider');
  return ctx;
}
