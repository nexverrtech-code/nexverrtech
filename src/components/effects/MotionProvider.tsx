import type { ReactNode } from 'react';
import { LazyMotion, MotionConfig } from 'framer-motion';

const features = () => import('./motionFeatures').then((module) => module.default);

/** Framer Motion with its feature set loaded on demand and reduced motion honoured. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={features} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
