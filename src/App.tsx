import { useEffect } from 'react';
import { useRoute } from '@/lib/router';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ActionBar } from '@/components/ActionBar';
import { Home } from '@/sections/Home';
import { PuppiesPage } from '@/pages/PuppiesPage';
import { PuppyDetailPage } from '@/pages/PuppyDetailPage';
import { GoneHomePage, HappyFamiliesPage, HowItWorksPage, FaqPage, ContactPage } from '@/pages/Pages';
import { PUPPIES, HAPPY_WALL } from '@/data/content';
import { Link } from '@/components/Link';

const TITLES: Record<string, string> = {
  '/': 'TeddyPups U.A.E. — Premium teacup puppies in Dubai',
  '/puppies': 'Available puppies | TeddyPups U.A.E.',
  '/gone-home': 'Gone home | TeddyPups U.A.E.',
  '/happy-families': 'Happy families | TeddyPups U.A.E.',
  '/how-it-works': 'How it works | TeddyPups U.A.E.',
  '/faq': 'Questions & answers | TeddyPups U.A.E.',
  '/contact': 'Visit & contact | TeddyPups U.A.E.',
};

function App() {
  const route = useRoute();
  const path = route.path;

  useEffect(() => {
    if (path.startsWith('/puppies/')) {
      const pup = PUPPIES.find((p) => p.slug === path.slice('/puppies/'.length));
      document.title = pup
        ? `${pup.name}, ${pup.breed} puppy | TeddyPups U.A.E.`
        : 'Puppy not found | TeddyPups U.A.E.';
    } else {
      document.title = TITLES[path] ?? 'TeddyPups U.A.E.';
    }
  }, [path]);

  let page;
  if (path === '/') {
    page = <Home puppies={PUPPIES} wall={HAPPY_WALL} />;
  } else if (path === '/puppies') {
    page = <PuppiesPage />;
  } else if (path.startsWith('/puppies/')) {
    page = <PuppyDetailPage slug={path.slice('/puppies/'.length)} />;
  } else if (path === '/gone-home') {
    page = <GoneHomePage />;
  } else if (path === '/happy-families') {
    page = <HappyFamiliesPage />;
  } else if (path === '/how-it-works') {
    page = <HowItWorksPage />;
  } else if (path === '/faq') {
    page = <FaqPage />;
  } else if (path === '/contact') {
    page = <ContactPage />;
  } else {
    page = (
      <div className="gutter mx-auto max-w-3xl py-24 text-center">
        <h1 className="font-plush text-4xl font-semibold text-cocoa">Page not found</h1>
        <p className="mt-3 text-cocoa-soft">That page has wandered off. Let's get you back home.</p>
        <Link to="/" className="btn-primary mt-6">
          Back to the puppies
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header path={path} />
      <main
        id="main"
        tabIndex={-1}
        className="flex-1 pt-[calc(var(--header-h)+0.875rem)] outline-none"
      >
        {page}
      </main>
      <Footer />
      <ActionBar />
    </div>
  );
}

export default App;
