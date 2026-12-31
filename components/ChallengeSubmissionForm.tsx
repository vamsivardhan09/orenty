'use client';

import React, { useState } from 'react';
import { siteContent } from '@/content/site';
import { sendForm } from '@/lib/sendForm';
import GlassCard from './GlassCard';
import Button from './Button';
import FormNotice from './FormNotice';
import { ArrowRight } from 'lucide-react';

interface Props {
  challengeCode: string;
  challengeTitle: string;
  reviewTime: string;
}

const emptyForm = {
  name: '',
  email: '',
  portfolioUrl: '',
  solutionUrl: '',
  shortNote: '',
  agreeToRules: false,
  honeypot: '',
};

export default function ChallengeSubmissionForm({ challengeCode, challengeTitle, reviewTime }: Props) {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const set =
    (field: Exclude<keyof typeof emptyForm, 'agreeToRules'>) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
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
        challengeOrIdea: `${challengeCode} - ${challengeTitle}`,
        solutionDetails: `Solution: ${form.solutionUrl}\n\nNote:\n${form.shortNote}`,
        whyYou: 'Challenge solution submission',
        website: form.honeypot,
      },
      `Your solution was not sent. Please try again or email ${siteContent.contact.email}.`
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
    <GlassCard className="max-w-4xl p-6 sm:p-9 lg:p-12">
      {status === 'success' ? (
        <FormNotice
          title="Solution received."
          text={`Thank you for working on ${challengeTitle}. We review it within ${reviewTime} and reply by email.`}
          actionLabel="Send another solution"
          onAction={() => setStatus('idle')}
        />
      ) : (
        <form onSubmit={handleSubmit} className="relative space-y-7">
          <h2 className="font-display text-[28px] font-semibold leading-tight tracking-tight text-white lg:text-[34px]">
            Submit your solution
          </h2>

          <div className="hidden" aria-hidden="true">
            <label htmlFor="solution-website">Website</label>
            <input id="solution-website" type="text" tabIndex={-1} autoComplete="off" value={form.honeypot} onChange={set('honeypot')} />
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <div>
              <label htmlFor="applicant-name" className="field-label">
                Full name
              </label>
              <input id="applicant-name" type="text" required autoComplete="name" value={form.name} onChange={set('name')} className="field" />
            </div>
            <div>
              <label htmlFor="applicant-email" className="field-label">
                Email
              </label>
              <input
                id="applicant-email"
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
              <label htmlFor="applicant-portfolio" className="field-label">
                GitHub or portfolio
              </label>
              <input
                id="applicant-portfolio"
                type="url"
                required
                placeholder="https://github.com/username"
                value={form.portfolioUrl}
                onChange={set('portfolioUrl')}
                className="field"
              />
            </div>
            <div>
              <label htmlFor="applicant-solution" className="field-label">
                Link to your solution
              </label>
              <input
                id="applicant-solution"
                type="url"
                required
                placeholder="https://"
                value={form.solutionUrl}
                onChange={set('solutionUrl')}
                className="field"
              />
            </div>
          </div>

          <div>
            <label htmlFor="applicant-note" className="field-label">
              Notes <span className="font-normal text-text-3">(optional)</span>
            </label>
            <textarea
              id="applicant-note"
              rows={4}
              placeholder="Your approach, the main trade-offs, and how to run it."
              value={form.shortNote}
              onChange={set('shortNote')}
              className="field"
            />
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
              This is my own original work, and I agree to the{' '}
              <a href="/lab#rules" target="_blank" className="text-white underline underline-offset-4">
                Startup Lab rules
              </a>
              .
            </span>
          </label>

          {status === 'error' && (
            <p role="alert" className="rounded-md border border-rose-400/40 bg-rose-400/10 px-4 py-3 text-[15px] text-rose-200">
              {errorMessage}
            </p>
          )}

          <Button type="submit" loading={status === 'submitting'} className="w-full sm:w-auto">
            <span>{status === 'submitting' ? 'Sending' : 'Send solution'}</span>
            <ArrowRight size={16} className="btn-arrow" />
          </Button>
        </form>
      )}
    </GlassCard>
  );
}
