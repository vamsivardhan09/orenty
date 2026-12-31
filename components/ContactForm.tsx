'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { siteContent } from '@/content/site';
import { sendForm } from '@/lib/sendForm';
import GlassCard from './GlassCard';
import Button from './Button';
import FormNotice from './FormNotice';
import { ArrowRight, CalendarClock, Mail, MessageCircle } from 'lucide-react';

const CALL_OPTION = '30-min Scoping Call';
const CALL_MESSAGE = 'I would like to book a 30-minute call to talk through our project.';
const CALL_HASHES = ['#book-a-call', '#request-call', '#call'];

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  need: 'Web app',
  budget: 'Flexible / To be discussed',
  message: '',
  website: '', // Honeypot: people never see it, bots fill it in
};

export default function ContactForm() {
  const { contact } = siteContent;
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const set = (field: keyof typeof emptyForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  // "Book a call" links and the sidebar button prepare the form for a call
  const prepareCall = useCallback(() => {
    setForm((prev) => ({ ...prev, need: CALL_OPTION, message: prev.message || CALL_MESSAGE }));
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('contact-name')?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onHash = () => CALL_HASHES.includes(window.location.hash) && prepareCall();
    onHash();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [prepareCall]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const error = await sendForm(
      '/api/contact',
      form,
      `Your message was not sent. Please try again or email ${contact.email}.`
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
    <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
      <div id="contact-form" className="lg:col-span-7">
        <div id="book-a-call" />
        <GlassCard className="p-6 sm:p-9 lg:p-10">
          {status === 'success' ? (
            <FormNotice
              title="Thank you, we have your message."
              text="We read every enquiry ourselves and reply within 24 hours."
              actionLabel="Send another message"
              onAction={() => setStatus('idle')}
            />
          ) : (
            <form onSubmit={handleSubmit} className="relative space-y-8">
              <fieldset>
                <legend className="field-label">What do you need?</legend>
                <div className="grid grid-cols-2 gap-2.5">
                  {contact.services.map((option) => (
                    <label key={option.id} className="choice flex min-h-[52px] flex-col justify-center">
                      <input
                        type="radio"
                        name="need"
                        value={option.id}
                        checked={form.need === option.id}
                        onChange={set('need')}
                        className="sr-only"
                      />
                      <span className="block font-medium leading-snug">{option.label}</span>
                      <span className="choice-detail hidden text-sm sm:block">{option.detail}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="field-label">Budget in US dollars</legend>
                <div className="flex flex-wrap gap-2.5">
                  {contact.budgets.map((option) => (
                    <label key={option.id} className="choice choice-pill">
                      <input
                        type="radio"
                        name="budget"
                        value={option.id}
                        checked={form.budget === option.id}
                        onChange={set('budget')}
                        className="sr-only"
                      />
                      {option.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="field-label">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={set('name')}
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="field-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={set('email')}
                    className="field"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-phone" className="field-label">
                  Phone or WhatsApp <span className="font-normal text-text-3">(optional)</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91"
                  value={form.phone}
                  onChange={set('phone')}
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="field-label">
                  About the project
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="What are you building, who is it for, and when do you need it?"
                  value={form.message}
                  onChange={set('message')}
                  className="field"
                />
              </div>

              {status === 'error' && (
                <p role="alert" className="rounded-md border border-rose-400/40 bg-rose-400/10 px-4 py-3 text-[15px] text-rose-200">
                  {errorMessage}
                </p>
              )}

              <Button type="submit" loading={status === 'submitting'} className="w-full sm:w-auto">
                <span>{status === 'submitting' ? 'Sending' : 'Send message'}</span>
                <ArrowRight size={16} className="btn-arrow" />
              </Button>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
              </div>
            </form>
          )}
        </GlassCard>
      </div>

      <aside className="lg:col-span-5 lg:pt-4">
        <h2 className="mb-2 font-display text-xl font-semibold tracking-tight text-white">Prefer to talk directly?</h2>
        <ul className="divide-y divide-border border-b border-border">
          {contact.whatsappNumber && (
            <li>
              <a
                href={`https://wa.me/${contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row group"
              >
                <MessageCircle size={20} strokeWidth={1.6} className="text-text-3 group-hover:text-white" />
                <span>
                  <span className="block font-medium text-white">WhatsApp</span>
                  <span className="block text-[15px] text-text-3">Send us a message</span>
                </span>
              </a>
            </li>
          )}
          <li>
            <button type="button" onClick={prepareCall} className="contact-row group w-full text-left">
              <CalendarClock size={20} strokeWidth={1.6} className="text-text-3 group-hover:text-white" />
              <span>
                <span className="block font-medium text-white">Book a 30-minute call</span>
                <span className="block text-[15px] text-text-3">Talk it through with the founders</span>
              </span>
            </button>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className="contact-row group">
              <Mail size={20} strokeWidth={1.6} className="text-text-3 group-hover:text-white" />
              <span>
                <span className="block font-medium text-white">{contact.email}</span>
                <span className="block text-[15px] text-text-3">We reply within 24 hours</span>
              </span>
            </a>
          </li>
        </ul>

        <h2 className="mb-5 mt-12 font-display text-xl font-semibold tracking-tight text-white">What you can count on</h2>
        <ul className="space-y-4 text-base leading-relaxed text-text-2">
          {contact.assurances.map((item) => (
            <li key={item} className="border-l border-white/25 pl-4">
              {item}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
