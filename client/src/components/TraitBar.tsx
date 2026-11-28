import { useState } from 'react';
import { HelpCircle, X } from 'lucide-react';
import type { DimensionResult } from '../types';
import { DIMENSION_COLORS } from './RoleTheme';

export function TraitBar({ dim }: { dim: DimensionResult }) {
  const [showModal, setShowModal] = useState(false);
  const colors = DIMENSION_COLORS[dim.dimension];
  const isLeftDominant = dim.dominantCode === dim.leftCode;

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs transition hover:border-stone-300">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-xs font-bold uppercase tracking-wider ${colors.text}`}>{dim.title}</span>
            <span className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${colors.pill}`}>
              {dim.dominantPercent}% {dim.dominantLabel}
            </span>
            {dim.confidenceMargin && (
              <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-mono text-stone-600">
                ±{dim.confidenceMargin}% CI
              </span>
            )}
            {dim.isBorderline && (
              <span className="rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                Borderline
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-stone-500">{dim.description}</p>
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="flex shrink-0 items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100"
        >
          <HelpCircle className="h-3.5 w-3.5" />
          Facets
        </button>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex justify-between text-xs font-medium">
          <span className={isLeftDominant ? 'font-bold text-stone-900' : 'text-stone-400'}>
            {dim.leftLabel} ({dim.leftPercent}%)
          </span>
          <span className={!isLeftDominant ? 'font-bold text-stone-900' : 'text-stone-400'}>
            ({dim.rightPercent}%) {dim.rightLabel}
          </span>
        </div>

        <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-stone-100">
          <div className="absolute left-1/2 top-0 z-10 h-full w-0.5 -translate-x-1/2 bg-stone-400/60" />
          <div
            className={`h-full rounded-full transition-all duration-700 ${colors.bar}`}
            style={{
              width: `${dim.dominantPercent}%`,
              marginLeft: isLeftDominant ? '0%' : `${100 - dim.dominantPercent}%`,
            }}
          />
        </div>
      </div>

      {dim.facets && dim.facets.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {dim.facets.map((f) => (
            <span
              key={f.name}
              className="rounded border border-stone-200 bg-stone-50 px-2 py-0.5 text-[10px] text-stone-600"
            >
              {f.name}: <strong className="text-stone-900">{f.label}</strong>
            </span>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-stone-900">
                {dim.title}: {dim.dominantPercent}% {dim.dominantLabel}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
              <span className="font-semibold uppercase tracking-wider text-teal-700">
                Intensity: {dim.intensity}
              </span>
              <span className="text-stone-300">·</span>
              <span className="text-stone-600">Consistency: {dim.consistencyScore}%</span>
              <span className="text-stone-300">·</span>
              <span className="text-stone-500">{dim.bigFiveEquivalent}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">{dim.explanation}</p>

            {dim.facets && dim.facets.length > 0 && (
              <div className="mt-4 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Sub-Facet Breakdown
                </div>
                {dim.facets.map((f) => (
                  <div key={f.name} className="rounded-xl border border-stone-200 bg-stone-50 p-2.5 text-xs">
                    <div className="flex justify-between">
                      <span className="font-semibold text-stone-900">{f.name}</span>
                      <span className="font-semibold text-teal-700">{f.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
