export const CATEGORIES = [
  { id: "juridique", label: "Obligations juridiques" },
  { id: "fiscal", label: "Obligations fiscales" },
  { id: "social", label: "Obligations sociales" }
] as const;

export type CategoryId = typeof CATEGORIES[number]["id"];

// Legacy mapping for backwards compatibility
export interface Category {
  id: CategoryId;
  title: string;
  description: string;
}

export const CATEGORIES_LEGACY: Category[] = [
  {
    id: "juridique",
    title: "Obligations juridiques",
    description: "Assemblées, approbation des comptes, greffe, registres"
  },
  {
    id: "fiscal",
    title: "Obligations fiscales",
    description: "TVA, IS, CFE/CVAE"
  },
  {
    id: "social",
    title: "Obligations sociales",
    description: "DSN, cotisations URSSAF, registre du personnel"
  }
];

export interface CategorizedObligationRef {
  id: string;
  category: CategoryId;
}

export const CATEGORY_OBLIGATIONS: CategorizedObligationRef[] = [
  // JURIDIQUE
  { id: "approbation-comptes", category: "juridique" },
  { id: "registre-decisions", category: "juridique" },
  
  // FISCAL
  { id: "tva", category: "fiscal" },
  { id: "is", category: "fiscal" },
  { id: "cfe-cvae", category: "fiscal" },
  
  // SOCIAL
  { id: "dsn", category: "social" },
  { id: "cotisations", category: "social" },
  { id: "dpae", category: "social" }
];
