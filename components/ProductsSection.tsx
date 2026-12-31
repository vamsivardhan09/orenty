import React from 'react';
import Link from 'next/link';
import { siteContent } from '@/content/site';
import StackContainer from './StackContainer';
import ProductCard from './ProductCard';
import DesktopProductScroller from './DesktopProductScroller';
import { ArrowRight } from 'lucide-react';

export default function ProductsSection() {
  const { headline, subheadline, items } = siteContent.productsSection;

  return (
    <section id="products" className="relative z-10 border-t border-border py-20 lg:py-24">
      {/* Phones and tablets: cards stack over each other */}
      <div className="px-6 lg:hidden">
        <h2 className="h2-section mb-4 max-w-xl">{headline}</h2>
        <p className="sub-paragraph mb-10 max-w-xl">{subheadline}</p>
        <StackContainer>
          {items.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </StackContainer>
        <Link href="/products" className="btn-secondary mt-10 w-full sm:w-auto">
          View all products
          <ArrowRight size={15} />
        </Link>
      </div>

      {/* Laptops: one row that moves sideways as you scroll */}
      <div className="hidden lg:block">
        <DesktopProductScroller items={items} headline={headline} subheadline={subheadline} />
      </div>
    </section>
  );
}
