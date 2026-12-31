'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { siteContent, challengesList } from '@/content/site';
import { sendForm } from '@/lib/sendForm';
import GlassCard from './GlassCard';
import Button from './Button';
import FormNotice from './FormNotice';
import { ArrowRight } from 'lucide-react';

const OWN_IDEA = 'Custom Idea / Original Venture Proposal';
const challengeValue = (c: (typeof challengesList)[number]) => `${c.code}: ${c.title}`;

export default function ApplyForm() {
  // /apply?challenge=<slug or code> opens the form with that challenge selected
  const requested = useSearchParams().get('challenge')?.toLowerCase();
  const preselected = challengesList.find((c) => c.slug === requested || c.code.toLowerCase() === requested);

  const emptyForm = {
    name: '',
    email: '',
    portfolioUrl: '',
    challengeOrIdea: challengeValue(preselected ?? challengesList[0]),
    solutionUrl: '',
    solutionDetails: '',
    whyYou: '',
    agreeToRules: false,
    honeypot: '',
  };

  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const set =
    (field: Exclude<keyof typeof emptyForm, 'agreeToRules'>) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const error = await sendForm(
      '/api/apply',
      {
        name: form.name,
        email: form.email,
        portfolioUrl: form.portfolioUrl,
        challengeOrIdea: form.challengeOrIdea,
        solutionDetails: `Deliverable Link: ${form.solutionUrl}\n\nTechnical Overview:\n${form.solutionDetails}`,
        whyYou: form.whyYou,
        website: form.honeypot,
      },
      `Your application was not sent. Please try again or email ${siteContent.contact.email}.`
    );
    if (error) {
      setErrorMessage(error);
      setStatus('error');
      return;
    }
    setStatus('success');
    setForm(emptyForm);
  };

  return (
    <GlassCard className="p-6 sm:p-9 lg:p-12">
      {status === 'success' ? (
        <FormNotice
          title="Application received."
          text={`We review every solution within ${siteContent.lab.reviewTime} and reply by email.`}
          actionLabel="Send another application"
          onAction={() => setStatus('idle')}
        />
      ) : (
        <form onSubmit={handleSubmit} className="relative space-y-7">
          <div>
            <label htmlFor="challenge-select" className="field-label">
              Challenge or idea
            </label>
            <select id="challenge-select" value={form.challengeOrIdea} onChange={set('challengeOrIdea')} className="field">
              {challengesList.map((challenge) => (
                <option key={challenge.id} value={challengeValue(challenge)}>
                  {challenge.title} ({challenge.track})
                </option>
              ))}
              <option value={OWN_IDEA}>I have an idea of my own</option>
            </select>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <div>
              <label htmlFor="apply-name" className="field-label">
                Full name
              </label>
              <input id="apply-name" type="text" required autoComplete="name" value={form.name} onChange={set('name')} className="field" />
            </div>
            <div>
              <label htmlFor="apply-email" className="field-label">
                Email
              </label>
              <input
                id="apply-email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@email.com"
                value={form.email}
                onChange={set('email')}
                className="field"
              />
            </div>
            <div>
              <label htmlFor="apply-portfolio" className="field-label">
                GitHub or portfolio
              </label>
              <input
                id="apply-portfolio"
                type="url"
                required
                placeholder="https://github.com/username"
                value={form.portfolioUrl}
                onChange={set('portfolioUrl')}
                className="field"
              />
            </div>
            <div>
              <label htmlFor="apply-solution" className="field-label">
                Link to your solution <span className="font-normal text-text-3">(optional)</span>
              </label>
              <input
                id="apply-solution"
                type="url"
                placeholder="https://"
                value={form.solutionUrl}
                onChange={set('solutionUrl')}
                className="field"
              />
            </div>
          </div>

          <div>
            <label htmlFor="apply-details" className="field-label">
              Your solution or idea
            </label>
            <textarea
              id="apply-details"
              required
              rows={6}
              placeholder="How does it work, what did you use, and which trade-offs did you make?"
              value={form.solutionDetails}
              onChange={set('solutionDetails')}
              className="field"
            />
          </div>

          <div>
            <label htmlFor="apply-why" className="field-label">
              Why do you want to build this? <span className="font-normal text-text-3">(optional)</span>
            </label>
            <textarea id="apply-why" rows={3} value={form.whyYou} onChange={set('whyYou')} className="field" />
          </div>

          <label className="flex cursor-pointer items-start gap-3.5 text-[15px] leading-relaxed text-text-2">
            <input
              type="checkbox"
              required
              checked={form.agreeToRules}
              onChange={(e) => setForm((prev) => ({ ...prev, agreeToRules: e.target.checked }))}
              className="mt-0.5 h-5 w-5 shrink-0 accent-white"
            />
            <span>
              I have read the{' '}
              <a href="/lab#rules" target="_blank" className="text-white underline underline-offset-4">
                Startup Lab rules
              </a>
              . Contributors can earn ownership, and terms are agreed per challenge.
            </span>
          </label>

          {status === 'error' && (
            <p role="alert" className="rounded-md border border-rose-400/40 bg-rose-400/10 px-4 py-3 text-[15px] text-rose-200">
              {errorMessage}
            </p>
          )}

          <Button type="submit" loading={status === 'submitting'} className="w-full sm:w-auto">
            <span>{status === 'submitting' ? 'Sending' : 'Send application'}</span>
            <ArrowRight size={16} className="btn-arrow" />
          </Button>

          <div className="hidden" aria-hidden="true">
            <label htmlFor="apply-website">Website</label>
            <input id="apply-website" type="text" tabIndex={-1} autoComplete="off" value={form.honeypot} onChange={set('honeypot')} />
          </div>
        </form>
      )}
    </GlassCard>
  );
}
