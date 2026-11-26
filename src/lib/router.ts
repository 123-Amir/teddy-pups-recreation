import { useEffect, useState } from 'react';

interface Route {
  path: string;
  search: string;
  hashTarget?: string;
}

function parseUrl(): Route {
  const { pathname, search, hash } = window.location;
  return {
    path: pathname.replace(/\/+$/, '') || '/',
    search,
    hashTarget: hash || undefined,
  };
}

export function useRoute(): Route {
  const [route, setRoute] = useState(parseUrl);

  useEffect(() => {
    const onChange = () => setRoute(parseUrl());
    window.addEventListener('popstate', onChange);
    return () => window.removeEventListener('popstate', onChange);
  }, []);

  useEffect(() => {
    if (route.hashTarget) {
      const el = document.querySelector(route.hashTarget);
      if (el) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [route.path, route.hashTarget]);

  return route;
}

export function navigate(to: string) {
  const [path, hash] = to.split('#');
  if (window.location.pathname === path && !hash) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.history.pushState(null, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

