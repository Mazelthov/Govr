'use client';

import { useState } from 'react';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { ObligationModal } from '@/components/Modal';
import { TimelineBar } from '@/components/TimelineBar';

interface Obligation {
  id: number;
  titre: string;
  date: string;
  statut: string;
}

const obligationsData: Obligation[] = [
  { id: 1, titre: 'Convocation AGO', date: '2025-03-15', statut: 'À faire' },
  { id: 2, titre: 'Tenue AGO', date: '2025-04-30', statut: 'À faire' },
  { id: 3, titre: 'Approbation des comptes', date: '2025-04-30', statut: 'À faire' },
  { id: 4, titre: 'Dépôt des comptes', date: '2025-05-31', statut: 'En cours' },
  { id: 5, titre: 'Publication légale', date: '2025-06-15', statut: 'À faire' },
];

export default function ObligationsPage() {
  const [view, setView] = useState<'timeline' | 'list'>('timeline');
  const [obligations, setObligations] = useState<Obligation[]>(obligationsData);
  const [selectedObligation, setSelectedObligation] = useState<Obligation | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleObligationClick = (obligation: Obligation) => {
    setSelectedObligation(obligation);
    setIsModalOpen(true);
  };

  const handleStatutChange = (statut: string) => {
    if (!selectedObligation) return;
    setObligations(obligations.map(o => 
      o.id === selectedObligation.id ? { ...o, statut } : o
    ));
    setSelectedObligation({ ...selectedObligation, statut });
  };

  const getStatutBadgeVariant = (statut: string) => {
    if (statut === 'Terminé') return 'success';
    if (statut === 'En cours') return 'info';
    return 'default';
  };

  return (
    <div className="min-h-screen bg-navy p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header avec toggle */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-light mb-2">
                Obligations en cours
              </h1>
              <p className="text-slate-muted">
                Suivez vos échéances juridiques
              </p>
            </div>
            
            {/* Toggle */}
            <div className="flex items-center gap-2 bg-white/5 p-1 rounded-lg">
              <button
                onClick={() => setView('timeline')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  view === 'timeline'
                    ? 'bg-accent text-white'
                    : 'text-slate-muted hover:text-slate-light'
                }`}
              >
                Timeline
              </button>
              <button
                onClick={() => setView('list')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  view === 'list'
                    ? 'bg-accent text-white'
                    : 'text-slate-muted hover:text-slate-light'
                }`}
              >
                Liste
              </button>
            </div>
          </div>
        </div>

        {/* Vue Timeline (Gantt) */}
        {view === 'timeline' && (
          <Card className="p-6">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-slate-light mb-4">
                Calendrier des obligations
              </h2>
              {/* Légende des mois */}
              <div className="grid grid-cols-12 gap-1 mb-4">
                {['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'].map((mois, i) => (
                  <div key={i} className="text-center">
                    <span className="text-xs text-slate-muted">{mois}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Barres Gantt */}
            <div className="space-y-2">
              {obligations.map((obligation) => (
                <TimelineBar
                  key={obligation.id}
                  obligation={obligation}
                  onClick={() => handleObligationClick(obligation)}
                />
              ))}
            </div>
          </Card>
        )}

        {/* Vue Liste */}
        {view === 'list' && (
          <div className="grid gap-4">
            {obligations.map((obligation) => (
              <Card
                key={obligation.id}
                onClick={() => handleObligationClick(obligation)}
                className="cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-light mb-2">
                      {obligation.titre}
                    </h3>
                    <p className="text-sm text-slate-muted">
                      {new Date(obligation.date).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                  <Badge variant={getStatutBadgeVariant(obligation.statut)}>
                    {obligation.statut}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Modale */}
      <ObligationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        obligation={selectedObligation}
        onStatutChange={handleStatutChange}
      />
    </div>
  );
}

