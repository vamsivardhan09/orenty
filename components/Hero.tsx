import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteContent } from '@/content/site';
import Button from './Button';
import HeroMark from './HeroMark';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const { hero } = siteContent;

  return (
    <section className="relative flex min-h-[calc(100svh-5rem)] w-full flex-col items-center justify-between overflow-hidden px-6 pt-8 sm:pt-12 lg:px-12">
      {/* Ribbon canyon with the light beam */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/hero-parametric-canyon.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom opacity-90"
        />
        {/* Keeps the beam behind the text so every word stays readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 58% 50% at 50% 30%, #030305 0%, rgba(3,3,5,0.94) 48%, rgba(3,3,5,0) 100%)',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-bg to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <Link
          href={hero.labLink.href}
          className="group mb-7 inline-flex min-h-[40px] items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 text-sm font-medium text-text-2 transition-colors hover:border-white/30 hover:text-white"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-live" />
          <span>{hero.labLink.label}</span>
          <ArrowRight size={14} className="btn-arrow" />
        </Link>

        <h1 className="h1-hero mb-6 !text-[clamp(44px,7.2vw,92px)]">{hero.headline}</h1>

        <p className="sub-paragraph mb-9 max-w-2xl !text-[#c9c9d0]">{hero.subheadline}</p>

        <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row">
          <Button href={hero.ctaPrimary.href}>
            <span>{hero.ctaPrimary.label}</span>
            <ArrowRight size={16} className="btn-arrow" />
          </Button>
          <Button href={hero.ctaSecondary.href} variant="secondary">
            <span>{hero.ctaSecondary.label}</span>
          </Button>
        </div>
      </div>

      {/* The mark, standing where the beam lands */}
      <div className="pointer-events-none relative z-10 mt-auto h-[240px] w-full max-w-lg sm:h-[300px]">
        <HeroMark />
      </div>
    </section>
  );
}
