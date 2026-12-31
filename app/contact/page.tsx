import React from 'react';
import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Start a project',
  description:
    'Tell Orenty what you need built: a website, a mobile app or AI automation. We reply within 24 hours with a plan, a timeline and a price.',
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Start a project with Orenty."
        intro="Tell us what you need built. Within 24 hours we reply with how we would build it, how long it takes and what it costs."
      />
      <div className="mx-auto w-full max-w-7xl px-6 pb-24 lg:px-12 lg:pb-32">
        <ContactForm />
      </div>
    </>
  );
}
