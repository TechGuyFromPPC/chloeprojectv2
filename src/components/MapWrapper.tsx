// src/components/MapWrapper.tsx
'use client';

import dynamic from 'next/dynamic';

const NomadMap = dynamic(() => import('./NomadMap'), {
  ssr: false,
  loading: () => <div className="h-96 w-full bg-neutral-100 animate-pulse rounded-2xl" />
});

export default function MapWrapper() {
  return <NomadMap />;
}