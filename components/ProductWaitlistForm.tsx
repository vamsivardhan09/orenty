'use client';

import React, { useState } from 'react';
import { siteContent } from '@/content/site';
import Button from './Button';

interface ProductWaitlistFormProps {
  productName: string;
  slug: string;
}

export default function ProductWaitlistForm({ productName, slug }: ProductWaitlistFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Waitlist Subscriber',
          email,
          need: `Waitlist: ${productName}`,
          message: `User joined the waitlist for ${productName} (${slug}).`,
        }),
      });
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <p role="status" className="rounded-md border border-white/20 bg-white/[0.05] px-6 py-4 text-base text-white">
        You are on the list. We will email you when {productName} opens.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="waitlist-email" className="sr-only">
          Email address
        </label>
        <input
          id="waitlist-email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="field flex-1 !rounded-full !px-5"
        />
        <Button type="submit" loading={status === 'submitting'} className="!min-h-[50px]">
          Join waitlist
        </Button>
      </div>
      {status === 'error' && (
        <p role="alert" className="mt-4 text-[15px] text-rose-200">
          That did not go through. Please try again or email {siteContent.contact.email}.
        </p>
      )}
    </form>
  );
}
