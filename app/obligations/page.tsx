'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Card } from '@/components/Card';
import { CATEGORIES_LEGACY } from '@/data/categories';
import { useObligationStore } from '@/lib/store/obligations';
import type { CategoryId } from '@/data/categories';

export default function ObligationsPage() {
  const router = useRouter();
  const obligations = useObligationStore((state) => state.obligations);

  // Calculate count per category (all obligations with matching category field)
  const getCategoryCount = (categoryId: CategoryId): number => {
    return obligations.filter((ob) => ob.category === categoryId).length;
  };

  return (
    <div className="min-h-screen bg-navy p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-bold text-slate-light mb-2">
            Obligations légales
          </h1>
          <p className="text-slate-muted">
            Suivez vos échéances juridiques et réglementaires
          </p>
        </motion.div>

        {/* Grille de 3 cartes de catégories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES_LEGACY.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card
                onClick={() => router.push(`/obligations/categories/${category.id}`)}
                className="cursor-pointer group hover:shadow-xl hover:shadow-black/20 transition-all duration-300 hover:-translate-y-1 h-full backdrop-blur-sm bg-white/5 border-accent/10 hover:border-accent/30"
              >
                <div className="flex flex-col h-full">
                  {/* Icon area */}
                  <div className="mb-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                      <svg
                        className="w-6 h-6 text-accent"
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
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-slate-light mb-2 group-hover:text-white transition-colors">
                    {category.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-muted mb-6 flex-1">
                    {category.description}
                  </p>

                  {/* Footer avec count */}
                  <div className="pt-4 border-t border-slate-muted/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-slate-muted mb-1">Obligations</p>
                        <p className="text-lg font-semibold text-accent">
                          {getCategoryCount(category.id)}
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
      </div>
    </div>
  );
}
