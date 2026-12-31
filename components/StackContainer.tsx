'use client';

import React, { useEffect, useRef } from 'react';

interface StackContainerProps {
  children: React.ReactNode;
  className?: string;
}

/** Cards that slide over each other on phones and tablets, and sit in one row of four on laptops. */
export default function StackContainer({ children, className = 'lg:grid-cols-4' }: StackContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = Array.from(container.querySelectorAll<HTMLElement>('.stack__item'));
    let rafId = 0;

    // Each card shrinks and darkens slightly as the next one covers it (0 to 1)
    const updateStack = () => {
      if (window.innerWidth >= 1024) return;
      items.forEach((el, i) => {
        const next = items[i + 1];
        if (!next) return;
        const gap = next.getBoundingClientRect().top - el.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, 1 - gap / el.offsetHeight));
        el.style.setProperty('--p', p.toFixed(3));
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateStack);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateStack();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className={`stack flex flex-col items-center lg:grid lg:gap-5 ${className}`}>
      {React.Children.map(children, (child, idx) => (
        <div
          className="stack__item mx-auto w-full max-w-[460px] rounded-card lg:h-full lg:max-w-none"
          style={{ '--i': idx } as React.CSSProperties}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
