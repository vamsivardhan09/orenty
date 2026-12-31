import React from 'react';
import type { Metadata } from 'next';
import { siteContent } from '@/content/site';
import Button from '@/components/Button';
import GlassCard from '@/components/GlassCard';
import PageHeader from '@/components/PageHeader';
import CareersFaq from '@/components/CareersFaq';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Orenty has no open roles right now. Send us your portfolio for the future, or take on a Startup Lab challenge today.',
};

const values = [
  {
    title: 'You ship',
    text: 'We care about production code that solves real business problems. A working prototype says more than a credential.',
  },
  {
    title: 'You care about the details',
    text: 'Smooth motion, fast responses, accessible pages, and errors that are handled well.',
  },
  {
    title: 'You want a stake in it',
    text: 'We look for builders who want to own a part of what they make, not only complete tasks by the hour.',
  },
];

export default function CareersPage() {
  const { contact } = siteContent;

  return (
    <>
      <PageHeader
        title="Build products with us."
        intro="We have no open roles right now. You can still start building with us today: take on a Startup Lab challenge, or send your portfolio for when a role opens."
      >
        <Button href="/lab">
          <span>See open challenges</span>
          <ArrowRight size={16} className="btn-arrow" />
        </Button>
        <Button href="#talent-network" variant="secondary">
          <span>Send your portfolio</span>
        </Button>
      </PageHeader>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
          <h2 className="h2-section mb-12 lg:mb-14">What we look for.</h2>
          <div className="grid gap-x-10 gap-y-9 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="border-t border-white/20 pt-6">
                <h3 className="h3-card mb-3">{value.title}</h3>
                <p className="text-base leading-relaxed text-text-2">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="talent-network" className="mx-auto w-full max-w-7xl px-6 pb-20 lg:px-12 lg:pb-28">
        <GlassCard className="p-7 sm:p-10 lg:p-14">
          <div className="relative max-w-2xl">
            <h2 className="mb-4 font-display text-3xl font-semibold tracking-tight text-white lg:text-[40px] lg:leading-tight">
              Leave your portfolio with us.
            </h2>
            <p className="sub-paragraph mb-8">
              We like to meet full-stack engineers, AI engineers and designers early. When a client project or product milestone needs help, we write to people we already know first. Send your GitHub, portfolio or past work.
            </p>
            <a
              href={`mailto:${contact.email}?subject=Portfolio%20for%20Orenty`}
              className="btn-primary w-full sm:w-auto"
            >
              Email {contact.email}
            </a>
          </div>
        </GlassCard>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
          <CareersFaq />
        </div>
      </section>
    </>
  );
}
