import type { Puppy, WallItem } from '@/data/content';
import { Link } from '@/components/Link';
import { PawIcon, Twinkle, Heart } from '@/components/icons';
import { SITE, TESTIMONIAL, SHOWROOM_PHOTOS, CTA_PHOTO } from '@/data/content';
import { PuppyCard } from '@/components/PuppyCards';
import { Hero } from '@/sections/Hero';
import { Journey } from '@/sections/Journey';

export function Home({ puppies, wall }: { puppies: Puppy[]; wall: WallItem[] }) {
  return (
    <>
      <Hero puppies={puppies} />
      <MeetThePups puppies={puppies} />
      <TwoWays />
      <Journey />
      <WhyTrust />
      <HappyFamilies wall={wall.slice(0, 8)} />
      <Questions />
      <ReadyCta />
    </>
  );
}

function MeetThePups({ puppies }: { puppies: Puppy[] }) {
  return (
    <section className="gutter mx-auto max-w-[110rem] py-16 md:py-24" aria-labelledby="pups-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">from Teddy's sketchbook</p>
          <h2 id="pups-title" className="mt-1 font-plush text-4xl font-semibold text-cocoa md:text-5xl">
            Meet the pups
          </h2>
          <p className="mt-2 max-w-xl text-cocoa-soft">Real puppies, real photos, looking for their families right now.</p>
        </div>
        <Link to="/puppies" className="btn-ghost">
          See all available puppies
        </Link>
      </div>

      <ol className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {puppies.map((p, i) => (
          <PuppyCard key={p.slug} puppy={p} index={i} />
        ))}
        <li>
          <Link
            to="/puppies"
            className="group flex h-full min-h-56 flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-toffee/40 bg-honey-soft/20 p-6 text-center transition-colors hover:border-toffee"
          >
            <PawIcon className="size-10 text-toffee transition-transform group-hover:scale-110" />
            <span className="font-plush text-xl font-semibold text-cocoa">Meet them all</span>
          </Link>
        </li>
      </ol>
    </section>
  );
}

