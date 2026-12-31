import React from 'react';
import Image from 'next/image';
import { siteContent } from '@/content/site';
import GlassCard from './GlassCard';

/** Two full-width co-founder placards, shared by the home and about pages. */
export default function FounderCards() {
  const { founders, contact } = siteContent;

  return (
    <div className="space-y-5">
      {founders.people.map((person) => (
        <GlassCard key={person.name} className="group p-7 sm:p-10 lg:p-12">
          <div className="relative flex flex-col items-center gap-8 text-center md:flex-row md:gap-12 md:text-left">
            <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full ring-1 ring-white/20 lg:h-40 lg:w-40">
              <Image
                src={person.image}
                alt={`${person.name}, ${person.role} of Orenty`}
                fill
                sizes="160px"
                className="object-cover grayscale transition duration-700 group-hover:grayscale-0"
                style={{ objectPosition: person.imagePosition }}
              />
            </div>

            <div className="flex-1">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
                {person.role}
              </h3>
              <p className="mt-1 text-lg font-medium text-text-2">{person.name}</p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-2">{person.bio}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-text-3">{person.focus.join(', ')}</p>
              <div className="mt-4 flex justify-center gap-6 text-[15px] font-medium md:justify-start">
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                >
                  LinkedIn
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-[44px] items-center text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                >
                  Email
                </a>
              </div>
            </div>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}
