import React from 'react';
import type { Metadata } from 'next';
import Button from '@/components/Button';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <PageHeader
      title="This page does not exist."
      intro="It may have moved, or the link may have a typo. These will get you back on track."
    >
      <Button href="/">Go to the home page</Button>
      <Button href="/contact" variant="secondary">
        Contact us
      </Button>
    </PageHeader>
  );
}
