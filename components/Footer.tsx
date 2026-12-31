import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteContent } from '@/content/site';

const { services, products, footer, contact } = siteContent;

const columns = [
  {
    title: 'Services',
    links: services.items.map((s) => ({ label: s.title, href: s.href })),
  },
  {
    title: 'Products',
    links: products.filter((p) => p.kind === 'own').map((p) => ({ label: p.name, href: `/products/${p.slug}` })),
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Work', href: '/work' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Startup Lab',
    links: [
      { label: 'Open challenges', href: '/lab#challenges' },
      { label: 'Apply to build', href: '/apply' },
      { label: 'Ownership model', href: '/lab#ownership' },
    ],
  },
];

const linkClass =
  'inline-flex min-h-[44px] items-center text-text-2 transition-colors hover:text-white lg:min-h-0 lg:py-1.5';

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-bg">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 lg:px-12 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="relative block h-11 w-[61px]" aria-label="Orenty home">
              <Image src="/brand/orenty-logo-white.svg" alt="" fill className="object-contain object-left" />
            </Link>
            <p className="mt-5 max-w-xs text-base leading-relaxed text-text-2">{footer.description}</p>
            <p className="mt-5 text-[15px] leading-relaxed text-text-3">
              {contact.location}
              <br />
              <a href={`mailto:${contact.email}`} className="inline-flex min-h-[44px] items-center text-white hover:underline lg:min-h-0 lg:py-1">
                {contact.email}
              </a>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="mb-3 text-[15px] font-semibold text-white">{col.title}</h2>
                <ul className="text-[15px]">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-6 text-sm text-text-3 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Orenty. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6">
            {footer.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className={linkClass}>
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/privacy" className={linkClass}>
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className={linkClass}>
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
