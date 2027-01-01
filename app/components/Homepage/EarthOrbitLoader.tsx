'use client';

import dynamic from 'next/dynamic';

const EarthOrbit = dynamic(() => import('./EarthOrbit'), {
  ssr: false,
  loading: () => <div className="h-full w-full" aria-hidden="true" />,
});

export default function EarthOrbitLoader() {
  return <EarthOrbit />;
}
