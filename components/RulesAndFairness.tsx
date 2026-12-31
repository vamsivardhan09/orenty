import React from 'react';

const rules = [
  {
    title: 'Who can apply?',
    content:
      'The Startup Lab is open to developers, product designers, AI engineers, and growth builders anywhere in the world. There are no educational or credential requirements, only the quality of your thinking and execution.',
  },
  {
    title: 'How are solutions evaluated?',
    content:
      'Submissions are benchmarked on functional completeness, code structure, interface clarity, and architectural scalability. We prioritize clean, robust solutions over superficial prototypes.',
  },
  {
    title: 'How is ownership & equity decided?',
    content:
      'The best contributors may earn ownership in the product they help build. Terms, milestone scopes, and equity allocations are defined specifically per challenge and documented in contributor agreements. We never guarantee arbitrary equity figures.',
  },
  {
    title: 'Intellectual Property (IP) Rights',
    content:
      'Your submission remains your intellectual property until a formal contributor agreement is signed by both parties with mutually agreed compensation or equity terms. We never use unaccepted submission code in production.',
  },
  {
    title: 'Review timelines & decisions',
    content:
      'All submissions are reviewed within 7 to 10 business days after the challenge deadline. Shortlisted contributors are invited to a technical interview and architecture review.',
  },
  {
    title: 'What happens to non-winning submissions?',
    content:
      'If your submission is not selected for that challenge milestone, you retain 100% of your rights and code. You are welcome to submit to other active challenges or propose new directions.',
  },
];

/** Startup Lab rules, linked from every submission form as /lab#rules. */
export default function RulesAndFairness() {
  return (
    <div id="rules" className="mt-16 lg:mt-20">
      <h2 className="mb-8 font-display text-2xl font-semibold tracking-tight text-white lg:mb-10">Rules and fairness</h2>
      <dl className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {rules.map((rule) => (
          <div key={rule.title} className="border-t border-border pt-6">
            <dt className="mb-3 text-[17px] font-semibold text-white">{rule.title}</dt>
            <dd className="text-[15px] leading-relaxed text-text-2">{rule.content}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
