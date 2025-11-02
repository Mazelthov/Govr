import type { CategoryId } from "./categories";

export interface Substep {
  id: string;
  title: string;
  date: string;
  status: "À faire" | "En cours" | "Terminé";
}

export interface Obligation {
  id: string;
  title: string;
  description: string;
  nextDate: string;
  status: "À faire" | "En cours" | "Terminé" | "Récurrent" | "À venir";
  category: CategoryId;
  substeps: Substep[];
}

export const defaultObligations: Obligation[] = [
  // JURIDIQUE
  {
    id: "approbation-comptes",
    title: "Approbation des comptes annuels",
    description: "Validation des comptes annuels par l'assemblée générale ordinaire",
    nextDate: "2025-05-31",
    status: "À faire",
    category: "juridique",
    substeps: [
      { id: "prep", title: "Préparation des comptes", date: "2025-04-15", status: "À faire" },
      { id: "audit", title: "Audit / vérification", date: "2025-04-30", status: "À faire" },
      { id: "convocation", title: "Convocation AGO", date: "2025-05-15", status: "À faire" },
      { id: "ago", title: "Tenue de l'Assemblée Générale Ordinaire", date: "2025-05-31", status: "À faire" },
      { id: "pv", title: "Rédaction du procès-verbal", date: "2025-06-05", status: "À faire" },
      { id: "depot", title: "Dépôt des comptes au greffe", date: "2025-06-15", status: "À faire" },
      { id: "publication", title: "Publication (BODACC)", date: "2025-06-20", status: "À faire" }
    ]
  },
  {
    id: "registre-decisions",
    title: "Registre des décisions",
    description: "Tenue continue du registre des décisions de l'assemblée générale et du conseil d'administration",
    nextDate: "2025-12-31",
    status: "Récurrent",
    category: "juridique",
    substeps: [
      { id: "tenue", title: "Tenue continue du registre", date: "2025-12-31", status: "À faire" }
    ]
  },
  
  // FISCAL
  {
    id: "tva",
    title: "Déclarations TVA",
    description: "Déclarations périodiques de taxe sur la valeur ajoutée",
    nextDate: "2025-03-20",
    status: "Récurrent",
    category: "fiscal",
    substeps: [
      { id: "calc", title: "Calcul TVA", date: "2025-03-15", status: "À faire" },
      { id: "decla", title: "Déclaration TVA", date: "2025-03-20", status: "À faire" },
      { id: "paiement", title: "Paiement TVA", date: "2025-03-25", status: "À faire" }
    ]
  },
  {
    id: "is",
    title: "Déclaration d'impôt sur les sociétés",
    description: "Liasse fiscale et solde d'IS",
    nextDate: "2025-05-15",
    status: "À faire",
    category: "fiscal",
    substeps: [
      { id: "prep-is", title: "Préparation liasse fiscale", date: "2025-04-30", status: "À faire" },
      { id: "decla-is", title: "Déclaration IS", date: "2025-05-15", status: "À faire" },
      { id: "solde-is", title: "Paiement solde IS", date: "2025-05-20", status: "À faire" }
    ]
  },
  {
    id: "cfe-cvae",
    title: "Déclaration CFE / CVAE",
    description: "Déclaration de cotisation foncière des entreprises et contribution sur la valeur ajoutée des entreprises",
    nextDate: "2025-12-15",
    status: "À faire",
    category: "fiscal",
    substeps: [
      { id: "estimation-cfe", title: "Estimation CFE/CVAE", date: "2025-11-01", status: "À faire" },
      { id: "declaration-cfe", title: "Déclaration CFE/CVAE", date: "2025-12-10", status: "À faire" },
      { id: "paiement-cfe", title: "Paiement CFE/CVAE", date: "2025-12-15", status: "À faire" }
    ]
  },
  
  // SOCIAL
  {
    id: "dsn",
    title: "Déclaration sociale nominative (DSN)",
    description: "Préparation paie, transmission DSN et paiement des cotisations",
    nextDate: "2025-03-05",
    status: "Récurrent",
    category: "social",
    substeps: [
      { id: "prep-paie", title: "Préparation paie", date: "2025-03-01", status: "À faire" },
      { id: "dsn", title: "Transmission DSN", date: "2025-03-05", status: "À faire" },
      { id: "cotisations", title: "Paiement cotisations", date: "2025-03-10", status: "À faire" }
    ]
  },
  {
    id: "cotisations",
    title: "Cotisations sociales",
    description: "Déclarations et paiements URSSAF et retraite (mensuel)",
    nextDate: "2025-03-10",
    status: "Récurrent",
    category: "social",
    substeps: [
      { id: "urssaf", title: "Déclaration URSSAF", date: "2025-03-05", status: "À faire" },
      { id: "retraite", title: "Déclaration retraite", date: "2025-03-05", status: "À faire" },
      { id: "paiement", title: "Paiement cotisations", date: "2025-03-10", status: "À faire" }
    ]
  },
  {
    id: "dpae",
    title: "Déclaration préalable à l'embauche (DPAE)",
    description: "Déclaration événementielle lors de l'embauche d'un salarié",
    nextDate: "2025-12-31",
    status: "À venir",
    category: "social",
    substeps: [
      { id: "decla", title: "Déclaration DPAE", date: "2025-12-31", status: "À faire" }
    ]
  }
];

