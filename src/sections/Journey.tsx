import { Link } from '@/components/Link';
import { PawIcon } from '@/components/icons';
import { SITE, SHOWROOM_PHOTOS } from '@/data/content';

const STEPS = [
  {
    n: '1',
    t: 'Choose your breed',
    d: "Select your preferred breed or tell us what you're looking for. We'll guide you based on availability and your lifestyle.",
    breeds: ['Maltipoo', 'Pomeranian', 'Poodle', 'Cavapoo', 'Shih Tzu'],
  },
  {
    n: '2',
    t: 'Get photos & details',
    d: 'Our team will share real photos, health details, and all necessary information directly on WhatsApp.',
  },
  {
    n: '3',
    t: 'Secure & safe delivery',
    d: 'Once confirmed, we handle everything professionally and ensure your puppy reaches you safely and stress-free.',
  },
];

export function Journey() {
  return (
    <section className="py-16 md:py-24" aria-labelledby="journey-title">
      <div className="gutter mx-auto max-w-[110rem]">
        <p className="eyebrow text-center">puppy passport</p>
        <h2 id="journey-title" className="mt-1 text-center font-plush text-4xl font-semibold text-cocoa md:text-5xl">
          Your puppy journey
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-cocoa-soft">
          A premium, step-by-step concierge experience. We make adoption simple, secure, and purely joyful.
        </p>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, idx) => (
            <li key={s.n} className="relative rounded-3xl border border-cocoa/10 bg-white p-6 shadow-[0_10px_30px_rgba(42,23,14,0.07)] md:p-8">
              <span className="absolute -top-4 left-6 flex size-9 items-center justify-center rounded-full bg-toffee font-bold text-milk">
                {s.n}
              </span>
              <h3 className="mt-2 font-plush text-2xl font-semibold text-cocoa">{s.t}</h3>
              <p className="mt-2 text-cocoa-soft">{s.d}</p>

              {s.breeds && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.breeds.map((b) => (
                    <li key={b}>
                      <Link
                        to={`/puppies?breed=${b.toLowerCase().replace(' ', '-')}`}
                        className="inline-flex items-center rounded-full border border-toffee/40 px-3 py-1 text-sm font-semibold text-toffee-deep hover:bg-honey-soft/50"
                      >
                        {b}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              {idx === 1 && (
                <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#e8f5e9] p-3" aria-hidden="true">
                  <img src={SHOWROOM_PHOTOS[1]} alt="" className="size-10 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-bold text-cocoa">TeddyPups U.A.E. <span className="font-normal text-green-600">online</span></p>
                    <p className="text-xs text-cocoa-soft">Hi TeddyPups! I'd love to know more about your puppies.</p>
                  </div>
                </div>
              )}

              {idx === 2 && (
                <div className="mt-4 aspect-[16/9] overflow-hidden rounded-2xl">
                  <img src={SHOWROOM_PHOTOS[3]} alt="" loading="lazy" className="size-full object-cover" />
                </div>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/how-it-works" className="btn-primary">
            How it works
          </Link>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <PawIcon className="size-5" /> Say hello on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
