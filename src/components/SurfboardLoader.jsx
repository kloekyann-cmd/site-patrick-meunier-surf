'use client';

// Ce wrapper Client Component est nécessaire en Next.js 16 :
// ssr: false n'est pas autorisé directement dans un Server Component.
import dynamic from 'next/dynamic';

export default dynamic(() => import('./SurfboardCanvas'), {
  ssr: false,
  loading: () => null,
});
