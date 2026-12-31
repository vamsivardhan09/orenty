import React from 'react';

interface ClosingCtaProps {
  title: string;
  text: string;
  children: React.ReactNode;
}

/** Last block of an inner page: one clear next step. */
export default function ClosingCta({ title, text, children }: ClosingCtaProps) {
  return (
    <section className="border-t border-border">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-20 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-28">
        <div className="max-w-2xl">
          <h2 className="h2-section mb-4">{title}</h2>
          <p className="sub-paragraph">{text}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">{children}</div>
      </div>
    </section>
  );
}
