import type { AssessmentQuestion, CareerFit, RiskFlag, DimensionScore } from './types';

export function calculateDimensionScores(
  questions: AssessmentQuestion[],
  answers: Record<string, number>,
): Record<string, number> {
  const dims: Record<string, { total: number; max: number }> = {};
  for (const q of questions) {
    if (!dims[q.dimension]) dims[q.dimension] = { total: 0, max: 0 };
    const answer = answers[q.id] ?? 0;
    dims[q.dimension].total += answer;
    dims[q.dimension].max += Math.max(...q.options.map((o) => o.value));
  }
  const result: Record<string, number> = {};
  for (const [dim, { total, max }] of Object.entries(dims)) {
    result[dim] = max > 0 ? Math.round((total / max) * 100) : 0;
  }
  return result;
}

export function calculateOverallScore(dimScores: Record<string, number>): number {
  const values = Object.values(dimScores);
  if (values.length === 0) return 0;
  return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
}

export function toDimensionScoreArray(
  scores: Record<string, number>,
  labels: Record<string, string>,
): DimensionScore[] {
  return Object.entries(scores).map(([dimension, score]) => ({
    dimension,
    label: labels[dimension] ?? dimension,
    score,
    maxScore: 100,
  }));
}

export function matchCareerFits(
  dimensionScores: Record<string, number>,
  pathways: { id: string; name: string; description: string; relatedDimensions: string[] }[],
): CareerFit[] {
  return pathways
    .map((p) => {
      const relevant = p.relatedDimensions.filter((d) => dimensionScores[d] !== undefined);
      if (relevant.length === 0) return null;
      const avg = relevant.reduce((sum, d) => sum + dimensionScores[d], 0) / relevant.length;
      return {
        pathway: p.id,
        label: p.name,
        percentile: Math.round(avg),
        description: p.description,
      } as CareerFit;
    })
    .filter((c): c is CareerFit => c !== null)
    .sort((a, b) => b.percentile - a.percentile)
    .slice(0, 5);
}

export function computeRiskFlags(
  dimensionScores: Record<string, number>,
  labels: Record<string, string>,
): RiskFlag[] {
  const flags: RiskFlag[] = [];
  for (const [dim, score] of Object.entries(dimensionScores)) {
    if (score < 35) {
      flags.push({
        dimension: dim,
        label: labels[dim] ?? dim,
        level: 'urgent',
        note: 'Score indicates significant concern. We recommend connecting with a counselor promptly.',
      });
    } else if (score < 55) {
      flags.push({
        dimension: dim,
        label: labels[dim] ?? dim,
        level: 'moderate',
        note: 'Some attention needed. Consider strategies to improve in this area.',
      });
    } else if (score < 70) {
      flags.push({
        dimension: dim,
        label: labels[dim] ?? dim,
        level: 'mild',
        note: 'Slightly below optimal. Small adjustments can help.',
      });
    }
  }
  return flags.sort((a, b) => {
    const order = { urgent: 0, moderate: 1, mild: 2 };
    return order[a.level] - order[b.level];
  });
}

export function buildRecommendations(
  dimensionScores: Record<string, number>,
  labels: Record<string, string>,
  type: 'career' | 'wellbeing',
): string[] {
  const sorted = Object.entries(dimensionScores).sort((a, b) => b[1] - a[1]);
  const recs: string[] = [];

  if (type === 'career') {
    const top = sorted.slice(0, 2);
    const bottom = sorted.slice(-2);
    for (const [dim, score] of top) {
      recs.push(
        `Your strongest dimension is ${labels[dim] ?? dim} (${score}%). Lean into careers that reward this trait.`,
      );
    }
    for (const [dim, score] of bottom) {
      recs.push(
        `${labels[dim] ?? dim} (${score}%) is an area for growth. Seek experiences that develop this side of you.`,
      );
    }
    recs.push('Book an expert debriefing session to translate these insights into a concrete action plan.');
  } else {
    const urgent = sorted.filter(([, s]) => s < 45);
    const strong = sorted.slice(-2);
    if (urgent.length > 0) {
      recs.push('We flagged one or more dimensions that may benefit from professional support. Consider connecting with a counselor.');
    }
    for (const [dim, score] of strong) {
      recs.push(`${labels[dim] ?? dim} (${score}%) is a strength — protect and build on it.`);
    }
    recs.push('Re-take the wellbeing diagnostic in 8–12 weeks to track your progress.');
    recs.push('Practice one small wellbeing habit daily — sleep, movement, or mindful breathing.');
  }
  return recs;
}
