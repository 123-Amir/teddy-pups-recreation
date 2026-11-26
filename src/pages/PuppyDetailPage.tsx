import { useRef, useState } from 'react';
import type { Puppy } from '@/data/content';
import { PUPPIES } from '@/data/content';
import { Link } from '@/components/Link';
import { LetterForm } from '@/components/LetterForm';
import { PawIcon } from '@/components/icons';

export function PuppyDetailPage({ slug }: { slug: string }) {
  const index = PUPPIES.findIndex((p) => p.slug === slug);
  const puppy = PUPPIES[index];

  if (!puppy) {
    return (
      <div className="gutter mx-auto max-w-[110rem] py-24 text-center">
        <h1 className="font-plush text-4xl font-semibold text-cocoa">This puppy has scampered off…</h1>
        <p className="mt-3 text-cocoa-soft">The profile you're looking for doesn't exist or has already gone home.</p>
        <Link to="/puppies" className="btn-primary mt-6">
          See available puppies
        </Link>
      </div>
    );
  }

  const prev = PUPPIES[(index - 1 + PUPPIES.length) % PUPPIES.length];
  const next = PUPPIES[(index + 1) % PUPPIES.length];
  const waEnquiry = `https://wa.me/971541676733?text=${encodeURIComponent(
    `Hi TeddyPups! I'd love to know more about ${puppy.name} (${puppy.breed}).`
  )}`;

  return (
    <article className="pb-24">
      <nav aria-label="Breadcrumb" className="gutter mx-auto flex max-w-[110rem] items-center gap-2 pt-8 text-sm text-cocoa-soft">
        <Link to="/puppies" className="font-semibold text-toffee hover:underline">
          Available puppies
        </Link>
        <span aria-hidden>/</span>
        <span className="font-semibold text-cocoa">{puppy.name}</span>
      </nav>

      <Section n="1" label="hello, it's me">
        <div className="gutter mx-auto grid max-w-[110rem] gap-10 md:grid-cols-2 md:items-center">
          <Gallery puppy={puppy} />
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-milk px-4 py-1.5 text-sm font-bold text-toffee-deep shadow">
              <span className="size-2 rounded-full bg-green-500" /> Available
            </span>
            <h1 className="mt-4 font-plush text-5xl font-semibold text-cocoa md:text-6xl">{puppy.name}</h1>
            <p className="mt-2 font-scrawl text-2xl text-toffee">{puppy.breed}</p>

            <dl className="mt-6 grid grid-cols-2 gap-4">
              <Fact label="Breed" value={puppy.breed} />
              <Fact label="Boy or girl" value={puppy.sex} />
              <Fact label="Age" value={puppy.age} />
              <Fact label="Where" value="Imported for you" />
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waEnquiry} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                Ask about {puppy.name} on WhatsApp
              </a>
              <a href="#enquiry" className="btn-ghost">
                Send an enquiry
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section n="2" label={`what comes with ${puppy.name}`}>
        <div className="gutter mx-auto max-w-[110rem]">
          <h2 className="font-plush text-3xl font-semibold text-cocoa">Every Teddy Pup comes</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              'Vaccinated',
              'Dewormed',
              'Verified health certificate from licensed vets',
              'Thoroughly checked before joining your family',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-3xl border border-cocoa/10 bg-white p-5 shadow-[0_10px_30px_rgba(42,23,14,0.06)]">
                <PawIcon className="mt-0.5 size-6 shrink-0 text-toffee" />
                <span className="font-semibold text-cocoa">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section n="3" label="the way home">
        <div className="gutter mx-auto max-w-[110rem]">
          <h2 className="font-plush text-3xl font-semibold text-cocoa">Coming home from abroad</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Reserve your puppy', 'Tell us which puppy has captured your heart.'],
              ['Personalized consultation', 'We finalize details with you and share updates on your puppy\'s journey.'],
              ['Import and arrival', 'We manage health checks, travel arrangements, and documentation.'],
              ['Welcome home', 'We help your new puppy settle in and ensure a smooth transition into your home.'],
            ].map(([t, d], i) => (
              <li key={t} className="rounded-3xl border border-cocoa/10 bg-white p-5 shadow-[0_10px_30px_rgba(42,23,14,0.06)]">
                <span className="flex size-8 items-center justify-center rounded-full bg-honey font-bold text-cocoa">{i + 1}</span>
                <h3 className="mt-3 font-plush text-lg font-semibold text-cocoa">{t}</h3>
                <p className="mt-1 text-sm text-cocoa-soft">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section n="4" label="dear TeddyPups…" id="enquiry">
        <div className="gutter mx-auto grid max-w-[110rem] gap-8 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="font-plush text-3xl font-semibold text-cocoa">Ask about {puppy.name}</h2>
            <p className="mt-3 max-w-md text-cocoa-soft">
              Leave your details and our team will get back to you promptly — or message us on WhatsApp for the
              quickest reply.
            </p>
          </div>
          <LetterForm puppies={PUPPIES} defaultPuppy={puppy.slug} compact />
        </div>
      </Section>

      <nav className="gutter mx-auto mt-12 flex max-w-[110rem] items-center justify-between gap-4" aria-label="More puppies">
        <Link to={`/puppies/${prev.slug}`} className="group flex items-center gap-3 rounded-3xl border border-cocoa/10 bg-white p-3 pr-5 shadow transition-transform hover:-translate-y-0.5">
          <img src={prev.cardPhoto} alt="" className="size-14 rounded-2xl object-cover" />
          <span>
            <span className="block text-xs text-cocoa-soft">Previous pup</span>
            <span className="font-plush font-semibold text-cocoa">{prev.name}</span>
          </span>
        </Link>
        <Link to={`/puppies/${next.slug}`} className="group flex items-center gap-3 rounded-3xl border border-cocoa/10 bg-white p-3 pl-5 text-right shadow transition-transform hover:-translate-y-0.5">
          <span>
            <span className="block text-xs text-cocoa-soft">Next pup</span>
            <span className="font-plush font-semibold text-cocoa">{next.name}</span>
          </span>
          <img src={next.cardPhoto} alt="" className="size-14 rounded-2xl object-cover" />
        </Link>
      </nav>
    </article>
  );
}

function Section({ n, label, children, id }: { n: string; label: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="scroll-mt-24 py-12 first:pt-6 md:py-16" aria-label={label}>
      <div className="gutter mx-auto mb-6 flex max-w-[110rem] items-center gap-3">
        <span className="flex size-8 items-center justify-center rounded-full bg-toffee font-bold text-milk">{n}</span>
        <p className="font-scrawl text-xl text-toffee">{label}</p>
      </div>
      {children}
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-cocoa/10 bg-cream/60 px-4 py-3">
      <dt className="text-xs font-semibold uppercase tracking-wide text-cocoa-soft">{label}</dt>
      <dd className="mt-0.5 font-plush text-lg font-semibold text-cocoa">{value}</dd>
    </div>
  );
}

function Gallery({ puppy }: { puppy: Puppy }) {
  const [idx, setIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const count = puppy.photos.length + (puppy.video ? 1 : 0);
  const isVideo = idx === puppy.photos.length;

  return (
    <div>
      <div
        className="relative aspect-square touch-pan-y select-none overflow-hidden rounded-3xl border-4 border-white bg-blush/30 shadow-[0_16px_40px_rgba(42,23,14,0.15)]"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) < 40) return;
          setIdx((idx + (dx < 0 ? 1 : -1) + count) % count);
        }}
      >
        {isVideo && puppy.video ? (
          <video src={puppy.video} controls playsInline className="size-full object-cover" aria-label={`Video of ${puppy.name}`} />
        ) : (
          <img src={puppy.photos[idx]} alt={`${puppy.name}, ${puppy.breed} puppy, photo ${idx + 1}`} className="size-full object-cover" draggable={false} />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-milk/95 px-3 py-1 text-xs font-bold text-toffee-deep shadow">Available</span>
      </div>

      <div className="mt-3 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setIdx((idx - 1 + count) % count)}
          aria-label="Previous photo"
          className="flex size-10 items-center justify-center rounded-full border-2 border-cocoa/15 text-cocoa hover:border-toffee hover:text-toffee"
        >
          ‹
        </button>
        <div role="tablist" aria-label={`${puppy.name} photos`} className="flex items-center gap-1.5">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === idx}
              aria-label={puppy.video && i === count - 1 ? `Video of ${puppy.name}` : `Photo ${i + 1} of ${count}`}
              onClick={() => setIdx(i)}
              className={`size-2.5 rounded-full transition-colors ${i === idx ? 'bg-toffee' : 'bg-cocoa/20 hover:bg-cocoa/40'}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setIdx((idx + 1) % count)}
          aria-label="Next photo"
          className="flex size-10 items-center justify-center rounded-full border-2 border-cocoa/15 text-cocoa hover:border-toffee hover:text-toffee"
        >
          ›
        </button>
      </div>

      {puppy.video && (
        <button
          type="button"
          onClick={() => setIdx(puppy.photos.length)}
          className={`mx-auto mt-3 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors ${isVideo ? 'bg-cocoa text-milk' : 'bg-honey-soft/60 text-cocoa hover:bg-honey-soft'}`}
        >
          ▶ Watch {puppy.name}'s video
        </button>
      )}
    </div>
  );
}
