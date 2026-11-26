import { Link } from '@/components/Link';
import { PawIcon, Twinkle } from '@/components/icons';
import { SITE } from '@/data/content';

const EXPLORE = [
  { to: '/puppies', label: 'Available puppies' },
  { to: '/gone-home', label: 'Gone home' },
  { to: '/happy-families', label: 'Happy families' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/how-it-works#delivery', label: 'Delivery & collection' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Visit & contact' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cocoa pb-[calc(var(--bar-h)+2rem)] text-milk md:pb-10">
      <div className="pointer-events-none absolute inset-x-0 top-6 h-64 overflow-hidden" aria-hidden="true">
        <Twinkle className="left-[12%] top-[20%]" style={{ width: '10px', animationDelay: '0.4s' }} />
        <Twinkle className="left-[38%] top-[8%]" style={{ width: '13px', animationDelay: '1.2s' }} />
        <Twinkle className="left-[70%] top-[26%]" style={{ width: '9px', animationDelay: '2.1s' }} />
        <Twinkle className="left-[86%] top-[12%]" style={{ width: '12px', animationDelay: '3s' }} />
      </div>
      <div
        aria-hidden="true"
        className="tp-moon pointer-events-none absolute right-[8%] top-10 size-16 rounded-full bg-honey/90 shadow-[0_0_40px_rgba(242,190,107,0.45)]"
      />

      <div className="gutter relative mx-auto grid max-w-[110rem] gap-12 pt-20 md:grid-cols-12 md:gap-x-12 md:gap-y-6 md:pt-28">
        <div className="md:col-span-5 md:col-start-1 md:row-start-2">
          <h2 className="font-plush text-4xl font-semibold text-honey-soft">Home, at last.</h2>
          <p className="mt-5 max-w-md text-milk/80">
            TeddyPups U.A.E. is a Dubai-based brand specializing in miniature puppies, offering premium services and
            worldwide shipping.
          </p>
        </div>

        <nav className="md:col-span-3 md:row-span-2 md:row-start-1" aria-label="Footer">
          <h2 className="font-plush text-2xl text-honey">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-milk/90">
            {EXPLORE.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="font-semibold text-milk/90 underline-offset-4 hover:text-honey hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3 md:col-start-7 md:row-span-2 md:row-start-1">
          <h2 className="font-plush text-2xl text-honey">Say hello</h2>
          <ul className="mt-4 space-y-2.5 text-milk/90">
            <li>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:text-honey"
              >
                WhatsApp {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-honey">
                {SITE.email}
              </a>
            </li>
            <li>{SITE.location}</li>
          </ul>
        </div>
      </div>

      <div className="gutter relative mx-auto mt-16 flex max-w-[110rem] flex-col items-start justify-between gap-4 border-t border-milk/15 pt-6 text-sm text-milk/60 md:flex-row md:items-center">
        <p className="flex items-center gap-2">
          <PawIcon className="size-5 text-honey" />© {new Date().getFullYear()} TeddyPups U.A.E.
        </p>
        <p className="font-scrawl text-honey/80">every puppy is family</p>
      </div>
    </footer>
  );
}
