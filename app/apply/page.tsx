import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ApplyForm from '@/components/ApplyForm';

export const metadata: Metadata = {
  title: 'Apply to build with us',
  description:
    'Send a solution to an open Startup Lab challenge, or pitch an idea of your own. The best contributors can earn ownership in the product they help build.',
};

export default function ApplyPage() {
  return (
    <>
      <PageHeader
        title="Apply to build with Orenty."
        intro="Send a solution to an open challenge, or pitch an idea of your own. The best contributors can earn ownership in the product they help build."
        back={{ label: 'Startup Lab', href: '/lab' }}
      />
      <div className="mx-auto w-full max-w-7xl px-6 pb-24 lg:px-12 lg:pb-32">
        <div className="max-w-4xl">
          <Suspense fallback={<div className="min-h-[720px]" />}>
            <ApplyForm />
          </Suspense>
        </div>
      </div>
    </>
  );
}
