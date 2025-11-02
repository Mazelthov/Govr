'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { GanttTimeline } from '@/components/obligations/GanttTimeline';
import { SubstepList } from '@/components/SubstepList';
import { obligationDetails as defaultObligationDetails } from '@/data/obligations';
import { useObligationStore } from '@/lib/store/obligations';
import { ObligationDetail } from '@/data/obligations';
import { CATEGORY_OBLIGATIONS } from '@/data/categories';

// BackButton Component
const BackButton = ({ onBack }: { onBack: () => void }) => {
  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onBack}
      className="flex items-center gap-2 text-slate-muted hover:text-slate-light transition-colors mb-8"
    >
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
          d="M15 19l-7-7 7-7"
        />
      </svg>
      <span>Retour aux obligations</span>
    </motion.button>
  );
};

export default function ObligationDetailPage() {
  const router = useRouter();
  const params = useParams();
  const obligationId = params.id as string;
  const [view, setView] = useState<'timeline' | 'list'>('timeline');

  // Fetch obligation from store, fallback to default data
  const details = useObligationStore((state) => state.details);
  const obligation: ObligationDetail | undefined = details[obligationId] || defaultObligationDetails[obligationId];

  // Find category for this obligation
  const categoryRef = CATEGORY_OBLIGATIONS.find((ref) => ref.id === obligationId);
  const backPath = categoryRef 
    ? `/obligations/categories/${categoryRef.category}` 
    : '/obligations';

  // 404 handling
  if (!obligation) {
    return (
      <div className="min-h-screen bg-navy p-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="p-12 text-center">
              <h2 className="text-3xl font-bold text-slate-light mb-4">
                Obligation introuvable
              </h2>
              <p className="text-slate-muted mb-8 text-lg">
                L'obligation demandée n'existe pas.
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push('/obligations')}
                className="btn-primary"
              >
                Retour aux obligations
              </motion.button>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  const getStatusBadgeVariant = (status: string): 'default' | 'success' | 'warning' | 'info' => {
    if (status === 'Terminé') return 'success';
    if (status === 'En cours') return 'info';
    if (status === 'Récurrent') return 'info';
    return 'default';
  };

  const getStatusColor = (status: string) => {
    if (status === 'Terminé') return 'text-emerald-400';
    if (status === 'En cours') return 'text-accent';
    if (status === 'Récurrent') return 'text-accent';
    if (status === 'À venir') return 'text-yellow-400';
    if (status === 'À planifier') return 'text-blue-400';
    return 'text-slate-muted';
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
      <div className="min-h-screen bg-navy p-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <BackButton onBack={() => router.push(backPath)} />

        {/* Header avec titre et infos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-12"
        >
          <Card className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-slate-light mb-4">
                  {obligation.title}
                </h1>
                <p className="text-lg text-slate-muted leading-relaxed">
                  {obligation.description}
                </p>
              </div>
              <Badge variant={getStatusBadgeVariant(obligation.status)}>
                {obligation.status}
              </Badge>
            </div>

            {/* Informations clés */}
            <div className="flex gap-8 pt-6 border-t border-slate-muted/10">
              <div>
                <p className="text-xs text-slate-muted mb-2 uppercase tracking-wide">
                  Prochaine échéance
                </p>
                <p className={`text-xl font-semibold ${getStatusColor(obligation.status)}`}>
                  {formatDate(obligation.nextDate)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-muted mb-2 uppercase tracking-wide">
                  Sous-étapes
                </p>
                <p className="text-xl font-semibold text-slate-light">
                  {obligation.substeps.length} étapes
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Toggle Timeline/List */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-lg w-fit">
            <button
              onClick={() => setView('timeline')}
              className={`px-6 py-2.5 rounded-md text-sm font-medium transition-all ${
                view === 'timeline'
                  ? 'bg-accent text-white shadow-lg shadow-accent/20'
                  : 'text-slate-muted hover:text-slate-light'
              }`}
            >
              Timeline
            </button>
            <button
              onClick={() => setView('list')}
              className={`px-6 py-2.5 rounded-md text-sm font-medium transition-all ${
                view === 'list'
                  ? 'bg-accent text-white shadow-lg shadow-accent/20'
                  : 'text-slate-muted hover:text-slate-light'
              }`}
            >
              Liste
            </button>
          </div>
        </motion.div>

        {/* Vue Timeline */}
        {view === 'timeline' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Card className="p-0 bg-[#0B0F19] border-slate-700/30 overflow-hidden">
              <div className="p-6">
                <GanttTimeline substeps={obligation.substeps} />
              </div>
            </Card>
          </motion.div>
        )}

        {/* Vue Liste */}
        {view === 'list' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Card className="p-0 bg-[#0B0F19] border-slate-700/30 overflow-hidden">
              <div className="p-6">
                <SubstepList 
                  substeps={obligation.substeps} 
                  getStatusBadgeVariant={getStatusBadgeVariant}
                />
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}