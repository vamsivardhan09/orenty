import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  intro: string;
  /** Optional link back to the parent page */
  back?: { label: string; href: string };
  children?: React.ReactNode;
}

/** Opening block shared by every inner page. */
export default function PageHeader({ title, intro, back, children }: PageHeaderProps) {
  return (
    <header className="relative">
      <div className="page-light" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-14 pt-12 lg:px-12 lg:pb-20 lg:pt-20">
        {back && (
          <Link
            href={back.href}
            className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-[15px] text-text-2 transition-colors hover:text-white"
          >
            <ArrowLeft size={16} />
            {back.label}
          </Link>
        )}
        <h1 className="h1-hero max-w-4xl">{title}</h1>
        <p className="sub-paragraph mt-6 max-w-2xl">{intro}</p>
        {children && <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
      </div>
    </header>
  );
}
