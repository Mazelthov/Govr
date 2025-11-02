'use client';

import { Card } from '@/components/Card';

export default function ProfilPage() {
  return (
    <div className="min-h-screen bg-navy p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-light mb-2">
            Profil de la société
          </h1>
          <p className="text-slate-muted">
            Gérez les informations de votre entreprise
          </p>
        </div>

        {/* Informations société */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold text-slate-light mb-6">
            Informations générales
          </h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-slate-muted mb-2">Dénomination sociale</p>
              <p className="text-slate-light font-medium">TechCorp SARL</p>
            </div>
            <div>
              <p className="text-sm text-slate-muted mb-2">SIREN</p>
              <p className="text-slate-light font-medium">123 456 789</p>
            </div>
            <div>
              <p className="text-sm text-slate-muted mb-2">Forme juridique</p>
              <p className="text-slate-light font-medium">SARL</p>
            </div>
            <div>
              <p className="text-sm text-slate-muted mb-2">Siège social</p>
              <p className="text-slate-light font-medium">123 Rue de la République<br />75001 Paris</p>
            </div>
            <div>
              <p className="text-sm text-slate-muted mb-2">Capital social</p>
              <p className="text-slate-light font-medium">10 000 €</p>
            </div>
            <div>
              <p className="text-sm text-slate-muted mb-2">Date de création</p>
              <p className="text-slate-light font-medium">15/03/2020</p>
            </div>
          </div>
        </Card>

        {/* Documents */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-slate-light mb-6">
            Documents
          </h2>

          {/* Upload statuts */}
          <div className="mb-6">
            <p className="text-sm text-slate-muted mb-3">Statuts constitutifs</p>
            <div className="border-2 border-dashed border-slate-muted/30 rounded-lg p-8 text-center hover:border-accent/50 transition-colors cursor-pointer group">
              <div className="flex flex-col items-center">
                <svg
                  className="w-12 h-12 text-slate-muted group-hover:text-accent transition-colors mb-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <p className="text-slate-light font-medium mb-1">
                  Cliquez ou glissez-déposez pour uploader
                </p>
                <p className="text-sm text-slate-muted">
                  PDF uniquement, max. 10 MB
                </p>
              </div>
            </div>
          </div>

          {/* Upload pacte */}
          <div className="mb-6">
            <p className="text-sm text-slate-muted mb-3">Pacte d&apos;associés</p>
            <div className="border-2 border-dashed border-slate-muted/30 rounded-lg p-8 text-center hover:border-accent/50 transition-colors cursor-pointer group">
              <div className="flex flex-col items-center">
                <svg
                  className="w-12 h-12 text-slate-muted group-hover:text-accent transition-colors mb-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <p className="text-slate-light font-medium mb-1">
                  Cliquez ou glissez-déposez pour uploader
                </p>
                <p className="text-sm text-slate-muted">
                  PDF uniquement, max. 10 MB
                </p>
              </div>
            </div>
          </div>

          {/* Message IA */}
          <div className="mt-8 p-4 bg-accent/10 border border-accent/20 rounded-lg">
            <p className="text-sm text-slate-light">
              <span className="font-semibold text-accent">🤖 Analyse IA :</span> L&apos;extraction automatique et l&apos;analyse de vos documents sera disponible prochainement.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

