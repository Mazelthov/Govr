import type { CategoryId } from './categories';

export interface Obligation {
  id: string;
  title: string;
  description: string;
  nextDate: string;
  status: 'À faire' | 'En cours' | 'Terminé' | 'Récurrent' | 'À venir' | 'À planifier';
  category: CategoryId;
}

export interface ObligationSubstep {
  id: string;
  title: string;
  date: string;
  status: string;
}

export interface ObligationDetail extends Obligation {
  substeps: ObligationSubstep[];
}

export const obligations: Obligation[] = [
  {
    id: 'approbation-comptes',
    title: 'Approbation des comptes annuels',
    description: 'Validation des comptes annuels par l\'assemblée générale ordinaire',
    nextDate: '2025-05-31',
    status: 'À faire',
    category: 'juridique'
  },
  {
    id: 'registre-decisions',
    title: 'Registre des décisions',
    description: 'Tenue continue du registre des décisions de l\'assemblée générale et du conseil d\'administration',
    nextDate: '2025-12-31',
    status: 'Récurrent',
    category: 'juridique'
  },
  {
    id: 'tva',
    title: 'Déclarations TVA',
    description: 'Déclarations périodiques de taxe sur la valeur ajoutée',
    nextDate: '2025-03-20',
    status: 'Récurrent',
    category: 'fiscal'
  },
  {
    id: 'is',
    title: 'Déclaration d\'impôt sur les sociétés',
    description: 'Liasse fiscale et solde d\'IS',
    nextDate: '2025-05-15',
    status: 'À faire',
    category: 'fiscal'
  },
  {
    id: 'cfe-cvae',
    title: 'Déclaration CFE / CVAE',
    description: 'Déclaration de cotisation foncière des entreprises et contribution sur la valeur ajoutée des entreprises',
    nextDate: '2025-12-15',
    status: 'À faire',
    category: 'fiscal'
  },
  {
    id: 'dsn',
    title: 'Déclaration sociale nominative (DSN)',
    description: 'Préparation paie, transmission DSN et paiement des cotisations',
    nextDate: '2025-03-05',
    status: 'Récurrent',
    category: 'social'
  },
  {
    id: 'cotisations',
    title: 'Cotisations sociales',
    description: 'Déclarations et paiements URSSAF et retraite (mensuel)',
    nextDate: '2025-03-10',
    status: 'Récurrent',
    category: 'social'
  },
  {
    id: 'dpae',
    title: 'Déclaration préalable à l\'embauche (DPAE)',
    description: 'Déclaration événementielle lors de l\'embauche d\'un salarié',
    nextDate: '2025-12-31',
    status: 'À venir',
    category: 'social'
  }
];

