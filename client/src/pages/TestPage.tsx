import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Wand2 } from 'lucide-react';
import { api } from '../lib/api';
import type { Question, ScaleOption } from '../types';

interface TestPageProps {
  onComplete: (shareCode: string) => void;
}

export function TestPage({ onComplete }: TestPageProps) {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [scaleOptions, setScaleOptions] = useState<ScaleOption[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState('Other');
  const [reportTier, setReportTier] = useState<'free' | 'full'>('free');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getQuestions()
      .then((data) => {
        setQuestions(data.questions);
        setScaleOptions(data.scaleOptions);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const totalSteps = 10;
  const stepQuestions = useMemo(() => questions.filter((q) => q.step === step), [questions, step]);
  const answeredCount = Object.keys(answers).length;
  const progressPct = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0;
  const stepComplete = stepQuestions.every((q) => answers[q.id] !== undefined);

  const handleSelect = (qId: number, val: number) => {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  };

  const handleNext = () => {
    if (!stepComplete) {
      setError('Please answer all 6 statements on this page before continuing.');
      return;
    }
    setError(null);
    setStep((s) => Math.min(totalSteps, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrev = () => {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (answeredCount < questions.length) {
      setError('Please complete all 60 questions before viewing results.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await api.submitAssessment({
        answers,
        email: email.trim() || undefined,
        gender,
        reportTier,
      });
      onComplete(res.shareCode);
      navigate(`/results/${res.shareCode}`);
    } catch (err: any) {
      setError(err.message || 'Failed to submit assessment.');
      setSubmitting(false);
    }
  };

  const fillDemo = () => {
    const next: Record<number, number> = {};
    const vals = [-3, -2, -1, 0, 1, 2, 3];
    questions.forEach((q) => {
      next[q.id] = vals[Math.floor(Math.random() * vals.length)];
    });
    setAnswers(next);
    setStep(10);
    setError(null);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center text-stone-500">
        Loading 60-question NERIS Type Explorer® assessment...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700">NERIS Type Explorer®</p>
            <h1 className="mt-1 text-2xl font-bold text-stone-900 sm:text-3xl">Free Personality Test</h1>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-stone-900">
              Step {step} of {totalSteps}
            </div>
            <div className="font-mono text-xs text-stone-500">
              {answeredCount} / {questions.length} ({progressPct}%)
            </div>
          </div>
        </div>

        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-stone-100">
          <div
            className="h-full rounded-full bg-teal-700 transition-all duration-300"
            style={{ width: `${Math.max(4, progressPct)}%` }}
          />
        </div>

        <div className="mt-5 grid gap-2.5 text-xs text-stone-600 sm:grid-cols-3">
          <div className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2">
            <strong className="text-stone-900">1. Answer honestly</strong> — even if you don’t like the answer.
          </div>
          <div className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2">
            <strong className="text-stone-900">2. Avoid neutrals</strong> — lean Agree or Disagree when possible.
          </div>
          <div className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2">
            <strong className="text-stone-900">3. Instant profile</strong> — 5 axes + 15 sub-facets.
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {stepQuestions.map((q) => {
          const selected = answers[q.id];
          return (
            <div
              key={q.id}
              className={`rounded-xl border bg-white p-6 transition ${
                selected !== undefined ? 'border-teal-600/40' : 'border-stone-200'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-base font-semibold leading-snug text-stone-900">
                  <span className="mr-2 font-mono text-xs text-stone-400">#{q.id}</span>
                  {q.text}
                </p>
                {selected !== undefined && (
                  <span className="shrink-0 rounded-full bg-teal-50 p-1 text-teal-700">
                    <Check className="h-4 w-4" />
                  </span>
                )}
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2 sm:gap-4">
                  <span className="hidden text-xs font-bold uppercase tracking-wider text-teal-700 sm:inline">
                    Agree
                  </span>

                  <div className="flex flex-1 items-center justify-between gap-1.5 sm:justify-center sm:gap-4">
                    {scaleOptions.map((opt) => {
                      const isSelected = selected === opt.value;
                      const sizeClass =
                        Math.abs(opt.value) === 3
                          ? 'h-11 w-11'
                          : Math.abs(opt.value) === 2
                            ? 'h-9 w-9'
                            : Math.abs(opt.value) === 1
                              ? 'h-8 w-8'
                              : 'h-7 w-7';

                      const colorClass =
                        opt.value > 0
                          ? isSelected
                            ? 'border-teal-700 bg-teal-700 text-white'
                            : 'border-teal-600/50 hover:border-teal-700 hover:bg-teal-50'
                          : opt.value < 0
                            ? isSelected
                              ? 'border-purple-700 bg-purple-700 text-white'
                              : 'border-purple-600/50 hover:border-purple-700 hover:bg-purple-50'
                            : isSelected
                              ? 'border-stone-600 bg-stone-600 text-white'
                              : 'border-stone-300 hover:border-stone-500 hover:bg-stone-100';

                      return (
                        <button
                          key={opt.value}
                          type="button"
                          aria-label={opt.label}
                          title={opt.label}
                          onClick={() => handleSelect(q.id, opt.value)}
                          className={`flex items-center justify-center rounded-full border-2 transition-all ${sizeClass} ${colorClass}`}
                        >
                          {isSelected && <Check className="h-4 w-4 stroke-[3]" />}
                        </button>
                      );
                    })}
                  </div>

                  <span className="hidden text-xs font-bold uppercase tracking-wider text-purple-700 sm:inline">
                    Disagree
                  </span>
                </div>

                <div className="flex justify-between text-[11px] font-medium text-stone-500 sm:hidden">
                  <span className="text-teal-700">Agree</span>
                  <span>Neutral</span>
                  <span className="text-purple-700">Disagree</span>
                </div>

                {selected !== undefined && (
                  <div className="text-center text-xs font-medium text-stone-500">
                    Selected: <span className="text-stone-900">{scaleOptions.find((o) => o.value === selected)?.label}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {step === totalSteps && (
        <div className="mt-6 rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-stone-900">Final Step — Personalize Your Report</h2>
          <p className="mt-1 text-xs text-stone-500">Optional preferences before calculating your 5-axis profile.</p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600">
                Your Email (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-2 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 placeholder-stone-400 focus:border-teal-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600">
                Avatar Style (Optional)
              </label>
              <div className="mt-2 flex gap-2">
                {(['Male', 'Female', 'Other'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`flex-1 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                      gender === g
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-stone-50 text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setReportTier('free')}
              className={`rounded-xl border p-4 text-left transition ${
                reportTier === 'free' ? 'border-teal-700 bg-teal-50/60' : 'border-stone-200 bg-stone-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-stone-900">Type Report</span>
                <span className="rounded bg-teal-100 px-2 py-0.5 text-xs font-bold text-teal-800">Free</span>
              </div>
              <p className="mt-1 text-xs text-stone-600">
                5 core trait percentages, Role & Strategy, and Career/Growth/Relationship summaries.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setReportTier('full')}
              className={`rounded-xl border p-4 text-left transition ${
                reportTier === 'full' ? 'border-stone-900 bg-stone-100' : 'border-stone-200 bg-stone-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-stone-900">Full Report</span>
                <span className="rounded bg-stone-900 px-2 py-0.5 text-xs font-bold text-white">Unlocked</span>
              </div>
              <p className="mt-1 text-xs text-stone-600">
                Includes all 12 Influential Trait scores, 10 tailored careers, energizers, drainers & pitfalls.
              </p>
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-5 rounded-lg border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
          {error}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={handlePrev}
          disabled={step === 1}
          className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous step
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fillDemo}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-500 hover:text-stone-900"
          >
            <Wand2 className="h-3.5 w-3.5" />
            Quick Demo Fill
          </button>

          {step < totalSteps ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-stone-800"
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-7 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60"
            >
              {submitting ? 'Evaluating...' : 'See Results'}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
