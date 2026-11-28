import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { api } from '../lib/api';

interface HomePageProps {
  lastShareCode: string | null;
}

export function HomePage({ lastShareCode }: HomePageProps) {
  const [stats, setStats] = useState<{
    totalTestsBaseline: number;
    testsTodayBaseline: number;
    accuracyRating: string;
    localAssessments: number;
  } | null>(null);

  useEffect(() => {
    api.getStats().then(setStats).catch(() => {});
  }, []);

  const roles = [
    {
      name: 'Analysts',
      traits: 'Intuitive · Thinking',
      accent: 'border-t-4 border-t-purple-700',
      tag: 'text-purple-800 bg-purple-50 border-purple-200',
      types: ['INTJ Architect', 'INTP Logician', 'ENTJ Commander', 'ENTP Debater'],
      desc: 'Rational, systems-driven strategists who prize intellectual rigor and independent mastery.',
    },
    {
      name: 'Diplomats',
      traits: 'Intuitive · Feeling',
      accent: 'border-t-4 border-t-emerald-700',
      tag: 'text-emerald-800 bg-emerald-50 border-emerald-200',
      types: ['INFJ Advocate', 'INFP Mediator', 'ENFJ Protagonist', 'ENFP Campaigner'],
      desc: 'Empathic, purpose-driven idealists focused on human potential, harmony, and meaning.',
    },
    {
      name: 'Sentinels',
      traits: 'Observant · Judging',
      accent: 'border-t-4 border-t-sky-700',
      tag: 'text-sky-800 bg-sky-50 border-sky-200',
      types: ['ISTJ Logistician', 'ISFJ Defender', 'ESTJ Executive', 'ESFJ Consul'],
      desc: 'Methodical, dependable stewards who build order, trust, and lasting practical institutions.',
    },
    {
      name: 'Explorers',
      traits: 'Observant · Prospecting',
      accent: 'border-t-4 border-t-amber-600',
      tag: 'text-amber-800 bg-amber-50 border-amber-200',
      types: ['ISTP Virtuoso', 'ISFP Adventurer', 'ESTP Entrepreneur', 'ESFP Entertainer'],
      desc: 'Adaptable, hands-on realists who thrive in live action, craft, and spontaneous discovery.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 lg:pt-24">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
            NERIS Type Explorer® · 60 Questions · 15 Sub-Facets
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-stone-900 sm:text-6xl leading-[1.08]">
            It’s so incredible to finally be understood.
          </h1>

          <p className="mt-6 text-base leading-relaxed text-stone-600 sm:text-lg">
            Discover your exact 5-letter personality profile across Mind, Energy, Nature, Tactics, and Identity—complete with continuous trait percentages, Big Five OCEAN mapping, 95% confidence bands, and 15 specialized career and growth diagnostics.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            {lastShareCode ? (
              <>
                <Link
                  to={`/results/${lastShareCode}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-teal-800"
                >
                  View Your Results
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/test"
                  className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-50"
                >
                  Retake Test
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/test"
                  className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-stone-800"
                >
                  Take the Free Test
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/types"
                  className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-50"
                >
                  Explore 16 Types
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-16 grid grid-cols-2 divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-6">
            <div className="font-mono text-2xl font-bold text-stone-900 sm:text-3xl">
              {stats ? `${(stats.testsTodayBaseline / 1000).toFixed(1)}K+` : '65.4K+'}
            </div>
            <div className="mt-1 text-xs font-medium text-stone-500">Tests taken today</div>
          </div>
          <div className="p-6">
            <div className="font-mono text-2xl font-bold text-stone-900 sm:text-3xl">
              {stats ? `${(stats.totalTestsBaseline / 1e9).toFixed(2)}B+` : '1.59B+'}
            </div>
            <div className="mt-1 text-xs font-medium text-stone-500">Total NERIS assessments</div>
          </div>
          <div className="p-6">
            <div className="font-mono text-2xl font-bold text-teal-700 sm:text-3xl">
              {stats?.accuracyRating ?? '91.2%'}
            </div>
            <div className="mt-1 text-xs font-medium text-stone-500">Self-reported accuracy</div>
          </div>
          <div className="p-6">
            <div className="font-mono text-2xl font-bold text-stone-900 sm:text-3xl">
              {stats ? stats.localAssessments : 0}
            </div>
            <div className="mt-1 text-xs font-medium text-stone-500">Saved in your workspace</div>
          </div>
        </div>
      </section>

      {/* 4 Roles Grid */}
      <section className="border-t border-stone-200 bg-[#F4F1EA] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold text-stone-900 sm:text-3xl">Understand yourself and others</h2>
              <p className="mt-2 max-w-2xl text-sm text-stone-600">
                All 16 personality types cluster into four distinct Roles, paired with four behavioral Strategies.
              </p>
            </div>
            <Link to="/articles/our-theory" className="text-sm font-semibold text-teal-700 hover:text-teal-800">
              Explore our framework →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {roles.map((r) => (
              <div
                key={r.name}
                className={`rounded-xl border border-stone-200 bg-white p-6 shadow-xs ${r.accent}`}
              >
                <span className={`inline-block rounded border px-2 py-0.5 text-[11px] font-semibold ${r.tag}`}>
                  {r.traits}
                </span>
                <h3 className="mt-3 text-lg font-bold text-stone-900">{r.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-stone-600">{r.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {r.types.map((t) => {
                    const code = t.split(' ')[0];
                    return (
                      <Link
                        key={code}
                        to={`/types/${code}`}
                        className="rounded border border-stone-200 bg-stone-50 px-2 py-1 text-xs font-medium text-stone-700 hover:border-stone-400 hover:text-stone-950"
                      >
                        {t}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Capabilities */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-stone-200 bg-white p-7">
            <div className="text-xs font-bold uppercase tracking-wider text-teal-700">01 · Psychometrics</div>
            <h3 className="mt-2 text-lg font-bold text-stone-900">5-Axis Continuous Scoring</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Every dimension is scored 0–100% around a 50% midpoint, with 15 Big Five sub-facets and 95% confidence bands.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-stone-700">
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-teal-700" /> Exact 60-item NERIS questionnaire</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-teal-700" /> 12 Influential Character Traits</li>
            </ul>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-7">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">02 · Specialized Suites</div>
            <h3 className="mt-2 text-lg font-bold text-stone-900">15 Career & Pro Diagnostics</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Diagnose job burnout, leadership style, stress patterns, coping mechanisms, and deep-work flow conditions.
            </p>
            <Link to="/suites" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-stone-900 hover:text-teal-700">
              Open Career & Pro Suites <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-7">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-700">03 · Collaboration</div>
            <h3 className="mt-2 text-lg font-bold text-stone-900">Compare & Team Dynamics</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Compare any two profiles side-by-side or map your team’s collective Role balance and 5-axis radar.
            </p>
            <div className="mt-5 flex gap-4 text-sm font-semibold">
              <Link to="/compare" className="text-stone-900 hover:text-teal-700">Compare →</Link>
              <Link to="/teams" className="text-stone-900 hover:text-teal-700">Teams →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
