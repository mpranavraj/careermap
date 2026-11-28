import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, FileDown, Wand2 } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { psychometricApi } from '@/lib/psychometricApi';
import { downloadJobReadinessPdf } from '@/lib/pdfReports';
import type { JobReadinessResult, ScaleOption } from '@/lib/psychometricTypes';

export default function JobReadinessPage({ shareCode }: { shareCode?: string }) {
  const { navigate } = useRouter();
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
      psychometricApi
        .getJobReadinessResult(shareCode)
        .then((res) => {
          setResult(res.result);
          setLoading(false);
        })
        .catch(() => setLoading(false));
      return;
    }
    setResult(null);
    psychometricApi
      .getJobReadinessQuestions()
      .then((res) => {
        setQuestions(res.questions);
        setScaleOptions(res.scaleOptions);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [shareCode]);

  const totalSteps = 9;
  const stepQuestions = useMemo(() => questions.slice((step - 1) * 6, step * 6), [questions, step]);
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
      const res = await psychometricApi.submitJobReadiness(answers, {
        candidateName,
        institution,
        occupation,
        education,
        country,
      });
      setResult(res.result);
      navigate({ name: 'job-readiness', shareCode: res.shareCode });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="pt-32 pb-24 text-center text-ink-500">Loading Job Readiness Assessment...</div>;
  }

  if (result) {
    const bandBadge = (b: string) =>
      b === 'High'
        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
        : b === 'Low'
          ? 'bg-rose-50 text-rose-700 border-rose-200'
          : 'bg-amber-50 text-amber-700 border-amber-200';
    const barColor = (b: string) =>
      b === 'High' ? 'bg-emerald-600' : b === 'Low' ? 'bg-rose-600' : 'bg-amber-500';

    return (
      <div className="pt-24 pb-20">
        <div className="container-x space-y-8 px-5 sm:px-8">
          <div className="card flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
                Pillar 2 · Employer-Ready Job Readiness Index
              </span>
              <h1 className="mt-2 font-display text-3xl font-bold text-ink-900">{result.candidateName}</h1>
              <p className="text-sm text-ink-500">
                {result.institution} · {result.assessedAt} · Integrity: <strong className="text-emerald-700">{result.responseIntegrity}</strong> · {result.reportId}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => downloadJobReadinessPdf(result)} className="btn-primary !py-2.5 !text-sm">
                <FileDown className="h-4 w-4" />
                Download 11-Page Employer PDF
              </button>
              <button type="button" onClick={() => navigate({ name: 'job-readiness' })} className="btn-secondary !py-2.5 !text-sm">
                Retake Test
              </button>
            </div>
          </div>

          {/* Overall STEN Scorecard */}
          <div className="card grid items-center gap-6 lg:grid-cols-12">
            <div className="flex flex-col items-center justify-center border-b border-ink-100 pb-6 lg:col-span-3 lg:border-b-0 lg:border-r lg:pb-0">
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full border-4 border-primary-600">
                <span className="font-display text-3xl font-bold text-primary-600">{result.traitFitScore.toFixed(2)}</span>
                <span className="text-xs font-medium text-ink-500">/ 10 STEN</span>
              </div>
              <span className="mt-2 text-xs font-bold uppercase tracking-wider text-ink-600">Readiness Index</span>
            </div>

            <div className="lg:col-span-9">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 border border-amber-200">
                  {result.overallBand}
                </span>
                <span className="text-xs text-ink-500">
                  {result.overallPercentile}th percentile of cohort · {result.bandCounts.high} High · {result.bandCounts.moderate} Moderate · {result.bandCounts.low} Low
                </span>
              </div>
              <p className="mt-3 text-sm text-ink-700">
                Signature Strengths: <strong>{result.signatureStrengths.map((s) => `${s.name} (${s.sten.toFixed(2)})`).join(', ')}</strong>. Priority Development Areas:{' '}
                <strong>{result.priorityAreas.map((p) => `${p.name} (${p.sten.toFixed(2)})`).join(', ')}</strong>.
              </p>
              <div className="mt-5 flex h-3 w-full overflow-hidden rounded-full">
                <div className="w-[40%] bg-rose-500" />
                <div className="w-[30%] bg-amber-400" />
                <div className="w-[30%] bg-emerald-600" />
              </div>
              <div className="mt-1.5 flex justify-between text-[11px] text-ink-500">
                <span>Limited (0.00–3.99)</span>
                <span>Moderate (4.00–6.99)</span>
                <span>High (7.00–10.00)</span>
              </div>
            </div>
          </div>

          {/* Category Averages + Signature/Priority */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="card lg:col-span-6">
              <h2 className="font-display text-lg font-bold text-ink-900">Readiness by Category</h2>
              <div className="mt-4 space-y-4">
                {result.categoryAverages.map((cat) => (
                  <div key={cat.category}>
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-ink-900">{cat.category} ({cat.traitCount} traits)</span>
                      <span className="text-ink-700">{cat.average.toFixed(2)} · {cat.band}</span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full rounded-full bg-ink-100">
                      <div className={`h-full rounded-full ${barColor(cat.band)}`} style={{ width: `${cat.average * 10}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card lg:col-span-6">
              <h2 className="font-display text-lg font-bold text-ink-900">Five-Mode Conflict Portfolio</h2>
              <div className="mt-4 space-y-3">
                {Object.entries(result.conflictPortfolio).map(([mode, val]) => (
                  <div key={mode}>
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-ink-800">{mode}</span>
                      <span className="text-ink-900">{val.toFixed(2)}</span>
                    </div>
                    <div className="mt-1 h-2 w-full rounded-full bg-ink-100">
                      <div className="h-full rounded-full bg-primary-600" style={{ width: `${val * 10}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* All 18 Traits */}
          <div className="grid gap-4 md:grid-cols-2">
            {result.traits.map((t) => (
              <div key={t.key} className="card">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
                      {t.category} · {t.percentile}th percentile
                    </span>
                    <h3 className="text-lg font-bold text-ink-900">{t.name}</h3>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-xl font-bold text-ink-900">{t.sten.toFixed(2)}</div>
                    <span className={`inline-block rounded border px-2 py-0.5 text-[10px] font-bold ${bandBadge(t.band)}`}>
                      {t.band.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="mt-2.5 h-2 w-full rounded-full bg-ink-100">
                  <div className={`h-full rounded-full ${barColor(t.band)}`} style={{ width: `${t.sten * 10}%` }} />
                </div>
                <p className="mt-3 text-xs text-ink-600">{t.analysis}</p>
                <div className="mt-3 grid gap-3 border-t border-ink-100 pt-3 sm:grid-cols-2 text-[11px] text-ink-600">
                  <div>
                    <strong className="text-ink-900">Observable Behaviours</strong>
                    <ul className="mt-1 space-y-1">{t.behaviours.map((b) => <li key={b}>• {b}</li>)}</ul>
                  </div>
                  <div>
                    <strong className="text-primary-700">Plan ({t.planType})</strong>
                    <ul className="mt-1 space-y-1">{t.actions.map((a) => <li key={a}>• {a}</li>)}</ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="card">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary-600">
                Pillar 2 · Job Readiness Scale (18 Traits)
              </span>
              <h1 className="mt-1 font-display text-2xl font-bold text-ink-900 sm:text-3xl">
                How Ready Is the Candidate?
              </h1>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-ink-900">Step {step} of {totalSteps}</div>
              <div className="text-xs text-ink-500">{answeredCount} / {questions.length} ({progressPct}%)</div>
            </div>
          </div>

          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-ink-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 transition-all"
              style={{ width: `${Math.max(4, progressPct)}%` }}
            />
          </div>

          {step === 1 && (
            <div className="mt-6 grid gap-3 border-t border-ink-100 pt-5 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-ink-600">Candidate Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-ink-200 px-3 py-2 text-xs text-ink-900"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-ink-600">Institution / Organization</label>
                <input
                  type="text"
                  placeholder="University or current organization"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-ink-200 px-3 py-2 text-xs text-ink-900"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-ink-600">Target Function / Role</label>
                <input
                  type="text"
                  placeholder="e.g. Product, Finance, Engineering"
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-ink-200 px-3 py-2 text-xs text-ink-900"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-ink-600">Education & Country</label>
                <div className="mt-1 flex gap-2">
                  <input
                    type="text"
                    placeholder="Degree / Diploma"
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    className="w-1/2 rounded-lg border border-ink-200 px-3 py-2 text-xs text-ink-900"
                  />
                  <input
                    type="text"
                    placeholder="Country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-1/2 rounded-lg border border-ink-200 px-3 py-2 text-xs text-ink-900"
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
              <div key={q.id} className="card">
                <p className="text-base font-semibold text-ink-900">
                  <span className="mr-2 text-xs text-ink-400">#{q.id}</span>
                  {q.text}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-primary-600">Agree</span>
                  <div className="flex gap-2">
                    {scaleOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        title={opt.label}
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt.value }))}
                        className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-bold transition ${
                          selected === opt.value
                            ? 'border-primary-600 bg-primary-600 text-white'
                            : 'border-ink-200 text-ink-600 hover:border-primary-400'
                        }`}
                      >
                        {selected === opt.value ? <Check className="h-4 w-4" /> : opt.value > 0 ? `+${opt.value}` : opt.value}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-secondary-600">Disagree</span>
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
            className="btn-secondary !py-2.5 !text-sm disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" /> Previous
          </button>

          <div className="flex items-center gap-2">
            <button type="button" onClick={fillDemo} className="btn-ghost !text-xs">
              <Wand2 className="h-3.5 w-3.5" /> Quick Demo Fill
            </button>
            {step < totalSteps ? (
              <button
                type="button"
                disabled={!stepComplete}
                onClick={() => { setStep((s) => s + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="btn-primary !py-2.5 !text-sm disabled:opacity-40"
              >
                Next <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={answeredCount < questions.length || submitting}
                onClick={handleSubmit}
                className="btn-primary !py-2.5 !text-sm disabled:opacity-40"
              >
                {submitting ? 'Scoring 18 Traits...' : 'Generate JRS Report'} <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
