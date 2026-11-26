import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Header } from '@/components/Header';
import { GoneHomeCard } from '@/components/PuppyCards';
import { SITE, FAQS, HAPPY_WALL, GONE_HOME } from '@/data/content';
import { ContactPage, FaqPage, HappyFamiliesPage } from '@/pages/Pages';

vi.mock('@/lib/supabase', () => ({
  submitEnquiry: vi.fn(),
}));

describe('site interactions', () => {
  it('expands and collapses an FAQ answer', () => {
    render(<FaqPage />);

    const question = screen.getByRole('button', { name: FAQS[0].q });
    const answer = document.getElementById('faq-answer-0');

    expect(question).toHaveAttribute('aria-expanded', 'false');
    expect(answer).not.toBeVisible();

    fireEvent.click(question);

    expect(question).toHaveAttribute('aria-expanded', 'true');
    expect(answer).toBeVisible();

    fireEvent.click(question);

    expect(question).toHaveAttribute('aria-expanded', 'false');
    expect(answer).not.toBeVisible();
  });

  it('opens the mobile menu and closes it after navigation', () => {
    render(<Header path="/" />);

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    expect(screen.getByRole('dialog', { name: 'Mobile menu' })).toBeVisible();

    fireEvent.click(screen.getByRole('navigation', { name: 'Mobile' }).querySelector('a[href="/how-it-works"]')!);

    expect(screen.queryByRole('dialog', { name: 'Mobile menu' })).not.toBeInTheDocument();
    expect(window.location.pathname).toBe('/how-it-works');
  });

  it('opens the family photo viewer, advances, and closes with Escape', () => {
    render(<HappyFamiliesPage />);

    fireEvent.click(screen.getByRole('button', { name: /Open photo 1 of/ }));
    const dialog = screen.getByRole('dialog', { name: 'Photo viewer' });
    expect(dialog).toBeVisible();
    expect(dialog.querySelector('img')).toHaveAttribute('src', HAPPY_WALL[0].url);

    fireEvent.click(screen.getByRole('button', { name: 'Next photo' }));
    expect(dialog.querySelector('img')).toHaveAttribute('src', HAPPY_WALL[1].url);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: 'Photo viewer' })).not.toBeInTheDocument();
  });

  it('renders the configured contact phone and WhatsApp links', () => {
    render(<ContactPage />);

    expect(screen.getByRole('link', { name: 'call us' })).toHaveAttribute('href', SITE.phoneHref);
    expect(screen.getByRole('link', { name: `WhatsApp ${SITE.phoneDisplay}` })).toHaveAttribute('href', SITE.whatsapp);
  });

  it('sends gone-home preview cards to the gone-home listing instead of missing profiles', () => {
    render(<GoneHomeCard pup={GONE_HOME[0]} to="/gone-home" />);

    expect(screen.getByRole('link', { name: /Ace, Pomeranian puppy/ })).toHaveAttribute('href', '/gone-home');
  });
});
