'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Badge } from '@/components/Badge';
import { Select } from '@/components/ui/Select';
import { useObligationStore } from '@/lib/store/obligations';
import type { ObligationDetail } from '@/data/obligations';
import { CATEGORIES } from '@/data/categories';
import type { CategoryId } from '@/data/categories';

type FormeSociale = 'SARL' | 'SAS' | 'SA' | 'SCI' | null;
type TypeOperation = 'modification-statuts' | 'augmentation-capital' | 'transfert-siege' | 'changement-dirigeant' | null;

interface Operation {
  id: number;
  label: string;
  formeSociale?: FormeSociale;
}

const operationsByForme: Record<string, Operation[]> = {
  SARL: [
    { id: 1, label: 'Modification des statuts', formeSociale: 'SARL' },
    { id: 2, label: 'Augmentation de capital', formeSociale: 'SARL' },
    { id: 3, label: "Transfert de siège social", formeSociale: 'SARL' },
    { id: 4, label: 'Changement de dirigeant', formeSociale: 'SARL' },
  ],
  SAS: [
    { id: 1, label: 'Modification des statuts', formeSociale: 'SAS' },
    { id: 2, label: 'Augmentation de capital', formeSociale: 'SAS' },
    { id: 3, label: 'Transfert de siège social', formeSociale: 'SAS' },
    { id: 4, label: 'Changement de président', formeSociale: 'SAS' },
  ],
  SA: [
    { id: 1, label: 'Modification des statuts', formeSociale: 'SA' },
    { id: 2, label: 'Augmentation de capital', formeSociale: 'SA' },
    { id: 3, label: 'Transfert de siège social', formeSociale: 'SA' },
    { id: 4, label: 'Changement de DG', formeSociale: 'SA' },
  ],
  SCI: [
    { id: 1, label: 'Modification des statuts', formeSociale: 'SCI' },
    { id: 2, label: 'Modification du patrimoine', formeSociale: 'SCI' },
    { id: 3, label: 'Changement de gérant', formeSociale: 'SCI' },
  ],
};

const planningEtapes = [
  { id: 1, label: 'Préparation des documents', delai: '7 jours', statut: 'à faire' },
  { id: 2, label: 'Assemblée générale', delai: '21 jours', statut: 'à faire' },
  { id: 3, label: 'Dépôt au greffe', delai: '30 jours', statut: 'à faire' },
  { id: 4, label: 'Publication légale', delai: '15 jours', statut: 'à faire' },
];

