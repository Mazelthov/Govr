'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Label } from '@/components/ui/Label';
import { Toast } from '@/components/Toast';
import { LEGAL_FORMS } from '@/data/legalForms';
import { 
  loadCompanyProfile, 
  saveCompanyProfile, 
  type CompanyProfile 
} from '@/lib/store/company';

export default function ProfilPage() {
  const [profile, setProfile] = useState<CompanyProfile>({
    nom: '',
    formeJuridique: 'SARL',
    siret: '',
    capitalSocial: '',
    adresse: '',
  });
  const [showToast, setShowToast] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Charger les données au montage
  useEffect(() => {
    const loaded = loadCompanyProfile();
    setProfile(loaded);
    setIsLoading(false);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveCompanyProfile(profile);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleChange = (field: keyof CompanyProfile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-navy p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center text-slate-muted">Chargement...</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-navy p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-slate-light mb-2">
              Profil de la société
            </h1>
            <p className="text-slate-muted">
              Gérez les informations de votre entreprise
            </p>
          </motion.div>

          {/* Formulaire */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Card className="p-8">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-slate-light mb-2">
                  Informations de la société
                </h2>
                <p className="text-xs text-slate-muted">
                  Données stockées localement (MVP)
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nom de l'entreprise */}
                <div className="space-y-2">
                  <Label htmlFor="nom">Nom de l'entreprise *</Label>
                  <Input
                    id="nom"
                    type="text"
                    value={profile.nom}
                    onChange={(e) => handleChange('nom', e.target.value)}
                    placeholder="Ex: TechCorp SARL"
                    required
                  />
                </div>

                {/* Forme juridique */}
                <div className="space-y-2">
                  <Label htmlFor="formeJuridique">Forme juridique *</Label>
                  <Select
                    value={profile.formeJuridique}
                    onValueChange={(value) => handleChange('formeJuridique', value as CompanyProfile['formeJuridique'])}
                    options={LEGAL_FORMS.map((form) => ({
                      value: form,
                      label: form
                    }))}
                  />
                </div>

                {/* SIRET */}
                <div className="space-y-2">
                  <Label htmlFor="siret">SIRET *</Label>
                  <Input
                    id="siret"
                    type="text"
                    value={profile.siret}
                    onChange={(e) => handleChange('siret', e.target.value)}
                    placeholder="Ex: 12345678901234"
                    pattern="[0-9]{14}"
                    maxLength={14}
                    required
                  />
                  <p className="text-xs text-slate-muted">
                    14 chiffres sans espaces
                  </p>
                </div>

                {/* Capital social */}
                <div className="space-y-2">
                  <Label htmlFor="capitalSocial">Capital social (€) *</Label>
                  <Input
                    id="capitalSocial"
                    type="text"
                    value={profile.capitalSocial}
                    onChange={(e) => handleChange('capitalSocial', e.target.value.replace(/[^0-9]/g, ''))}
                    placeholder="Ex: 10000"
                    required
                  />
                </div>

                {/* Adresse du siège */}
                <div className="space-y-2">
                  <Label htmlFor="adresse">Adresse du siège *</Label>
                  <textarea
                    id="adresse"
                    value={profile.adresse}
                    onChange={(e) => handleChange('adresse', e.target.value)}
                    placeholder="123 Rue de la République&#10;75001 Paris"
                    rows={3}
                    className="flex w-full rounded-lg border border-slate-700/50 bg-slate-800/30 px-3 py-2 text-sm text-slate-light placeholder:text-slate-muted/60 focus:outline-none focus:ring-2 focus:ring-[#4C9AFF]/50 focus:border-[#4C9AFF]/50 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 resize-none"
                    required
                  />
                </div>

                {/* Bouton Enregistrer */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-700/20">
                  <Button
                    type="submit"
                    variant="primary"
                    className="px-6"
                  >
                    Enregistrer
                  </Button>
                </div>
              </form>
            </Card>

            {/* Section Documents (conservée) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-6"
            >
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
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Toast */}
      <Toast
        message="✅ Profil mis à jour"
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </>
  );
}
