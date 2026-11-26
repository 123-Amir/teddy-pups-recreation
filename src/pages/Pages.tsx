import { PUPPIES, GONE_HOME, SITE, FAQS, HAPPY_WALL, TESTIMONIAL } from '@/data/content';
import { Link } from '@/components/Link';
import { GoneHomeCard } from '@/components/PuppyCards';
import { LetterForm } from '@/components/LetterForm';
import { DialogOverlay } from '@/components/DialogOverlay';
import { PawIcon, Twinkle, Heart } from '@/components/icons';
import { useState, useCallback } from 'react';

export function GoneHomePage() {
  return (
    <div className="gutter mx-auto max-w-[110rem] pb-24 pt-10 md:pt-16">
      <p className="eyebrow">tickets home</p>
      <h1 className="mt-1 font-plush text-4xl font-semibold text-cocoa md:text-5xl">Gone home</h1>
      <p className="mt-3 max-w-2xl text-cocoa-soft">
        Every puppy here has already joined a loving family. Looking for one just like them? Tell us — we'll help you
        find your match.
      </p>
      <Link to="/puppies" className="btn-primary mt-6">
        See available puppies
      </Link>

      <ol className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {GONE_HOME.map((g) => (
          <GoneHomeCard key={g.href + g.name} pup={g} />
        ))}
      </ol>
    </div>
  );
}

