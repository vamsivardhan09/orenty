import React from 'react';
import { siteContent } from '@/content/site';
import Button from './Button';
import FounderCards from './FounderCards';
import { ArrowRight } from 'lucide-react';

export default function AboutStrip() {
  const { founders } = siteContent;

  return (
    <section className="relative z-10 border-t border-border">
      <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-12 lg:py-32">
        <div className="reveal mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between lg:mb-14">
          <div>
            <h2 className="h2-section mb-4">{founders.headline}</h2>
            <p className="sub-paragraph max-w-2xl">{founders.subheadline}</p>
          </div>
          <Button href="/about" variant="tertiary" className="shrink-0">
            <span>Read our story</span>
            <ArrowRight size={15} className="btn-arrow" />
          </Button>
        </div>
        <FounderCards />
      </div>
    </section>
  );
}
