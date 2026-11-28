import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { api } from '../lib/api';
import type { RoleName } from '../types';
import { ROLE_STYLES } from '../components/RoleTheme';

interface TypeSummary {
  code: string;
  name: string;
  role: string;
  tagline: string;
  populationShare: string;
}

export function TypesDirectoryPage() {
  const [types, setTypes] = useState<TypeSummary[]>([]);
  const [activeRole, setActiveRole] = useState<string>('All');

  useEffect(() => {
    api.getTypes().then((res) => setTypes(res.types)).catch(() => {});
  }, []);

  const roles: RoleName[] = ['Analysts', 'Diplomats', 'Sentinels', 'Explorers'];
  const strategies = [
    { name: 'Confident Individualism', formula: 'Introverted (I) + Assertive (-A)', desc: 'Self-reliant, calm under pressure, prefers independent mastery.' },
    { name: 'People Mastery', formula: 'Extraverted (E) + Assertive (-A)', desc: 'Socially confident, charismatic, thrives on direct influence.' },
    { name: 'Constant Improvement', formula: 'Introverted (I) + Turbulent (-T)', desc: 'Reflective, perfectionistic, quietly driven to refine every detail.' },
    { name: 'Social Engagement', formula: 'Extraverted (E) + Turbulent (-T)', desc: 'Energetic, responsive to feedback, thrives in collaborative momentum.' },
  ];

  const visibleRoles = activeRole === 'All' ? roles : roles.filter((r) => r === activeRole);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-widest text-teal-700">NERIS 16-Type Taxonomy</p>
        <h1 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">Personality Types</h1>
        <p className="mt-3 text-sm leading-relaxed text-stone-600">
          Explore all 16 personality archetypes organized into four cognitive Roles, plus the four behavioral Strategies formed by Mind × Identity.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {['All', ...roles].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setActiveRole(r)}
              className={`rounded-lg border px-4 py-2 text-xs font-semibold transition ${
                activeRole === r
                  ? 'border-stone-900 bg-stone-900 text-white'
                  : 'border-stone-200 bg-white text-stone-600 hover:text-stone-900'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 space-y-12">
        {visibleRoles.map((role) => {
          const style = ROLE_STYLES[role];
          const group = types.filter((t) => t.role === role);
          return (
            <section key={role}>
              <div className="flex items-center gap-3">
                <span className={`h-3 w-3 rounded-full ${style.dot}`} />
                <h2 className="text-2xl font-bold text-stone-900">{role}</h2>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {group.map((t) => (
                  <Link
                    key={t.code}
                    to={`/types/${t.code}`}
                    className={`group flex flex-col justify-between rounded-xl border bg-white p-6 transition hover:-translate-y-0.5 ${style.border}`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className={`font-mono text-lg font-bold ${style.text}`}>{t.code}</span>
                        <span className="rounded bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-medium text-stone-500">
                          {t.populationShare}
                        </span>
                      </div>
                      <h3 className="mt-1 text-lg font-bold text-stone-900">{t.name}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-stone-600">{t.tagline}</p>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-stone-700 group-hover:text-stone-950">
                      Explore Profile <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <section className="mt-16 rounded-xl border border-stone-200 bg-white p-8">
        <h2 className="text-2xl font-bold text-stone-900">The 4 NERIS Strategies</h2>
        <p className="mt-1 text-sm text-stone-500">
          Determined by combining Mind (Extraverted/Introverted) with Identity (Assertive/Turbulent).
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {strategies.map((s) => (
            <div key={s.name} className="rounded-lg border border-stone-200 bg-stone-50 p-5">
              <div className="text-xs font-bold text-teal-700">{s.formula}</div>
              <h3 className="mt-1 text-base font-bold text-stone-900">{s.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
