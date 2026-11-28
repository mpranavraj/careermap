import { useEffect, useState, useCallback } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'career-mapping' }
  | { name: 'wellbeing' }
  | { name: 'free-assessment' }
  | { name: 'assessment'; type: 'career' | 'wellbeing' | 'free_sample' }
  | { name: 'results'; resultId: string }
  | { name: 'pricing' }
  | { name: 'schools' }
  | { name: 'colleges' }
  | { name: 'book-session' }
  | { name: 'counselors' }
  | { name: 'about' }
  | { name: 'contact' }
  | { name: 'know-yourself'; shareCode?: string }
  | { name: 'job-readiness'; shareCode?: string }
  | { name: 'strengths-mapping'; shareCode?: string };

function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, '');
  const [path, ...rest] = clean.split('/');
  switch (path) {
    case '':
    case 'home':
      return { name: 'home' };
    case 'career-mapping':
      return { name: 'career-mapping' };
    case 'wellbeing':
      return { name: 'wellbeing' };
    case 'free-assessment':
      return { name: 'free-assessment' };
    case 'assessment':
      return { name: 'assessment', type: (rest[0] as 'career' | 'wellbeing' | 'free_sample') ?? 'career' };
    case 'results':
      return { name: 'results', resultId: rest[0] ?? '' };
    case 'pricing':
      return { name: 'pricing' };
    case 'schools':
      return { name: 'schools' };
    case 'colleges':
      return { name: 'colleges' };
    case 'book-session':
      return { name: 'book-session' };
    case 'counselors':
      return { name: 'counselors' };
    case 'about':
      return { name: 'about' };
    case 'contact':
      return { name: 'contact' };
    case 'know-yourself':
      return { name: 'know-yourself', shareCode: rest[0] || undefined };
    case 'job-readiness':
      return { name: 'job-readiness', shareCode: rest[0] || undefined };
    case 'strengths-mapping':
      return { name: 'strengths-mapping', shareCode: rest[0] || undefined };
    default:
      return { name: 'home' };
  }
}

export function routeToHash(route: Route): string {
  switch (route.name) {
    case 'home':
      return '#/';
    case 'career-mapping':
      return '#/career-mapping';
    case 'wellbeing':
      return '#/wellbeing';
    case 'free-assessment':
      return '#/free-assessment';
    case 'assessment':
      return `#/assessment/${route.type}`;
    case 'results':
      return `#/results/${route.resultId}`;
    case 'pricing':
      return '#/pricing';
    case 'schools':
      return '#/schools';
    case 'colleges':
      return '#/colleges';
    case 'book-session':
      return '#/book-session';
    case 'counselors':
      return '#/counselors';
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'know-yourself':
      return route.shareCode ? `#/know-yourself/${route.shareCode}` : '#/know-yourself';
    case 'job-readiness':
      return route.shareCode ? `#/job-readiness/${route.shareCode}` : '#/job-readiness';
    case 'strengths-mapping':
      return route.shareCode ? `#/strengths-mapping/${route.shareCode}` : '#/strengths-mapping';
  }
}

export function useRouter() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((to: Route) => {
    window.location.hash = routeToHash(to);
  }, []);

  return { route, navigate };
}