function TwoWays() {
  return (
    <section className="bg-cream py-16 md:py-24" aria-labelledby="ways-title">
      <div className="gutter mx-auto max-w-[110rem]">
        <h2 id="ways-title" className="text-center font-plush text-4xl font-semibold text-cocoa md:text-5xl">
          Two ways to meet your puppy
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="overflow-hidden rounded-3xl border border-cocoa/10 bg-white shadow-[0_10px_30px_rgba(42,23,14,0.08)]">
            <div className="aspect-[16/10] overflow-hidden">
              <img src={SHOWROOM_PHOTOS[0]} alt="A tiny apricot teddy bear puppy held up in the TeddyPups showroom" loading="lazy" className="size-full object-cover" />
            </div>
            <div className="p-6 md:p-8">
              <h3 className="font-plush text-2xl font-semibold text-cocoa">Puppies in Dubai</h3>
              <p className="mt-1 font-scrawl text-lg text-toffee">In our showroom</p>
              <p className="mt-3 text-cocoa-soft">
                See them, love them, take them home. Come meet our locally available puppies before you decide.
              </p>
              <Link to="/puppies?origin=local" className="btn-primary mt-5">
                Meet local puppies
              </Link>
            </div>
          </article>

          <article className="overflow-hidden rounded-3xl border border-cocoa/10 bg-white shadow-[0_10px_30px_rgba(42,23,14,0.08)]">
            <div className="aspect-[16/10] overflow-hidden bg-sky/40">
              <img
                src={SHOWROOM_PHOTOS[2]}
                alt="A teacup puppy arriving in Dubai after a safe flight from Korea"
                loading="lazy"
                className="size-full object-cover"
              />
            </div>
            <div className="p-6 md:p-8">
              <h3 className="font-plush text-2xl font-semibold text-cocoa">Imported for you</h3>
              <p className="mt-1 font-scrawl text-lg text-sky-deep">Korea to Dubai</p>
              <p className="mt-3 text-cocoa-soft">
                Exclusive Korean teacup puppies, delivered. Order from the world's most reputable breeders and let us
                handle the import.
              </p>
              <Link to="/puppies?origin=imported" className="btn-ghost mt-5">
                See imported puppies
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function WhyTrust() {
  const items = [
    { t: 'Vet-checked & healthy', d: 'Every puppy comes vaccinated, dewormed, and with a verified health certificate.' },
    { t: 'Korea to Dubai, safely', d: 'Trusted breeders, safe travel, and premium care from start to finish.' },
    { t: 'Support 24/7', d: 'Always here to help, from choosing your puppy to post-delivery support.' },
    { t: 'Trusted by families worldwide', d: 'Puppies delivered to loving homes all around the world.' },
  ];
  return (
    <section className="bg-cream py-16 md:py-24" aria-labelledby="trust-title">
      <div className="gutter mx-auto max-w-[110rem]">
        <p className="eyebrow text-center">puppy passport</p>
        <h2 id="trust-title" className="mt-1 text-center font-plush text-4xl font-semibold text-cocoa md:text-5xl">
          Why families trust TeddyPups
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <li key={it.t} className="rounded-3xl border border-cocoa/10 bg-white p-6 shadow-[0_10px_30px_rgba(42,23,14,0.06)]">
              <PawIcon className="size-8 text-toffee" />
              <h3 className="mt-3 font-plush text-xl font-semibold text-cocoa">{it.t}</h3>
              <p className="mt-2 text-sm text-cocoa-soft">{it.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function HappyFamilies({ wall }: { wall: WallItem[] }) {
  return (
    <section className="py-16 md:py-24" aria-labelledby="families-title">
      <div className="gutter mx-auto max-w-[110rem]">
        <h2 id="families-title" className="font-plush text-4xl font-semibold text-cocoa md:text-5xl">
          Happy families &amp; puppies
        </h2>
        <p className="mt-3 max-w-3xl text-cocoa-soft">
          We are truly honored to see our puppies become cherished members of loving families. These heartwarming
          moments have been shared by our valued clients who welcomed a Teddy Pup into their homes and hearts.
        </p>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-5">
          <figure className="rounded-3xl border border-cocoa/10 bg-white p-6 shadow-[0_10px_30px_rgba(42,23,14,0.08)] lg:col-span-2">
            <blockquote className="font-plush text-lg leading-relaxed text-cocoa">
              <span className="text-4xl text-toffee">“</span>
              {TESTIMONIAL.quote}
              <span className="text-4xl text-toffee">”</span>
            </blockquote>
            <figcaption className="mt-4 font-semibold text-cocoa">
              {TESTIMONIAL.author}, <span className="font-normal text-cocoa-soft">{TESTIMONIAL.place}</span>
            </figcaption>
          </figure>

          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-3 lg:grid-cols-4">
            {wall.map((w, i) => (
              <li key={w.url}>
                <figure className="rotate-[-1.5deg] bg-white p-2 pb-3 shadow-[0_8px_20px_rgba(42,23,14,0.15)] transition-transform hover:rotate-0 hover:scale-[1.03]" style={{ transform: `rotate(${(i % 3) - 1}deg)` }}>
                  <img src={w.url} alt="A happy TeddyPups family with their new puppy" loading="lazy" className="aspect-square w-full object-cover" />
                  {w.caption ? (
                    <figcaption className="mt-1.5 px-1 text-center font-scrawl text-xs text-cocoa-soft">{w.caption}</figcaption>
                  ) : null}
                </figure>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 text-center">
          <Link to="/happy-families" className="btn-ghost">
            See every happy family <Heart className="size-4 text-blush" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Questions() {
  const qa = [
    {
      q: 'Are your puppies vaccinated and health-checked?',
      a: 'Yes. All our puppies come with a verified health certificate from licensed vets. Every puppy is vaccinated, dewormed, and thoroughly checked before joining your family.',
    },
    {
      q: 'Can I meet a puppy before I decide?',
      a: 'Yes. Come meet our locally available puppies in our Downtown Dubai showroom and spend time bonding before making your decision.',
    },
    {
      q: 'Can I take my puppy home the same day?',
      a: 'Local puppies are available immediately, so you can take your puppy home the same day.',
    },
  ];
  return (
    <section
      className="relative overflow-hidden py-16 text-milk md:py-24"
      style={{ background: 'linear-gradient(180deg, #2f1a10 0%, #24130b 100%)' }}
      aria-labelledby="questions-title"
    >
      <div aria-hidden="true">
        <Twinkle className="left-[8%] top-[18%]" style={{ width: '11px', animationDelay: '0.8s' }} />
        <Twinkle className="left-[24%] top-[62%]" style={{ width: '8px', animationDelay: '1.6s' }} />
        <Twinkle className="left-[58%] top-[30%]" style={{ width: '10px', animationDelay: '2.4s' }} />
        <Twinkle className="left-[78%] top-[70%]" style={{ width: '12px', animationDelay: '3.2s' }} />
        <Twinkle className="left-[90%] top-[22%]" style={{ width: '9px', animationDelay: '4s' }} />
      </div>
      <div className="gutter relative mx-auto grid max-w-[110rem] gap-10 md:grid-cols-2">
        <div>
          <h2 id="questions-title" className="font-plush text-4xl font-semibold md:text-5xl">
            Questions, answered
          </h2>
          <Link to="/faq" className="btn-ghost mt-6 !border-milk/30 !text-milk hover:!border-honey hover:!text-honey">
            Read all questions
          </Link>
          <div className="mt-8 flex items-center gap-4 rounded-3xl border border-milk/15 bg-milk/5 p-6" aria-hidden="true">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-honey font-plush text-3xl font-bold text-cocoa">
              ?
            </span>
            <p className="font-scrawl text-lg text-honey">ask us anything — we reply day and night</p>
          </div>
        </div>
        <dl className="space-y-6">
          {qa.map((item) => (
            <div key={item.q} className="rounded-3xl border border-milk/15 bg-milk/5 p-6">
              <dt className="flex items-start gap-3 font-plush text-xl font-semibold text-honey-soft">
                <Twinkle className="mt-1 !static size-5 shrink-0" />
                {item.q}
              </dt>
              <dd className="mt-2 pl-8 text-milk/85">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function ReadyCta() {
  return (
    <section
      className="relative overflow-hidden py-16 text-milk md:py-24"
      style={{ background: 'linear-gradient(180deg, #2f1a10 0%, #24130b 100%)' }}
      aria-labelledby="cta-title"
    >
      <Twinkle className="left-[14%] top-[24%]" style={{ width: '10px', animationDelay: '0.6s' }} />
      <Twinkle className="left-[82%] top-[38%]" style={{ width: '13px', animationDelay: '2.2s' }} />
      <div className="gutter relative mx-auto grid max-w-[110rem] items-center gap-10 md:grid-cols-2">
        <div>
          <h2 id="cta-title" className="font-plush text-4xl font-semibold md:text-5xl">
            Ready to meet your new best friend?
          </h2>
          <p className="mt-4 max-w-xl text-milk/85">
            Bring home a healthy, happy teacup or designer puppy with expert guidance every step of the way. We help
            you find the right match and ensure a smooth, safe delivery across the UAE.
          </p>
          <p className="mt-6 font-scrawl text-xl text-honey">welcome home</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              Enquire on WhatsApp
            </a>
            <Link
              to="/contact"
              className="btn-ghost !border-milk/30 !text-milk hover:!border-honey hover:!text-honey"
            >
              Visit &amp; contact
            </Link>
          </div>
        </div>
        <figure className="overflow-hidden rounded-3xl border-4 border-milk/15 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
          <img src={CTA_PHOTO} alt="Max, waiting inside" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="bg-milk/5 p-3 text-center font-scrawl text-sm text-honey">welcome home</figcaption>
        </figure>
      </div>
    </section>
  );
}
