import { useMemo } from 'react';
import { useRoute } from '@/lib/router';
import { PUPPIES, GONE_HOME } from '@/data/content';
import type { Puppy } from '@/data/content';
import { PuppyCard, GoneHomeCard } from '@/components/PuppyCards';
import { Link } from '@/components/Link';
import { Heart } from '@/components/icons';

export function PuppiesPage() {
  const route = useRoute();
  const params = new URLSearchParams(route.search);
  const breed = params.get('breed');
  const origin = params.get('origin');

  const filtered = useMemo(() => {
    let list: Puppy[] = PUPPIES;
    if (breed) list = list.filter((p) => p.breed.toLowerCase().replace(/[^a-z]/g, '') === breed.toLowerCase().replace(/[^a-z]/g, ''));
    return list;
  }, [breed]);

  const label = breed ? `${breed.replace('-', ' ')} puppies` : origin === 'local' ? 'Puppies in Dubai' : origin === 'imported' ? 'Imported for you' : 'Available puppies';

  return (
    <div className="gutter mx-auto max-w-[110rem] pb-24 pt-10 md:pt-16">
      <p className="eyebrow">self-portrait</p>
      <h1 className="mt-1 font-plush text-4xl font-semibold text-cocoa md:text-5xl">{label}</h1>
      <p className="mt-3 max-w-2xl text-cocoa-soft">
        Every listing shows real photos of the actual puppy. Open a profile to see them all, then ask us about them on
        WhatsApp.
      </p>

      <ol className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {filtered.map((p, i) => (
          <PuppyCard key={p.slug} puppy={p} index={i} />
        ))}
      </ol>

      {filtered.length === 0 && (
        <p className="mt-10 rounded-3xl border border-dashed border-toffee/40 bg-honey-soft/20 p-8 text-center text-cocoa-soft">
          No puppies match that filter right now — but new arrivals come often. Ask us on WhatsApp and we'll help.
        </p>
      )}

      <section className="mt-20" aria-labelledby="gone-title">
        <h2 id="gone-title" className="font-plush text-3xl font-semibold text-cocoa">
          Already gone home
        </h2>
        <p className="mt-2 text-cocoa-soft">These puppies have found their families.</p>
        <ol className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {GONE_HOME.slice(0, 5).map((g) => (
            <GoneHomeCard key={g.href} pup={g} to="/gone-home" />
          ))}
        </ol>
        <div className="mt-8 text-center">
          <Link to="/gone-home" className="btn-ghost">
            See the puppies who've gone home <Heart className="size-4 text-blush" />
          </Link>
        </div>
      </section>
    </div>
  );
}
