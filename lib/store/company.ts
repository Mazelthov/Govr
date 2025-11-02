import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { LEGAL_FORMS } from '@/data/legalForms';
import type { LegalForm } from '@/data/legalForms';

export type CompanyProfile = {
  nom: string;
  formeJuridique: LegalForm;
  siret: string;
  capitalSocial: string;
  adresse: string;
};

interface CompanyState {
  profile: CompanyProfile | null;
  setProfile: (profile: CompanyProfile) => void;
  reset: () => void;
}

const defaultProfile: CompanyProfile = {
  nom: '',
  formeJuridique: 'SARL',
  siret: '',
  capitalSocial: '',
  adresse: '',
};

export const useCompanyStore = create<CompanyState>()(
  persist(
    (set) => ({
      profile: null,

      setProfile: (profile: CompanyProfile) => {
        set({ profile });
      },

      reset: () => {
        set({ profile: null });
      },
    }),
    {
      name: 'govr-company-store',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

/**
 * Load company profile from store or return default
 */
export function loadCompanyProfile(): CompanyProfile {
  const state = useCompanyStore.getState();
  return state.profile || { ...defaultProfile };
}

/**
 * Save company profile to store
 */
export function saveCompanyProfile(profile: CompanyProfile): void {
  useCompanyStore.getState().setProfile(profile);
}

