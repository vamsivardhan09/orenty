'use client';

import React, { useState } from 'react';
import { challengesList } from '@/content/site';
import ChallengeList from './ChallengeList';

const tracks = ['All', 'Engineering', 'AI', 'Design', 'Growth'] as const;

/** Open challenges with a filter by track. */
export default function CareerChallengesBrowser() {
  const [track, setTrack] = useState<(typeof tracks)[number]>('All');
  const shown = challengesList.filter((challenge) => track === 'All' || challenge.track === track);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <h2 className="h2-section mb-5">Open challenges.</h2>
          <p className="sub-paragraph mb-7">Intake is rolling: send your solution whenever it is ready.</p>
          <div role="group" aria-label="Filter by track" className="flex flex-wrap gap-2.5">
            {tracks.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={track === item}
                onClick={() => setTrack(item)}
                className={`min-h-[44px] rounded-full border px-5 text-[15px] font-medium transition-colors ${
                  track === item
                    ? 'border-white bg-white text-black'
                    : 'border-white/15 text-text-2 hover:border-white/40 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="lg:col-span-8" aria-live="polite">
        <ChallengeList challenges={shown} />
      </div>
    </div>
  );
}