export function HappyFamiliesPage() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const count = HAPPY_WALL.length;
  const prev = useCallback(() => setLightbox((i) => (i === null ? null : (i - 1 + count) % count)), [count]);
  const next = useCallback(() => setLightbox((i) => (i === null ? null : (i + 1) % count)), [count]);

  return (
    <div className="pb-24">
      <div className="gutter mx-auto max-w-[110rem] pt-10 md:pt-16">
        <p className="eyebrow">our wall of happy endings</p>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="mt-1 font-plush text-4xl font-semibold text-cocoa md:text-5xl">Happy families</h1>
          <span className="rounded-full bg-honey-soft/60 px-4 py-2 font-scrawl text-toffee-deep">
            {HAPPY_WALL.length} moments and counting
          </span>
        </div>
        <p className="mt-3 max-w-2xl text-cocoa-soft">
          Nothing makes us happier than seeing our puppies in loving homes! Here are some beautiful moments shared by
          our amazing clients after welcoming their furry friends.
        </p>

        <figure className="mt-10 max-w-3xl rounded-3xl border border-cocoa/10 bg-white p-6 shadow-[0_10px_30px_rgba(42,23,14,0.08)] md:p-8">
          <blockquote className="font-plush text-lg leading-relaxed text-cocoa md:text-xl">
            <span className="text-5xl text-toffee">“</span>
            {TESTIMONIAL.quote}
            <span className="text-5xl text-toffee">”</span>
          </blockquote>
          <figcaption className="mt-4 font-semibold text-cocoa">
            {TESTIMONIAL.author}, <span className="font-normal text-cocoa-soft">{TESTIMONIAL.place}</span>
          </figcaption>
        </figure>

        <ul className="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>li]:mb-4">
          {HAPPY_WALL.map((w, i) => (
            <li key={w.url + i} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`Open photo ${i + 1} of ${HAPPY_WALL.length}${w.caption ? `: ${w.caption}` : ''}`}
                className="block w-full rounded-2xl bg-white p-2 pb-3 shadow-[0_8px_20px_rgba(42,23,14,0.15)] transition-transform hover:scale-[1.02]"
                style={{ transform: `rotate(${((i % 5) - 2) * 0.8}deg)` }}
              >
                <img src={w.url} alt="A happy TeddyPups family with their new puppy" loading="lazy" className="w-full rounded-lg object-cover" />
                {w.caption && <span className="mt-1.5 block px-1 font-scrawl text-xs text-cocoa-soft">{w.caption}</span>}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center font-scrawl text-xl text-toffee">every one of them was a Teddy Pup once</p>
      </div>

      {lightbox !== null && (
        <DialogOverlay
          label="Photo viewer"
          onArrow={(dir) => (dir === -1 ? prev() : next())}
          onClose={() => setLightbox(null)}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-cocoa/90 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full bg-milk px-4 py-2 font-semibold text-cocoa"
            onClick={() => setLightbox(null)}
          >
            Close
          </button>
          <button
            type="button"
            aria-label="Previous photo"
            className="absolute left-3 flex size-12 items-center justify-center rounded-full bg-milk/90 text-2xl text-cocoa"
            onClick={(e) => { e.stopPropagation(); prev(); }}
          >
            ‹
          </button>
          <figure onClick={(e) => e.stopPropagation()} className="max-h-full">
            <img
              src={HAPPY_WALL[lightbox].url}
              alt="A happy TeddyPups family with their new puppy"
              className="max-h-[80vh] rounded-2xl object-contain"
            />
            {HAPPY_WALL[lightbox].caption && (
              <figcaption className="mt-2 text-center font-scrawl text-lg text-honey">{HAPPY_WALL[lightbox].caption}</figcaption>
            )}
          </figure>
          <button
            type="button"
            aria-label="Next photo"
            className="absolute right-3 flex size-12 items-center justify-center rounded-full bg-milk/90 text-2xl text-cocoa"
            onClick={(e) => { e.stopPropagation(); next(); }}
          >
            ›
          </button>
        </DialogOverlay>
      )}
    </div>
  );
}

export function HowItWorksPage() {
  return (
    <div className="pb-24">
      <div className="gutter mx-auto max-w-[110rem] pt-10 md:pt-16">
        <h1 className="font-plush text-4xl font-semibold text-cocoa md:text-5xl">How it works</h1>
        <p className="mt-3 max-w-2xl text-cocoa-soft">
          Whether you choose to visit us locally or order a premium breed from overseas, TeddyPups is here to make the
          experience unforgettable.
        </p>

        <ol className="mt-8 flex flex-wrap gap-3">
          {['Two ways home', 'Our premium puppy promise', 'Delivery & collection', 'Why choose us'].map((s, i) => (
            <li key={s}>
              <a href={`#hiw-${i + 1}`} className="flex items-center gap-2 rounded-full border border-toffee/40 px-4 py-2 text-sm font-semibold text-toffee-deep hover:bg-honey-soft/50">
                <span className="flex size-6 items-center justify-center rounded-full bg-toffee font-bold text-milk">{i + 1}</span>
                {s}
              </a>
            </li>
          ))}
        </ol>

        <section id="hiw-1" className="mt-16 scroll-mt-24">
          <p className="eyebrow">choose your way</p>
          <h2 className="font-plush text-3xl font-semibold text-cocoa md:text-4xl">Two ways home</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <WayHome
              tag="In Dubai"
              tagStyle="bg-honey-soft/60 text-cocoa"
              sub="meet in person"
              title="Meet your puppy in person"
              lede="Step into our Downtown Dubai showroom and experience the joy of choosing your puppy face-to-face. We source healthy, well-socialized puppies from trusted local breeders, ensuring they're raised with care, proper nutrition, and veterinary checks."
              steps={[
                ['Explore our puppies', 'Browse our website to view the available puppies. Each listing includes photos, breed details, age, and health information.'],
                ['Choose your puppy', 'Once you find a puppy you love, open their profile for more information or to enquire further. You can also reach out to us directly if you have any questions.'],
                ['Meet before you choose', 'Spend time bonding before making your decision.'],
                ['Pick-up or delivery', 'Pick up your puppy from us or have them delivered to your home within Dubai. Our delivery service is safe and reliable, ensuring your puppy arrives comfortably.'],
              ]}
            />
            <WayHome
              tag="Imported"
              tagStyle="bg-sky/40 text-sky-deep"
              sub="order upon request"
              title="Order upon request"
              lede="Looking for a truly exceptional companion? Our Order Upon Request service gives you access to some of the world's most sought-after teacup breeds — ethically sourced from the most reputable, certified breeders across Europe, Korea, and beyond."
              extra="From Korean teacup poodles to rare Maltese, Pom, and Yorkie lines, we bring the world's finest puppies to Dubai, just for you."
              steps={[
                ['Reserve your puppy', 'Browse our selection of available breeds and place a reservation for the teacup puppy that captures your heart. Our reservation-only model ensures that each puppy is specifically sourced to meet your preferences.'],
                ['Personalized consultation', 'Once your reservation is confirmed, we will work closely with you to finalize details and provide updates on your puppy\'s journey.'],
                ['Import and arrival', 'We manage all aspects of the import process, including health checks, travel arrangements, and necessary documentation. Your puppy will be carefully transported and will arrive ready to join your family.'],
                ['Welcome home', 'Upon arrival, we provide support to help your new puppy acclimate to their new environment. Our team is available for any additional assistance and to ensure a smooth transition into your home.'],
              ]}
            />
          </div>
        </section>

        <section id="hiw-2" className="mt-20 scroll-mt-24 rounded-3xl bg-cream p-6 md:p-10">
          <p className="eyebrow">puppy passport</p>
          <h2 className="font-plush text-3xl font-semibold text-cocoa">Our premium puppy promise</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ['Hand-selected breeders', 'We work only with breeders who uphold the highest ethical and health standards.'],
              ['Full transparency', 'Photos, videos, and health certificates are shared before your puppy travels.'],
              ['Safe, stress-free delivery', 'We handle every detail of the import process, so your puppy arrives happy, healthy, and ready to love you.'],
            ].map(([t, d]) => (
              <li key={t} className="rounded-3xl border border-cocoa/10 bg-white p-6 shadow-[0_10px_30px_rgba(42,23,14,0.06)]">
                <PawIcon className="size-8 text-toffee" />
                <h3 className="mt-3 font-plush text-xl font-semibold text-cocoa">{t}</h3>
                <p className="mt-2 text-sm text-cocoa-soft">{d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="hiw-3" className="mt-20 scroll-mt-24">
          <span id="delivery" className="block scroll-mt-24" aria-hidden="true" />
          <h2 className="font-plush text-3xl font-semibold text-cocoa md:text-4xl">Delivery &amp; collection</h2>
          <p className="mt-3 max-w-2xl text-cocoa-soft">
            From a same-day visit in Downtown Dubai to a flight from Korea, every puppy travels comfortably and arrives
            safely.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ['Take your puppy home the same day', 'Local puppies are available immediately — visit, fall in love, and go home together.'],
              ['Delivery within Dubai', 'Prefer to stay home? We deliver your puppy to your door within Dubai, safely and comfortably.'],
              ['Safe international cargo', 'We handle all the paperwork and ensure comfortable travel so your puppy arrives happy and stress-free.'],
              ['Worldwide delivery', 'We safely deliver puppies to loving homes all around the world. Our trusted international cargo partners ensure your new furry friend travels comfortably and arrives safely, no matter the distance.'],
            ].map(([t, d]) => (
              <li key={t} className="rounded-3xl border border-cocoa/10 bg-white p-6 shadow-[0_10px_30px_rgba(42,23,14,0.06)]">
                <h3 className="font-plush text-xl font-semibold text-cocoa">{t}</h3>
                <p className="mt-2 text-cocoa-soft">{d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="hiw-4" className="mt-20 scroll-mt-24">
          <h2 className="font-plush text-3xl font-semibold text-cocoa md:text-4xl">Why choose us</h2>
          <p className="mt-3 max-w-3xl text-cocoa-soft">
            We're here to help you find a new family member. From the moment you visit our site to the joyful day your
            puppy arrives at your door, we're with you every step of the way. Our mission is to make the entire
            adoption process smooth, transparent, and full of love.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['International cargo', 'We safely deliver puppies to loving homes all around the world. Our trusted international cargo partners ensure your new furry friend travels comfortably and arrives safely, no matter the distance.'],
              ['Support 24/7', "Our team is available 24/7 to answer your questions and assist you through every step of the adoption process. From choosing your puppy to post-delivery support — we're just a message away."],
              ['Health guarantee', 'All our puppies come with a verified health certificate from licensed vets. We ensure every puppy is vaccinated, dewormed, and thoroughly checked before joining your family.'],
              ['Unique and high quality puppies', 'When you choose TeddyPups, you can trust that you\'re getting a puppy of the highest quality. We also provide guidance and support to new pet owners, offering advice on training, nutrition, and general care to ensure a smooth transition for you and your new furry friend.'],
            ].map(([t, d]) => (
              <li key={t} className="rounded-3xl border border-cocoa/10 bg-white p-6 shadow-[0_10px_30px_rgba(42,23,14,0.06)]">
                <PawIcon className="size-7 text-toffee" />
                <h3 className="mt-3 font-plush text-lg font-semibold text-cocoa">{t}</h3>
                <p className="mt-2 text-sm text-cocoa-soft">{d}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            Ask us on WhatsApp
          </a>
          <Link to="/puppies" className="btn-primary">
            See available puppies
          </Link>
        </div>
      </div>
    </div>
  );
}

function WayHome({
  tag, tagStyle, sub, title, lede, extra, steps,
}: {
  tag: string;
  tagStyle: string;
  sub: string;
  title: string;
  lede: string;
  extra?: string;
  steps: string[][];
}) {
  return (
    <article className="rounded-3xl border border-cocoa/10 bg-white p-6 shadow-[0_10px_30px_rgba(42,23,14,0.08)] md:p-8">
      <div className="flex items-center gap-3">
        <span className={`rounded-full px-4 py-1.5 text-sm font-bold ${tagStyle}`}>{tag}</span>
        <span className="font-scrawl text-lg text-toffee">{sub}</span>
      </div>
      <h3 className="mt-4 font-plush text-2xl font-semibold text-cocoa">{title}</h3>
      <p className="mt-3 text-cocoa-soft">{lede}</p>
      {extra && <p className="mt-2 text-cocoa-soft">{extra}</p>}
      <ol className="mt-6 space-y-4">
        {steps.map(([t, d], i) => (
          <li key={t} className="flex gap-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-honey font-bold text-cocoa">{i + 1}</span>
            <div>
              <h4 className="font-plush font-semibold text-cocoa">{t}</h4>
              <p className="text-sm text-cocoa-soft">{d}</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}

export function FaqPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="gutter mx-auto max-w-4xl pb-24 pt-10 md:pt-16">
      <h1 className="font-plush text-4xl font-semibold text-cocoa md:text-5xl">Questions &amp; answers</h1>
      <p className="mt-3 text-cocoa-soft">
        Can't find what you're looking for? Message us on WhatsApp — our team is available 24/7.
      </p>

      <ul className="mt-10 space-y-4">
        {FAQS.map((f, i) => {
          const expanded = open === i;
          return (
            <li key={f.q} className="rounded-3xl border border-cocoa/10 bg-white p-6 shadow-[0_10px_30px_rgba(42,23,14,0.06)]">
              <h2>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`faq-answer-${i}`}
                  id={`faq-question-${i}`}
                  onClick={() => setOpen(expanded ? null : i)}
                  className="flex w-full items-center justify-between gap-4 text-left font-plush text-xl font-semibold text-cocoa"
                >
                  <span className="flex items-start gap-3">
                    <Twinkle className="mt-1 !static size-5 shrink-0 text-honey" />
                    {f.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-2xl leading-none text-toffee transition-transform duration-200 ${expanded ? 'rotate-45' : ''}`}
                  >
                    +
                  </span>
                </button>
              </h2>
              <div
                id={`faq-answer-${i}`}
                role="region"
                aria-labelledby={`faq-question-${i}`}
                hidden={!expanded}
                className="mt-2 pl-8 text-cocoa-soft"
              >
                {f.a}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 text-center">
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
          WhatsApp us
        </a>
      </div>
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="gutter mx-auto max-w-[110rem] pb-24 pt-10 md:pt-16">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div>
          <h1 className="font-plush text-4xl font-semibold text-cocoa md:text-5xl">Get in touch with us</h1>
          <p className="mt-3 max-w-xl text-cocoa-soft">
            Have questions about our puppies or adoption process? Fill out the form, and our team will get back to you
            promptly. Whether ready to adopt or just seeking info, we'd love to hear from you!
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              WhatsApp {SITE.phoneDisplay}
            </a>
            <a href={SITE.phoneHref} className="btn-ghost">
              call us
            </a>
          </div>

          <section className="mt-12 rounded-3xl border border-cocoa/10 bg-cream p-6 md:p-8" aria-labelledby="visit-title">
            <h2 id="visit-title" className="font-plush text-2xl font-semibold text-cocoa">
              Visit us in Downtown Dubai
            </h2>
            <p className="mt-2 text-cocoa-soft">
              Step into our Downtown Dubai showroom and experience the joy of choosing your puppy face-to-face.
            </p>
            <p className="mt-4 flex items-center gap-2 font-semibold text-cocoa">
              <PawIcon className="size-6 text-toffee" /> {SITE.location}
            </p>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5">
              Open in Google Maps
            </a>
          </section>
        </div>

        <div>
          <LetterForm puppies={PUPPIES} />
          <p className="mt-4 flex items-center justify-center gap-2 text-center font-scrawl text-honey">
            <Heart className="size-4 text-blush" /> every puppy is family
          </p>
        </div>
      </div>
    </div>
  );
}