// Données détaillées avec sous-étapes (pour la page [id])
export const obligationDetails: Record<string, ObligationDetail> = {
  'approbation-comptes': {
    id: 'approbation-comptes',
    title: 'Approbation des comptes annuels',
    description: 'Validation des comptes annuels par l\'assemblée générale ordinaire',
    nextDate: '2025-05-31',
    status: 'À faire',
    category: 'juridique',
    substeps: [
      {
        id: 'preparation-comptes',
        title: 'Préparation des comptes annuels',
        date: '2025-04-15',
        status: 'À faire'
      },
      {
        id: 'rapport-gestion',
        title: 'Rédaction du rapport de gestion',
        date: '2025-04-30',
        status: 'À faire'
      },
      {
        id: 'convocation-ago',
        title: 'Convocation AGO',
        date: '2025-05-15',
        status: 'À faire'
      },
      {
        id: 'tenue-ago',
        title: 'Tenue de l\'AGO',
        date: '2025-05-31',
        status: 'À faire'
      },
      {
        id: 'pv-ago',
        title: 'Rédaction et approbation du PV',
        date: '2025-06-05',
        status: 'À faire'
      },
      {
        id: 'depot-greffe',
        title: 'Dépôt au greffe',
        date: '2025-06-30',
        status: 'À faire'
      },
      {
        id: 'publication-bodacc',
        title: 'Publication BODACC',
        date: '2025-07-15',
        status: 'À faire'
      }
    ]
  },
  'registre-decisions': {
    id: 'registre-decisions',
    title: 'Registre des décisions',
    description: 'Tenue continue du registre des décisions de l\'assemblée générale et du conseil d\'administration',
    nextDate: '2025-12-31',
    status: 'Récurrent',
    category: 'juridique',
    substeps: [
      {
        id: 'tenue-continue',
        title: 'Tenue continue du registre',
        date: '2025-12-31',
        status: 'À faire'
      }
    ]
  },
  'tva': {
    id: 'tva',
    title: 'Déclarations TVA',
    description: 'Déclarations périodiques de taxe sur la valeur ajoutée',
    nextDate: '2025-03-20',
    status: 'Récurrent',
    category: 'fiscal',
    substeps: [
      {
        id: 'calcul-tva',
        title: 'Calcul TVA',
        date: '2025-03-15',
        status: 'À faire'
      },
      {
        id: 'declaration-tva',
        title: 'Déclaration TVA',
        date: '2025-03-20',
        status: 'À faire'
      },
      {
        id: 'paiement-tva',
        title: 'Paiement TVA',
        date: '2025-03-25',
        status: 'À faire'
      }
    ]
  },
  'is': {
    id: 'is',
    title: 'Déclaration d\'impôt sur les sociétés',
    description: 'Liasse fiscale et solde d\'IS',
    nextDate: '2025-05-15',
    status: 'À faire',
    category: 'fiscal',
    substeps: [
      {
        id: 'liasse-fiscale',
        title: 'Liasse fiscale',
        date: '2025-05-01',
        status: 'À faire'
      },
      {
        id: 'solde-is',
        title: 'Solde IS',
        date: '2025-05-15',
        status: 'À faire'
      }
    ]
  },
  'cfe-cvae': {
    id: 'cfe-cvae',
    title: 'Déclaration CFE / CVAE',
    description: 'Déclaration de cotisation foncière des entreprises et contribution sur la valeur ajoutée des entreprises',
    nextDate: '2025-12-15',
    status: 'À faire',
    category: 'fiscal',
    substeps: [
      {
        id: 'estimation-cfe',
        title: 'Estimation CFE/CVAE',
        date: '2025-12-01',
        status: 'À faire'
      },
      {
        id: 'declaration-cfe',
        title: 'Déclaration CFE/CVAE',
        date: '2025-12-10',
        status: 'À faire'
      },
      {
        id: 'paiement-cfe',
        title: 'Paiement CFE/CVAE',
        date: '2025-12-15',
        status: 'À faire'
      }
    ]
  },
  'dsn': {
    id: 'dsn',
    title: 'Déclaration sociale nominative (DSN)',
    description: 'Préparation paie, transmission DSN et paiement des cotisations',
    nextDate: '2025-03-05',
    status: 'Récurrent',
    category: 'social',
    substeps: [
      {
        id: 'preparation-paie',
        title: 'Préparation paie',
        date: '2025-03-01',
        status: 'À faire'
      },
      {
        id: 'transmission-dsn',
        title: 'DSN',
        date: '2025-03-05',
        status: 'À faire'
      },
      {
        id: 'paiement-cotisations',
        title: 'Paiement cotisations',
        date: '2025-03-15',
        status: 'À faire'
      }
    ]
  },
  'cotisations': {
    id: 'cotisations',
    title: 'Cotisations sociales',
    description: 'Déclarations et paiements URSSAF et retraite (mensuel)',
    nextDate: '2025-03-10',
    status: 'Récurrent',
    category: 'social',
    substeps: [
      {
        id: 'declaration-urssaf',
        title: 'URSSAF/Retraite',
        date: '2025-03-10',
        status: 'À faire'
      },
      {
        id: 'paiement-cotisations-sociales',
        title: 'Paiement cotisations',
        date: '2025-03-15',
        status: 'À faire'
      }
    ]
  },
  'dpae': {
    id: 'dpae',
    title: 'Déclaration préalable à l\'embauche (DPAE)',
    description: 'Déclaration événementielle lors de l\'embauche d\'un salarié',
    nextDate: '2025-12-31',
    status: 'À venir',
    category: 'social',
    substeps: [
      {
        id: 'declaration-dpae',
        title: 'Déclaration DPAE',
        date: '2025-12-31',
        status: 'À faire'
      }
    ]
  }
};
