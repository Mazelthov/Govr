'use client';

import { useState } from 'react';

const entreprises = [
  { id: 1, nom: 'SARL TechCorp' },
  { id: 2, nom: 'SAS Innovation Plus' },
];

export const Header = () => {
  const [selectedEntreprise, setSelectedEntreprise] = useState(entreprises[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <header className="fixed top-0 left-64 right-0 h-16 bg-white/[0.03] border-b border-slate-muted/10 flex items-center justify-between px-6 z-40">
      {/* Sélecteur d'entreprise */}
      <div className="relative">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/5 transition-colors text-slate-light"
        >
          <span className="text-sm font-medium">{selectedEntreprise.nom}</span>
          <svg
            className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Dropdown */}
        {isDropdownOpen && (
          <>
            <div
              className="fixed inset-0 z-50"
              onClick={() => setIsDropdownOpen(false)}
            />
            <div className="absolute top-full left-0 mt-2 w-64 bg-navy border border-slate-muted/20 rounded-lg shadow-xl z-50 overflow-hidden">
              {entreprises.map((entreprise) => (
                <button
                  key={entreprise.id}
                  onClick={() => {
                    setSelectedEntreprise(entreprise);
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 text-sm transition-colors ${
                    selectedEntreprise.id === entreprise.id
                      ? 'bg-accent/20 text-accent'
                      : 'text-slate-light hover:bg-white/5'
                  }`}
                >
                  {entreprise.nom}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Avatar utilisateur */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
          <span className="text-sm font-semibold text-white">JD</span>
        </div>
      </div>
    </header>
  );
};

