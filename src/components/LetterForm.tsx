import { useState } from 'react';
import type { FormEvent } from 'react';
import { PawIcon } from '@/components/icons';
import type { Puppy } from '@/data/content';
import { submitEnquiry } from '@/lib/supabase';

interface LetterFormProps {
  puppies?: Puppy[];
  defaultPuppy?: string;
  compact?: boolean;
}

export function LetterForm({ puppies, defaultPuppy, compact = false }: LetterFormProps) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('website')) return; // honeypot

    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const emailInput = form.elements.namedItem('email') as HTMLInputElement | null;

    if (name.length < 2) {
      setError('Please add your name (at least 2 letters).');
      return;
    }
    if (phone.replace(/[^\d]/g, '').length < 7) {
      setError('Please add a phone or WhatsApp number with country code, e.g. +971 50 123 4567.');
      return;
    }
    if (email && emailInput && !emailInput.validity.valid) {
      setError('That email address doesn’t look right — please check it or leave it blank.');
      return;
    }

    setError(null);
    setStatus('sending');
    try {
      await submitEnquiry({
        name,
        phone,
        email,
        area: String(data.get('area') ?? '').trim(),
        puppySlug: String(data.get('puppyId') ?? ''),
        message: String(data.get('message') ?? '').trim(),
      });
      setStatus('sent');
    } catch {
      setStatus('idle');
      setError('Sorry — your enquiry didn’t go through. Please try again, or message us directly on WhatsApp.');
    }
  }

  if (status === 'sent') {
    return (
      <div
        role="status"
        className="rounded-3xl border-2 border-dashed border-toffee/40 bg-milk p-8 text-center shadow-[0_10px_30px_rgba(42,23,14,0.08)]"
      >
        <PawIcon className="mx-auto size-10 text-toffee" />
        <p className="mt-3 font-scrawl text-2xl text-toffee">your letter is in</p>
        <p className="mt-2 text-cocoa-soft">
          Thank you — we’ve received your enquiry and our team will get back to you soon. For the quickest reply, message
          us on WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="relative rounded-3xl border border-cocoa/10 bg-milk p-6 shadow-[0_16px_40px_rgba(42,23,14,0.10)] md:p-8">
      <span aria-hidden="true" className="absolute right-6 top-6 text-toffee/70">
        <PawIcon className="size-9" />
      </span>
      <p className="font-scrawl text-2xl text-toffee">Dear TeddyPups,</p>

      <p className="mt-4 leading-loose text-cocoa">
        my name is{' '}
        <span className="blank-input">
          <input aria-label="Your name (required)" autoComplete="name" required minLength={2} maxLength={80} name="name" />
        </span>
        , and you can reach me on{' '}
        <span className="blank-input">
          <input
            aria-label="Phone or WhatsApp number with country code (required)"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder="+971 50 123 4567"
            name="phone"
          />
        </span>{' '}
        or by email at{' '}
        <span className="blank-input">
          <input aria-label="Email (optional)" type="email" autoComplete="email" placeholder="optional" name="email" />
        </span>
        .
      </p>

      {!compact && (
        <p className="mt-3 leading-loose text-cocoa">
          I live in{' '}
          <span className="blank-input">
            <input aria-label="Your area (optional)" autoComplete="address-level2" maxLength={80} placeholder="e.g. Dubai Marina" name="area" />
          </span>
          , and I'm curious about{' '}
          <span className="blank-input blank-select">
            <label htmlFor="letter-puppy" className="sr-only">
              Puppy you're interested in (optional)
            </label>
            <select id="letter-puppy" name="puppyId" defaultValue={defaultPuppy ?? ''}>
              <option value="">any puppy (not sure yet)</option>
              {(puppies ?? []).map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({p.breed}, {p.sex})
                </option>
              ))}
            </select>
          </span>
          .
        </p>
      )}

      <textarea
        name="message"
        rows={4}
        maxLength={2000}
        placeholder="Anything else you'd like to tell us…"
        aria-label="Your message (optional)"
        className="mt-4 w-full rounded-2xl border border-cocoa/15 bg-white/70 p-4 text-cocoa placeholder:text-cocoa/40 focus:border-toffee focus:outline-none"
      />

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" name="website" />
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-3 rounded-xl bg-red-50 px-4 py-2 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="font-scrawl text-base text-honey">with love, a future puppy parent</p>
        <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
        </button>
      </div>
    </form>
  );
}
