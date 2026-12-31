import React from 'react';
import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Orenty (orenty.in). Learn how we handle your data with respect and security.',
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy policy" intro="What we collect when you contact us, why, and how to have it removed." />
      <div className="mx-auto w-full max-w-7xl px-6 pb-24 lg:px-12 lg:pb-32">
        <div className="max-w-3xl space-y-12 border-t border-border pt-12 text-[17px] leading-relaxed text-text-2">
          <p className="text-[15px] text-text-3">Last updated: November 2026</p>
          <section>
            <h2 className="mb-4 font-display text-xl font-semibold tracking-tight text-white">1. Overview</h2>
            <p>
              Orenty (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates orenty.in. We respect your privacy and are committed to protecting personal information you share with us through our project enquiry forms, product waitlists, and Startup Lab challenge submissions.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold tracking-tight text-white">2. Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Project Inquiries:</strong> When you submit a project enquiry, we collect your name, email address, optional phone/WhatsApp number, project requirements, and estimated budget.</li>
              <li><strong>Product Waitlists:</strong> When you join a waitlist for SyncedIn, Fanbase, Job Pilot, or Pujari.ai, we collect your email address.</li>
              <li><strong>Startup Lab Submissions:</strong> When you submit a challenge solution, we collect your name, email, GitHub/portfolio links, solution repository URL, and notes.</li>
              <li><strong>Technical Data:</strong> Standard server logs, IP addresses for rate limiting and fraud prevention, and anonymized aggregate analytics.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold tracking-tight text-white">3. How We Use Your Information</h2>
            <p>
              We use your data solely to respond to project enquiries, communicate updates regarding product beta access, and evaluate Startup Lab challenge solutions. We do not sell, rent, or trade your personal data to any third party for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold tracking-tight text-white">4. Data Storage & Security</h2>
            <p>
              Your information is stored in secure, encrypted cloud infrastructure (including Supabase and protected hosting environments). We implement rate limiting, honeypot defenses, and strict access controls to prevent unauthorized access.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold tracking-tight text-white">5. Your Rights</h2>
            <p>
              You have the right to request a copy of the data we hold about you, request corrections, or ask us to delete your personal information at any time. To exercise these rights, please email us at <a href="mailto:contact@orenty.in" className="text-white underline underline-offset-4">contact@orenty.in</a>.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold tracking-tight text-white">6. Contact Information</h2>
            <p>
              For privacy-related inquiries, contact us at:
              <br />
              <strong>Orenty</strong>
              <br />
              Bengaluru, Karnataka, India
              <br />
              Email: <a href="mailto:contact@orenty.in" className="text-white underline underline-offset-4">contact@orenty.in</a>
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
