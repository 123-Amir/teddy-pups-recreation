import { useState } from 'react';
import { Link } from '@/components/Link';
import { DialogOverlay } from '@/components/DialogOverlay';
import { PawIcon } from '@/components/icons';
import { SITE } from '@/data/content';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/puppies', label: 'Puppies' },
  { to: '/happy-families', label: 'Happy families' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Visit & contact' },
];

function NavLink({ to, label, active }: { to: string; label: string; active: boolean }) {
  return (
    <Link
      to={to}
      aria-current={active ? 'page' : undefined}
      data-active={active}
      className="tp-nav-link group relative flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-cocoa/80 transition-colors hover:text-cocoa data-active:text-cocoa"
    >
      <span>{label}</span>
      <PawIcon className="size-5 text-toffee opacity-0 transition-opacity group-hover:opacity-100 group-data-[active=true]:opacity-100" />
    </Link>
  );
}

export function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="gutter flex h-[var(--header-h)] items-center justify-between bg-milk/90 backdrop-blur-sm">
        <Link to="/" className="flex items-center gap-2.5" aria-label="TeddyPups home">
          <img src="/assets/logo.png" alt="" width={44} height={44} className="size-11" />
          <span className="font-scrawl text-2xl font-bold text-cocoa">TeddyPups</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink {...item} active={path === item.to} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp hidden !h-11 md:inline-flex">
            WhatsApp us
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-label="Open menu"
            className="inline-flex size-11 items-center justify-center rounded-full border-2 border-cocoa/15 text-cocoa lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
      <svg aria-hidden="true" className="block h-3.5 w-full text-milk" width="100%" height="14" preserveAspectRatio="none">
        <defs>
          <pattern id="tp-hem" width="44" height="14" patternUnits="userSpaceOnUse">
            <path d="M0 0H44V2A22 11 0 0 1 0 2Z" className="fill-milk" />
            <path d="M0 2A22 11 0 0 0 44 2" className="stroke-cocoa/10" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="14" fill="url(#tp-hem)" />
      </svg>

      {open && (
        <DialogOverlay label="Mobile menu" onClose={() => setOpen(false)} className="fixed inset-0 z-[90] flex flex-col bg-milk px-6 pb-10 pt-5">
          <div className="flex items-center justify-between">
            <span className="font-scrawl text-lg text-toffee">where to, friend?</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="h-11 rounded-full bg-cocoa px-5 font-semibold text-milk"
            >
              Close
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-10 flex-1">
            <ul className="space-y-1">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={path === item.to ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 py-2 font-plush text-[clamp(2.4rem,11vw,3.4rem)] font-semibold leading-tight text-cocoa data-active:text-toffee"
                  >
                    <span>{item.label}</span>
                    <PawIcon className="size-9 text-toffee" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-3">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
              WhatsApp us
            </a>
            <p className="text-center text-sm font-medium">{SITE.phoneDisplay}</p>
          </div>
        </DialogOverlay>
      )}
    </header>
  );
}
