import type { Puppy } from '@/data/content';
import { Link } from '@/components/Link';
import { Heart, PawIcon } from '@/components/icons';

export function PuppyCard({ puppy, index }: { puppy: Puppy; index: number }) {
  return (
    <li>
      <Link
        to={`/puppies/${puppy.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-cocoa/10 bg-white shadow-[0_10px_30px_rgba(42,23,14,0.08)] transition-transform duration-200 hover:-translate-y-1"
      >
        <div className="relative aspect-square overflow-hidden bg-blush/30">
          <img
            src={puppy.cardPhoto}
            alt={`${puppy.name === puppy.breed ? '' : puppy.name + ', '}${puppy.breed} puppy`.trim()}
            loading={index < 3 ? 'eager' : 'lazy'}
            className="size-full object-cover"
          />
          <span className="absolute left-3 top-3 rounded-full bg-milk/95 px-3 py-1 text-xs font-bold text-toffee-deep shadow">
            Available
          </span>
          {puppy.video && (
            <span className="absolute right-3 top-3 rounded-full bg-cocoa/85 px-3 py-1 text-xs font-bold text-milk">
              ▶ video
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-1 p-4">
          <h3 className="font-plush text-xl font-semibold text-cocoa">
            {puppy.name}
            {puppy.name === puppy.breed && <PawIcon className="ml-1 inline size-5 text-toffee" />}
          </h3>
          <p className="text-sm text-cocoa-soft">
            {puppy.breed} · {puppy.sex} · {puppy.age}
          </p>
        </div>
      </Link>
    </li>
  );
}

export function GoneHomeCard({
  pup,
  to,
}: {
  pup: { href: string; name: string; breed: string; sex: string; photo: string };
  to?: string;
}) {
  const content = (
    <>
      <div className="relative aspect-[3/4] overflow-hidden bg-blush/30">
        <img src={pup.photo} alt={`${pup.name}, ${pup.breed} puppy`} loading="lazy" className="size-full object-cover" />
        <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-gradient-to-t from-cocoa/80 to-transparent pb-2 pt-6 text-xs font-semibold text-milk">
          gone home <Heart className="size-3.5 text-blush" />
        </span>
      </div>
      <p className="px-3 py-2 text-center font-plush text-base font-semibold text-cocoa">{pup.name}</p>
    </>
  );
  const className = 'relative block overflow-hidden rounded-full rounded-b-[3rem] border border-cocoa/10 bg-white shadow-[0_10px_30px_rgba(42,23,14,0.08)]';

  return (
    <li>
      {to ? (
        <Link to={to} className={`${className} transition-transform duration-200 hover:-translate-y-1`}>
          {content}
        </Link>
      ) : (
        <div className={className}>{content}</div>
      )}
    </li>
  );
}
