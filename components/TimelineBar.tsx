'use client';

import React from 'react';

interface TimelineBarProps {
  obligation: {
    titre: string;
    date: string;
    statut: string;
  };
  onClick: () => void;
}

export const TimelineBar: React.FC<TimelineBarProps> = ({ obligation, onClick }) => {
  const getStatutColor = (statut: string) => {
    if (statut === 'Terminé') return 'bg-emerald-500';
    if (statut === 'En cours') return 'bg-accent';
    return 'bg-slate-muted/30';
  };

  const getStatutTextColor = (statut: string) => {
    if (statut === 'Terminé') return 'text-emerald-300';
    if (statut === 'En cours') return 'text-accent';
    return 'text-slate-muted';
  };

  const date = new Date(obligation.date);
  const month = date.getMonth();

  return (
    <div className="flex items-center gap-4 py-3 border-b border-slate-muted/10 last:border-b-0">
      {/* Label */}
      <div className="w-48 flex-shrink-0">
        <p className="text-sm text-slate-light font-medium">{obligation.titre}</p>
        <p className="text-xs text-slate-muted">{date.toLocaleDateString('fr-FR', { 
          day: 'numeric', 
          month: 'long', 
          year: 'numeric' 
        })}</p>
      </div>

      {/* Timeline */}
      <div className="flex-1 relative">
        <div className="h-8 relative">
          {/* Fond mois */}
          <div className="absolute inset-0 grid grid-cols-12 gap-0.5">
            {Array.from({ length: 12 }).map((_, i) => (
              <div 
                key={i}
                className={`${i % 2 === 0 ? 'bg-white/[0.02]' : 'bg-transparent'}`}
              />
            ))}
          </div>

          {/* Barre obligation */}
          <div
            className={`absolute ${getStatutColor(obligation.statut)} h-full rounded-md cursor-pointer hover:opacity-80 transition-opacity flex items-center justify-between px-3`}
            style={{ left: `${(month / 12) * 100}%`, width: '8%' }}
            onClick={onClick}
          >
            <span className={`text-xs font-medium ${getStatutTextColor(obligation.statut)}`}>
              {date.toLocaleDateString('fr-FR', { day: 'numeric' })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

