import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { GitCompare, Sparkles, AlertTriangle, MessageCircle } from 'lucide-react';
import { api } from '../lib/api';
import { RadarChart } from '../components/RadarChart';
import { ROLE_STYLES } from '../components/RoleTheme';

const QUICK_TYPES = [
  'INTJ-A', 'INTP-T', 'ENTJ-A', 'ENTP-A',
  'INFJ-T', 'INFP-T', 'ENFJ-A', 'ENFP-T',
  'ISTJ-A', 'ISFJ-A', 'ESTJ-A', 'ESFJ-A',
  'ISTP-A', 'ISFP-T', 'ESTP-A', 'ESFP-T',
];

export function ComparePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [inputA, setInputA] = useState(searchParams.get('a') || 'INTJ-A');
  const [inputB, setInputB] = useState(searchParams.get('b') || 'ENFP-T');
  const [result, setResult] = useState<Awaited<ReturnType<typeof api.compare>> | null>(null);
  const [error, setError] = useState<string | null>(null);

  const runCompare = (a: string, b: string) => {
    setError(null);
    api.compare(a, b).then(setResult).catch((err) => setError(err.message));
  };

  useEffect(() => {
    runCompare(inputA, inputB);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ a: inputA, b: inputB });
    runCompare(inputA, inputB);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-700">
          <GitCompare className="h-3.5 w-3.5" />
          Side-by-Side NERIS Comparison
        </div>
        <h1 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">Compatibility & Dynamics</h1>
        <p className="mt-2 text-sm text-stone-600">
          Enter any two saved result share codes or any 5-letter type codes (e.g. <code className="rounded bg-stone-200 px-1.5 py-0.5 text-stone-800">ENTJ-A</code>, <code className="rounded bg-stone-200 px-1.5 py-0.5 text-stone-800">INFP-T</code>).
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-4 rounded-xl border border-stone-200 bg-white p-6 sm:grid-cols-5">
        <div className="sm:col-span-2">
          <label className="text-xs font-bold uppercase tracking-wider text-stone-600">Person A (Share Code or Type)</label>
          <input
            type="text"
            value={inputA}
            onChange={(e) => setInputA(e.target.value)}
            list="neris-types-list"
            className="mt-2 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 focus:border-teal-700 focus:outline-none"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-bold uppercase tracking-wider text-stone-600">Person B (Share Code or Type)</label>
          <input
            type="text"
            value={inputB}
            onChange={(e) => setInputB(e.target.value)}
            list="neris-types-list"
            className="mt-2 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 focus:border-teal-700 focus:outline-none"
          />
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full rounded-lg bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-stone-800"
          >
            Compare
          </button>
        </div>
        <datalist id="neris-types-list">
          {QUICK_TYPES.map((t) => (
            <option key={t} value={t} />
          ))}
        </datalist>
      </form>

      {error && (
        <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-10 space-y-8">
          <div className="grid gap-6 rounded-xl border border-stone-200 bg-white p-6 sm:p-8 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`rounded border px-2.5 py-0.5 text-xs font-bold ${ROLE_STYLES[result.personA.evaluation.role].badge}`}>
                  {result.personA.label} · {result.personA.profile.name}
                </span>
                <span className="text-xs text-stone-400">vs.</span>
                <span className={`rounded border px-2.5 py-0.5 text-xs font-bold ${ROLE_STYLES[result.personB.evaluation.role].badge}`}>
                  {result.personB.label} · {result.personB.profile.name}
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-mono text-5xl font-bold text-teal-700">
                  {result.analysis.compatibilityScore}%
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Synergy Index
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{result.analysis.summary}</p>

              <div className="mt-6 space-y-2.5">
                {result.analysis.dimensionDeltas.map((d) => (
                  <div key={d.dimension} className="rounded-lg border border-stone-200 bg-stone-50 p-3 text-xs">
                    <div className="flex items-center justify-between font-bold">
                      <span className="text-stone-900">{d.dimension}</span>
                      <span className="text-teal-700">{d.alignment}</span>
                    </div>
                    <div className="mt-1 flex justify-between text-stone-500">
                      <span>A: {d.personADominant}</span>
                      <span>B: {d.personBDominant}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-stone-200 bg-stone-50 p-6 lg:col-span-5">
              <div className="mb-2 flex items-center gap-4 text-xs font-medium text-stone-700">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-teal-700" /> {result.personA.evaluation.fullCode}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-600" /> {result.personB.evaluation.fullCode}
                </span>
              </div>
              <RadarChart
                values={Object.values(result.personA.evaluation.dimensions).map((d) => ({
                  label: d.title,
                  value: d.leftPercent,
                }))}
                secondaryValues={Object.values(result.personB.evaluation.dimensions).map((d) => ({
                  label: d.title,
                  value: d.leftPercent,
                }))}
              />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-stone-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                <Sparkles className="h-4 w-4" /> Core Synergies
              </div>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-stone-600">
                {result.analysis.synergies.map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-stone-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-800">
                <AlertTriangle className="h-4 w-4" /> Potential Friction
              </div>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-stone-600">
                {result.analysis.frictionPoints.length ? (
                  result.analysis.frictionPoints.map((f, i) => <li key={i}>• {f}</li>)
                ) : (
                  <li>• Minimal structural friction—watch for shared blind spots.</li>
                )}
              </ul>
            </div>

            <div className="rounded-xl border border-stone-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-teal-800">
                <MessageCircle className="h-4 w-4" /> Communication Playbook
              </div>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-stone-600">
                {result.analysis.communicationTips.map((t, i) => (
                  <li key={i}>• {t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
