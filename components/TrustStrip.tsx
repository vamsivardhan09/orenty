import React from 'react';
import Link from 'next/link';
import { siteContent } from '@/content/site';
import ProductLogo from './ProductLogo';

/** The real products and platforms behind the claims, one tap away. */
export default function TrustStrip() {
  return (
    <nav aria-label="Built by Orenty" className="relative z-10 border-y border-border">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-6 py-5 sm:justify-between lg:px-12 lg:py-7">
        {siteContent.products.map((product) => (
          <li key={product.slug}>
            <Link
              href={`/products/${product.slug}`}
              className="group flex min-h-[44px] items-center gap-3 text-base font-medium text-text-2 transition-colors hover:text-white lg:text-[17px]"
            >
              <span className="opacity-80 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0">
                <ProductLogo slug={product.slug} size={28} />
              </span>
              {product.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
