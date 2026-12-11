import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Website name shown in the browser tab. Change it here once.
export const SITE_NAME = 'Educhat';

// Page names shown before the site name, e.g. "Pricing | Educhat".
const PAGE_TITLES = {
  '/': 'Home',
  '/signin': 'Sign in',
  '/pricing': 'Plans & Pricing',
  '/learn': 'My Learning',
  '/chat': 'AI Assistant',
  '/payment/success': 'Payment successful',
  '/payment/cancel': 'Payment cancelled',
};

/** Sets the browser tab title from the current route. */
export default function useDocumentTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = PAGE_TITLES[pathname];
    document.title = page ? `${page} | ${SITE_NAME}` : SITE_NAME;
  }, [pathname]);
}
