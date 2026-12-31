import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { siteContent } from '@/content/site';
import PageHeader from '@/components/PageHeader';
import ProcessLine from '@/components/ProcessLine';
import ContactForm from '@/components/ContactForm';
import { ArrowDown } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services: websites, apps and AI automation',
  description:
    'Custom websites, web apps, mobile apps, and AI automation built for growing businesses.',
};

export default function ServicesPage() {
  const { services } = siteContent;

  return (
    <>
      <PageHeader
        title="Software development, apps, and AI automation."
        intro="We build websites, mobile apps and AI systems around real business outcomes. Clean code, no recycled templates."
      />

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
        {services.items.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            className="group grid gap-8 border-t border-border py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-card border border-border bg-surface-2 lg:col-span-4 lg:aspect-[4/3]">
              <Image
                src={service.image}
                alt=""
                fill
                sizes="(max-width: 1023px) 100vw, 380px"
                priority={index === 0}
                className="object-cover opacity-85 grayscale transition duration-700 group-hover:opacity-100 group-hover:grayscale-0"
              />
            </div>

            <div className="lg:col-span-4">
              <h2 className="mb-4 font-display text-[28px] font-semibold leading-tight tracking-tight text-white lg:text-[32px]">
                {service.title}
              </h2>
              <p className="mb-6 text-[17px] leading-relaxed text-text-2">{service.outcome}</p>
              <a href="#contact" className="btn-tertiary !text-white">
                Start this project
                <ArrowDown size={15} />
              </a>
            </div>

            <ul className="divide-y divide-border lg:col-span-4">
              {service.bullets.map((bullet) => (
                <li key={bullet} className="py-4 text-base leading-relaxed text-text-2 first:pt-0 last:pb-0">
                  {bullet}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
          <h2 className="h2-section mb-12 lg:mb-16">{services.processHeadline}</h2>
          <ProcessLine steps={services.process} />
        </div>
      </section>

      <section id="contact" className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
          <div className="mb-12 max-w-2xl">
            <h2 className="h2-section mb-4">Tell us about your project.</h2>
            <p className="sub-paragraph">Share your goals and we reply within 24 hours.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
