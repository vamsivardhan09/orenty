import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { siteContent, liveUrl } from '@/content/site';
import GlassCard from '@/components/GlassCard';
import Badge from '@/components/Badge';
import Button from '@/components/Button';
import ProductLogo from '@/components/ProductLogo';
import ProductWaitlistForm from '@/components/ProductWaitlistForm';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return siteContent.products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = siteContent.products.find((p) => p.slug === slug);
  if (!product) return { title: 'Product not found' };

  return {
    title: `${product.name}: ${product.category}`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = siteContent.products.find((p) => p.slug === slug);
  if (!product) notFound();

  const isClient = product.kind === 'client';
  const visitUrl = liveUrl(product);
  const others = siteContent.products.filter((p) => p.slug !== product.slug);
  const audience = [
    { title: 'Who it is for', text: product.audience.forWho },
    { title: 'What it solves', text: product.audience.problemSolved },
    { title: 'Why it helps', text: product.audience.keyBenefit },
  ];

  return (
    <>
      <header className="relative">
        <div className="page-light" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pt-12 lg:px-12 lg:pt-16">
          <Link
            href="/products"
            className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-[15px] text-text-2 transition-colors hover:text-white"
          >
            <ArrowLeft size={16} />
            All products
          </Link>

          <div className="mb-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ProductLogo slug={product.slug} size={52} />
            <p className="text-base text-text-2">{product.category}</p>
            <Badge status={product.status} className="!text-sm" />
          </div>

          <h1 className="h1-hero">{product.name}</h1>
          <p className="mt-5 max-w-3xl font-display text-xl font-medium leading-snug tracking-tight text-white sm:text-[26px]">
            {product.outcome}
          </p>
          <p className="sub-paragraph mt-5 max-w-2xl">{product.description}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {visitUrl && (
              <a href={visitUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                {isClient ? 'Visit live store' : 'Open the app'}
                <ArrowUpRight size={16} />
              </a>
            )}
            {!visitUrl && !isClient && (
              <Button href="#waitlist">
                <span>Join the waitlist</span>
                <ArrowRight size={16} className="btn-arrow" />
              </Button>
            )}
            <Button href="/contact" variant={visitUrl || !isClient ? 'secondary' : 'primary'}>
              <span>Start a similar project</span>
            </Button>
          </div>

          {product.previewImage && (
            <div className="relative mt-14 aspect-[16/10] w-full overflow-hidden rounded-card border border-white/15 bg-surface-3 lg:mt-20">
              <Image
                src={product.previewImage}
                alt={`${product.name} home page`}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1184px"
                className="object-cover object-top"
              />
            </div>
          )}
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
        <section className="py-20 lg:py-28">
          <h2 className="h2-section mb-10 lg:mb-14">What it does.</h2>
          <div className="grid gap-x-10 gap-y-8 md:grid-cols-3">
            {product.features.map((feature) => (
              <div key={feature.title} className="border-t border-white/20 pt-6">
                <h3 className="h3-card mb-3">{feature.title}</h3>
                <p className="text-base leading-relaxed text-text-2">{feature.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-border py-16 lg:py-24">
          <dl className="grid gap-x-10 gap-y-9 md:grid-cols-3">
            {audience.map((item) => (
              <div key={item.title}>
                <dt className="mb-2 text-[15px] font-medium text-text-3">{item.title}</dt>
                <dd className="text-[17px] leading-relaxed text-[#d4d4da]">{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        {!isClient && (
          <GlassCard id="waitlist" className="mb-20 px-6 py-12 text-center sm:px-12 lg:mb-28 lg:py-20">
            <div className="relative mx-auto flex max-w-xl flex-col items-center">
              <h2 className="mb-4 font-display text-3xl font-semibold tracking-tight text-white lg:text-[40px]">
                Be first to try {product.name}.
              </h2>
              <p className="sub-paragraph mb-8">
                {product.name} is in active development. Leave your email and we write to you once, when early access opens.
              </p>
              <ProductWaitlistForm productName={product.name} slug={product.slug} />
            </div>
          </GlassCard>
        )}

        <section className="border-t border-border py-16 lg:py-20">
          <h2 className="mb-6 font-display text-xl font-semibold tracking-tight text-white">More from Orenty</h2>
          <ul className="grid divide-y divide-border sm:grid-cols-2 sm:gap-x-10 sm:divide-y-0 lg:grid-cols-4">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="group flex gap-4 py-5">
                  <ProductLogo slug={p.slug} size={36} />
                  <span>
                    <span className="block text-base font-semibold text-white">{p.name}</span>
                    <span className="mt-0.5 block text-[15px] text-text-3 transition-colors group-hover:text-text-2">
                      {p.category}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
