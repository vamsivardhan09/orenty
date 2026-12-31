import React from 'react';
import Link from 'next/link';
import type { LabChallenge } from '@/content/site';
import { ArrowUpRight } from 'lucide-react';

/** Open challenges as a plain, scannable list. The whole row is the link. */
export default function ChallengeList({ challenges }: { challenges: LabChallenge[] }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {challenges.map((challenge) => (
        <li key={challenge.id}>
          <Link
            href={`/lab/${challenge.slug}`}
            className="group grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-2 py-6 sm:py-7"
          >
            <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">
              {challenge.title}
            </h3>
            <ArrowUpRight
              size={20}
              className="mt-0.5 text-text-3 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
              aria-hidden="true"
            />
            <p className="max-w-xl text-[15px] leading-relaxed text-text-2">{challenge.problem}</p>
            <p className="col-start-1 text-sm text-text-3">
              {challenge.track}, {challenge.difficulty.toLowerCase()} level
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
