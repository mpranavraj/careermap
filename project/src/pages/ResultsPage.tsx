import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Download,
  Calendar,
  AlertTriangle,
  Lightbulb,
  TrendingUp,
  CheckCircle2,
  Loader2,
  Share2,
  Compass,
} from 'lucide-react';
import { useRouter } from '@/lib/router';
import { supabase } from '@/lib/supabase';
import type { AssessmentResult } from '@/lib/types';
import { ScoreRing, ScoreBar, RadarChart, DimensionChart } from '@/components/Charts';
import {
  careerDimensionLabels,
  wellbeingDimensionLabels,
  freeDimensionLabels,
} from '@/data/labels';

const levelStyles = {
  urgent: { bg: 'bg-error-50', text: 'text-error-700', ring: 'ring-error-200', label: 'Urgent' },
  moderate: { bg: 'bg-warning-50', text: 'text-warning-700', ring: 'ring-warning-200', label: 'Moderate' },
  mild: { bg: 'bg-primary-50', text: 'text-primary-700', ring: 'ring-primary-200', label: 'Mild' },
};

export default function ResultsPage({ resultId }: { resultId: string }) {
  const { navigate } = useRouter();
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      const { data, error: err } = await supabase
        .from('assessment_results')
        .select('*')
        .eq('id', resultId)
        .maybeSingle();
      if (!active) return;
      if (err || !data) {
        setError('We could not find this report. It may have expired.');
      } else {
        setResult(data as AssessmentResult);
      }
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [resultId]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-mesh pt-16">
        <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-mesh pt-16">
        <p className="text-lg font-semibold text-ink-700">{error ?? 'Report not found.'}</p>
        <button onClick={() => navigate({ name: 'home' })} className="btn-primary">
          Back to Home
        </button>
      </div>
    );
  }

  const labels =
    result.assessment_type === 'career'
      ? careerDimensionLabels
      : result.assessment_type === 'wellbeing'
        ? wellbeingDimensionLabels
        : freeDimensionLabels;

  const dimArray = Object.entries(result.dimension_scores).map(([dim, score]) => ({
    dimension: dim,
    label: labels[dim] ?? dim,
    score,
    maxScore: 100,
  }));

  const titleMap = {
    career: '5D Career Assessment Report',
    wellbeing: '10D Wellbeing Diagnostic Report',
    free_sample: 'Procrastination Level Report',
  };
  const accentColor =
    result.assessment_type === 'wellbeing'
      ? '#0d9488'
      : result.assessment_type === 'free_sample'
        ? '#f97316'
        : '#176ff5';

  const showRadar = dimArray.length >= 4;

  return (
    <div className="min-h-screen bg-mesh pt-16">
      <div className="container-x px-5 py-12 sm:px-8">
        <button
          onClick={() => navigate({ name: 'home' })}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 transition-colors hover:text-ink-900"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </button>

        {/* Report header */}
        <div className="mb-8 overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-ink-100">
          <div
            className="px-8 py-10 text-white"
            style={{
              background:
                result.assessment_type === 'wellbeing'
                  ? 'linear-gradient(135deg, #0d9488, #115e59)'
                  : result.assessment_type === 'free_sample'
                    ? 'linear-gradient(135deg, #f97316, #9a3412)'
                    : 'linear-gradient(135deg, #176ff5, #1259e1)',
            }}
          >
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                  <Compass className="h-3.5 w-3.5" /> Personalized Report
                </div>
                <h1 className="font-display text-3xl font-bold">{titleMap[result.assessment_type]}</h1>
                {result.respondent_name && (
                  <p className="mt-2 text-white/80">Prepared for {result.respondent_name}</p>
                )}
              </div>
              <ScoreRing score={result.overall_score} size={130} label="Overall" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-ink-100 px-8 py-4">
            <button
              onClick={() => window.print()}
              className="btn-ghost"
            >
              <Download className="h-4 w-4" /> Save as PDF
            </button>
            <button
              onClick={() => navigate({ name: 'book-session' })}
              className="btn-ghost"
            >
              <Calendar className="h-4 w-4" /> Book Expert Debrief
            </button>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: 'My Career Compass Report', url: window.location.href });
                }
              }}
              className="btn-ghost"
            >
              <Share2 className="h-4 w-4" /> Share
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left: charts */}
          <div className="space-y-8 lg:col-span-2">
            {/* Dimension scores */}
            <div className="card">
              <h2 className="font-display text-xl font-semibold text-ink-900">Dimension Breakdown</h2>
              <p className="mt-1 text-sm text-ink-500">Your scores across each measured dimension.</p>
              <div className="mt-6 space-y-4">
                {dimArray.map((d) => (
                  <ScoreBar key={d.dimension} label={d.label} score={d.score} color={accentColor} />
                ))}
              </div>
            </div>

            {/* Chart visualization */}
            {showRadar ? (
              <div className="card">
                <h2 className="font-display text-xl font-semibold text-ink-900">Profile Radar</h2>
                <p className="mt-1 text-sm text-ink-500">A visual map of your multi-dimensional profile.</p>
                <div className="mt-6">
                  <RadarChart dimensions={dimArray} />
                </div>
              </div>
            ) : (
              <div className="card">
                <h2 className="font-display text-xl font-semibold text-ink-900">Score Visualization</h2>
                <div className="mt-6">
                  <DimensionChart dimensions={dimArray} />
                </div>
              </div>
            )}

            {/* Career fits */}
            {result.career_fits && result.career_fits.length > 0 && (
              <div className="card">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary-600" />
                  <h2 className="font-display text-xl font-semibold text-ink-900">Best-Fit Career Pathways</h2>
                </div>
                <p className="mt-1 text-sm text-ink-500">Based on your assessment profile, ranked by fitment percentile.</p>
                <div className="mt-6 space-y-4">
                  {result.career_fits.map((fit, i) => (
                    <div
                      key={fit.pathway}
                      className="flex items-center gap-4 rounded-2xl border border-ink-100 p-4 transition-colors hover:border-primary-200 hover:bg-primary-50/30"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 font-display text-lg font-bold text-white">
                        {i + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-semibold text-ink-900">{fit.label}</h3>
                          <span className="badge bg-primary-50 text-primary-700">{fit.percentile}% fit</span>
                        </div>
                        <p className="mt-1 text-sm text-ink-600">{fit.description}</p>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 transition-all duration-700"
                            style={{ width: `${fit.percentile}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => navigate({ name: 'book-session' })}
                  className="mt-6 w-full btn-secondary"
                >
                  <Calendar className="h-4 w-4" /> Book an expert debrief to explore these pathways
                </button>
              </div>
            )}

            {/* Risk flags */}
            {result.risk_flags && result.risk_flags.length > 0 && (
              <div className="card">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning-600" />
                  <h2 className="font-display text-xl font-semibold text-ink-900">Wellbeing Flags</h2>
                </div>
                <p className="mt-1 text-sm text-ink-500">Dimensions that may benefit from attention or support.</p>
                <div className="mt-6 space-y-3">
                  {result.risk_flags.map((flag) => {
                    const style = levelStyles[flag.level];
                    return (
                      <div key={flag.dimension} className={`rounded-xl ${style.bg} p-4 ring-1 ${style.ring}`}>
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-ink-900">{flag.label}</h3>
                          <span className={`badge ${style.bg} ${style.text} ring-1 ${style.ring}`}>{style.label}</span>
                        </div>
                        <p className="mt-1.5 text-sm text-ink-600">{flag.note}</p>
                      </div>
                    );
                  })}
                  <div className="mt-4 rounded-xl bg-primary-50 p-4">
                    <p className="text-sm text-primary-800">
                      Early support makes a difference. Consider connecting with one of our certified counselors.
                    </p>
                    <button onClick={() => navigate({ name: 'counselors' })} className="mt-3 btn-primary !py-2 text-sm">
                      Browse Counselors
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right: recommendations + meta */}
          <div className="space-y-8">
            <div className="card bg-gradient-to-br from-primary-50 to-secondary-50 ring-primary-100">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-accent-600" />
                <h2 className="font-display text-xl font-semibold text-ink-900">Recommendations</h2>
              </div>
              <ul className="mt-4 space-y-3">
                {result.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary-600" />
                    {rec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h2 className="font-display text-lg font-semibold text-ink-900">Report Details</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-500">Assessment</dt>
                  <dd className="font-medium text-ink-900">{titleMap[result.assessment_type]}</dd>
                </div>
                {result.respondent_name && (
                  <div className="flex justify-between">
                    <dt className="text-ink-500">Name</dt>
                    <dd className="font-medium text-ink-900">{result.respondent_name}</dd>
                  </div>
                )}
                {result.respondent_age !== null && (
                  <div className="flex justify-between">
                    <dt className="text-ink-500">Age</dt>
                    <dd className="font-medium text-ink-900">{result.respondent_age}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-ink-500">Overall Score</dt>
                  <dd className="font-medium text-ink-900">{result.overall_score}/100</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-500">Generated</dt>
                  <dd className="font-medium text-ink-900">
                    {new Date(result.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="card text-center">
              <Compass className="mx-auto h-8 w-8 text-primary-600" />
              <h3 className="mt-3 font-display text-lg font-semibold text-ink-900">Ready for the next step?</h3>
              <p className="mt-1 text-sm text-ink-600">Book an expert debriefing session to build your action plan.</p>
              <button onClick={() => navigate({ name: 'book-session' })} className="mt-4 w-full btn-primary">
                <Calendar className="h-4 w-4" /> Book a Session
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