export default function NouvelleOperationPage() {
  const router = useRouter();
  const addObligation = useObligationStore((state) => state.addObligation);
  const [formeSociale, setFormeSociale] = useState<FormeSociale>(null);
  const [typeOperation, setTypeOperation] = useState<TypeOperation>(null);
  const [category, setCategory] = useState<CategoryId>('juridique');
  const [showPlanning, setShowPlanning] = useState(false);

  const operationsDisponibles = formeSociale ? operationsByForme[formeSociale] || [] : [];

  const handleFormeSelect = (forme: FormeSociale) => {
    setFormeSociale(forme);
    setTypeOperation(null);
    setShowPlanning(false);
  };

  const handleTypeSelect = (type: TypeOperation) => {
    setTypeOperation(type);
  };

  const generateSlug = (text: string): string => {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const addDays = (date: Date, days: number): string => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result.toISOString().split('T')[0];
  };

  const handleValider = () => {
    if (formeSociale && typeOperation) {
      setShowPlanning(true);
    }
  };

  const handleCreateObligation = () => {
    if (!formeSociale || !typeOperation) return;

    // Get operation label (use first available for now, as typeOperation doesn't match exactly)
    const operationLabel = operationsDisponibles[0]?.label || 'Opération juridique';

    // Generate ID slug
    const timestamp = Date.now();
    const baseSlug = generateSlug(`${formeSociale}-${operationLabel}`);
    const obligationId = `${baseSlug}-${timestamp}`;

    // Calculate dates (starting from today)
    const today = new Date();
    const date1 = addDays(today, 7);   // 7 days
    const date2 = addDays(today, 21);  // 21 days
    const date3 = addDays(today, 30);  // 30 days

    // Create obligation with ~3 substeps
    const newObligation: ObligationDetail = {
      id: obligationId,
      title: `${operationLabel} - ${formeSociale}`,
      description: `Opération de ${operationLabel.toLowerCase()} pour une société de forme ${formeSociale}`,
      nextDate: date3, // Last substep date
      status: 'À faire',
      category: category,
      substeps: [
        {
          id: `${obligationId}-step-1`,
          title: planningEtapes[0]?.label || 'Préparation des documents',
          date: date1,
          status: 'À faire',
        },
        {
          id: `${obligationId}-step-2`,
          title: planningEtapes[1]?.label || 'Assemblée générale',
          date: date2,
          status: 'À faire',
        },
        {
          id: `${obligationId}-step-3`,
          title: planningEtapes[2]?.label || 'Dépôt au greffe',
          date: date3,
          status: 'À faire',
        },
      ],
    };

    // Add to store
    addObligation(newObligation);

    // Redirect to obligations page
    router.push('/obligations');
  };

  const handleRetour = () => {
    if (showPlanning) {
      setShowPlanning(false);
    } else if (typeOperation) {
      setTypeOperation(null);
    } else if (formeSociale) {
      setFormeSociale(null);
    }
  };

  return (
    <div className="min-h-screen bg-navy p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-light mb-2">
            Nouvelle opération
          </h1>
          <p className="text-slate-muted">
            Créez un nouveau dossier juridique
          </p>
        </div>

        {/* Section 1: Forme sociale */}
        {!formeSociale && !showPlanning && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-slate-light mb-6">
              1. Sélectionnez la forme sociale
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {['SARL', 'SAS', 'SA', 'SCI'].map((forme) => (
                <button
                  key={forme}
                  onClick={() => handleFormeSelect(forme as FormeSociale)}
                  className="p-6 border-2 border-slate-muted/20 rounded-lg text-left transition-all hover:border-accent/50 hover:bg-white/5"
                >
                  <h3 className="text-lg font-semibold text-slate-light mb-2">
                    {forme}
                  </h3>
                  <p className="text-sm text-slate-muted">
                    Société à Responsabilité Limitée
                  </p>
                </button>
              ))}
            </div>
          </Card>
        )}

        {/* Section 2: Type d'opération */}
        {formeSociale && !typeOperation && !showPlanning && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-slate-light">
                2. Sélectionnez le type d&apos;opération
              </h2>
              <Button variant="ghost" onClick={handleRetour}>
                ← Retour
              </Button>
            </div>
            <div className="mb-4">
              <p className="text-sm text-slate-muted mb-4">
                Forme sociale : <span className="text-slate-light font-medium">{formeSociale}</span>
              </p>
            </div>
            <div className="space-y-3">
              {operationsDisponibles.map((operation) => (
                <button
                  key={operation.id}
                  onClick={() => handleTypeSelect(`modification-statuts` as TypeOperation)}
                  className="w-full p-4 border-2 border-slate-muted/20 rounded-lg text-left transition-all hover:border-accent/50 hover:bg-white/5"
                >
                  <h3 className="text-base font-semibold text-slate-light">
                    {operation.label}
                  </h3>
                </button>
              ))}
            </div>
          </Card>
        )}

        {/* Section 3: Planning résultat */}
        {formeSociale && typeOperation && !showPlanning && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-slate-light">
                3. Confirmation
              </h2>
              <Button variant="ghost" onClick={handleRetour}>
                ← Retour
              </Button>
            </div>
            <div className="space-y-4 mb-6">
              <div className="p-4 bg-white/5 rounded-lg">
                <p className="text-sm text-slate-muted mb-1">Forme sociale</p>
                <p className="text-slate-light font-medium">{formeSociale}</p>
              </div>
              <div className="p-4 bg-white/5 rounded-lg">
                <p className="text-sm text-slate-muted mb-1">Type d&apos;opération</p>
                <p className="text-slate-light font-medium">Modification des statuts</p>
              </div>
              <div className="p-4 bg-white/5 rounded-lg">
                <label className="text-sm text-slate-muted mb-2 block">Catégorie</label>
                <Select
                  value={category}
                  onValueChange={(value) => setCategory(value as CategoryId)}
                  options={CATEGORIES.map((cat) => ({
                    value: cat.id,
                    label: cat.label
                  }))}
                />
              </div>
            </div>
            <Button variant="primary" onClick={handleValider} className="w-full">
              Générer le planning
            </Button>
          </Card>
        )}

        {/* Planning affiché */}
        {showPlanning && (
          <Card className="p-6">
            <div className="mb-6">
              <Button variant="ghost" onClick={handleRetour} className="mb-4">
                ← Nouvelle opération
              </Button>
              <h2 className="text-2xl font-bold text-slate-light mb-2">
                Planning généré
              </h2>
              <p className="text-slate-muted">
                Voici les étapes prévues pour votre opération
              </p>
            </div>

            {/* Timeline verticale */}
            <div className="space-y-6">
              {planningEtapes.map((etape, index) => (
                <div key={etape.id} className="flex gap-4">
                  {/* Timeline line */}
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                      index === 0 
                        ? 'bg-accent/20 text-accent border-2 border-accent' 
                        : 'bg-white/10 text-slate-muted border-2 border-slate-muted/30'
                    }`}>
                      {index + 1}
                    </div>
                    {index < planningEtapes.length - 1 && (
                      <div className="w-0.5 h-16 bg-slate-muted/20 mt-2" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-8">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-slate-light">
                        {etape.label}
                      </h3>
                      <Badge variant="default">{etape.statut}</Badge>
                    </div>
                    <p className="text-sm text-slate-muted">
                      Délai estimé : {etape.delai}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-accent/10 border border-accent/20 rounded-lg mb-6">
              <p className="text-sm text-accent">
                💡 Ce planning est indicatif. Les délais réels peuvent varier selon votre situation.
              </p>
            </div>

            <Button variant="primary" onClick={handleCreateObligation} className="w-full">
              Créer l'obligation
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}

