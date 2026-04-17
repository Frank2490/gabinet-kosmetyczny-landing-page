'use client';

import { useInView } from '@/hooks/useInView';

export default function AnimatedSection({ children }: { children: React.ReactNode }) {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref}
      className={`section-fade ${inView ? 'in-view' : ''}`}
    >
      {children}
    </div>
  );
}
