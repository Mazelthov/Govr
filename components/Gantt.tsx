'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { ObligationSubstep } from '@/data/obligations';

interface GanttProps {
  substeps: ObligationSubstep[];
}

export const Gantt: React.FC<GanttProps> = ({ substeps }) => {
  const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];

  const getStatutColor = (statut: string) => {
    if (statut === 'Terminé') return 'bg-emerald-500/80';
    if (statut === 'En cours') return 'bg-accent/80';
    return 'bg-slate-muted/40';
  };

  const getStatutBorderColor = (statut: string) => {
    if (statut === 'Terminé') return 'border-emerald-400/50';
    if (statut === 'En cours') return 'border-accent/50';
    return 'border-slate-muted/30';
  };

  const getStatutTextColor = (statut: string) => {
    if (statut === 'Terminé') return 'text-emerald-300';
    if (statut === 'En cours') return 'text-accent';
    return 'text-slate-muted';
  };

  const getMonthPosition = (dateString: string) => {
    const date = new Date(dateString);
    const month = date.getMonth(); // 0-11
    const day = date.getDate();
    const daysInMonth = new Date(date.getFullYear(), month + 1, 0).getDate();
    
    // Position in percentage: month position + day position within month
    const monthPercent = (month / 12) * 100;
    const dayPercent = (day / daysInMonth) * (100 / 12);
    
    return monthPercent + dayPercent;
  };

  const getBarWidth = (dateString: string) => {
    // Default width: ~8% (about 1 month)
    return 8;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[800px]">
        {/* Months header */}
        <div className="grid grid-cols-12 gap-0.5 mb-4">
          {months.map((month, i) => (
            <div key={i} className="text-center">
              <span className="text-xs text-slate-muted">{month}</span>
            </div>
          ))}
        </div>

        {/* Timeline background */}
        <div className="relative">
          {/* Month background stripes */}
          <div className="absolute inset-0 grid grid-cols-12 gap-0.5">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className={`${i % 2 === 0 ? 'bg-white/[0.02]' : 'bg-transparent'} h-full`}
              />
            ))}
          </div>

          {/* Substeps bars */}
          <div className="relative space-y-3 py-2">
            {substeps.map((substep, index) => {
              const position = getMonthPosition(substep.date);
              const width = getBarWidth(substep.date);

              return (
                <motion.div
                  key={substep.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center gap-4 py-2"
                >
                  {/* Label */}
                  <div className="w-56 flex-shrink-0">
                    <p className="text-sm text-slate-light font-medium truncate">
                      {substep.title}
                    </p>
                    <p className="text-xs text-slate-muted">
                      {formatDate(substep.date)}
                    </p>
                  </div>

                  {/* Timeline bar container */}
                  <div className="flex-1 relative h-10">
                    {/* Bar */}
                    <div
                      className={`absolute h-full rounded-md ${getStatutColor(substep.status)} border ${getStatutBorderColor(substep.status)} cursor-pointer hover:opacity-90 transition-opacity flex items-center justify-between px-3 shadow-sm`}
                      style={{
                        left: `${Math.max(0, Math.min(position, 100 - width))}%`,
                        width: `${width}%`,
                      }}
                    >
                      <span className={`text-xs font-medium ${getStatutTextColor(substep.status)} truncate`}>
                        {new Date(substep.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

