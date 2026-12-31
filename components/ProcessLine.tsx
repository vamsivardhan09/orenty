import React from 'react';

interface ProcessLineProps {
  steps: { title: string; description: string }[];
}

/** Ordered steps on one line: horizontal on laptops, vertical on phones. */
export default function ProcessLine({ steps }: ProcessLineProps) {
  return (
    <ol className="grid gap-0 lg:grid-cols-4 lg:gap-8">
      {steps.map((step, idx) => (
        <li
          key={step.title}
          className="relative border-l border-white/15 pb-9 pl-7 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pr-4 lg:pt-8"
        >
          <span
            className="absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full bg-white ring-4 ring-bg lg:-top-[5px] lg:left-0"
            aria-hidden="true"
          />
          <h3 className="mb-2 font-display text-lg font-semibold tracking-tight text-white">
            {idx + 1}. {step.title}
          </h3>
          <p className="max-w-md text-[15px] leading-relaxed text-text-2">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
