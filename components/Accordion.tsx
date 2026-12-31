import React from 'react';
import { Plus } from 'lucide-react';

interface AccordionProps {
  /** Shared name: opening one answer closes the others */
  name: string;
  items: { question: string; answer: string }[];
}

/** Questions and answers with the browser's own <details>: keyboard-ready, no JavaScript. */
export default function Accordion({ name, items }: AccordionProps) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item, idx) => (
        <details key={item.question} name={name} open={idx === 0} className="accordion group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-lg font-semibold leading-snug tracking-tight text-white">
              {item.question}
            </span>
            <Plus
              size={20}
              className="shrink-0 text-text-3 transition-transform duration-300 group-open:rotate-45 group-hover:text-white"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-[64ch] pb-7 pr-10 text-base leading-relaxed text-text-2">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
