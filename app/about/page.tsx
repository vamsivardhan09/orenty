import React from 'react';
import type { Metadata } from 'next';
import { siteContent } from '@/content/site';
import Button from '@/components/Button';
import PageHeader from '@/components/PageHeader';
import ClosingCta from '@/components/ClosingCta';
import FounderCards from '@/components/FounderCards';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About us',
  description:
    'Why Orenty builds software for ambitious businesses, launches products of its own, and runs an open Startup Lab.',
};

const values = [
  {
    title: 'Practical engineering',
    description:
      'We write clean, typed, tested code designed to run in production for years. We do not chase trends or add unnecessary layers.',
  },
  {
    title: 'You own everything',
    description:
      'When you hire us, every line of code, every repository and every deployment is yours from day one. No lock-in.',
  },
  {
    title: 'Ownership for builders',
    description:
      'In our Startup Lab, people who solve real product problems can earn ownership in what they help build.',
  },
  {
    title: 'No surprises',
    description:
      'Fixed-scope proposals, weekly demos, direct communication and honest timelines. No hidden retainer markups.',
  },
];

export default function AboutPage() {
  const { founders } = siteContent;

  return (
    <>
      <PageHeader
        title="We build software that compounds value."
        intro="Orenty does three things: software for clients, products of our own, and an open Startup Lab where builders can earn ownership."
      />

      <section className="border-t border-border">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-20 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-28">
          <h2 className="h2-section lg:col-span-5">Why we started Orenty.</h2>
          <div className="space-y-6 text-lg leading-relaxed text-text-2 lg:col-span-7">
            <p className="font-display text-xl font-medium leading-snug tracking-tight text-white sm:text-2xl sm:leading-snug">
              Traditional agencies are paid to prolong projects. Great individual builders lack the support to launch their own.
            </p>
            <p>
              We founded Orenty to turn that around. For clients, we work as a disciplined engineering team that delivers websites, mobile apps and custom AI automation with fixed milestones.
            </p>
            <p>
              Alongside that, we build our own products: SyncedIn, Fanbase, Job Pilot and Pujari.ai. Through the Startup Lab we invite engineers and designers to solve core product problems with us, and to earn ownership in what we launch together.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
          <h2 className="h2-section mb-10 lg:mb-14">{founders.headline}</h2>
          <FounderCards />
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
          <h2 className="h2-section mb-12 lg:mb-14">What we stand for.</h2>
          <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="border-t border-white/20 pt-6">
                <h3 className="h3-card mb-3">{value.title}</h3>
                <p className="text-base leading-relaxed text-text-2">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        title="Work with us, or build with us."
        text="Bring a project for your business, or take on a challenge in the Startup Lab."
      >
        <Button href="/contact">
          <span>Start a project</span>
          <ArrowRight size={16} className="btn-arrow" />
        </Button>
        <Button href="/lab" variant="secondary">
          <span>See the Startup Lab</span>
        </Button>
      </ClosingCta>
    </>
  );
}
