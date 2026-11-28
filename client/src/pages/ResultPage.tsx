import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Share2,
  GitCompare,
  Lock,
  Unlock,
  Star,
  Trash2,
  Check,
  Briefcase,
  Sparkles,
  Heart,
  ArrowUpRight,
  FileDown,
} from 'lucide-react';
import { api } from '../lib/api';
import { downloadKnowYourselfPdf } from '../lib/pdfReports';
import type { AssessmentResponse } from '../types';
import { ROLE_STYLES } from '../components/RoleTheme';
import { TraitBar } from '../components/TraitBar';
import { RadarChart } from '../components/RadarChart';

interface ResultPageProps {
  onForget: () => void;
}

export function ResultPage({ onForget }: ResultPageProps) {
  const { shareCode } = useParams<{ shareCode: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<AssessmentResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [rating, setRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  useEffect(() => {
    if (!shareCode) return;
    setLoading(true);
    api
      .getResult(shareCode)
      .then((res) => {
        setData(res);
        if (res.feedbackRating) {
          setRating(res.feedbackRating);
          setFeedbackSent(true);
        }
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [shareCode]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleUnlock = async () => {
    if (!shareCode || !data) return;
    await api.unlockResult(shareCode);
    setData({ ...data, reportTier: 'full' });
  };

  const handleFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!shareCode) return;
    await api.submitFeedback(shareCode, rating, feedbackComment);
    setFeedbackSent(true);
  };

  const handleForget = async () => {
    if (!shareCode) return;
    await api.deleteResult(shareCode);
    onForget();
    navigate('/');
  };

  if (loading) {
    return <div className="py-24 text-center text-stone-500">Loading your NERIS personality report...</div>;
  }

  if (error || !data) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h2 className="text-2xl font-bold text-stone-900">Result Not Found</h2>
        <p className="mt-2 text-sm text-stone-500">{error || 'This share link may have been deleted.'}</p>
        <Link to="/test" className="mt-6 inline-block rounded-lg bg-stone-900 px-6 py-3 text-sm font-semibold text-white">
          Take the Personality Test
        </Link>
      </div>
    );
  }

  const { evaluation, profile, reportTier } = data;
  const roleTheme = ROLE_STYLES[evaluation.role];
  const isFull = reportTier === 'full';
  const dimList = Object.values(evaluation.dimensions);

  const radarValues = dimList.map((d) => ({
    label: `${d.title} (${d.dominantCode})`,
    value: d.leftPercent,
  }));

  return (
    <div className="pb-20">
      {/* Sticky Sub-nav */}
      <div className="sticky top-[61px] z-30 border-b border-stone-200 bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
            <a href="#traits" className="rounded-md px-2.5 py-1.5 text-stone-600 hover:bg-stone-200/60 hover:text-stone-950">
              1. Personality Traits
            </a>
            <a href="#career" className="rounded-md px-2.5 py-1.5 text-stone-600 hover:bg-stone-200/60 hover:text-stone-950">
              2. Career Path
            </a>
            <a href="#growth" className="rounded-md px-2.5 py-1.5 text-stone-600 hover:bg-stone-200/60 hover:text-stone-950">
              3. Personal Growth
            </a>
            <a href="#relationships" className="rounded-md px-2.5 py-1.5 text-stone-600 hover:bg-stone-200/60 hover:text-stone-950">
              4. Relationships
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => downloadKnowYourselfPdf(data)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-stone-800"
            >
              <FileDown className="h-3.5 w-3.5" />
              Download PDF
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-teal-700" /> : <Share2 className="h-3.5 w-3.5" />}
              {copied ? 'Link Copied' : 'Share'}
            </button>
            <Link
              to={`/compare?a=${data.shareCode}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            >
              <GitCompare className="h-3.5 w-3.5" />
              Compare
            </Link>
            {!isFull && (
              <button
                type="button"
                onClick={handleUnlock}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800"
              >
                <Unlock className="h-3.5 w-3.5" />
                Unlock Full Report
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <section className={`border-b border-stone-200 bg-gradient-to-b ${roleTheme.glow} py-12`}>
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-md border px-2.5 py-0.5 text-xs font-bold ${roleTheme.badge}`}>
                Role: {evaluation.role}
              </span>
              <span className="rounded-md border border-stone-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-stone-700">
                Strategy: {evaluation.strategy}
              </span>
              <span className="rounded-md border border-stone-200 bg-white px-2.5 py-0.5 font-mono text-xs text-stone-500">
                #{data.shareCode}
              </span>
            </div>

            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-stone-500">
              Your personality type is:
            </p>
            <h1 className="mt-1 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
              {profile.name} <span className={roleTheme.text}>{evaluation.fullCode}</span>
            </h1>
            <p className="mt-2 text-lg font-medium text-stone-700">{profile.tagline}</p>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-stone-600">
              {profile.overview.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={`/types/${evaluation.typeCode}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-stone-800"
              >
                Read Full {evaluation.typeCode} Guide
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/test"
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
              >
                Retake Test
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-6 text-center lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500">5-Axis NERIS Radar</h3>
            <RadarChart values={radarValues} />
            <p className="mt-2 text-xs text-stone-400">
              Dashed ring = 50% midpoint · Outer ring = 100% left-pole
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-4 pt-12 sm:px-6">
        {/* Section 1: Personality Traits */}
        <section id="traits" className="scroll-mt-32">
          <h2 className="text-2xl font-bold text-stone-900">1. Personality Traits</h2>
          <p className="mt-1 text-sm text-stone-500">
            Your continuous percentages across the five NERIS dimensions and 15 sub-facets.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {dimList.map((dim) => (
              <TraitBar key={dim.dimension} dim={dim} />
            ))}
          </div>

          {/* Psychometric Quality & Big Five (OCEAN) Mapping */}
          {evaluation.psychometrics && evaluation.bigFive && (
            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              <div className="rounded-xl border border-stone-200 bg-white p-6 lg:col-span-5">
                <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Psychometric Reliability
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-bold text-stone-900">
                    {evaluation.psychometrics.overallConsistency}%
                  </span>
                  <span className="text-xs text-stone-500">Internal Consistency</span>
                </div>
                <div className="mt-2 inline-block rounded border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs font-semibold text-stone-800">
                  {evaluation.psychometrics.responseStyle}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-stone-600">
                  {evaluation.psychometrics.reliabilityNote}
                </p>
                <div className="mt-3 flex gap-4 text-[11px] text-stone-500">
                  <span>Neutral rate: <strong className="text-stone-900">{evaluation.psychometrics.neutralRate}%</strong></span>
                  <span>Strong conviction: <strong className="text-stone-900">{evaluation.psychometrics.extremeRate}%</strong></span>
                </div>
              </div>

              <div className="rounded-xl border border-stone-200 bg-white p-6 lg:col-span-7">
                <div className="text-xs font-bold uppercase tracking-wider text-stone-700">
                  Big Five (OCEAN) Equivalent Mapping
                </div>
                <p className="mt-1 text-xs text-stone-500">
                  Your NERIS continuous scores projected onto the Five-Factor Model.
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-5">
                  {[
                    { label: 'Openness', val: evaluation.bigFive.openness },
                    { label: 'Conscientious.', val: evaluation.bigFive.conscientiousness },
                    { label: 'Extraversion', val: evaluation.bigFive.extraversion },
                    { label: 'Agreeableness', val: evaluation.bigFive.agreeableness },
                    { label: 'Stability', val: evaluation.bigFive.emotionalStability },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg border border-stone-200 bg-stone-50 p-3 text-center">
                      <div className="font-mono text-xl font-bold text-stone-900">{item.val}%</div>
                      <div className="mt-1 text-[11px] font-medium text-stone-500">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 12 Influential Traits */}
          <div className="mt-8 rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-stone-900">12 Influential Character Traits</h3>
                <p className="mt-1 text-xs text-stone-500">
                  Your personal trait profile compared against the {evaluation.typeCode} baseline average.
                </p>
              </div>
              {!isFull && (
                <button
                  type="button"
                  onClick={handleUnlock}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                >
                  <Unlock className="h-4 w-4" />
                  Unlock All 12 Personal Scores (Free)
                </button>
              )}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {evaluation.influentialTraits.map((tr) => (
                <div key={tr.key} className="rounded-lg border border-stone-200 bg-stone-50/70 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-stone-900">{tr.name}</span>
                    {isFull ? (
                      <span className="rounded bg-teal-50 px-2 py-0.5 font-mono text-xs font-bold text-teal-800">
                        {tr.score}%
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs text-stone-400">
                        <Lock className="h-3 w-3" /> Avg {tr.typeAverage}%
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-stone-500">{tr.description}</p>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
                    <div
                      className={`h-full rounded-full ${isFull ? 'bg-teal-700' : 'bg-stone-400'}`}
                      style={{ width: `${isFull ? tr.score : tr.typeAverage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Career Path */}
        <section id="career" className="scroll-mt-32 rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-5 w-5 text-sky-700" />
            <h2 className="text-2xl font-bold text-stone-900">2. Your Career Path</h2>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700">Your Strengths</h3>
              <ul className="mt-3 space-y-2">
                {profile.strengths.map((s) => (
                  <li key={s.title} className="rounded-lg border border-stone-200 bg-stone-50 p-3 text-xs">
                    <span className="font-bold text-stone-900">{s.title}:</span>{' '}
                    <span className="text-stone-600">{s.description}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-700">Your Weaknesses</h3>
              <ul className="mt-3 space-y-2">
                {profile.weaknesses.map((w) => (
                  <li key={w.title} className="rounded-lg border border-stone-200 bg-stone-50 p-3 text-xs">
                    <span className="font-bold text-stone-900">{w.title}:</span>{' '}
                    <span className="text-stone-600">{w.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-stone-900">10 Career Ideas You Might Love</h3>
                {!isFull && <Lock className="h-4 w-4 text-stone-400" />}
              </div>
              <div className={`mt-3 flex flex-wrap gap-2 ${!isFull ? 'blur-sm select-none' : ''}`}>
                {profile.careers.map((c) => (
                  <span key={c} className="rounded border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-900">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-stone-900">6 Work Styles That Suit You</h3>
                {!isFull && <Lock className="h-4 w-4 text-stone-400" />}
              </div>
              <div className={`mt-3 flex flex-wrap gap-2 ${!isFull ? 'blur-sm select-none' : ''}`}>
                {profile.workStyles.map((ws) => (
                  <span key={ws} className="rounded border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700">
                    {ws}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Personal Growth */}
        <section id="growth" className="scroll-mt-32 rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-emerald-700" />
            <h2 className="text-2xl font-bold text-stone-900">3. Your Personal Growth</h2>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
              <h3 className="text-sm font-bold text-emerald-800">What Energizes You</h3>
              <ul className={`mt-3 space-y-2 text-xs text-stone-700 ${!isFull ? 'blur-sm select-none' : ''}`}>
                {profile.energizers.map((e) => (
                  <li key={e} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" /> {e}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
              <h3 className="text-sm font-bold text-rose-800">What Drains You</h3>
              <ul className={`mt-3 space-y-2 text-xs text-stone-700 ${!isFull ? 'blur-sm select-none' : ''}`}>
                {profile.drainers.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-600" /> {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 4: Relationships */}
        <section id="relationships" className="scroll-mt-32 rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Heart className="h-5 w-5 text-rose-700" />
            <h2 className="text-2xl font-bold text-stone-900">4. Your Relationships</h2>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
              <h3 className="text-sm font-bold text-stone-900">Relationship Superpowers</h3>
              <ul className={`mt-3 space-y-2 text-xs text-stone-700 ${!isFull ? 'blur-sm select-none' : ''}`}>
                {profile.relationshipSuperpowers.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-700" /> {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
              <h3 className="text-sm font-bold text-stone-900">Relationship Pitfalls</h3>
              <ul className={`mt-3 space-y-2 text-xs text-stone-700 ${!isFull ? 'blur-sm select-none' : ''}`}>
                {profile.relationshipPitfalls.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-600" /> {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Feedback & Forget Me */}
        <section className="grid gap-6 md:grid-cols-3">
          <form onSubmit={handleFeedback} className="rounded-xl border border-stone-200 bg-white p-6 md:col-span-2">
            <h3 className="text-base font-bold text-stone-900">How accurate were your results?</h3>
            <div className="mt-3 flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 transition hover:scale-110"
                >
                  <Star
                    className={`h-6 w-6 ${
                      star <= rating ? 'fill-amber-400 text-amber-500' : 'text-stone-300'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-xs text-stone-500">{rating} / 5 stars</span>
            </div>

            <textarea
              rows={2}
              value={feedbackComment}
              onChange={(e) => setFeedbackComment(e.target.value)}
              placeholder="Optional thoughts on your profile accuracy..."
              className="mt-3 w-full rounded-lg border border-stone-300 bg-white p-3 text-xs text-stone-900 placeholder-stone-400 focus:border-teal-700 focus:outline-none"
            />
            <button
              type="submit"
              disabled={feedbackSent}
              className="mt-3 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800 disabled:opacity-60"
            >
              {feedbackSent ? 'Feedback Saved — Thank You!' : 'Submit Feedback'}
            </button>
          </form>

          <div className="flex flex-col justify-between rounded-xl border border-rose-200 bg-rose-50/50 p-6">
            <div>
              <h3 className="text-base font-bold text-stone-900">Privacy & Data Control</h3>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                Want to erase this assessment from the database and clear your browser session?
              </p>
            </div>
            <button
              type="button"
              onClick={handleForget}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg border border-rose-300 bg-white px-4 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-50"
            >
              <Trash2 className="h-4 w-4" />
              Forget Me & Delete Result
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
