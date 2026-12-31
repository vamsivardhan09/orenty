import React from 'react';

/** Obsidian page background with one soft overhead light. */
export default function SceneBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 bg-bg"
      style={{
        backgroundImage:
          'radial-gradient(70% 60% at 50% 0%, rgba(255,255,255,0.05), transparent 70%), radial-gradient(60% 50% at 85% 100%, rgba(255,255,255,0.025), transparent 70%)',
      }}
      aria-hidden="true"
    />
  );
}
