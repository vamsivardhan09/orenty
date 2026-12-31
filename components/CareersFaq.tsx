import React from 'react';
import Accordion from './Accordion';

const careersFaqs = [
  {
    question: 'Are you currently hiring for full-time or contract roles?',
    answer: 'No. We currently do not have any active hirings or open roles. When new engineering, design, or product positions open up, they will be published directly on this Careers page.',
  },
  {
    question: 'Can I send an open application or portfolio for future openings?',
    answer: 'Yes. If you are an exceptional full-stack engineer, AI automation specialist, or UI/UX designer, you can email your portfolio, GitHub, and a brief note to contact@orenty.in. We maintain a private talent pool and reach out to trusted builders when new milestones open.',
  },
  {
    question: 'How does Orenty work with engineers and designers?',
    answer: 'We operate in lean, high-ownership pods with direct founder access and zero agency bureaucracy. Builders have real influence over product architecture, technical decisions, and execution quality.',
  },
  {
    question: 'What is the tech stack at Orenty?',
    answer: 'Our core stack focuses on Next.js (App Router), TypeScript, Tailwind CSS, modern Node.js runtimes, WebGL/Three.js, Supabase, and modern LLM / AI toolchains.',
  },
  {
    question: 'What happens when a Startup Lab challenge or co-founder cycle opens?',
    answer: 'Startup Lab challenge problem statements are announced periodically. When an active cycle opens, builders can submit working prototypes and architectural solutions, and the best contributors can earn ownership in the product they help build.',
  },
  {
    question: 'How will I know when new positions open?',
    answer: 'All newly opened roles and contributor opportunities will be posted on this page and announced on our official LinkedIn and Twitter/X channels.',
  },
];

export default function CareersFaq() {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <h2 className="h2-section lg:col-span-5">Questions about working with us.</h2>
      <div className="lg:col-span-7">
        <Accordion name="careers-faq" items={careersFaqs} />
      </div>
    </div>
  );
}
