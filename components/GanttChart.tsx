'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ObligationSubstep } from '@/data/obligations';
import { Drawer } from './Drawer';

interface GanttChartProps {
  substeps: ObligationSubstep[];
  onBarClick?: (substep: ObligationSubstep) => void;
}

interface TimelineTooltipProps {
  substep: ObligationSubstep;
  position: { x: number; y: number };
  isPinned?: boolean;
  onClose: () => void;
}

const TimelineTooltip: React.FC<TimelineTooltipProps> = ({ substep, position, isPinned = false, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 10 }}
      transition={{ duration: 0.15 }}
      className={`fixed z-50 bg-[#1A1F2E] border border-slate-700/50 rounded-lg p-3 shadow-2xl min-w-[240px] ${isPinned ? 'pointer-events-auto' : 'pointer-events-none'}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y - 160}px`,
        transform: 'translateX(-50%)',
      }}
    >
      <div className="space-y-2">
        <div>
          <h4 className="text-sm font-semibold text-slate-light mb-0.5">{substep.title}</h4>
          <p className="text-xs text-slate-muted">
            {new Date(substep.date).toLocaleDateString('fr-FR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
        </div>
        
        <div className="pt-2 border-t border-slate-700/50 space-y-1.5">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-muted">Échéance légale</span>
            <span className="text-xs text-slate-light font-medium">30 jours</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-muted">Quorum</span>
            <span className="text-xs text-slate-light font-medium">Majorité simple</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-muted">Majorité requise</span>
            <span className="text-xs text-slate-light font-medium">50% + 1 voix</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const GanttChart: React.FC<GanttChartProps> = ({ substeps, onBarClick }) => {
  const [hoveredSubstep, setHoveredSubstep] = useState<{
    substep: ObligationSubstep;
    position: { x: number; y: number };
  } | null>(null);
  const [pinnedTooltip, setPinnedTooltip] = useState<{
    substep: ObligationSubstep;
    position: { x: number; y: number };
  } | null>(null);
  const [selectedSubstep, setSelectedSubstep] = useState<ObligationSubstep | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, scrollLeft: 0 });

  // Obtenir l'année courante (ou celle de la première date)
  const currentYear = useMemo(() => {
    if (substeps.length === 0) return new Date().getFullYear();
    const firstDate = new Date(substeps[0].date);
    return firstDate.getFullYear();
  }, [substeps]);

  // Générer 12 mois fixes (Jan-Dec) pour l'année
  const months = useMemo(() => {
    const monthLabels = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
    return monthLabels.map((label, index) => {
      const date = new Date(currentYear, index, 1);
      const daysInMonth = new Date(currentYear, index + 1, 0).getDate();
      return {
        label,
        monthIndex: index,
        date,
        daysInMonth,
        startDay: index === 0 ? 0 : monthLabels.slice(0, index).reduce((sum, _, i) => {
          return sum + new Date(currentYear, i + 1, 0).getDate();
        }, 0),
      };
    });
  }, [currentYear]);

  // Calculer la position d'une barre selon son mois
  const getSubstepPosition = (substep: ObligationSubstep): { monthIndex: number; dayInMonth: number } => {
    const date = new Date(substep.date);
    const monthIndex = date.getMonth();
    const dayInMonth = date.getDate();
    return { monthIndex, dayInMonth };
  };

  // Obtenir la couleur selon le statut
  const getStatusColor = (status: string) => {
    if (status === 'Terminé') return 'bg-emerald-500';
    if (status === 'En cours') return 'bg-[#4C9AFF]';
    if (status === 'À faire' || status === 'À venir' || status === 'À planifier') return 'bg-slate-600';
    return 'bg-yellow-500/60';
  };

  const getStatusGlow = (status: string) => {
    if (status === 'Terminé') return 'shadow-[0_0_12px_rgba(16,185,129,0.25)]';
    if (status === 'En cours') return 'shadow-[0_0_12px_rgba(76,154,255,0.25)]';
    if (status === 'À faire' || status === 'À venir' || status === 'À planifier') return 'shadow-[0_0_8px_rgba(100,116,139,0.15)]';
    return 'shadow-[0_0_8px_rgba(234,179,8,0.15)]';
  };

  // Handle drag pour le scroll
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setDragStart({
      x: e.pageX - scrollContainerRef.current.offsetLeft,
      scrollLeft: scrollContainerRef.current.scrollLeft,
    });
    scrollContainerRef.current.style.cursor = 'grabbing';
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - dragStart.x) * 1.5;
    scrollContainerRef.current.scrollLeft = dragStart.scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = 'grab';
    }
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = 'grab';
    }
  };

  // Gérer le scroll avec la molette
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        container.scrollLeft += e.deltaY;
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, []);

  // Fermer le tooltip si on clique en dehors
  useEffect(() => {
    if (!pinnedTooltip) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Ne pas fermer si on clique sur le drawer
      if (target.closest('[data-drawer]')) return;
      if (!target.closest('[data-tooltip]')) {
        setPinnedTooltip(null);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [pinnedTooltip]);

  const handleBarHover = (
    event: React.MouseEvent<HTMLDivElement>,
    substep: ObligationSubstep
  ) => {
    if (pinnedTooltip && pinnedTooltip.substep.id !== substep.id) return; // Ne pas changer le tooltip si un est déjà épinglé pour un autre substep
    
    const rect = event.currentTarget.getBoundingClientRect();
    const position = {
      x: rect.left + rect.width / 2,
      y: rect.top,
    };
    
    if (pinnedTooltip && pinnedTooltip.substep.id === substep.id) {
      // Mettre à jour la position du tooltip épinglé
      setPinnedTooltip({ substep, position });
    } else {
      setHoveredSubstep({ substep, position });
    }
  };

  const handleBarLeave = () => {
    if (!pinnedTooltip) {
      setHoveredSubstep(null);
    }
  };

  const handleBarClick = (substep: ObligationSubstep, event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    
    // Pin le tooltip si on est en hover
    if (hoveredSubstep && hoveredSubstep.substep.id === substep.id) {
      const rect = event.currentTarget.getBoundingClientRect();
      setPinnedTooltip({
        substep,
        position: {
          x: rect.left + rect.width / 2,
          y: rect.top,
        },
      });
    }
    
    // Ouvrir le drawer
    setSelectedSubstep(substep);
    setIsDrawerOpen(true);
    if (onBarClick) {
      onBarClick(substep);
    }
  };

  const monthWidth = 120; // Largeur fixe par mois
  const totalTimelineWidth = monthWidth * 12;

  return (
    <>
      <div className="w-full relative" style={{ background: '#0B0F19' }}>
        {/* Container avec custom scroll (sans scrollbar visible) */}
        <div
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          className="overflow-x-auto overflow-y-visible cursor-grab active:cursor-grabbing hide-scrollbar"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
          onScroll={() => {
            // Reset hover on scroll
            if (!pinnedTooltip) {
              setHoveredSubstep(null);
            }
          }}
        >

          <div className="flex" style={{ minWidth: `${totalTimelineWidth + 280}px` }}>
            {/* Colonne gauche sticky pour les labels */}
            <div className="sticky left-0 z-30 bg-[#0B0F19] flex-shrink-0 border-r border-slate-700/20" style={{ width: '280px' }}>
              {/* Header spacer */}
              <div className="sticky top-0 z-20 bg-[#0B0F19]/98 backdrop-blur-sm border-b border-slate-700/20" style={{ height: '56px' }}>
                <div className="flex items-center h-full px-4">
                  <span className="text-xs font-semibold text-slate-muted uppercase tracking-wider">
                    {currentYear}
                  </span>
                </div>
              </div>
              
              {/* Labels des étapes */}
              <div className="space-y-2 py-3 px-4">
                {substeps.map((substep, index) => (
                  <motion.div
                    key={substep.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.03 }}
                    className="flex items-center"
                    style={{ height: '44px' }}
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-light leading-tight">
                        {substep.title}
                      </p>
                      <p className="text-xs text-slate-muted mt-0.5">
                        {new Date(substep.date).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Zone timeline */}
            <div className="flex-1 min-w-0">
              {/* Header avec mois sticky */}
              <div className="sticky top-0 z-20 bg-[#0B0F19]/98 backdrop-blur-sm border-b border-slate-700/20 mb-3">
                <div className="relative flex" style={{ height: '56px', width: `${totalTimelineWidth}px` }}>
                  {/* Lignes de grille verticales fines (début de chaque mois) */}
                  {months.map((month, idx) => (
                    <React.Fragment key={idx}>
                      <div
                        className="absolute top-0 bottom-0 w-px bg-slate-700/15"
                        style={{ left: `${idx * monthWidth}px` }}
                      />
                    </React.Fragment>
                  ))}
                  
                  {/* Labels des mois */}
                  {months.map((month, idx) => (
                    <div
                      key={idx}
                      className="absolute top-0 bottom-0 flex items-center justify-center"
                      style={{
                        left: `${idx * monthWidth}px`,
                        width: `${monthWidth}px`,
                      }}
                    >
                      <span className="text-xs font-medium text-slate-muted uppercase tracking-wider">
                        {month.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Zone principale du Gantt */}
              <div 
                className="relative" 
                style={{ 
                  minHeight: `${substeps.length * 56 + 16}px`,
                  width: `${totalTimelineWidth}px`
                }}
              >
                {/* Lignes de grille verticales fines pour les barres */}
                <div className="absolute inset-0">
                  {months.map((month, idx) => (
                    <div
                      key={idx}
                      className="absolute top-0 bottom-0 w-px bg-slate-700/8"
                      style={{ left: `${idx * monthWidth}px` }}
                    />
                  ))}
                </div>

                {/* Barres des sous-étapes */}
                <div className="relative space-y-2 py-2">
                  {substeps.map((substep, index) => {
                    const { monthIndex } = getSubstepPosition(substep);
                    const month = months[monthIndex];

                    return (
                      <motion.div
                        key={substep.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.04 }}
                        className="flex items-center relative"
                        style={{ height: '44px' }}
                      >
                        {/* Barre pill qui s'étend sur le mois */}
                        <div
                          className={`absolute h-7 rounded-full ${getStatusColor(substep.status)} ${getStatusGlow(substep.status)} cursor-pointer flex items-center justify-center px-3 transition-all duration-200 border border-white/10`}
                          style={{
                            left: `${monthIndex * monthWidth + (monthWidth * 0.1)}px`,
                            width: `${monthWidth * 0.8}px`,
                          }}
                          onMouseEnter={(e) => handleBarHover(e, substep)}
                          onMouseLeave={handleBarLeave}
                          onClick={(e) => handleBarClick(substep, e)}
                          data-tooltip
                        >
                          <span className="text-[10px] font-medium text-white/90 truncate">
                            {new Date(substep.date).toLocaleDateString('fr-FR', {
                              day: 'numeric',
                              month: 'short',
                            })}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tooltip */}
        <AnimatePresence>
          {(hoveredSubstep || pinnedTooltip) && (
            <TimelineTooltip
              substep={(pinnedTooltip || hoveredSubstep)!.substep}
              position={(pinnedTooltip || hoveredSubstep)!.position}
              isPinned={!!pinnedTooltip}
              onClose={() => {
                setPinnedTooltip(null);
                setHoveredSubstep(null);
              }}
            />
          )}
        </AnimatePresence>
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
