import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { siteContent, liveUrl } from '@/content/site';
import PageHeader from '@/components/PageHeader';
import ClosingCta from '@/components/ClosingCta';
import Badge from '@/components/Badge';
import Button from '@/components/Button';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Client work',
  description: 'Software Orenty has designed and built for clients, including the G1 Mart online store.',
};

export default function WorkPage() {
  const { caseStudies, products } = siteContent;

  return (
    <>
      <PageHeader
        title="Client work."
        intro="What we have built for other businesses, what it does, and what it runs on."
      />

      <div className="mx-auto w-full max-w-7xl space-y-20 px-6 pb-20 lg:px-12 lg:pb-28">
        {caseStudies
          .filter((study) => study.published)
          .map((study) => {
            const product = products.find((p) => p.slug === study.productSlug);
            const visitUrl = product && liveUrl(product);

            return (
              <article key={study.id} className="grid gap-9 lg:grid-cols-12 lg:gap-14">
                {product?.previewImage && (
                  <Link
                    href={`/products/${product.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="group relative block aspect-[16/10] overflow-hidden rounded-card border border-white/15 bg-surface-3 lg:col-span-7"
                  >
                    <Image
                      src={product.previewImage}
                      alt=""
                      fill
                      priority
                      sizes="(max-width: 1023px) 100vw, 680px"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </Link>
                )}

                <div className="flex flex-col justify-center lg:col-span-5">
                  {product && <Badge status={product.status} className="mb-5 !text-sm" />}
                  <h2 className="font-display text-4xl font-semibold tracking-tight text-white lg:text-5xl">{study.client}</h2>
                  <p className="mt-2 text-lg text-text-3">{study.category}</p>
                  <p className="mt-6 text-[17px] leading-relaxed text-text-2">{study.summary}</p>
                  <p className="mt-6 text-[15px] text-text-3">Built with {study.tags.join(', ')}</p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    {product && (
                      <Button href={`/products/${product.slug}`} variant="secondary">
                        <span>View project</span>
                        <ArrowRight size={16} className="btn-arrow" />
                      </Button>
                    )}
                    {visitUrl && (
                      <a href={visitUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                        Visit live store
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
      </div>

      <ClosingCta
        title="Have a project in mind?"
        text="Tell us what you need. We reply within 24 hours with how we would build it."
      >
        <Button href="/contact">
          <span>Start a project</span>
          <ArrowRight size={16} className="btn-arrow" />
        </Button>
        <Button href="/products" variant="secondary">
          <span>See our own products</span>
        </Button>
      </ClosingCta>
    </>
  );
}
