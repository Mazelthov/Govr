'use client';

import React from 'react';
import { Button } from './Button';
import { Badge } from './Badge';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-navy border border-slate-muted/20 rounded-xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-muted/10">
          <h2 className="text-xl font-semibold text-slate-light">{title}</h2>
          <button
            onClick={onClose}
            className="text-slate-muted hover:text-slate-light transition-colors text-2xl leading-none"
          >
            ×
          </button>
        </div>
        
        {/* Body */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

interface ObligationModalProps {
  isOpen: boolean;
  onClose: () => void;
  obligation: {
    titre: string;
    date: string;
    statut: string;
  } | null;
  onStatutChange?: (statut: string) => void;
}

export const ObligationModal: React.FC<ObligationModalProps> = ({ 
  isOpen, 
  onClose, 
  obligation,
  onStatutChange 
}) => {
  if (!obligation) return null;

  const getStatutBadgeVariant = (statut: string) => {
    if (statut === 'Terminé') return 'success';
    if (statut === 'En cours') return 'info';
    return 'default';
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={obligation.titre}>
      <div className="space-y-6">
        {/* Statut actuel */}
        <div>
          <p className="text-sm text-slate-muted mb-2">Statut actuel</p>
          <Badge variant={getStatutBadgeVariant(obligation.statut)}>
            {obligation.statut}
          </Badge>
        </div>

        {/* Date */}
        <div>
          <p className="text-sm text-slate-muted mb-1">Date échéance</p>
          <p className="text-slate-light">{new Date(obligation.date).toLocaleDateString('fr-FR', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
          })}</p>
        </div>

        {/* Détails placeholder */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-muted/10">
          <div>
            <p className="text-sm text-slate-muted mb-1">Quorum</p>
            <p className="text-slate-light">Majorité simple</p>
          </div>
          <div>
            <p className="text-sm text-slate-muted mb-1">Majorité</p>
            <p className="text-slate-light">50% + 1 voix</p>
          </div>
          <div>
            <p className="text-sm text-slate-muted mb-1">Délai</p>
            <p className="text-slate-light">30 jours</p>
          </div>
          <div>
            <p className="text-sm text-slate-muted mb-1">Organe</p>
            <p className="text-slate-light">AGO</p>
          </div>
        </div>

        {/* Documents */}
        <div className="pt-4 border-t border-slate-muted/10">
          <p className="text-sm text-slate-muted mb-2">Documents requis</p>
          <ul className="space-y-1">
            <li className="text-slate-light flex items-center gap-2">
              <span className="text-slate-muted">•</span>
              <span>Ordre du jour</span>
            </li>
            <li className="text-slate-light flex items-center gap-2">
              <span className="text-slate-muted">•</span>
              <span>Comptes annuels</span>
            </li>
            <li className="text-slate-light flex items-center gap-2">
              <span className="text-slate-muted">•</span>
              <span>Rapport de gestion</span>
            </li>
          </ul>
        </div>

        {/* Actions statut */}
        {onStatutChange && (
          <div className="pt-4 border-t border-slate-muted/10">
            <p className="text-sm text-slate-muted mb-3">Changer le statut</p>
            <div className="flex gap-2">
              <Button 
                variant="secondary" 
                onClick={() => onStatutChange('À faire')}
                className="flex-1"
              >
                À faire
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => onStatutChange('En cours')}
                className="flex-1"
              >
                En cours
              </Button>
              <Button 
                variant="secondary" 
                onClick={() => onStatutChange('Terminé')}
                className="flex-1"
              >
                Terminé
              </Button>
            </div>
          </div>
        )}

        {/* Bouton fermer */}
        <div className="pt-4 border-t border-slate-muted/10">
          <Button variant="primary" onClick={onClose} className="w-full">
            Fermer
          </Button>
        </div>
      </div>
    </Modal>
  );
};

