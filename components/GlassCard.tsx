'use client';

import React, { useRef } from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  /** Gentle 3D tilt. Leave off for forms and large panels. */
  enableTilt?: boolean;
  maxTilt?: number;
  id?: string;
}

const canTilt = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function GlassCard({
  children,
  className = '',
  enableTilt = false,
  maxTilt = 2.5,
  id,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Writes straight to the element: no React re-render on every mouse move.
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);

    if (enableTilt && canTilt()) {
      const rotateX = (0.5 - y / rect.height) * 2 * maxTilt;
      const rotateY = (x / rect.width - 0.5) * 2 * maxTilt;
      card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    }
  };

  const handleMouseLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = '';
  };

  return (
    <div
      id={id}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-card ${className}`}
    >
      {children}
    </div>
  );
}
