import { lazy, Suspense } from 'react';

const parts = {
  rescue: lazy(() => import('./RescueLab.jsx')), clipping: lazy(() => import('./ClippingLab.jsx')), mask: lazy(() => import('./MaskLab.jsx')),
  fill: lazy(() => import('./FillLab.jsx')), blend: lazy(() => import('./BlendLab.jsx')), pen: lazy(() => import('./PenLab.jsx')),
  pathfinder: lazy(() => import('./PathfinderLab.jsx')), pixel: lazy(() => import('./PixelLab.jsx')), ball: lazy(() => import('./BallLab.jsx')),
  bleed: lazy(() => import('./BleedLab.jsx')), reflow: lazy(() => import('./ReflowLab.jsx')),
};

export default function Lab({ lab }) {
  const Part = parts[lab.id];
  return <Suspense fallback={<div className="lab lab-loading" role="status">연습을 준비하고 있어요.</div>}><Part key={lab.id} learned={`익힌 것: ${lab.learn}`} /></Suspense>;
}
