'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';

// The 3D code is only downloaded on devices that will show it
const HeroCanvas = dynamic(() => import('./HeroCanvas'), { ssr: false });

const DESKTOP = '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

/** False without WebGL, and on machines that would have to draw 3D without a graphics chip */
function hasGraphicsChip() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

/**
 * The titanium mark in the hero. Everyone gets the still picture straight away. On computers
 * the live 3D version starts from the same angle once the page has settled, and takes over.
 */
export default function HeroMark() {
  const [show3d, setShow3d] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP);
    const update = () => {
      setReady(false);
      setShow3d(query.matches && hasGraphicsChip());
    };
    query.addEventListener('change', update);

    const canIdle = 'requestIdleCallback' in window;
    const id = canIdle ? window.requestIdleCallback(update, { timeout: 2000 }) : window.setTimeout(update, 300);
    return () => {
      query.removeEventListener('change', update);
      if (canIdle) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, []);

  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <Image
        src="/images/hero-mark.webp"
        alt=""
        width={900}
        height={900}
        sizes="(max-width: 639px) 240px, 300px"
        priority
        className={`hero-mark-still absolute inset-0 m-auto h-full w-auto transition-opacity duration-500 ${
          show3d && ready ? 'opacity-0' : ''
        }`}
      />
      {show3d && (
        <div className="absolute inset-0">
          <HeroCanvas onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
