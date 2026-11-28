import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Award, Briefcase, Check, Clock, Sparkles } from 'lucide-react';
import { api } from '../lib/api';
import type { ScaleOption, SpecializedEvaluation, SpecializedTestDetail, SpecializedTestSummary } from '../types';

export function SuitesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [tests, setTests] = useState<SpecializedTestSummary[]>([]);
  const [suiteFilter, setSuiteFilter] = useState<'all' | 'career' | 'pro'>('all');
  const [activeTest, setActiveTest] = useState<SpecializedTestDetail | null>(null);
  const [scaleOptions, setScaleOptions] = useState<ScaleOption[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<SpecializedEvaluation | null>(null);
  const [history, setHistory] = useState<{ id: string; slug: string; score: number; level: string; created_at: string }[]>([]);

  useEffect(() => {
    api.getSpecializedTests().then((res) => setTests(res.tests)).catch(() => {});
    api.getSpecializedHistory().then((res) => setHistory(res.history)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!slug) {
      setActiveTest(null);
      setResult(null);
      setAnswers({});
      return;
    }
    api
      .getSpecializedTest(slug)
      .then((res) => {
        setActiveTest(res.test);
        setScaleOptions(res.scaleOptions);
        setAnswers({});
        setResult(null);
      })
      .catch(() => {});
  }, [slug]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTest) return;
    const res = await api.submitSpecializedTest(activeTest.slug, answers);
    setResult(res);
    api.getSpecializedHistory().then((h) => setHistory(h.history)).catch(() => {});
  };

  if (slug && activeTest) {
    const allAnswered = activeTest.questions.every((q) => answers[q.id] !== undefined);
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <Link to="/suites" className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-900">
          <ArrowLeft className="h-4 w-4" /> Back to Career & Pro Suites
        </Link>

        <div className="mt-4 rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
          <span className="rounded border border-stone-200 bg-stone-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-800">
            {activeTest.suite === 'career' ? 'Career Suite' : 'Pro Suite'} · {activeTest.category}
          </span>
          <h1 className="mt-3 text-2xl font-bold text-stone-900 sm:text-3xl">{activeTest.title}</h1>
          <p className="mt-2 text-sm text-stone-600">{activeTest.description}</p>
        </div>

        {result ? (
          <div className="mt-8 rounded-xl border border-teal-200 bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">Diagnostic Complete</span>
              <span className="font-mono text-3xl font-bold text-stone-900">{result.score}%</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-stone-900">{result.level}</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{result.summary}</p>

            <div className="mt-5">
              <div className="mb-1.5 flex justify-between text-xs text-stone-500">
                <span>{result.lowLabel}</span>
                <span>{result.highLabel}</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-stone-100">
                <div className="h-full rounded-full bg-teal-700" style={{ width: `${result.score}%` }} />
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-stone-200 bg-stone-50 p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700">Recommended Action Plan</h3>
              <ul className="mt-3 space-y-2 text-xs text-stone-700">
                {result.actions.map((a) => (
                  <li key={a} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-teal-700" /> {a}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => { setResult(null); setAnswers({}); }}
                className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
              >
                Retake Assessment
              </button>
              <Link to="/suites" className="rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white">
                Explore All 15 Tools
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {activeTest.questions.map((q) => {
              const selected = answers[q.id];
              return (
                <div key={q.id} className="rounded-xl border border-stone-200 bg-white p-5">
                  <p className="text-sm font-semibold text-stone-900">
                    <span className="mr-2 font-mono text-xs text-stone-400">#{q.id}</span>
                    {q.text}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-teal-700">Agree</span>
                    <div className="flex gap-2">
                      {scaleOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          title={opt.label}
                          onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt.value }))}
                          className={`h-8 w-8 rounded-full border-2 text-xs font-bold transition ${
                            selected === opt.value
                              ? 'border-stone-900 bg-stone-900 text-white'
                              : 'border-stone-300 text-stone-600 hover:border-stone-500'
                          }`}
                        >
                          {opt.value > 0 ? `+${opt.value}` : opt.value}
                        </button>
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-purple-700">Disagree</span>
                  </div>
                </div>
              );
            })}

            <button
              type="submit"
              disabled={!allAnswered}
              className="w-full rounded-lg bg-stone-900 py-3.5 text-sm font-semibold text-white hover:bg-stone-800 disabled:opacity-40"
            >
              {allAnswered ? 'Calculate Diagnostic Result' : 'Answer All 6 Statements to Continue'}
            </button>
          </form>
        )}
      </div>
    );
  }

  const filtered = suiteFilter === 'all' ? tests : tests.filter((t) => t.suite === suiteFilter);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-700">
            <Award className="h-3.5 w-3.5" />
            15 Specialized Diagnostics
          </div>
          <h1 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">Career Suite & Pro Suite</h1>
          <p className="mt-2 max-w-2xl text-sm text-stone-600">
            Targeted psychometric tools for burnout prevention, leadership style, coping patterns, hidden shadow traits, and deep work optimization.
          </p>
        </div>

        <div className="flex gap-2">
          {[
            { id: 'all', label: 'All 15 Tools' },
            { id: 'career', label: 'Career Suite (6)' },
            { id: 'pro', label: 'Pro Suite (9)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSuiteFilter(tab.id as any)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                suiteFilter === tab.id
                  ? 'border-stone-900 bg-stone-900 text-white'
                  : 'border-stone-200 bg-white text-stone-600 hover:text-stone-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((t) => (
          <Link
            key={t.slug}
            to={`/suites/${t.slug}`}
            className="group flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-stone-400"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className={t.suite === 'career' ? 'text-sky-700' : 'text-purple-700'}>
                  {t.suite === 'career' ? (
                    <span className="inline-flex items-center gap-1"><Briefcase className="h-3 w-3" /> Career Suite</span>
                  ) : (
                    <span className="inline-flex items-center gap-1"><Sparkles className="h-3 w-3" /> Pro Suite</span>
                  )}
                </span>
                <span className="inline-flex items-center gap-1 text-stone-400">
                  <Clock className="h-3 w-3" /> {t.duration}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-stone-900">{t.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{t.description}</p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-teal-700 group-hover:text-teal-900">
              Start Assessment <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>

      {history.length > 0 && (
        <section className="mt-14 rounded-xl border border-stone-200 bg-white p-6">
          <h2 className="text-lg font-bold text-stone-900">Recent Diagnostic Results</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {history.map((h) => (
              <Link
                key={h.id}
                to={`/suites/${h.slug}`}
                className="flex items-center justify-between rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-xs hover:border-stone-400"
              >
                <div>
                  <div className="font-bold text-stone-900">{h.level}</div>
                  <div className="text-stone-500">{h.slug}</div>
                </div>
                <span className="rounded bg-teal-50 px-2.5 py-1 font-mono font-bold text-teal-800 border border-teal-200">
                  {h.score}%
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
