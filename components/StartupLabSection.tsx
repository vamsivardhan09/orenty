import React from 'react';
import { siteContent } from '@/content/site';
import Button from './Button';
import ChallengeList from './ChallengeList';
import { ArrowRight } from 'lucide-react';

const PREVIEW_COUNT = 4;

export default function StartupLabSection() {
  const { lab } = siteContent;

  return (
    <section id="lab" className="relative z-10 border-t border-border">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-32">
        <div className="reveal lg:col-span-5">
          <h2 className="h2-section mb-5">{lab.headline}</h2>
          <p className="sub-paragraph mb-6">{lab.subheadline}</p>
          <p className="mb-9 text-[15px] leading-relaxed text-text-3">{lab.ownershipNote}</p>
          <Button href="/lab" className="w-full sm:w-auto">
            <span>See how it works</span>
            <ArrowRight size={16} className="btn-arrow" />
          </Button>
        </div>

        <div className="lg:col-span-7">
          <ChallengeList challenges={lab.challenges.slice(0, PREVIEW_COUNT)} />
          <Button href="/lab#challenges" variant="tertiary" className="mt-6">
            <span>See all {lab.challenges.length} challenges</span>
            <ArrowRight size={15} className="btn-arrow" />
          </Button>
        </div>
      </div>
    </section>
  );
}
