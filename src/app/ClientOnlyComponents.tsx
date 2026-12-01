'use client';

import dynamic from 'next/dynamic';

const BackToTop = dynamic(() => import('../components/UI/BackToTop'), {
  ssr: false,
});

export default function ClientOnlyComponents() {
  return (
    <>
      <BackToTop />
    </>
  );
}
