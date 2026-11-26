import type { Puppy } from '@/data/content';
import { Link } from '@/components/Link';
import { PawIcon } from '@/components/icons';
import { SITE, HERO_LINEUP_SLUGS } from '@/data/content';

// seat layout scraped from the reference lineup (x position, width, tilt)
const SEATS = [
  { x: '9%', w: '8.6rem', tilt: '-5deg' },
  { x: '22.5%', w: '10.4rem', tilt: '3deg' },
  { x: '37%', w: '12.2rem', tilt: '-2deg' },
  { x: '53%', w: '13rem', tilt: '4deg' },
  { x: '70%', w: '11.4rem', tilt: '-3deg' },
  { x: '84%', w: '9.2rem', tilt: '5deg' },
];

export function Hero({ puppies }: { puppies: Puppy[] }) {
  const lineup = HERO_LINEUP_SLUGS.map((s) => puppies.find((p) => p.slug === s)).filter(Boolean) as Puppy[];

  return (
    <section
      className="relative overflow-hidden pb-20 pt-10 md:pb-28 md:pt-16"
      style={{ background: 'linear-gradient(180deg, #fffdf8 0%, #fff1d8 100%)' }}
      aria-labelledby="hero-title"
    >
      <span aria-hidden="true" className="absolute right-[8%] top-10 size-28 rounded-full bg-honey shadow-[0_0_60px_rgba(242,190,107,0.6)] md:size-36" />
      <PawIcon className="absolute left-[6%] top-24 size-10 rotate-[-15deg] text-honey/50" />
      <PawIcon className="absolute bottom-16 left-[42%] size-8 rotate-[20deg] text-toffee/20" />

      <div className="gutter relative mx-auto grid max-w-[110rem] items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="flex items-center gap-2 font-scrawl text-xl text-toffee">
            every puppy is family <PawIcon className="size-6 text-toffee" />
          </p>
          <h1 id="hero-title" className="mt-3 font-plush text-[clamp(2.6rem,7vw,4.8rem)] font-semibold leading-[1.05] text-cocoa">
            <span className="block">Premium teacup</span>
            <span className="block">puppies in Dubai</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-cocoa-soft">
            Meet your new best friend in our Dubai showroom, or order a rare miniature breed from trusted breeders
            worldwide.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/puppies" className="btn-primary">
              View available puppies
            </Link>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Enquire on WhatsApp
            </a>
          </div>
        </div>

        <ul
          className="relative flex h-56 items-end gap-3 overflow-x-auto px-1 py-2 md:h-72 lg:justify-center lg:overflow-visible"
          aria-label="Some of the puppies in our showroom"
        >
          {lineup.map((p, i) => {
            const seat = SEATS[i % SEATS.length];
            return (
              <li key={p.slug} className="shrink-0" style={{ width: seat.w }}>
                <Link
                  to={`/puppies/${p.slug}`}
                  aria-label={`Meet ${p.name}, ${p.breed}`}
                  className="group block overflow-hidden rounded-full rounded-t-[4rem] border-4 border-white shadow-[0_12px_30px_rgba(42,23,14,0.18)] transition-transform duration-200 hover:-translate-y-2 hover:rotate-0"
                  style={{ transform: `rotate(${seat.tilt})`, aspectRatio: '3/3.6' }}
                >
                  <img
                    src={p.photos[0]}
                    alt={`${p.name === p.breed ? '' : p.name + ', '}${p.breed} puppy`}
                    loading={i < 2 ? 'eager' : 'lazy'}
                    className="size-full object-cover"
                    draggable={false}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
