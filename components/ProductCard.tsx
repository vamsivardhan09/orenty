import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/content/site';
import { liveUrl } from '@/content/site';
import GlassCard from './GlassCard';
import ProductLogo from './ProductLogo';
import Badge from './Badge';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

/** Status-matched action: visit when live, waitlist for our own products, otherwise the project page. */
export function ProductAction({ product, className = '' }: { product: Product; className?: string }) {
  const visitUrl = liveUrl(product);

  if (visitUrl) {
    return (
      <a href={visitUrl} target="_blank" rel="noopener noreferrer" className={`btn-secondary ${className}`}>
        {product.kind === 'client' ? 'Visit live store' : 'Open the app'}
        <ArrowUpRight size={15} />
      </a>
    );
  }
  if (product.kind === 'own') {
    return (
      <Link href={`/products/${product.slug}#waitlist`} className={`btn-secondary ${className}`}>
        Join the waitlist
      </Link>
    );
  }
  return null;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <GlassCard enableTilt className="group flex h-full flex-col p-5">
      {product.previewImage && (
        <Link
          href={`/products/${product.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="relative mb-5 block aspect-[16/10] w-full overflow-hidden rounded-md bg-surface-3 lg:max-h-[max(120px,calc(100svh-484px))]"
        >
          <Image
            src={product.previewImage}
            alt=""
            fill
            sizes="(max-width: 1023px) 420px, 360px"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>
      )}

      <div className="mb-3 flex items-center gap-3">
        <ProductLogo slug={product.slug} size={34} />
        <div className="min-w-0">
          <h3 className="h3-card">{product.name}</h3>
          <p className="text-sm text-text-3">{product.category}</p>
        </div>
      </div>

      <p className="mb-5 text-[15px] leading-relaxed text-text-2">{product.outcome}</p>

      <div className="mt-auto flex min-h-[40px] flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <Badge status={product.status} />
        <Link
          href={`/products/${product.slug}`}
          className="btn-tertiary !text-white"
          aria-label={`View ${product.name}`}
        >
          {product.kind === 'client' ? 'View project' : 'View product'}
          <ArrowRight size={15} className="btn-arrow" />
        </Link>
      </div>
    </GlassCard>
  );
}
