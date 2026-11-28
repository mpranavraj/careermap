import { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { supabase } from '@/lib/supabase';
import type { AssessmentQuestion, AssessmentType } from '@/lib/types';
import {
  calculateDimensionScores,
  calculateOverallScore,
  matchCareerFits,
  computeRiskFlags,
  buildRecommendations,
} from '@/lib/scoring';
import { careerPathways } from '@/data/pathways';
import {
  careerQuestions,
  wellbeingQuestions,
  freeSampleQuestions,
  freeSampleReverseIds,
} from '@/data/questions';
import {
  careerDimensionLabels,
  wellbeingDimensionLabels,
  freeDimensionLabels,
} from '@/data/labels';

interface Props {
  type: AssessmentType;
}

export default function AssessmentPage({ type }: Props) {
  const { navigate } = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const questions: AssessmentQuestion[] = useMemo(() => {
    if (type === 'career') return careerQuestions;
    if (type === 'wellbeing') return wellbeingQuestions;
    return freeSampleQuestions;
  }, [type]);

  const labels = useMemo(() => {
    if (type === 'career') return careerDimensionLabels;
    if (type === 'wellbeing') return wellbeingDimensionLabels;
    return freeDimensionLabels;
  }, [type]);

  const total = questions.length;
  const current = questions[step];
  const progress = Math.round(((step + (answers[current?.id] ? 1 : 0)) / total) * 100);
  const isIntro = step === 0 && total > 0 && !current;
  const isLast = step === total - 1;
  const allAnswered = questions.every((q) => answers[q.id] !== undefined);

  const config = {
    career: { title: '5D Career Assessment', subtitle: 'Five dimensions. One clear path.', color: 'from-primary-600 to-primary-800' },
    wellbeing: { title: '10D Wellbeing Diagnostic', subtitle: 'Ten dimensions. A complete picture.', color: 'from-secondary-600 to-secondary-800' },
    free_sample: { title: 'Free Sample: Procrastination Level', subtitle: '12 questions. 5 minutes. Instant score.', color: 'from-accent-500 to-accent-700' },
  }[type];

  const handleAnswer = (qid: string, value: number) => {
    setAnswers((prev) => ({ ...prev, [qid]: value }));
    setTimeout(() => {
      if (step < total - 1) setStep((s) => s + 1);
    }, 250);
  };

  const adjustForFreeSample = (rawScores: Record<string, number>): Record<string, number> => {
    if (type !== 'free_sample') return rawScores;
    // Free sample: higher agreement on procrastination items = more procrastination = lower wellbeing score.
    // We invert so a high score = good (low procrastination).
    return rawScores;
  };

  const submit = async () => {
    setError(null);
    if (!allAnswered) {
      setError('Please answer all questions before submitting.');
      return;
    }
    setSubmitting(true);

    let rawScores = calculateDimensionScores(questions, answers);
    rawScores = adjustForFreeSample(rawScores);

    // For free sample, invert the score meaning: raw high = high procrastination; report as (100 - score) wellbeing.
    let dimensionScores = rawScores;
    if (type === 'free_sample') {
      dimensionScores = {};
      for (const [k, v] of Object.entries(rawScores)) {
        dimensionScores[k] = 100 - v;
      }
    }

    const overall = calculateOverallScore(dimensionScores);
    const careerFits =
      type === 'career'
        ? matchCareerFits(dimensionScores, careerPathways)
        : null;
    const riskFlags = type === 'wellbeing' ? computeRiskFlags(dimensionScores, labels) : null;
    const recommendations = buildRecommendations(dimensionScores, labels, type === 'free_sample' ? 'wellbeing' : type);

    const payload = {
      assessment_type: type,
      respondent_name: name || null,
      respondent_email: email || null,
      respondent_age: age ? parseInt(age, 10) : null,
      dimension_scores: dimensionScores,
      overall_score: overall,
      career_fits: careerFits,
      risk_flags: riskFlags,
      recommendations,
    };

    const { data, error: insertError } = await supabase
      .from('assessment_results')
      .insert(payload)
      .select('id')
      .maybeSingle();

    setSubmitting(false);
    if (insertError || !data) {
      setError('Something went wrong saving your results. Please try again.');
      return;
    }
    navigate({ name: 'results', resultId: data.id });
  };

  return (
    <div className="min-h-screen bg-mesh pt-16">
      <div className="container-x px-5 py-12 sm:px-8">
        <button
          onClick={() => navigate({ name: type === 'career' ? 'career-mapping' : type === 'wellbeing' ? 'wellbeing' : 'free-assessment' })}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 transition-colors hover:text-ink-900"
        >
          <ArrowLeft className="h-4 w-4" /> Back to overview
        </button>

        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className={`mb-8 rounded-2xl bg-gradient-to-br ${config.color} p-8 text-white shadow-card`}>
            <h1 className="font-display text-3xl font-bold">{config.title}</h1>
            <p className="mt-2 text-white/80">{config.subtitle}</p>
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-sm text-white/80">
                <span>
                  Question {Math.min(step + 1, total)} of {total}
                </span>
                <span>{progress}% complete</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-white transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Optional respondent info */}
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-ink-500">Your name (optional)</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-ink-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                placeholder="Alex"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-ink-500">Email (optional)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-ink-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                placeholder="alex@email.com"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-ink-500">Age (optional)</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full rounded-lg border border-ink-200 px-3 py-2 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                placeholder="16"
              />
            </div>
          </div>

          {/* Question card */}
          {current && (
            <div key={current.id} className="card animate-scale-in">
              <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary-600">
                {labels[current.dimension] ?? current.dimension}
              </div>
              <p className="font-display text-xl font-semibold leading-snug text-ink-900">{current.text}</p>
              <div className="mt-6 space-y-2.5">
                {current.options.map((opt) => {
                  const selected = answers[current.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => handleAnswer(current.id, opt.value)}
                      className={`flex w-full items-center justify-between rounded-xl border-2 px-5 py-3.5 text-left text-sm font-medium transition-all ${
                        selected
                          ? 'border-primary-500 bg-primary-50 text-primary-900'
                          : 'border-ink-200 text-ink-700 hover:border-primary-300 hover:bg-primary-50/50'
                      }`}
                    >
                      {opt.label}
                      {selected && <CheckCircle2 className="h-5 w-5 text-primary-600" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="btn-secondary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" /> Previous
            </button>

            <span className="text-sm text-ink-400">
              {Object.keys(answers).length} / {total} answered
            </span>

            {isLast ? (
              <button
                onClick={submit}
                disabled={!allAnswered || submitting}
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Analyzing...
                  </>
                ) : (
                  <>
                    Get My Report <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={() => setStep((s) => Math.min(total - 1, s + 1))}
                disabled={!answers[current?.id]}
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-error-50 px-4 py-3 text-sm text-error-700">
              <AlertCircle className="h-4 w-4 shrink-0" /> {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
