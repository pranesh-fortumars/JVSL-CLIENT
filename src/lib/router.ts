import { useEffect, useState } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'about' }
  | { name: 'shakhwala' }
  | { name: 'fresh-daily' }
  | { name: 'bites' }
  | { name: 'survey' }
  | { name: 'launch' }
  | { name: 'bulk' }
  | { name: 'product' }
  | { name: 'order' }
  | { name: 'contact' }
  | { name: 'login' }
  | { name: 'account' }
  | { name: 'vendor-register' }
  | { name: 'privacy' }
  | { name: 'terms' }
  | { name: 'scan' }
  | { name: 'standee-preview' }
  | { name: 'super-app' }
  | { name: 'admin-login' }
  | { name: 'admin' };

const ROUTES: Record<string, Route> = {
  '/': { name: 'launch' },
  '/home': { name: 'home' },
  '/about': { name: 'about' },
  '/shakhwala': { name: 'shakhwala' },
  '/fresh-daily': { name: 'fresh-daily' },
  '/bites': { name: 'bites' },
  '/survey': { name: 'survey' },
  '/launch': { name: 'launch' },
  '/bulk': { name: 'bulk' },
  '/product': { name: 'product' },
  '/order': { name: 'order' },
  '/contact': { name: 'contact' },
  '/login': { name: 'login' },
  '/account': { name: 'account' },
  '/vendor-register': { name: 'vendor-register' },
  '/privacy': { name: 'privacy' },
  '/terms': { name: 'terms' },
  '/scan': { name: 'scan' },
  '/welcome': { name: 'scan' },
  '/standee-preview': { name: 'standee-preview' },
  '/super-app': { name: 'super-app' },
  '/admin/login': { name: 'admin-login' },
  '/admin': { name: 'admin' },
  '/admin-erp': { name: 'admin' },
};

export function parseHash(): Route {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  const path = hash.split('?')[0] || '/';
  return ROUTES[path] ?? { name: 'home' };
}

export function navigate(path: string) {
  window.location.hash = path;
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash());

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export const PATHS = {
  home: '/home',
  about: '/about',
  shakhwala: '/shakhwala',
  freshDaily: '/fresh-daily',
  bites: '/bites',
  survey: '/survey',
  launch: '/launch',
  bulk: '/bulk',
  product: '/product',
  order: '/order',
  contact: '/contact',
  login: '/login',
  account: '/account',
  vendorRegister: '/vendor-register',
  privacy: '/privacy',
  terms: '/terms',
  scan: '/scan',
  standeePreview: '/standee-preview',
  superApp: '/super-app',
  adminLogin: '/admin/login',
  admin: '/admin',
} as const;
