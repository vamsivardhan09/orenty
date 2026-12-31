'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '@/content/site';
import ProductCard from './ProductCard';

interface DesktopProductScrollerProps {
  items: Product[];
  headline: string;
  subheadline: string;
}

const VISIBLE = 3;
const PIN_ID = 'products-pin';
const HEADER = 72;

export default function DesktopProductScroller({ items, headline, subheadline }: DesktopProductScrollerProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const lastStep = Math.max(0, items.length - VISIBLE);
  const [step, setStep] = useState(0);

  // Distance from one card to the next
  const cardStride = () => {
    const cards = trackRef.current?.children;
    if (!cards || cards.length < 2) return 0;
    return (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft;
  };

  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!pin || !track || !viewport || lastStep === 0) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    // Pin only when the whole showcase fits on screen. Otherwise the row scrolls by hand.
    mm.add('(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)', () => {
      viewport.scrollLeft = 0;
      viewport.style.overflowX = 'clip';
      gsap.to(track, {
        x: () => -cardStride() * lastStep,
        ease: 'none',
        scrollTrigger: {
          id: PIN_ID,
          trigger: pin,
          pin: true,
          scrub: 0.6,
          // Hold the showcase in the middle of the space below the header
          start: () => `top top+=${Math.round(HEADER + Math.max(0, (window.innerHeight - HEADER - pin.offsetHeight) / 2))}`,
          end: () => `+=${cardStride() * lastStep * 1.5}`,
          invalidateOnRefresh: true,
          onUpdate: ({ progress }) => {
            setStep(Math.round(progress * lastStep));
            if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
          },
        },
      });
      return () => {
        viewport.style.overflowX = '';
      };
    });

    return () => mm.revert();
  }, [lastStep]);

  const goTo = (target: number) => {
    const next = Math.max(0, Math.min(lastStep, target));
    const trigger = ScrollTrigger.getById(PIN_ID);
    if (trigger) {
      window.scrollTo({
        top: trigger.start + (trigger.end - trigger.start) * (next / lastStep),
        behavior: 'smooth',
      });
    } else {
      viewportRef.current?.scrollTo({ left: cardStride() * next, behavior: 'smooth' });
    }
  };

  const onRowScroll = () => {
    const viewport = viewportRef.current;
    const stride = cardStride();
    if (!viewport || !stride || ScrollTrigger.getById(PIN_ID)) return;
    setStep(Math.min(lastStep, Math.round(viewport.scrollLeft / stride)));
    if (barRef.current) {
      barRef.current.style.transform = `scaleX(${viewport.scrollLeft / (viewport.scrollWidth - viewport.clientWidth)})`;
    }
  };

  const arrowClass =
    'flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-white/40 hover:bg-white/10 disabled:pointer-events-none disabled:opacity-30';

  return (
    <div ref={pinRef} className="overflow-x-clip pb-2 pt-4">
      <div className="mx-auto mb-7 flex max-w-7xl items-end justify-between gap-10 px-12">
        <div>
          <h2 className="mb-2 font-display text-[clamp(30px,3.1vw,44px)] font-semibold leading-tight tracking-[-0.035em] text-white">
            {headline}
          </h2>
          <p className="text-[17px] text-text-2">{subheadline}</p>
        </div>
        <div className="flex shrink-0 items-center gap-6">
          <Link href="/products" className="btn-tertiary">
            View all
            <ArrowRight size={15} className="btn-arrow" />
          </Link>
          <div className="flex gap-2">
            <button type="button" onClick={() => goTo(step - 1)} disabled={step === 0} aria-label="Previous products" className={arrowClass}>
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => goTo(step + 1)} disabled={step === lastStep} aria-label="Next products" className={arrowClass}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div ref={viewportRef} onScroll={onRowScroll} className="scrollbar-none overflow-x-auto py-2">
        <ul
          ref={trackRef}
          className="flex w-max gap-6 px-[max(3rem,calc((100vw-80rem)/2+3rem))] will-change-transform"
        >
          {items.map((product, idx) => (
            <li
              key={product.slug}
              className="w-[calc((min(100vw,80rem)-6rem-3rem)/3)] shrink-0"
              onFocusCapture={() => {
                // Bring a card into view when it is reached by keyboard
                if (idx < step || idx > step + VISIBLE - 1) goTo(idx < step ? idx : idx - VISIBLE + 1);
              }}
            >
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-6 max-w-7xl px-12" aria-hidden="true">
        <span className="block h-px bg-white/15">
          <span ref={barRef} className="block h-px origin-left scale-x-0 bg-white" />
        </span>
      </div>
    </div>
  );
}
