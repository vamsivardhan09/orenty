import React from 'react';
import Image from 'next/image';
import { siteContent } from '@/content/site';
import Button from './Button';
import { ArrowRight } from 'lucide-react';

export default function FinalCtaSection() {
  const { finalCta } = siteContent;

  return (
    <section id="final-cta" className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 lg:px-12 lg:pb-32">
      <div className="relative overflow-hidden rounded-[28px] border border-border bg-[#050507]">
        <div
          className="absolute inset-x-0 top-0 h-[300px] [mask-image:linear-gradient(to_bottom,#000_50%,transparent)] lg:inset-y-0 lg:left-[34%] lg:right-0 lg:h-auto lg:[mask-image:linear-gradient(to_right,transparent,#000_38%)]"
          aria-hidden="true"
        >
          <Image
            src="/cta-iconic-bg.jpg"
            alt=""
            fill
            sizes="(max-width: 1023px) 100vw, 800px"
            className="object-cover object-[50%_60%] brightness-[1.35] contrast-[1.1] grayscale"
          />
        </div>

        <div className="relative max-w-2xl px-6 pb-10 pt-[270px] sm:px-10 lg:px-16 lg:py-28">
          <h2 className="h2-section mb-5">{finalCta.headline}</h2>
          <p className="sub-paragraph mb-9 max-w-lg !text-[#c9c9d0]">{finalCta.subheadline}</p>
          <div className="mb-8 flex flex-col gap-3 sm:flex-row">
            <Button href={finalCta.ctaPrimary.href}>
              <span>{finalCta.ctaPrimary.label}</span>
              <ArrowRight size={16} className="btn-arrow" />
            </Button>
            <Button href={finalCta.ctaSecondary.href} variant="secondary">
              <span>{finalCta.ctaSecondary.label}</span>
            </Button>
          </div>
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[15px] text-text-2">
            {finalCta.assurances.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
