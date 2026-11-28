import { useEffect, useState } from 'react';
import { Compass, Menu, X } from 'lucide-react';
import { useRouter, type Route } from '@/lib/router';

const links: { label: string; route: Route }[] = [
  { label: 'Know Yourself', route: { name: 'know-yourself' } },
  { label: 'Job Readiness', route: { name: 'job-readiness' } },
  { label: 'Career Mapping', route: { name: 'strengths-mapping' } },
  { label: 'For Schools', route: { name: 'schools' } },
  { label: 'For Colleges', route: { name: 'colleges' } },
  { label: 'Pricing', route: { name: 'pricing' } },
];

export default function Navbar() {
  const { route, navigate } = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (r: Route): boolean => {
    if (route.name === r.name) return true;
    return false;
  };

  const go = (r: Route) => {
    navigate(r);
    setOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-soft' : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between px-5 sm:px-8">
        <button onClick={() => go({ name: 'home' })} className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 text-white shadow-soft">
            <Compass className="h-5 w-5" />
          </div>
          <span className="font-display text-lg font-bold text-ink-900">
            Career<span className="text-primary-600">Compass</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => go(l.route)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive(l.route)
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-ink-600 hover:bg-ink-100 hover:text-ink-900'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button onClick={() => go({ name: 'book-session' })} className="btn-ghost">
            Talk to an Expert
          </button>
          <button onClick={() => go({ name: 'free-assessment' })} className="btn-primary !py-2.5 !text-sm">
            Start Free Assessment
          </button>
        </div>

        <button
          className="rounded-lg p-2 text-ink-700 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink-100 bg-white px-5 pb-6 pt-2 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => go(l.route)}
                className={`rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                  isActive(l.route)
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-ink-600 hover:bg-ink-100'
                }`}
              >
                {l.label}
              </button>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              <button onClick={() => go({ name: 'book-session' })} className="btn-secondary w-full">
                Talk to an Expert
              </button>
              <button onClick={() => go({ name: 'free-assessment' })} className="btn-primary w-full">
                Start Free Assessment
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
