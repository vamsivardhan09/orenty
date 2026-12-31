import React from 'react';
import type { ProductStatus } from '@/content/site';

const statusLabel: Record<ProductStatus, string> = {
  live: 'Live',
  client: 'Client project',
  beta: 'In beta',
  building: 'In development',
  idea: 'Idea',
};

/** Product status in plain words, with a coloured dot. */
export default function Badge({
  status,
  className = '',
}: {
  status: ProductStatus;
  className?: string;
}) {
  return <span className={`badge badge-dot badge-${status} ${className}`}>{statusLabel[status]}</span>;
}
