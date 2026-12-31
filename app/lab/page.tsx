import React from 'react';
import type { Metadata } from 'next';
import { siteContent } from '@/content/site';
import Button from '@/components/Button';
import PageHeader from '@/components/PageHeader';
import ProcessLine from '@/components/ProcessLine';
import ClosingCta from '@/components/ClosingCta';
import CareerChallengesBrowser from '@/components/CareerChallengesBrowser';
import RulesAndFairness from '@/components/RulesAndFairness';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Startup Lab: open challenges',
  description:
    'Solve real software and AI problems in the Orenty Startup Lab. The best contributors can earn ownership in the product they help build.',
};

export default function StartupLabPage() {
  const { lab } = siteContent;

  return (
    <>
      <PageHeader
        title="Build what’s next. Earn ownership."
        intro="We post real startup problems and invite engineers and designers to solve them. The best contributors join the team and can earn ownership in the product they help build."
      >
        <Button href="#challenges">
          <span>See open challenges</span>
          <ArrowRight size={16} className="btn-arrow" />
        </Button>
        <Button href="/apply" variant="secondary">
          <span>Pitch your own idea</span>
        </Button>
      </PageHeader>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-12 lg:py-24">
          <h2 className="h2-section mb-12 lg:mb-14">How it works.</h2>
          <ProcessLine steps={lab.steps.map((s) => ({ title: s.title, description: s.detail }))} />
        </div>
      </section>

      <section id="challenges" className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
          <CareerChallengesBrowser />
        </div>
      </section>

      <section id="ownership" className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
          <p className="max-w-4xl font-display text-[clamp(26px,3.4vw,44px)] font-semibold leading-[1.18] tracking-[-0.03em] text-white">
            {lab.ownershipNote}
          </p>
          <RulesAndFairness />
        </div>
      </section>

      <ClosingCta
        title="Ready to build?"
        text="Send a solution to an open challenge, or tell us about an idea of your own."
      >
        <Button href="/apply">
          <span>Apply</span>
          <ArrowRight size={16} className="btn-arrow" />
        </Button>
      </ClosingCta>
    </>
  );
}
