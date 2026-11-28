import { Compass, Mail, Phone, MapPin, Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';
import { useRouter, type Route } from '@/lib/router';

const footerLinks: { title: string; links: { label: string; route: Route }[] }[] = [
  {
    title: 'Students & Parents',
    links: [
      { label: 'Career Mapping', route: { name: 'career-mapping' } },
      { label: 'Wellbeing Diagnostic', route: { name: 'wellbeing' } },
      { label: 'Free Assessment', route: { name: 'free-assessment' } },
      { label: 'Book Expert Session', route: { name: 'book-session' } },
    ],
  },
  {
    title: 'Institutions',
    links: [
      { label: 'For Schools', route: { name: 'schools' } },
      { label: 'For Colleges', route: { name: 'colleges' } },
      { label: 'Pricing', route: { name: 'pricing' } },
      { label: 'Counselors Directory', route: { name: 'counselors' } },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', route: { name: 'about' } },
      { label: 'Contact', route: { name: 'contact' } },
    ],
  },
];

export default function Footer() {
  const { navigate } = useRouter();
  return (
    <footer className="border-t border-ink-100 bg-ink-950 text-ink-200">
      <div className="container-x px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 text-white">
                <Compass className="h-5 w-5" />
              </div>
              <span className="font-display text-lg font-bold text-white">
                Career<span className="text-primary-400">Compass</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-300">
              An integrated Career Mapping and Wellbeing Diagnostics platform helping students
              discover their true potential through science-backed psychometric assessments.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <div className="flex items-center gap-2 text-ink-300">
                <Mail className="h-4 w-4 text-primary-400" /> support@careercompass.io
              </div>
              <div className="flex items-center gap-2 text-ink-300">
                <Phone className="h-4 w-4 text-primary-400" /> 1800-200-7474 (Toll Free)
              </div>
              <div className="flex items-center gap-2 text-ink-300">
                <MapPin className="h-4 w-4 text-primary-400" /> Available nationwide
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              {[Twitter, Linkedin, Facebook, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#/"
                  onClick={(e) => e.preventDefault()}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-800 text-ink-300 transition-colors hover:bg-primary-600 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-ink-400">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <button
                      onClick={() => navigate(l.route)}
                      className="text-sm text-ink-300 transition-colors hover:text-primary-400"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink-800 pt-6 sm:flex-row">
          <p className="text-xs text-ink-400">
            &copy; {new Date().getFullYear()} Career Compass. All rights reserved.
          </p>
          <p className="text-xs text-ink-500">
            Built for students aged 12 to 28. Your data stays private and confidential.
          </p>
        </div>
      </div>
    </footer>
  );
}
