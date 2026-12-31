import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { siteContent } from '@/content/site';
import type { Product } from '@/content/site';
import PageHeader from '@/components/PageHeader';
import ClosingCta from '@/components/ClosingCta';
import GlassCard from '@/components/GlassCard';
import Badge from '@/components/Badge';
import ProductLogo from '@/components/ProductLogo';
import Button from '@/components/Button';
import { ProductAction } from '@/components/ProductCard';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Products built by Orenty',
  description:
    'SyncedIn, Fanbase, Job Pilot and Pujari.ai: four products designed, built and owned by Orenty. Plus the online store we built for G1 Mart.',
};

function ProductPanel({ product, wide = false, first = false }: { product: Product; wide?: boolean; first?: boolean }) {
  return (
    <GlassCard className={`group flex h-full flex-col ${wide ? 'lg:grid lg:grid-cols-2 lg:items-center' : ''}`}>
      {product.previewImage && (
        <Link
          href={`/products/${product.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className={`relative block aspect-[16/10] overflow-hidden bg-surface-3 ${wide ? 'lg:h-full' : ''}`}
        >
          <Image
            src={product.previewImage}
            alt=""
            fill
            sizes="(max-width: 767px) 100vw, 580px"
            priority={first}
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        </Link>
      )}

      <div className={`relative flex flex-1 flex-col p-6 sm:p-8 ${wide ? 'lg:p-12' : ''}`}>
        <div className="mb-5 flex items-center gap-3.5">
          <ProductLogo slug={product.slug} size={40} />
          <div>
            <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-white">{product.name}</h3>
            <p className="text-[15px] text-text-3">{product.category}</p>
          </div>
        </div>
        <p className="mb-7 text-[17px] leading-relaxed text-text-2">{wide ? product.description : product.outcome}</p>
        <Badge status={product.status} className="mb-7 !text-sm" />
        <div className="mt-auto flex flex-wrap items-center gap-x-7 gap-y-3">
          <ProductAction product={product} />
          <Link href={`/products/${product.slug}`} className="btn-tertiary !min-h-[44px] !text-white">
            {product.kind === 'client' ? 'View project' : 'View product'}
            <span className="sr-only">: {product.name}</span>
            <ArrowRight size={15} className="btn-arrow" />
          </Link>
        </div>
      </div>
    </GlassCard>
  );
}

export default function ProductsPage() {
  const own = siteContent.products.filter((p) => p.kind === 'own');
  const client = siteContent.products.filter((p) => p.kind === 'client');

  return (
    <>
      <PageHeader
        title="Products we build and own."
        intro="Four products of our own, all in active development. Join a waitlist and we email you when early access opens."
      />

      <section className="mx-auto w-full max-w-7xl px-6 pb-20 lg:px-12 lg:pb-28">
        <h2 className="sr-only">Our products</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {own.map((product, index) => (
            <ProductPanel key={product.slug} product={product} first={index === 0} />
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
          <h2 className="h2-section mb-10 lg:mb-12">Built for a client.</h2>
          <div className="grid gap-5">
            {client.map((product) => (
              <ProductPanel key={product.slug} product={product} wide />
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        title="Want to build these products with us?"
        text="In our Startup Lab, builders solve real product problems and can earn ownership in what we launch."
      >
        <Button href="/lab">
          <span>See open challenges</span>
          <ArrowRight size={16} className="btn-arrow" />
        </Button>
      </ClosingCta>
    </>
  );
}
