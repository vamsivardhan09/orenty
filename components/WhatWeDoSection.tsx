import React from 'react';
import Link from 'next/link';
import { siteContent } from '@/content/site';
import { ArrowRight, Layers, Lightbulb, Terminal } from 'lucide-react';

const icons = [Terminal, Layers, Lightbulb];

export default function WhatWeDoSection() {
  const { divisions } = siteContent;

  return (
    <section className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 lg:px-12 lg:py-32">
      <h2 className="h2-section reveal mb-12 max-w-2xl lg:mb-16">{divisions.headline}</h2>

      <div className="grid divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
        {divisions.items.map((item, idx) => {
          const Icon = icons[idx];
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col py-9 transition-colors md:px-8 md:py-12 md:first:pl-0 md:last:pr-0 lg:px-10"
            >
              <Icon
                size={26}
                strokeWidth={1.4}
                className="mb-8 text-text-3 transition-colors duration-300 group-hover:text-white"
                aria-hidden="true"
              />
              <h3 className="mb-3 font-display text-2xl font-semibold tracking-tight text-white">{item.title}</h3>
              <p className="mb-8 max-w-sm text-base leading-relaxed text-text-2">{item.description}</p>
              <span className="mt-auto inline-flex items-center gap-2 text-[15px] font-medium text-white">
                {item.linkText}
                <ArrowRight size={15} className="btn-arrow" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
