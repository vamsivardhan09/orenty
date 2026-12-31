import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { siteContent, challengesList } from '@/content/site';
import PageHeader from '@/components/PageHeader';
import Button from '@/components/Button';
import ChallengeSubmissionForm from '@/components/ChallengeSubmissionForm';
import { ArrowDown } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

const deliverables = [
  'A working prototype, GitHub repository, or runnable code sandbox.',
  'A clear README: how it is built, how to run it, and the trade-offs you made.',
  'Type safety, edge cases and error handling.',
];

const criteria = [
  'Practical architecture without unnecessary dependencies.',
  'Real-world speed and a polished user experience.',
  'Clear reasoning, and interest in launching the product together.',
];

export function generateStaticParams() {
  return challengesList.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const challenge = challengesList.find((c) => c.slug === slug);
  if (!challenge) return { title: 'Challenge not found' };

  return {
    title: `${challenge.title}: Startup Lab challenge`,
    description: challenge.problem,
  };
}

function Checklist({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="mb-6 font-display text-2xl font-semibold tracking-tight text-white">{title}</h2>
      <ul className="divide-y divide-border border-y border-border">
        {items.map((item) => (
          <li key={item} className="py-4 text-base leading-relaxed text-text-2">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ChallengeDetailPage({ params }: Props) {
  const { slug } = await params;
  const challenge = challengesList.find((c) => c.slug === slug);
  if (!challenge) notFound();

  const facts = [
    ['Track', challenge.track],
    ['Level', challenge.difficulty],
    ['Deadline', 'Rolling intake'],
    ['Reward', 'Can earn ownership, terms set per challenge'],
  ];

  return (
    <>
      <PageHeader
        title={challenge.title}
        intro={challenge.problem}
        back={{ label: 'All challenges', href: '/lab#challenges' }}
      >
        <Button href="#submit">
          <span>Submit a solution</span>
          <ArrowDown size={16} />
        </Button>
      </PageHeader>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-7 border-t border-border py-9 lg:grid-cols-[1fr_1fr_1fr_2fr]">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="mb-1 text-[15px] text-text-3">{label}</dt>
              <dd className="text-[17px] font-medium text-white">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="grid gap-12 border-t border-border py-16 md:grid-cols-2 lg:gap-20 lg:py-20">
          <Checklist title="What to send" items={deliverables} />
          <Checklist title="How we judge it" items={criteria} />
        </div>

        <div id="submit" className="pb-24 lg:pb-32">
          <ChallengeSubmissionForm
            challengeCode={challenge.code}
            challengeTitle={challenge.title}
            reviewTime={siteContent.lab.reviewTime}
          />
        </div>
      </div>
    </>
  );
}
