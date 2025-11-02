import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { useMemo } from 'react';
import { defaultObligations as defaultObligationsData } from '@/data/defaultObligations';
import type { 
  Obligation, 
  ObligationSubstep, 
  ObligationDetail 
} from '@/data/obligations';
import type { CategoryId } from '@/data/categories';

// Convert defaultObligations to store format
const convertDefaultObligations = () => {
  const obligationsList: Obligation[] = defaultObligationsData.map(ob => ({
    id: ob.id,
    title: ob.title,
    description: ob.description,
    nextDate: ob.nextDate,
    status: ob.status,
    category: ob.category,
  }));

  const detailsMap: Record<string, ObligationDetail> = {};
  defaultObligationsData.forEach(ob => {
    detailsMap[ob.id] = {
      id: ob.id,
      title: ob.title,
      description: ob.description,
      nextDate: ob.nextDate,
      status: ob.status,
      category: ob.category,
      substeps: ob.substeps.map(sub => ({
        id: sub.id,
        title: sub.title,
        date: sub.date,
        status: sub.status,
      })),
    };
  });

  return {
    obligations: obligationsList,
    details: detailsMap,
  };
};

const defaultStoreData = convertDefaultObligations();

interface ObligationsState {
  // List of obligations (summary)
  obligations: Obligation[];
  // Full details with substeps
  details: Record<string, ObligationDetail>;
  
  // Actions
  addObligation: (obligation: ObligationDetail) => void;
  setObligationStatus: (id: string, status: Obligation['status']) => void;
  setSubstepStatus: (obligationId: string, substepId: string, status: string) => void;
  reset: () => void;
}

export const useObligationStore = create<ObligationsState>()(
  persist(
    (set, get) => {
      // Helper to initialize defaults if empty
      const initializeIfEmpty = () => {
        const current = get();
        if (!current.obligations || current.obligations.length === 0) {
          set({
            obligations: defaultStoreData.obligations,
            details: defaultStoreData.details,
          });
        }
      };

      const initialState: ObligationsState = {
        // Initial state from default data
        obligations: defaultStoreData.obligations,
        details: defaultStoreData.details,

        // Add a new obligation
        addObligation: (obligation: ObligationDetail) => {
          set((state) => {
            // Add to list
            const newObligations = [...state.obligations, {
              id: obligation.id,
              title: obligation.title,
              description: obligation.description,
              nextDate: obligation.nextDate,
              status: obligation.status,
              category: obligation.category,
            }];
            
            // Add to details
            const newDetails = {
              ...state.details,
              [obligation.id]: obligation,
            };

            return {
              obligations: newObligations,
              details: newDetails,
            };
          });
        },

      // Update obligation status
      setObligationStatus: (id: string, status: Obligation['status']) => {
        set((state) => {
          const updatedObligations = state.obligations.map((ob) =>
            ob.id === id ? { ...ob, status } : ob
          );

          const updatedDetails = { ...state.details };
          if (updatedDetails[id]) {
            updatedDetails[id] = {
              ...updatedDetails[id],
              status,
            };
          }

          return {
            obligations: updatedObligations,
            details: updatedDetails,
          };
        });
      },

      // Update substep status
      setSubstepStatus: (obligationId: string, substepId: string, status: string) => {
        set((state) => {
          const updatedDetails = { ...state.details };
          const obligation = updatedDetails[obligationId];
          
          if (obligation) {
            updatedDetails[obligationId] = {
              ...obligation,
              substeps: obligation.substeps.map((substep) =>
                substep.id === substepId ? { ...substep, status } : substep
              ),
            };
          }

          return {
            details: updatedDetails,
          };
        });
      },

      // Reset to default data
      reset: () => {
        set({
          obligations: defaultStoreData.obligations,
          details: defaultStoreData.details,
        });
      },
    };

    return initialState;
    },
    {
      name: 'govr-store', // localStorage key
      storage: createJSONStorage(() => localStorage),
      // Load default obligations if store is empty on rehydrate
      onRehydrateStorage: () => {
        return (state, error) => {
          if (error) {
            console.error('Error rehydrating obligations store:', error);
            return;
          }
          // If store is empty after rehydration, return defaults
          if (!state || !state.obligations || state.obligations.length === 0) {
            return {
              obligations: defaultStoreData.obligations,
              details: defaultStoreData.details,
            };
          }
        };
      },
    }
  )
);

/**
 * Selector hook to get obligations filtered by category
 * Orders by nextDate ascending, then by title
 * 
 * NOTE: Uses useMemo to cache the result and prevent infinite re-renders
 * The selector only subscribes to the obligations array, not individual items
 */
export const useCategoryObligations = (category: CategoryId) => {
  // Subscribe only to the obligations array reference
  const allObligations = useObligationStore((state) => state.obligations);
  
  // Memoize the filtered and sorted result
  // Only recalculate when allObligations reference changes or category changes
  return useMemo(() => {
    // Filter by category
    const filtered = allObligations.filter((ob) => ob.category === category);
    
    // Sort by nextDate ascending, then by title
    // Create a new array before sorting to avoid mutation
    return [...filtered].sort((a, b) => {
      const dateCompare = a.nextDate.localeCompare(b.nextDate);
      if (dateCompare !== 0) return dateCompare;
      return a.title.localeCompare(b.title);
    });
  }, [allObligations, category]);
};

