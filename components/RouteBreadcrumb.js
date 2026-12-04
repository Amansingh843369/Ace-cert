'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight } from 'lucide-react';

const routeLabels = {
  about: 'Our Story',
  blog: 'Blog',
  certification: 'Certification',
  contact: 'Contact',
  gdp: 'GDP',
  ghp: 'GHP',
  glp: 'GLP',
  gmp: 'GMP',
  gwp: 'GWP',
  haccp: 'HACCP',
  'privacy-policy': 'Privacy Policy',
  training: 'Training',
  validate_certificate: 'Validate Certificate',
};

function formatRouteLabel(segment) {
  if (routeLabels[segment.toLowerCase()]) return routeLabels[segment.toLowerCase()];

  return segment
    .split('-')
    .map((word) => {
      if (/^iso$/i.test(word)) return 'ISO';
      if (/^\d/.test(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

function isCertificationPage(pathname) {
  return (
    pathname.startsWith('/certification/') ||
    pathname === '/management-certification' ||
    pathname === '/gdp' ||
    pathname === '/haccp' ||
    pathname.endsWith('-certification')
  );
}

export default function RouteBreadcrumb() {
  const pathname = usePathname();
  const [portal, setPortal] = useState(null);

  useEffect(() => {
    if (!pathname || pathname === '/' || isCertificationPage(pathname)) return undefined;

    let target;
    let originalPosition;
    let changedPosition = false;
    const frame = window.requestAnimationFrame(() => {
      const main = document.querySelector('main');
      if (!main || main.querySelector('nav[aria-label="Breadcrumb"]')) return;

      const hero = main.querySelector('section');
      const heading = main.querySelector('h1');
      target = hero || heading?.parentElement;
      if (!target) return;

      originalPosition = target.style.position;
      if (getComputedStyle(target).position === 'static') {
        target.style.position = 'relative';
        changedPosition = true;
      }

      setPortal({ pathname, target, isHero: Boolean(hero) });
    });

    return () => {
      window.cancelAnimationFrame(frame);
      if (changedPosition) target.style.position = originalPosition;
    };
  }, [pathname]);

  if (!portal || portal.pathname !== pathname) return null;

  const segments = pathname.split('/').filter(Boolean);
  const headingText = portal.target.querySelector('h1')?.textContent?.trim().replace(/\s+/g, ' ');
  const items = [
    { label: 'Home', href: '/' },
    ...segments.map((segment, index) => ({
      label: index === segments.length - 1
        ? pathname === '/certification'
          ? 'Certifications'
          : headingText || formatRouteLabel(segment)
        : formatRouteLabel(segment),
      href: `/${segments.slice(0, index + 1).join('/')}`,
      current: index === segments.length - 1,
    })),
  ];

  return createPortal(
    <nav
      aria-label="Breadcrumb"
      className={portal.isHero
        ? 'absolute bottom-0 left-0 z-20 max-w-full px-4 pb-4 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8'
        : 'mb-5'}
    >
      <ol className="inline-flex min-h-9 max-w-full items-center gap-1.5 overflow-hidden rounded-full border border-red-100 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur-sm sm:min-h-10 sm:gap-2 sm:px-4 sm:text-sm">
        {items.map((item, index) => (
          <li key={item.href} className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2">
            {index > 0 && (
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-red-500 sm:h-4 sm:w-4" aria-hidden="true" />
            )}
            {item.current ? (
              <span aria-current="page" className="max-w-[min(55vw,28rem)] truncate text-red-700">
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className="shrink-0 transition-colors hover:text-red-700">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>,
    portal.target,
  );
}
