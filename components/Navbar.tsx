'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { siteContent } from '@/content/site';
import Button from './Button';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const { navigation, navigationMore, contact } = siteContent;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu after navigating
  useEffect(() => setMenuOpen(false), [pathname]);

  // While the menu is open: lock the page behind it, and let Escape close it
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,padding] duration-300 ${
          menuOpen
            ? 'border-transparent bg-bg py-3'
            : scrolled
              ? 'border-border bg-bg/85 py-3 backdrop-blur-xl'
              : 'border-transparent py-[18px]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-12">
          <Link href="/" className="flex min-h-[44px] items-center transition-opacity hover:opacity-80" aria-label="Orenty home">
            <span className="relative block h-9 w-[50px]">
              <Image
                src="/brand/orenty-logo-white.svg"
                alt=""
                fill
                className="object-contain object-left"
                priority
              />
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`relative py-2 text-[15px] font-medium transition-colors hover:text-white ${
                  isActive(item.href) ? 'text-white' : 'text-text-2'
                }`}
              >
                {item.label}
                {isActive(item.href) && <span className="absolute inset-x-0 bottom-0.5 h-px bg-white" />}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href="/contact" className="!min-h-[40px] !px-5 !text-sm">
              <span>Start a project</span>
              <ArrowRight size={14} className="btn-arrow" />
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Kept outside <header>: its backdrop blur would otherwise trap this fixed panel inside the bar */}
      {menuOpen && (
        <div
          id="mobile-nav-panel"
          data-lenis-prevent
          className="fixed inset-0 z-40 flex flex-col justify-between gap-10 overflow-y-auto bg-bg px-6 pb-10 pt-24 lg:hidden"
        >
          <nav aria-label="Mobile">
            <ul className="divide-y divide-border">
              {[...navigation, ...navigationMore].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={`flex items-center justify-between py-4 font-display text-[22px] font-semibold tracking-tight ${
                      isActive(item.href) ? 'text-white' : 'text-text-2'
                    }`}
                  >
                    {item.label}
                    {isActive(item.href) && <span className="h-2 w-2 rounded-full bg-white" />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-5">
            <Button href="/contact" className="w-full">
              <span>Start a project</span>
              <ArrowRight size={16} />
            </Button>
            <a href={`mailto:${contact.email}`} className="block py-2 text-center text-[15px] text-text-2">
              {contact.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
