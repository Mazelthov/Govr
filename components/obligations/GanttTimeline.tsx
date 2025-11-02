'use client';

import React from 'react';
import { GanttChart } from '@/components/GanttChart';
import type { ObligationSubstep } from '@/data/obligations';

interface GanttTimelineProps {
  substeps: ObligationSubstep[];
}

export const GanttTimeline: React.FC<GanttTimelineProps> = ({ substeps }) => {
  return (
    <div className="w-full">
      <GanttChart 
        substeps={substeps}
        onBarClick={(substep) => {
          // Optional: handle bar click if needed
          console.log('Bar clicked:', substep);
        }}
      />
    </div>
  );
};

