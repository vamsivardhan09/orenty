import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteContent } from '@/content/site';
import GlassCard from './GlassCard';
import StackContainer from './StackContainer';
import ProcessLine from './ProcessLine';
import { ArrowRight } from 'lucide-react';

export default function ServicesSection() {
  const { services } = siteContent;

  return (
    <section id="services" className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 lg:px-12 lg:pb-32">
      <div className="reveal mb-10 lg:mb-14">
        <h2 className="h2-section mb-4">{services.headline}</h2>
        <p className="sub-paragraph max-w-2xl">{services.subheadline}</p>
      </div>

      <StackContainer>
        {services.items.map((service) => (
          <Link key={service.id} href={service.href} className="group block h-full rounded-card">
            <GlassCard className="flex h-full min-h-[430px] flex-col justify-end p-6 lg:min-h-[470px]">
              {/* Full-frame artwork: monochrome at rest, true colour on hover */}
              <div
                className="absolute inset-x-0 top-0 h-[62%] overflow-hidden"
                style={{ maskImage: 'linear-gradient(to bottom, #000 40%, transparent 86%)' }}
                aria-hidden="true"
              >
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 460px, 300px"
                  className="object-cover opacity-75 brightness-90 contrast-[1.08] grayscale transition duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100 group-hover:grayscale-0"
                />
              </div>

              <div className="relative">
                {/* Fixed line counts on desktop keep the four cards aligned */}
                <h3 className="mb-3 flex items-end font-display text-[22px] font-semibold leading-tight tracking-tight text-white lg:min-h-[2.5em]">
                  {service.title}
                </h3>
                <p className="mb-4 text-[15px] leading-relaxed text-[#c4c4cc] lg:min-h-[4.875em]">{service.outcome}</p>
                <p className="mb-6 text-sm leading-relaxed text-text-3 lg:min-h-[3.25em]">{service.tags.join(', ')}</p>
                <span className="inline-flex items-center gap-2 text-[15px] font-medium text-white">
                  See what&apos;s included
                  <ArrowRight size={15} className="btn-arrow" />
                </span>
              </div>
            </GlassCard>
          </Link>
        ))}
      </StackContainer>

      <div className="mt-20 lg:mt-28">
        <h2 className="reveal mb-10 font-display text-3xl font-semibold tracking-tight text-white lg:mb-12 lg:text-4xl">
          {services.processHeadline}
        </h2>
        <ProcessLine steps={services.process} />
      </div>
    </section>
  );
}
