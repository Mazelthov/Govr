'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ObligationSubstep } from '@/data/obligations';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  substep: ObligationSubstep | null;
}

export const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, substep }) => {
  if (!substep) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[#141924] border-l border-slate-700/50 shadow-2xl flex flex-col"
            data-drawer
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-700/30">
              <div>
                <h2 className="text-lg font-semibold text-slate-light">{substep.title}</h2>
                <p className="text-sm text-slate-muted mt-1">{formatDate(substep.date)}</p>
              </div>
              <button
                onClick={onClose}
                className="text-slate-muted hover:text-slate-light transition-colors text-2xl leading-none p-2 hover:bg-slate-800/50 rounded-lg"
              >
                ×
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Status */}
              <div>
                <h3 className="text-xs font-semibold text-slate-muted uppercase tracking-wide mb-3">
                  Statut
                </h3>
                <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/50">
                  <span className="text-sm font-medium text-slate-light">{substep.status}</span>
                </div>
              </div>

              {/* Informations légales */}
              <div>
                <h3 className="text-xs font-semibold text-slate-muted uppercase tracking-wide mb-3">
                  Informations légales
                </h3>
                <div className="space-y-3">
                  <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700/30">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs text-slate-muted">Échéance légale</span>
                      <span className="text-sm font-medium text-slate-light">30 jours</span>
                    </div>
                    <p className="text-xs text-slate-muted mt-1">
                      Délai réglementaire pour accomplir cette étape
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700/30">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs text-slate-muted">Quorum</span>
                      <span className="text-sm font-medium text-slate-light">Majorité simple</span>
                    </div>
                    <p className="text-xs text-slate-muted mt-1">
                      Quorum nécessaire pour valider cette étape
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700/30">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs text-slate-muted">Majorité requise</span>
                      <span className="text-sm font-medium text-slate-light">50% + 1 voix</span>
                    </div>
                    <p className="text-xs text-slate-muted mt-1">
                      Majorité nécessaire pour adoption
                    </p>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div>
                <h3 className="text-xs font-semibold text-slate-muted uppercase tracking-wide mb-3">
                  Documents
                </h3>
                <div className="space-y-2">
                  <div className="p-3 rounded-lg bg-slate-800/30 border border-slate-700/30 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-700/50 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-slate-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-light truncate">Document principal</p>
                      <p className="text-xs text-slate-muted">À générer</p>
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-800/30 border border-slate-700/30 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-700/50 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-slate-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-light truncate">Annexes</p>
                      <p className="text-xs text-slate-muted">À compléter</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Délais */}
              <div>
                <h3 className="text-xs font-semibold text-slate-muted uppercase tracking-wide mb-3">
                  Délais
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800/30 border border-slate-700/30">
                    <span className="text-sm text-slate-muted">Date limite</span>
                    <span className="text-sm font-medium text-slate-light">{formatDate(substep.date)}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800/30 border border-slate-700/30">
                    <span className="text-sm text-slate-muted">Jours restants</span>
                    <span className="text-sm font-medium text-emerald-400">
                      {Math.max(0, Math.ceil((new Date(substep.date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

