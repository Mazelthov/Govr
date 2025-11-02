'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { ObligationSubstep } from '@/data/obligations';
import { Badge } from './Badge';
import { Drawer } from './Drawer';

interface SubstepListProps {
  substeps: ObligationSubstep[];
  getStatusBadgeVariant: (status: string) => 'default' | 'success' | 'warning' | 'info';
}

export const SubstepList: React.FC<SubstepListProps> = ({ substeps, getStatusBadgeVariant }) => {
  const [selectedSubstep, setSelectedSubstep] = useState<ObligationSubstep | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const formatDateShort = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
    });
  };

  // Obtenir la couleur selon le statut pour les effets hover
  const getStatusGlow = (status: string) => {
    if (status === 'Terminé') return 'group-hover:shadow-[0_0_12px_rgba(16,185,129,0.2)]';
    if (status === 'En cours') return 'group-hover:shadow-[0_0_12px_rgba(76,154,255,0.2)]';
    if (status === 'À faire' || status === 'À venir' || status === 'À planifier') return 'group-hover:shadow-[0_0_8px_rgba(100,116,139,0.15)]';
    return 'group-hover:shadow-[0_0_8px_rgba(234,179,8,0.15)]';
  };

  const getStatusBorder = (status: string) => {
    if (status === 'Terminé') return 'group-hover:border-emerald-400/30';
    if (status === 'En cours') return 'group-hover:border-[#4C9AFF]/30';
    if (status === 'À faire' || status === 'À venir' || status === 'À planifier') return 'group-hover:border-slate-500/20';
    return 'group-hover:border-yellow-400/20';
  };

  const handleItemClick = (substep: ObligationSubstep, event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    setSelectedSubstep(substep);
    setIsDrawerOpen(true);
  };

  return (
    <>
      <div className="space-y-0">
        {substeps.map((substep, index) => (
          <motion.div
            key={substep.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.03 }}
          >
            <motion.div
              className={`group relative bg-[#0B0F19] border border-slate-700/20 p-4 cursor-pointer transition-all duration-200 ${
                substeps.length === 1 
                  ? 'rounded-lg'
                  : index === 0 
                    ? 'rounded-t-lg' 
                    : index === substeps.length - 1 
                      ? 'rounded-b-lg border-b' 
                      : 'border-b-0'
              } ${getStatusGlow(substep.status)} ${getStatusBorder(substep.status)} hover:bg-slate-800/20 hover:border-slate-700/40`}
              onClick={(e) => handleItemClick(substep, e)}
              whileHover={{ scale: 1.005, x: 2 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-start justify-between gap-4">
                {/* Colonne gauche : Contenu principal */}
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  {/* Badge de statut (cercle) */}
                  <div className="flex-shrink-0 mt-1">
                    <div className={`w-2 h-2 rounded-full ${
                      substep.status === 'Terminé' 
                        ? 'bg-emerald-500' 
                        : substep.status === 'En cours'
                        ? 'bg-[#4C9AFF]'
                        : 'bg-slate-500'
                    } group-hover:scale-125 transition-transform duration-200`} />
                  </div>

                  {/* Informations principales */}
                  <div className="flex-1 min-w-0 space-y-2">
                    {/* Ligne 1: Titre et Badge */}
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-sm font-semibold text-slate-light group-hover:text-white transition-colors">
                        {substep.title}
                      </h3>
                      <Badge variant={getStatusBadgeVariant(substep.status)}>
                        {substep.status}
                      </Badge>
                    </div>

                    {/* Ligne 2: Date */}
                    <div className="flex items-center gap-2">
                      <svg 
                        className="w-3.5 h-3.5 text-slate-muted flex-shrink-0" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-xs text-slate-muted">
                        {formatDate(substep.date)}
                      </p>
                    </div>

                    {/* Ligne 3: Informations légales compactes */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-1.5 border-t border-slate-700/20">
                      {/* Échéance légale */}
                      <div className="flex items-center gap-1.5 min-w-0">
                        <div className="w-1 h-1 rounded-full bg-emerald-500/60 flex-shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <p className="text-[10px] text-slate-muted uppercase tracking-wider">Échéance</p>
                          <p className="text-xs text-slate-light font-medium truncate">30 jours</p>
                        </div>
                      </div>

                      {/* Quorum */}
                      <div className="flex items-center gap-1.5 min-w-0">
                        <div className="w-1 h-1 rounded-full bg-[#4C9AFF]/60 flex-shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <p className="text-[10px] text-slate-muted uppercase tracking-wider">Quorum</p>
                          <p className="text-xs text-slate-light font-medium truncate">Majorité simple</p>
                        </div>
                      </div>

                      {/* Majorité requise */}
                      <div className="flex items-center gap-1.5 min-w-0">
                        <div className="w-1 h-1 rounded-full bg-yellow-500/60 flex-shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <p className="text-[10px] text-slate-muted uppercase tracking-wider">Majorité</p>
                          <p className="text-xs text-slate-light font-medium truncate">50% + 1</p>
                        </div>
                      </div>

                      {/* Documents */}
                      <div className="flex items-center gap-1.5 min-w-0">
                        <svg 
                          className="w-3 h-3 text-slate-muted flex-shrink-0 mt-0.5" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <div className="min-w-0">
                          <p className="text-[10px] text-slate-muted uppercase tracking-wider">Documents</p>
                          <p className="text-xs text-slate-light font-medium truncate">À venir</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Colonne droite : Icône chevron */}
                <div className="flex-shrink-0 flex items-center">
                  <div className="text-slate-muted group-hover:text-slate-light transition-colors">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Divider (seulement si pas dernier) */}
              {index < substeps.length - 1 && (
                <div className="absolute bottom-0 left-0 right-0 h-px bg-slate-700/20" />
              )}
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Drawer */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedSubstep(null);
        }}
        substep={selectedSubstep}
      />
    </>
  );
};
