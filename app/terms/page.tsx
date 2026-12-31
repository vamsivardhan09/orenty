import React from 'react';
import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Orenty (orenty.in). Website terms, client engagement, and Startup Lab conditions.',
};

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms of service" intro="The terms for using this website, working with us, and taking part in the Startup Lab." />
      <div className="mx-auto w-full max-w-7xl px-6 pb-24 lg:px-12 lg:pb-32">
        <div className="max-w-3xl space-y-12 border-t border-border pt-12 text-[17px] leading-relaxed text-text-2">
          <p className="text-[15px] text-text-3">Last updated: November 2026</p>
          <section>
            <h2 className="mb-4 font-display text-xl font-semibold tracking-tight text-white">1. Agreement to Terms</h2>
            <p>
              By accessing or using the website at orenty.in, or by submitting an enquiry or challenge solution, you agree to be bound by these Terms of Service. If you disagree with any part, you may not access our services.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold tracking-tight text-white">2. Client Services & Scoping</h2>
            <p>
              All software development, web engineering, mobile apps, and AI automation services provided to clients are governed by explicit, written proposals and contracts agreed upon before work begins. Intellectual property created under paid client contracts transfers to the client upon full payment according to each individual agreement.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold tracking-tight text-white">3. Startup Lab & Challenge Rules</h2>
            <p>
              The best contributors to Startup Lab challenges may earn ownership in the product they help build. Terms and equity allocations are set per challenge and formal agreement. Submitting a solution does not automatically grant equity, employment, or compensation. All terms are subject to formal legal documentation.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold tracking-tight text-white">4. Intellectual Property of Submissions</h2>
            <p>
              Applicants retain ownership of the original code and materials submitted to Startup Lab challenges unless and until a formal contributor agreement is signed by both the author and Orenty with agreed equity or compensation terms. We will not use unaccepted code in production.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold tracking-tight text-white">5. Disclaimer of Warranties</h2>
            <p>
              The website, content, and materials on orenty.in are provided on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any kind, either express or implied.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold tracking-tight text-white">6. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising in connection with these Terms shall be subject to the exclusive jurisdiction of the courts of Bengaluru, Karnataka, India.
            </p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-xl font-semibold tracking-tight text-white">7. Contact</h2>
            <p>
              Questions regarding these Terms should be directed to:
              <br />
              <strong>Orenty Legal Team</strong>
              <br />
              Email: <a href="mailto:contact@orenty.in" className="text-white underline underline-offset-4">contact@orenty.in</a>
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
