import { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Award, Check, FileDown, Wand2 } from 'lucide-react';
import { api } from '../lib/api';
import { downloadCareerMappingPdf } from '../lib/pdfReports';
import type { CareerMappingResult, ScaleOption } from '../types';

export function CareerMappingPage() {
  const { shareCode } = useParams<{ shareCode?: string }>();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState<{ id: number; high5Key: string; text: string }[]>([]);
  const [scaleOptions, setScaleOptions] = useState<ScaleOption[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [step, setStep] = useState(1);
  const [candidateName, setCandidateName] = useState('Digvijay Raskar');
  const [result, setResult] = useState<CareerMappingResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (shareCode) {
      setLoading(true);
      api
        .getCareerMappingResult(shareCode)
        .then((res) => {
          setResult(res.result);
          setLoading(false);
        })
        .catch(() => setLoading(false));
      return;
    }

    setResult(null);
    api
      .getCareerMappingQuestions()
      .then((res) => {
        setQuestions(res.questions);
        setScaleOptions(res.scaleOptions);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [shareCode]);

  const totalSteps = 8; // 8 steps × 5 questions = 40 questions
  const stepQuestions = useMemo(
    () => questions.slice((step - 1) * 5, step * 5),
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
      const res = await api.submitCareerMapping(answers, candidateName);
      setResult(res.result);
      navigate(`/career-mapping/${res.shareCode}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="py-24 text-center text-stone-500">Loading Career Mapping assessment...</div>;
  }

  // RESULT VIEW: HIGH5 CERTIFICATE + CLIFTONSTRENGTHS 34-THEME CAREER MAP
  if (result) {
    const domainColor: Record<string, string> = {
      Thinking: 'bg-sky-600',
      Feeling: 'bg-emerald-600',
      Motivating: 'bg-amber-500',
      Doing: 'bg-purple-600',
    };

    return (
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-stone-200 bg-white p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
              Pillar 3 · HIGH5 + CliftonStrengths® Career Mapping
            </p>
            <h1 className="mt-1 text-2xl font-bold text-stone-900 sm:text-3xl">
              {result.candidateName} — Strengths & Career Map
            </h1>
            <p className="mt-1 font-mono text-xs text-stone-500">
              Certificate ID: {result.certificateId} · {result.assessedAt} · Style: {result.archetypeStyle}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => downloadCareerMappingPdf(result)}
              className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-5 py-3 text-sm font-semibold text-white hover:bg-stone-800"
            >
              <FileDown className="h-4 w-4" />
              Download Certificate & Career Map PDF
            </button>
            <button
              type="button"
              onClick={() => navigate('/career-mapping')}
              className="rounded-lg border border-stone-300 bg-white px-4 py-3 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            >
              Retake
            </button>
          </div>
        </div>

        {/* HIGH5 Strengths Certificate Card */}
        <section className="overflow-hidden rounded-xl border-2 border-stone-900 bg-white">
          <div className="flex flex-wrap items-start justify-between gap-6 border-b border-stone-200 p-8">
            <div>
              <div className="flex items-center gap-1.5 text-sm font-extrabold tracking-tight text-stone-900">
                <span>HIGH</span>
                <span className="inline-flex h-5 w-5 items-center justify-center bg-amber-400 text-xs font-black">
                  5
                </span>
                <span>TEST · CAREERMAP</span>
              </div>
              <h2 className="mt-4 text-4xl font-bold text-stone-900">{result.candidateName}</h2>
              <p className="mt-2 max-w-md text-sm text-stone-500">
                has successfully completed the HIGH5 + CliftonStrengths Career Mapping assessment and holds the following Top 5 Strengths:
              </p>
            </div>

            <div className="rounded-b-xl bg-amber-400 px-6 py-5 text-center text-stone-900">
              <Award className="mx-auto h-6 w-6" />
              <div className="mt-1 text-xs font-extrabold uppercase tracking-widest">Strengths</div>
              <div className="text-xs font-extrabold uppercase tracking-widest">Certificate</div>
              <div className="mt-3 text-[11px] font-medium">Test Date: {result.assessedAt}</div>
            </div>
          </div>

          <div className="space-y-5 bg-stone-50 p-8">
            {result.top5High5.map((s) => (
              <div key={s.key} className="flex items-start gap-4 rounded-xl border border-stone-200 bg-white p-5">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                    domainColor[s.domain] || 'bg-stone-800'
                  }`}
                >
                  {s.rank}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-stone-900">{s.name}</h3>
                    <span className="rounded border border-stone-200 bg-stone-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-stone-700">
                      {s.domain} Domain · {s.score}%
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CliftonStrengths 4-Domain Profile + Top 5 Clifton Themes */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-stone-200 bg-white p-6 lg:col-span-5">
            <h2 className="text-lg font-bold text-stone-900">CliftonStrengths® 4 Domains</h2>
            <p className="mt-1 text-xs text-stone-500">Your talent energy distribution across all 34 themes.</p>
            <div className="mt-5 space-y-4">
              {Object.entries(result.cliftonDomainProfile).map(([domain, val]) => (
                <div key={domain}>
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-stone-900">{domain}</span>
                    <span className="font-mono text-teal-700">{val}%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full rounded-full bg-stone-100">
                    <div className="h-full rounded-full bg-teal-700" style={{ width: `${val}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-6 lg:col-span-7">
            <h2 className="text-lg font-bold text-stone-900">Top 5 CliftonStrengths Themes</h2>
            <div className="mt-4 space-y-2.5">
              {result.top5Clifton.map((c) => (
                <div key={c.name} className="rounded-lg border border-stone-200 bg-stone-50 p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-stone-900">
                      #{c.rank} {c.name}
                    </span>
                    <span className="rounded border border-stone-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-stone-600">
                      {c.domain} · {c.score}%
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-stone-600">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Career Mapping Recommendations */}
        <section className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-stone-900">High-Alignment Career Tracks</h2>
          <p className="mt-1 text-sm text-stone-500">
            Roles ranked by synergy with your Top 5 HIGH5 Strengths and CliftonStrengths Domains.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {result.recommendedCareers.map((car) => (
              <div key={car.title} className="rounded-xl border border-stone-200 bg-stone-50 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-teal-700">{car.fitScore}% Fit</span>
                </div>
                <h3 className="mt-1 text-sm font-bold text-stone-900">{car.title}</h3>
                <p className="mt-1 text-[11px] text-stone-500">{car.why}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-teal-800">Ideal Work Environment</h3>
              <ul className="mt-3 space-y-2 text-xs text-stone-700">
                {result.idealEnvironment.map((e) => (
                  <li key={e}>• {e}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800">Blind Spots to Watch</h3>
              <ul className="mt-3 space-y-2 text-xs text-stone-700">
                {result.blindSpots.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Full 34 CliftonStrengths Ranking */}
        <section className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-stone-900">Full 34 CliftonStrengths® Sequence</h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {result.all34Clifton.map((c) => (
              <div key={c.name} className="flex items-center justify-between rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs">
                <span>
                  <strong className="font-mono text-stone-400">#{c.rank}</strong>{' '}
                  <strong className="text-stone-900">{c.name}</strong>
                </span>
                <span className="text-[11px] text-stone-500">{c.domain}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // ASSESSMENT FLOW (40 QUESTIONS)
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
              Pillar 3 · HIGH5 + CliftonStrengths®
            </p>
            <h1 className="mt-1 text-2xl font-bold text-stone-900 sm:text-3xl">Career Mapping Assessment</h1>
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
          <div className="mt-5 border-t border-stone-200 pt-5">
            <label className="text-xs font-semibold text-stone-600">Name on Strengths Certificate</label>
            <input
              type="text"
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-stone-300 px-3.5 py-2 text-sm text-stone-900"
            />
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
              {submitting ? 'Generating Certificate...' : 'View Strengths & Career Map'} <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
