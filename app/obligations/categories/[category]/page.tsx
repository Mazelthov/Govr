'use client';

import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { CATEGORIES_LEGACY } from '@/data/categories';
import { useCategoryObligations } from '@/lib/store/obligations';
import type { CategoryId } from '@/data/categories';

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

export default function CategoryPage() {
  const router = useRouter();
  const params = useParams();
  const categoryParam = params.category as string;

  // Validate category
  const validCategories: CategoryId[] = ['juridique', 'fiscal', 'social'];
  if (!validCategories.includes(categoryParam as CategoryId)) {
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
                Catégorie introuvable
              </h2>
              <p className="text-slate-muted mb-8 text-lg">
                La catégorie demandée n'existe pas.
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

  const categoryId = categoryParam as CategoryId;
  const category = CATEGORIES_LEGACY.find((cat) => cat.id === categoryId);
  const categoryObligations = useCategoryObligations(categoryId);

  const getStatusBadgeVariant = (status: string) => {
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
        <BackButton onBack={() => router.push('/obligations')} />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-bold text-slate-light mb-2">
            {category?.title}
          </h1>
          <p className="text-slate-muted">
            {category?.description}
          </p>
        </motion.div>

        {/* Grille d'obligations */}
        {categoryObligations.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Card className="p-12 text-center">
              <p className="text-slate-muted text-lg">
                Aucune obligation pour cette catégorie.
              </p>
            </Card>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryObligations.map((obligation, index) => (
              <motion.div
                key={obligation.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
              >
                <Card
                  onClick={() => router.push(`/obligations/${obligation.id}`)}
                  className="cursor-pointer group hover:shadow-xl hover:shadow-black/20 transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm bg-white/5 border-accent/10 hover:border-accent/30"
                >
                  <div className="flex flex-col h-full">
                    {/* Header avec statut */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-slate-light mb-2 group-hover:text-white transition-colors">
                          {obligation.title}
                        </h3>
                      </div>
                      <Badge variant={getStatusBadgeVariant(obligation.status)}>
                        {obligation.status}
                      </Badge>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-slate-muted mb-6 flex-1">
                      {obligation.description}
                    </p>

                    {/* Footer avec date */}
                    <div className="pt-4 border-t border-slate-muted/10">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-slate-muted mb-1">Prochaine échéance</p>
                          <p className={`text-sm font-medium ${getStatusColor(obligation.status)}`}>
                            {formatDate(obligation.nextDate)}
                          </p>
                        </div>
                        <div className="text-slate-muted group-hover:text-accent transition-colors">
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
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

