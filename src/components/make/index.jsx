import { lazy, Suspense } from 'react';

const parts = { 'photo-size': lazy(() => import('./PhotoSize.jsx')), 'card-news': lazy(() => import('./CardNews.jsx')), subtitle: lazy(() => import('./Subtitle.jsx')), palette: lazy(() => import('./Palette.jsx')), 'print-size': lazy(() => import('./PrintSize.jsx')) };
export default function Maker({ id }) { const Part = parts[id]; return <Suspense fallback={<p role="status">도구를 준비하고 있어요.</p>}><Part /></Suspense>; }
