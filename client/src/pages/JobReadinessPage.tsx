import { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, FileDown, Wand2 } from 'lucide-react';
import { api } from '../lib/api';
import { downloadJobReadinessPdf } from '../lib/pdfReports';
import type { JobReadinessResult, ScaleOption } from '../types';

export function JobReadinessPage() {
  const { shareCode } = useParams<{ shareCode?: string }>();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState<{ id: number; traitKey: string; text: string; pole: 1 | -1 }[]>([]);
  const [scaleOptions, setScaleOptions] = useState<ScaleOption[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [step, setStep] = useState(1);
  const [candidateName, setCandidateName] = useState('');
  const [institution, setInstitution] = useState('');
  const [occupation, setOccupation] = useState('');
  const [education, setEducation] = useState('');
  const [country, setCountry] = useState('');
  const [result, setResult] = useState<JobReadinessResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (shareCode) {
      setLoading(true);
      api
        .getJobReadinessResult(shareCode)
        .then((res) => {
          setResult(res.result);
          setLoading(false);
        })
        .catch(() => setLoading(false));
      return;
    }

    setResult(null);
    api
      .getJobReadinessQuestions()
      .then((res) => {
        setQuestions(res.questions);
        setScaleOptions(res.scaleOptions);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [shareCode]);

  const totalSteps = 9;
  const stepQuestions = useMemo(
    () => questions.slice((step - 1) * 6, step * 6),
    [questions, step]
  );
  const answeredCount = Object.keys(answers).length;
  const progressPct = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0;
  const stepComplete = stepQuestions.every((q) => answers[q.id] !== undefined);

  const fillDemo = () => {
    const vals = [-2, -1, 0, 1, 2, 3];
    const next: Record<number, number> = {};
    questions.forEach((q) => {
      next[q.id] = vals[Math.floor(Math.random() * vals.length)];
    });
    setAnswers(next);
    setStep(totalSteps);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await api.submitJobReadiness(answers, {
        candidateName,
        institution,
        occupation,
        education,
        country,
      });
      setResult(res.result);
      navigate(`/job-readiness/${res.shareCode}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="py-24 text-center text-stone-500">Loading Job Readiness Scale...</div>;
  }

  // RESULT REPORT VIEW (Mirroring TraitFit 18-Trait JRS Report)
  if (result) {
    const bandColor = (b: string) =>
      b === 'High'
        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
        : b === 'Low'
          ? 'bg-rose-50 text-rose-800 border-rose-200'
          : 'bg-amber-50 text-amber-800 border-amber-200';

    const barColor = (b: string) =>
      b === 'High' ? 'bg-teal-700' : b === 'Low' ? 'bg-rose-600' : 'bg-amber-500';

    return (
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
        {/* Top Executive Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
          <div>
            <span className="inline-block rounded bg-teal-700 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Candidate Assessment · Campus to Career
            </span>
            <h1 className="mt-3 text-3xl font-bold text-stone-900 sm:text-4xl">{result.candidateName}</h1>
            <p className="mt-1 text-sm text-stone-500">{result.institution}</p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-stone-500">
              <span>Date: <strong className="text-stone-800">{result.assessedAt}</strong></span>
              <span>Duration: <strong className="text-stone-800">{result.durationMinutes} mins</strong></span>
              <span>Integrity: <strong className="text-teal-700">{result.responseIntegrity}</strong></span>
              <span className="font-mono">ID: {result.reportId}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => downloadJobReadinessPdf(result)}
              className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-5 py-3 text-sm font-semibold text-white hover:bg-stone-800"
            >
              <FileDown className="h-4 w-4" />
              Download PDF Report
            </button>
            <button
              type="button"
              onClick={() => navigate('/job-readiness')}
              className="rounded-lg border border-stone-300 bg-white px-4 py-3 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            >
              Retake JRS
            </button>
          </div>
        </div>

        {/* TraitFit Overall Score + STEN Scale */}
        <div className="grid gap-6 rounded-xl border border-stone-200 bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="flex flex-col items-center justify-center border-b border-stone-200 pb-6 lg:col-span-3 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
            <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full border-4 border-teal-700">
              <span className="font-mono text-3xl font-bold text-teal-700">
                {result.traitFitScore.toFixed(2)}
              </span>
              <span className="text-xs font-semibold text-stone-500">/ 10 STEN</span>
            </div>
            <div className="mt-3 text-xs font-bold uppercase tracking-wider text-stone-600">
              TraitFit Score
            </div>
          </div>

          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                {result.overallBand}
              </span>
              <span className="font-mono text-xs text-stone-500">
                {result.overallPercentile}th percentile of cohort · {result.bandCounts.high} High · {result.bandCounts.moderate} Moderate · {result.bandCounts.low} Low
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-stone-700">
              Your signature strengths are{' '}
              <strong>{result.signatureStrengths.map((s) => `${s.name} (${s.sten.toFixed(2)})`).join(', ')}</strong>, while{' '}
              <strong>{result.priorityAreas.map((p) => `${p.name} (${p.sten.toFixed(2)})`).join(', ')}</strong> sit in the priority development range.
            </p>

            {/* 0-10 STEN Spectrum */}
            <div className="mt-6">
              <div className="relative h-3 w-full overflow-hidden rounded-full flex">
                <div className="w-[40%] bg-rose-500" />
                <div className="w-[30%] bg-amber-400" />
                <div className="w-[30%] bg-teal-600" />
              </div>
              <div className="mt-2 flex justify-between text-[11px] font-medium text-stone-500">
                <span>Limited (0.00 – 3.99)</span>
                <span>Moderate (4.00 – 6.99)</span>
                <span>High (7.00 – 10.00)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Averages + Signature Strengths & Priority Areas */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-stone-200 bg-white p-6 lg:col-span-6">
            <h2 className="text-lg font-bold text-stone-900">Fitness by Category</h2>
            <div className="mt-4 space-y-4">
              {result.categoryAverages.map((cat) => (
                <div key={cat.category}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-stone-900">
                      {cat.category} <span className="font-normal text-stone-400">({cat.traitCount} traits)</span>
                    </span>
                    <span className="font-mono font-bold text-stone-900">
                      {cat.average.toFixed(2)} · <span className="text-stone-500">{cat.band}</span>
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-stone-100">
                    <div
                      className={`h-full rounded-full ${barColor(cat.band)}`}
                      style={{ width: `${cat.average * 10}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Signature Strengths
              </h3>
              <div className="mt-3 space-y-2.5">
                {result.signatureStrengths.map((s) => (
                  <div key={s.key} className="rounded-lg border border-emerald-200 bg-white p-3">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-stone-900">{s.name}</span>
                      <span className="font-mono text-emerald-700">{s.sten.toFixed(2)}</span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-stone-500">{s.percentile}th percentile</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800">
                Priority Development Areas
              </h3>
              <div className="mt-3 space-y-2.5">
                {result.priorityAreas.map((p) => (
                  <div key={p.key} className="rounded-lg border border-amber-200 bg-white p-3">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-stone-900">{p.name}</span>
                      <span className="font-mono text-amber-700">{p.sten.toFixed(2)}</span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-stone-500">{p.percentile}th percentile</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Profile Signature Diverging Chart + Conflict Portfolio */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-stone-200 bg-white p-6 lg:col-span-7">
            <h2 className="text-lg font-bold text-stone-900">Profile Signature (vs. Cohort Median STEN 5.50)</h2>
            <div className="mt-4 space-y-2">
              {[...result.traits]
                .sort((a, b) => b.sten - a.sten)
                .map((t) => {
                  const diff = t.sten - 5.5;
                  const pct = Math.min(48, Math.abs(diff) * 10);
                  return (
                    <div key={t.key} className="grid grid-cols-12 items-center gap-2 text-xs">
                      <span className="col-span-4 truncate font-medium text-stone-700">{t.name}</span>
                      <div className="col-span-6 relative h-4 flex items-center">
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-stone-300" />
                        {diff >= 0 ? (
                          <div
                            className="absolute left-1/2 h-2.5 rounded-r bg-teal-700"
                            style={{ width: `${pct}%` }}
                          />
                        ) : (
                          <div
                            className="absolute right-1/2 h-2.5 rounded-l bg-stone-700"
                            style={{ width: `${pct}%` }}
                          />
                        )}
                      </div>
                      <span className="col-span-2 text-right font-mono font-bold text-stone-900">
                        {t.sten.toFixed(2)}
                      </span>
                    </div>
                  );
                })}
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-6 lg:col-span-5">
            <h2 className="text-lg font-bold text-stone-900">Thomas-Kilmann Conflict Portfolio</h2>
            <p className="mt-1 text-xs text-stone-500">
              How you balance assertiveness and cooperativeness in workplace disagreements.
            </p>
            <div className="mt-5 space-y-3.5">
              {Object.entries(result.conflictPortfolio).map(([mode, val]) => (
                <div key={mode}>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-stone-800">{mode}</span>
                    <span className="font-mono text-stone-900">{val.toFixed(2)}</span>
                  </div>
                  <div className="mt-1 h-2 w-full rounded-full bg-stone-100">
                    <div className="h-full rounded-full bg-amber-500" style={{ width: `${val * 10}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All 18 Trait Detail Cards */}
        <div>
          <h2 className="text-2xl font-bold text-stone-900">All 18 Job Readiness Traits</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {result.traits.map((t) => (
              <div key={t.key} className="rounded-xl border border-stone-200 bg-white p-6">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                      {t.category} · {t.percentile}th percentile
                    </span>
                    <h3 className="text-lg font-bold text-stone-900">{t.name}</h3>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-xl font-bold text-stone-900">{t.sten.toFixed(2)}</div>
                    <span className={`inline-block rounded border px-2 py-0.5 text-[10px] font-bold ${bandColor(t.band)}`}>
                      {t.band.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="mt-3 h-2 w-full rounded-full bg-stone-100">
                  <div className={`h-full rounded-full ${barColor(t.band)}`} style={{ width: `${t.sten * 10}%` }} />
                </div>

                <p className="mt-3 text-xs leading-relaxed text-stone-600">{t.analysis}</p>

                <div className="mt-4 grid gap-3 border-t border-stone-100 pt-3 sm:grid-cols-2">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                      Observable Behaviours
                    </div>
                    <ul className="mt-1.5 space-y-1 text-[11px] text-stone-600">
                      {t.behaviours.map((b) => (
                        <li key={b}>• {b}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                      Plan · {t.planType}
                    </div>
                    <ul className="mt-1.5 space-y-1 text-[11px] text-stone-600">
                      {t.actions.map((a) => (
                        <li key={a}>• {a}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Six-Month Development Plan */}
        <section className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-stone-900">Six-Month Development Plan</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {[
              { title: 'Phase 1 · Next 30 Days (Foundations)', items: result.sixMonthPlan.phase1, accent: 'border-t-4 border-t-rose-600' },
              { title: 'Phase 2 · Months 2 to 3 (Build)', items: result.sixMonthPlan.phase2, accent: 'border-t-4 border-t-amber-500' },
              { title: 'Phase 3 · Months 4 to 6 (Sustain)', items: result.sixMonthPlan.phase3, accent: 'border-t-4 border-t-teal-700' },
            ].map((ph) => (
              <div key={ph.title} className={`rounded-xl border border-stone-200 bg-stone-50 p-5 ${ph.accent}`}>
                <h3 className="text-sm font-bold text-stone-900">{ph.title}</h3>
                <div className="mt-4 space-y-3">
                  {ph.items.map((it) => (
                    <div key={it.trait} className="text-xs">
                      <div className="font-bold text-stone-900">{it.trait}</div>
                      <p className="mt-0.5 text-stone-600">{it.action}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // ASSESSMENT FLOW (54 QUESTIONS)
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
              Pillar 2 · TraitFit Job Readiness Scale
            </p>
            <h1 className="mt-1 text-2xl font-bold text-stone-900 sm:text-3xl">
              How Ready Is the Candidate?
            </h1>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-stone-900">Step {step} of {totalSteps}</div>
            <div className="font-mono text-xs text-stone-500">{answeredCount} / {questions.length} ({progressPct}%)</div>
          </div>
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-stone-100">
          <div className="h-full rounded-full bg-teal-700 transition-all" style={{ width: `${Math.max(4, progressPct)}%` }} />
        </div>

        {step === 1 && (
          <div className="mt-6 grid gap-3 border-t border-stone-200 pt-5 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-stone-600">Candidate Full Name *</label>
              <input
                type="text"
                required
                placeholder="Enter your full name"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-xs text-stone-900 placeholder-stone-400"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-600">Institution / Organization</label>
              <input
                type="text"
                placeholder="University or current organization"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-xs text-stone-900 placeholder-stone-400"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-600">Target Function / Role</label>
              <input
                type="text"
                placeholder="e.g. Product, Finance, Engineering"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-xs text-stone-900 placeholder-stone-400"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-600">Education & Country</label>
              <div className="mt-1 flex gap-2">
                <input
                  type="text"
                  placeholder="Degree / Diploma"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  className="w-1/2 rounded-lg border border-stone-300 px-3 py-2 text-xs text-stone-900 placeholder-stone-400"
                />
                <input
                  type="text"
                  placeholder="Country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-1/2 rounded-lg border border-stone-300 px-3 py-2 text-xs text-stone-900 placeholder-stone-400"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 space-y-4">
        {stepQuestions.map((q) => {
          const selected = answers[q.id];
          return (
            <div key={q.id} className="rounded-xl border border-stone-200 bg-white p-6">
              <p className="text-base font-semibold text-stone-900">
                <span className="mr-2 font-mono text-xs text-stone-400">#{q.id}</span>
                {q.text}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-teal-700">Agree</span>
                <div className="flex gap-2">
                  {scaleOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      title={opt.label}
                      onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt.value }))}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-bold transition ${
                        selected === opt.value
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-300 text-stone-600 hover:border-stone-500'
                      }`}
                    >
                      {selected === opt.value ? <Check className="h-4 w-4" /> : opt.value > 0 ? `+${opt.value}` : opt.value}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-bold text-purple-700">Disagree</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          disabled={step === 1}
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-700 disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" /> Previous
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fillDemo}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-500 hover:text-stone-900"
          >
            <Wand2 className="h-3.5 w-3.5" /> Quick Demo Fill
          </button>

          {step < totalSteps ? (
            <button
              type="button"
              disabled={!stepComplete}
              onClick={() => { setStep((s) => s + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
            >
              Next <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={answeredCount < questions.length || submitting}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-7 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
            >
              {submitting ? 'Scoring 18 Traits...' : 'Generate JRS Report'} <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
