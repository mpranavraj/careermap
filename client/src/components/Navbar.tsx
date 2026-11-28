import { Link, useLocation } from 'react-router-dom';
import { User as UserIcon, Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { User } from '../types';

interface NavbarProps {
  user: User | null;
  lastShareCode: string | null;
}

export function Navbar({ user, lastShareCode }: NavbarProps) {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { to: '/test', label: 'Know Yourself' },
    { to: '/job-readiness', label: 'Job Readiness' },
    { to: '/career-mapping', label: 'Career Mapping' },
    { to: '/types', label: '16 Types' },
    { to: '/suites', label: 'Suites' },
    { to: '/compare', label: 'Compare' },
    { to: '/teams', label: 'Teams' },
  ];

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#FAF8F5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-900 text-xs font-bold tracking-tight text-white">
            16
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold tracking-tight text-stone-900" style={{ fontFamily: "'Fraunces', serif" }}>
              NERIS
            </span>
            <span className="hidden text-xs font-medium text-stone-500 sm:inline-block">
              Type Explorer®
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                isActive(to)
                  ? 'bg-stone-200/70 text-stone-950'
                  : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <Link
              to="/profile"
              className="flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-sm font-medium text-stone-800 hover:bg-stone-50"
            >
              <UserIcon className="h-4 w-4 text-teal-700" />
              {user.name}
            </Link>
          ) : (
            <Link
              to="/auth"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-900"
            >
              Log in
            </Link>
          )}

          {lastShareCode ? (
            <Link
              to={`/results/${lastShareCode}`}
              className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              Your Results
            </Link>
          ) : (
            <Link
              to="/test"
              className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-800"
            >
              Take the Test
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg border border-stone-200 bg-white p-2 text-stone-700 lg:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-stone-200 bg-[#FAF8F5] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
              >
                {label}
              </Link>
            ))}
            <div className="my-2 border-t border-stone-200" />
            <Link
              to={user ? '/profile' : '/auth'}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
            >
              {user ? `Profile (${user.name})` : 'Log in / Sign up'}
            </Link>
            <Link
              to={lastShareCode ? `/results/${lastShareCode}` : '/test'}
              onClick={() => setOpen(false)}
              className="mt-1 rounded-lg bg-stone-900 px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              {lastShareCode ? 'View Your Results' : 'Take the Free Test'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
