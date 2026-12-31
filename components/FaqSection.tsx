import React from 'react';
import { siteContent } from '@/content/site';
import Accordion from './Accordion';

export default function FaqSection() {
  const { faq, contact } = siteContent;

  return (
    <section id="faq" className="relative z-10 border-t border-border">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-20 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-32">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h2 className="h2-section mb-5">Frequently asked questions.</h2>
            <p className="sub-paragraph">
              Something else on your mind? Write to{' '}
              <a
                href={`mailto:${contact.email}`}
                className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
              >
                {contact.email}
              </a>
            </p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Accordion name="home-faq" items={faq} />
        </div>
      </div>
    </section>
  );
}
