import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, FileDown, Wand2 } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { psychometricApi } from '@/lib/psychometricApi';
import { downloadKnowYourselfPdf } from '@/lib/pdfReports';
import type { AssessmentResponse, Question, ScaleOption } from '@/lib/psychometricTypes';

export default function KnowYourselfPage({ shareCode }: { shareCode?: string }) {
  const { navigate } = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [scaleOptions, setScaleOptions] = useState<ScaleOption[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [step, setStep] = useState(1);
  const [result, setResult] = useState<AssessmentResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (shareCode) {
      setLoading(true);
      psychometricApi
        .getKnowYourselfResult(shareCode)
        .then((res) => {
          setResult(res);
          setLoading(false);
        })
        .catch(() => setLoading(false));
      return;
    }
    setResult(null);
    psychometricApi
      .getKnowYourselfQuestions()
      .then((res) => {
        setQuestions(res.questions);
        setScaleOptions(res.scaleOptions);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [shareCode]);

  const totalSteps = 10;
  const stepQuestions = useMemo(() => questions.filter((q) => q.step === step), [questions, step]);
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
      const res = await psychometricApi.submitKnowYourself(answers);
      setResult(res);
      navigate({ name: 'know-yourself', shareCode: res.shareCode });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="pt-32 pb-24 text-center text-ink-500">Loading Know Yourself Assessment...</div>;
  }

  if (result) {
    const { evaluation, profile } = result;
    const dimList = Object.values(evaluation.dimensions);

    return (
      <div className="pt-24 pb-20">
        <div className="container-x space-y-8 px-5 sm:px-8">
          {/* Header Card */}
          <div className="card flex flex-wrap items-center justify-between gap-6">
            <div>
              <span className="inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
                Pillar 1 · Know Yourself · {evaluation.role} · {evaluation.strategy}
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold text-ink-900 sm:text-4xl">
                {profile.name} <span className="text-primary-600">({evaluation.fullCode})</span>
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-ink-600">{profile.tagline}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => downloadKnowYourselfPdf(result)}
                className="btn-primary !py-2.5 !text-sm"
              >
                <FileDown className="h-4 w-4" />
                Download 6-Page PDF Dossier
              </button>
              <button
                type="button"
                onClick={() => navigate({ name: 'know-yourself' })}
                className="btn-secondary !py-2.5 !text-sm"
              >
                Retake Test
              </button>
            </div>
          </div>

          {/* 5 Continuous Dimensions */}
          <div className="grid gap-4 md:grid-cols-2">
            {dimList.map((dim) => {
              const isLeft = dim.dominantCode === dim.leftCode;
              return (
                <div key={dim.dimension} className="card">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-primary-600">{dim.title}</span>
                      <h3 className="text-base font-bold text-ink-900">
                        {dim.dominantPercent}% {dim.dominantLabel}
                      </h3>
                    </div>
                    <span className="rounded bg-ink-100 px-2 py-0.5 font-mono text-xs text-ink-600">
                      ±{dim.confidenceMargin}% CI · {dim.consistencyScore}%
                    </span>
                  </div>
                  <div className="mt-3 flex justify-between text-xs text-ink-500">
                    <span>{dim.leftLabel} ({dim.leftPercent}%)</span>
                    <span>{dim.rightLabel} ({dim.rightPercent}%)</span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-ink-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary-500 to-secondary-500"
                      style={{
                        width: `${dim.dominantPercent}%`,
                        marginLeft: isLeft ? '0%' : `${100 - dim.dominantPercent}%`,
                      }}
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {dim.facets?.map((f) => (
                      <span key={f.name} className="rounded border border-ink-100 bg-ink-50 px-2 py-0.5 text-[11px] text-ink-700">
                        {f.name}: <strong>{f.label}</strong>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Big Five OCEAN + 12 Behavioral Drivers */}
          {evaluation.bigFive && (
            <div className="card">
              <h2 className="font-display text-xl font-bold text-ink-900">Five-Factor (OCEAN) Projection</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-5">
                {[
                  ['Openness', evaluation.bigFive.openness],
                  ['Conscientiousness', evaluation.bigFive.conscientiousness],
                  ['Extraversion', evaluation.bigFive.extraversion],
                  ['Agreeableness', evaluation.bigFive.agreeableness],
                  ['Emotional Stability', evaluation.bigFive.emotionalStability],
                ].map(([label, val]) => (
                  <div key={label as string} className="rounded-xl border border-ink-100 bg-ink-50 p-4 text-center">
                    <div className="font-display text-2xl font-bold text-primary-600">{val}%</div>
                    <div className="mt-1 text-xs font-medium text-ink-600">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 12 Influential Drivers */}
          <div className="card">
            <h2 className="font-display text-xl font-bold text-ink-900">12 Influential Behavioral Drivers</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {evaluation.influentialTraits.map((tr) => (
                <div key={tr.key} className="rounded-xl border border-ink-100 bg-ink-50 p-4">
                  <div className="flex justify-between text-sm font-bold text-ink-900">
                    <span>{tr.name}</span>
                    <span className="text-primary-600">{tr.score}%</span>
                  </div>
                  <p className="mt-1 text-xs text-ink-500">{tr.description}</p>
                  <div className="mt-2.5 h-1.5 w-full rounded-full bg-ink-200">
                    <div className="h-full rounded-full bg-primary-600" style={{ width: `${tr.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Career, Growth & Relationships Summary */}
          <div className="grid gap-6 md:grid-cols-3">
            <div className="card">
              <h3 className="font-display text-lg font-bold text-ink-900">Top Career Paths</h3>
              <ul className="mt-3 space-y-1.5 text-xs text-ink-700">
                {profile.careers.slice(0, 6).map((c) => <li key={c}>• {c}</li>)}
              </ul>
            </div>
            <div className="card">
              <h3 className="font-display text-lg font-bold text-ink-900">What Energizes You</h3>
              <ul className="mt-3 space-y-1.5 text-xs text-ink-700">
                {profile.energizers.map((e) => <li key={e}>• {e}</li>)}
              </ul>
            </div>
            <div className="card">
              <h3 className="font-display text-lg font-bold text-ink-900">Relationship Superpowers</h3>
              <ul className="mt-3 space-y-1.5 text-xs text-ink-700">
                {profile.relationshipSuperpowers.map((r) => <li key={r}>• {r}</li>)}
              </ul>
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
                Pillar 1 · Know Yourself
              </span>
              <h1 className="mt-1 font-display text-2xl font-bold text-ink-900 sm:text-3xl">
                Personality & Cognitive Architecture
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
            <button
              type="button"
              onClick={fillDemo}
              className="btn-ghost !text-xs"
            >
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
                {submitting ? 'Evaluating...' : 'View Know Yourself Dossier'} <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
