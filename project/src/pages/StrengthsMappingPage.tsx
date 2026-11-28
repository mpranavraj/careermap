import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Award, Check, FileDown, Wand2 } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { psychometricApi } from '@/lib/psychometricApi';
import { downloadCareerMappingPdf } from '@/lib/pdfReports';
import type { CareerMappingResult, ScaleOption } from '@/lib/psychometricTypes';

export default function StrengthsMappingPage({ shareCode }: { shareCode?: string }) {
  const { navigate } = useRouter();
  const [questions, setQuestions] = useState<{ id: number; driverKey: string; text: string }[]>([]);
  const [scaleOptions, setScaleOptions] = useState<ScaleOption[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [step, setStep] = useState(1);
  const [candidateName, setCandidateName] = useState('');
  const [result, setResult] = useState<CareerMappingResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (shareCode) {
      setLoading(true);
      psychometricApi
        .getCareerMappingResult(shareCode)
        .then((res) => {
          setResult(res.result);
          setLoading(false);
        })
        .catch(() => setLoading(false));
      return;
    }
    setResult(null);
    psychometricApi
      .getCareerMappingQuestions()
      .then((res) => {
        setQuestions(res.questions);
        setScaleOptions(res.scaleOptions);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [shareCode]);

  const totalSteps = 10;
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
      const res = await psychometricApi.submitCareerMapping(answers, candidateName);
      setResult(res.result);
      navigate({ name: 'strengths-mapping', shareCode: res.shareCode });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="pt-32 pb-24 text-center text-ink-500">Loading Strengths DNA & Career Mapping...</div>;
  }

  if (result) {
    const quadColor: Record<string, string> = {
      Cognition: 'bg-sky-600',
      Connection: 'bg-emerald-600',
      Influence: 'bg-amber-500',
      Execution: 'bg-purple-600',
    };

    return (
      <div className="pt-24 pb-20">
        <div className="container-x space-y-8 px-5 sm:px-8">
          <div className="card flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
                Pillar 3 · Strengths DNA & Role Mapping Index
              </span>
              <h1 className="mt-2 font-display text-3xl font-bold text-ink-900">
                {result.candidateName} — Career & Role Map
              </h1>
              <p className="text-xs text-ink-500">
                Dossier ID: {result.certificateId} · {result.assessedAt} · {result.archetypeStyle} · Consistency {result.consistencyScore}%
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => downloadCareerMappingPdf(result)} className="btn-primary !py-2.5 !text-sm">
                <FileDown className="h-4 w-4" />
                Download 6-Page PDF Dossier
              </button>
              <button type="button" onClick={() => navigate({ name: 'strengths-mapping' })} className="btn-secondary !py-2.5 !text-sm">
                Retake Test
              </button>
            </div>
          </div>

          {/* Strengths Certificate */}
          <div className="overflow-hidden rounded-2xl border-2 border-ink-900 bg-white shadow-soft">
            <div className="flex flex-wrap items-start justify-between gap-6 border-b border-ink-100 p-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-ink-900">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-amber-400 text-[11px] font-black">5</span>
                  <span>CAREERCOMPASS · STRENGTHS DNA</span>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold text-ink-900 sm:text-4xl">{result.candidateName}</h2>
                <p className="mt-2 max-w-md text-sm text-ink-500">
                  has completed the 60-item Strengths DNA & Role Mapping Inventory and holds the following Top 5 Signature Talent Drivers:
                </p>
              </div>
              <div className="rounded-b-xl bg-amber-400 px-6 py-5 text-center text-ink-900">
                <Award className="mx-auto h-6 w-6" />
                <div className="mt-1 text-xs font-extrabold uppercase tracking-widest">Strengths</div>
                <div className="text-xs font-extrabold uppercase tracking-widest">Certificate</div>
                <div className="mt-2 text-[11px] font-medium">{result.assessedAt}</div>
              </div>
            </div>

            <div className="space-y-4 bg-ink-50 p-6 sm:p-8">
              {result.top5Drivers.map((s) => (
                <div key={s.key} className="flex items-start gap-4 rounded-xl border border-ink-100 bg-white p-5">
                  <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${quadColor[s.quadrant] || 'bg-ink-800'}`}>
                    {s.rank}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-ink-900">{s.name}</h3>
                      <span className="rounded border border-ink-200 bg-ink-50 px-2.5 py-0.5 text-xs font-semibold text-ink-700">
                        {s.quadrant} Quadrant · {s.score}%
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-ink-600">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Work Domains + Top 10 Competencies */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="card lg:col-span-5">
              <h2 className="font-display text-lg font-bold text-ink-900">4 Work-Domain DNA</h2>
              <div className="mt-4 space-y-4">
                {Object.entries(result.roleDomainProfile).map(([domain, val]) => (
                  <div key={domain}>
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-ink-900">{domain}</span>
                      <span className="text-primary-600">{val}%</span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full rounded-full bg-ink-100">
                      <div className="h-full rounded-full bg-primary-600" style={{ width: `${val}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card lg:col-span-7">
              <h2 className="font-display text-lg font-bold text-ink-900">Top 10 Role Competencies</h2>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {result.top10Competencies.map((c) => (
                  <div key={c.name} className="rounded-xl border border-ink-100 bg-ink-50 p-3">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-ink-900">#{c.rank} {c.name}</span>
                      <span className="text-primary-600">{c.score}%</span>
                    </div>
                    <div className="text-[10px] font-semibold uppercase text-ink-400">{c.domain}</div>
                    <p className="mt-1 text-[11px] text-ink-600">{c.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Career Tracks */}
          <div className="card">
            <h2 className="font-display text-2xl font-bold text-ink-900">High-Alignment Career & Role Tracks</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {result.recommendedCareers.map((car) => (
                <div key={car.title} className="rounded-xl border border-ink-100 bg-ink-50 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-ink-400">{car.family}</span>
                    <span className="rounded bg-primary-50 px-2 py-0.5 text-xs font-bold text-primary-700">{car.fitScore}% Fit</span>
                  </div>
                  <h3 className="mt-1 text-base font-bold text-ink-900">{car.title}</h3>
                  <p className="mt-1 text-xs font-medium text-primary-700">{car.why}</p>
                  <p className="mt-2 text-xs text-ink-600"><strong>Day-to-day:</strong> {car.dayToDay}</p>
                  <p className="mt-1 text-xs text-ink-600"><strong>Interview pitch:</strong> {car.interviewPitch}</p>
                </div>
              ))}
            </div>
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
                Pillar 3 · Strengths DNA & Role Mapping
              </span>
              <h1 className="mt-1 font-display text-2xl font-bold text-ink-900 sm:text-3xl">
                Career Mapping Assessment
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
            <div className="mt-5 border-t border-ink-100 pt-5">
              <label className="text-xs font-semibold text-ink-600">Full Name on Certificate *</label>
              <input
                type="text"
                required
                placeholder="Enter your full name"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-ink-200 px-3.5 py-2 text-sm text-ink-900"
              />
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
                {submitting ? 'Generating Dossier...' : 'View Strengths & Career Map'} <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
