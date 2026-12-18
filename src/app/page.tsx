// ===========================
// Root route — renders the SPA shell (App) for hash routing
// ===========================

"use client";

import * as NextDynamic from 'next/dynamic';
import { Suspense } from 'react';
import { PageLoader } from '@/components/PageLoader';

// App is a client component with hash routing; load it client-side only
const App = NextDynamic.default(() => import('@/App'), { 
  ssr: false, 
  loading: () => <PageLoader /> 
});

export const dynamic = 'force-dynamic';

export default function HomePage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <App />
    </Suspense>
  );
}