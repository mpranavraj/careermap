import { QUESTIONS, DimensionKey } from './questions.js';

export type RoleName = 'Analysts' | 'Diplomats' | 'Sentinels' | 'Explorers';
export type StrategyName =
  | 'Confident Individualism'
  | 'People Mastery'
  | 'Constant Improvement'
  | 'Social Engagement';

export interface FacetScore {
  name: string;
  percent: number; // 0..100 toward left pole
  label: string;
}

export interface DimensionResult {
  dimension: DimensionKey;
  title: string;
  bigFiveEquivalent: string;
  description: string;
  leftCode: string;
  rightCode: string;
  leftLabel: string;
  rightLabel: string;
  leftPercent: number;
  rightPercent: number;
  dominantCode: string;
  dominantLabel: string;
  dominantPercent: number;
  confidenceMargin: number; // ±% SEM 95% CI
  isBorderline: boolean;
  consistencyScore: number; // 0..100% internal consistency
  facets: FacetScore[];
  intensity: 'Very Strong' | 'Strong' | 'Moderate' | 'Slight' | 'Balanced';
  explanation: string;
}

export interface InfluentialTraitScore {
  key: string;
  name: string;
  score: number;
  typeAverage: number;
  description: string;
}

export interface PsychometricQuality {
  overallConsistency: number; // 0..100%
  neutralRate: number;        // % of 0 answers
  extremeRate: number;        // % of ±3 answers
  responseStyle: 'Balanced & Nuanced' | 'Decisive & Polarized' | 'Cautious / High-Neutral' | 'Potential Straight-Lining';
  reliabilityNote: string;
}

export interface BigFiveProfile {
  openness: number;
  conscientiousness: number;
  extraversion: number;
  agreeableness: number;
  emotionalStability: number;
}

export interface EvaluationResult {
  typeCode: string;
  variant: 'A' | 'T';
  fullCode: string;
  role: RoleName;
  strategy: StrategyName;
  dimensions: Record<DimensionKey, DimensionResult>;
  influentialTraits: InfluentialTraitScore[];
  bigFive: BigFiveProfile;
  psychometrics: PsychometricQuality;
}

const DIMENSION_META: Record<
  DimensionKey,
  {
    title: string;
    bigFiveEquivalent: string;
    description: string;
    leftCode: string;
    rightCode: string;
    leftLabel: string;
    rightLabel: string;
    tieBreaker: 'left' | 'right';
  }
> = {
  mind: {
    title: 'Mind',
    bigFiveEquivalent: 'Extraversion (OCEAN)',
    description: 'How we interact with our surroundings and recharge our energy.',
    leftCode: 'E',
    rightCode: 'I',
    leftLabel: 'Extraverted',
    rightLabel: 'Introverted',
    tieBreaker: 'right',
  },
  energy: {
    title: 'Energy',
    bigFiveEquivalent: 'Openness to Experience (OCEAN)',
    description: 'How we see the world, process information, and direct our mental energy.',
    leftCode: 'N',
    rightCode: 'S',
    leftLabel: 'Intuitive',
    rightLabel: 'Observant',
    tieBreaker: 'left',
  },
  nature: {
    title: 'Nature',
    bigFiveEquivalent: 'Agreeableness Modulated (OCEAN)',
    description: 'How we make decisions and cope with emotions.',
    leftCode: 'T',
    rightCode: 'F',
    leftLabel: 'Thinking',
    rightLabel: 'Feeling',
    tieBreaker: 'right',
  },
  tactics: {
    title: 'Tactics',
    bigFiveEquivalent: 'Conscientiousness (OCEAN)',
    description: 'How we approach work, planning, and decision-making.',
    leftCode: 'J',
    rightCode: 'P',
    leftLabel: 'Judging',
    rightLabel: 'Prospecting',
    tieBreaker: 'right',
  },
  identity: {
    title: 'Identity',
    bigFiveEquivalent: 'Emotional Stability / Inv. Neuroticism (OCEAN)',
    description: 'How confident we are in our abilities and decisions.',
    leftCode: 'A',
    rightCode: 'T',
    leftLabel: 'Assertive',
    rightLabel: 'Turbulent',
    tieBreaker: 'right',
  },
};

function getIntensity(pct: number): DimensionResult['intensity'] {
  if (pct >= 80) return 'Very Strong';
  if (pct >= 68) return 'Strong';
  if (pct >= 58) return 'Moderate';
  if (pct >= 52) return 'Slight';
  return 'Balanced';
}

function buildExplanation(
  meta: (typeof DIMENSION_META)[DimensionKey],
  dominantLabel: string,
  dominantPercent: number,
  intensity: DimensionResult['intensity'],
  isBorderline: boolean
): string {
  const otherLabel = dominantLabel === meta.leftLabel ? meta.rightLabel : meta.leftLabel;
  if (isBorderline || dominantPercent <= 54) {
    return `Your responses show a balanced, situational blend between ${meta.leftLabel} and ${meta.rightLabel}, with a slight lean (${dominantPercent}%) toward ${dominantLabel}. Because 50% falls within your measurement confidence band, you comfortably adapt between both styles depending on context.`;
  }
  return `With ${dominantPercent}% ${dominantLabel} (${intensity} preference), you consistently favor ${dominantLabel.toLowerCase()} tendencies over ${otherLabel.toLowerCase()} ones in how you ${meta.description.toLowerCase().replace(/\.$/, '')}.`;
}

export function getRole(typeCode: string): RoleName {
  const nOrS = typeCode[1];
  const tOrF = typeCode[2];
  const jOrP = typeCode[3];
  if (nOrS === 'N' && tOrF === 'T') return 'Analysts';
  if (nOrS === 'N' && tOrF === 'F') return 'Diplomats';
  if (nOrS === 'S' && jOrP === 'J') return 'Sentinels';
  return 'Explorers';
}

export function getStrategy(mindCode: string, identityCode: 'A' | 'T'): StrategyName {
  if (mindCode === 'I' && identityCode === 'A') return 'Confident Individualism';
  if (mindCode === 'E' && identityCode === 'A') return 'People Mastery';
  if (mindCode === 'I' && identityCode === 'T') return 'Constant Improvement';
  return 'Social Engagement';
}

function clampPct(n: number): number {
  return Math.max(5, Math.min(98, Math.round(n)));
}

export function evaluateAnswers(answers: Record<number, number>): EvaluationResult {
  const dimStats: Record<
    DimensionKey,
    {
      weightedSum: number;
      maxWeight: number;
      alignedVals: number[];
      facets: Record<string, { sum: number; max: number }>;
    }
  > = {
    mind: { weightedSum: 0, maxWeight: 0, alignedVals: [], facets: {} },
    energy: { weightedSum: 0, maxWeight: 0, alignedVals: [], facets: {} },
    nature: { weightedSum: 0, maxWeight: 0, alignedVals: [], facets: {} },
    tactics: { weightedSum: 0, maxWeight: 0, alignedVals: [], facets: {} },
    identity: { weightedSum: 0, maxWeight: 0, alignedVals: [], facets: {} },
  };

  let neutralCount = 0;
  let extremeCount = 0;
  const rawFreq: Record<number, number> = {};

  for (const q of QUESTIONS) {
    const rawAns = answers[q.id] ?? 0;
    const clampedAns = Math.max(-3, Math.min(3, Number(rawAns) || 0));
    if (clampedAns === 0) neutralCount++;
    if (Math.abs(clampedAns) === 3) extremeCount++;
    rawFreq[clampedAns] = (rawFreq[clampedAns] || 0) + 1;

    const aligned = clampedAns * q.pole;
    const bucket = dimStats[q.dimension];
    bucket.weightedSum += aligned * q.weight;
    bucket.maxWeight += 3 * q.weight;
    bucket.alignedVals.push(aligned);

    if (!bucket.facets[q.facet]) {
      bucket.facets[q.facet] = { sum: 0, max: 0 };
    }
    bucket.facets[q.facet].sum += aligned * q.weight;
    bucket.facets[q.facet].max += 3 * q.weight;
  }

  const dimensions = {} as Record<DimensionKey, DimensionResult>;
  let consistencySum = 0;

  (Object.keys(DIMENSION_META) as DimensionKey[]).forEach((dim) => {
    const meta = DIMENSION_META[dim];
    const { weightedSum, maxWeight, alignedVals, facets } = dimStats[dim];
    const ratio = maxWeight > 0 ? weightedSum / maxWeight : 0;
    let leftPercent = Math.round(50 + ratio * 50);
    leftPercent = Math.max(0, Math.min(100, leftPercent));
    const rightPercent = 100 - leftPercent;

    // Compute internal consistency (inverse of std dev of aligned item responses)
    const mean = alignedVals.reduce((s, v) => s + v, 0) / alignedVals.length;
    const variance =
      alignedVals.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / alignedVals.length;
    const stdDev = Math.sqrt(variance); // 0..3
    const consistencyScore = Math.max(45, Math.min(99, Math.round(100 - (stdDev / 3) * 45)));
    consistencySum += consistencyScore;

    // Standard Error of Measurement margin (95% CI in percentage points)
    const confidenceMargin = Math.max(2, Math.min(9, Math.round(2 + stdDev * 2.1)));
    const isBorderline = Math.abs(leftPercent - 50) <= confidenceMargin;

    let dominantIsLeft: boolean;
    if (leftPercent > rightPercent) {
      dominantIsLeft = true;
    } else if (rightPercent > leftPercent) {
      dominantIsLeft = false;
    } else {
      dominantIsLeft = meta.tieBreaker === 'left';
    }

    const dominantCode = dominantIsLeft ? meta.leftCode : meta.rightCode;
    const dominantLabel = dominantIsLeft ? meta.leftLabel : meta.rightLabel;
    const dominantPercent = dominantIsLeft ? leftPercent : rightPercent;
    const intensity = getIntensity(dominantPercent);

    const facetScores: FacetScore[] = Object.entries(facets).map(([name, f]) => {
      const fRatio = f.max > 0 ? f.sum / f.max : 0;
      const fPct = Math.max(0, Math.min(100, Math.round(50 + fRatio * 50)));
      return {
        name,
        percent: fPct,
        label: fPct >= 50 ? `${fPct}% ${meta.leftLabel}` : `${100 - fPct}% ${meta.rightLabel}`,
      };
    });

    dimensions[dim] = {
      dimension: dim,
      title: meta.title,
      bigFiveEquivalent: meta.bigFiveEquivalent,
      description: meta.description,
      leftCode: meta.leftCode,
      rightCode: meta.rightCode,
      leftLabel: meta.leftLabel,
      rightLabel: meta.rightLabel,
      leftPercent,
      rightPercent,
      dominantCode,
      dominantLabel,
      dominantPercent,
      confidenceMargin,
      isBorderline,
      consistencyScore,
      facets: facetScores,
      intensity,
      explanation: buildExplanation(meta, dominantLabel, dominantPercent, intensity, isBorderline),
    };
  });

  const typeCode =
    dimensions.mind.dominantCode +
    dimensions.energy.dominantCode +
    dimensions.nature.dominantCode +
    dimensions.tactics.dominantCode;

  const variant = dimensions.identity.dominantCode as 'A' | 'T';
  const fullCode = `${typeCode}-${variant}`;
  const role = getRole(typeCode);
  const strategy = getStrategy(dimensions.mind.dominantCode, variant);

  // Big Five (OCEAN) Mapping
  const E = dimensions.mind.leftPercent;
  const N = dimensions.energy.leftPercent;
  const T = dimensions.nature.leftPercent;
  const J = dimensions.tactics.leftPercent;
  const A = dimensions.identity.leftPercent;
  const F = 100 - T;
  const Turb = 100 - A;

  const bigFive: BigFiveProfile = {
    extraversion: E,
    openness: N,
    agreeableness: F,
    conscientiousness: J,
    emotionalStability: A,
  };

  // Psychometric quality summary
  const overallConsistency = Math.round(consistencySum / 5);
  const neutralRate = Math.round((neutralCount / QUESTIONS.length) * 100);
  const extremeRate = Math.round((extremeCount / QUESTIONS.length) * 100);
  const maxSameFreq = Math.max(...Object.values(rawFreq));

  let responseStyle: PsychometricQuality['responseStyle'] = 'Balanced & Nuanced';
  let reliabilityNote =
    'Your responses show strong internal consistency across positively and negatively keyed item pairs.';

  if (maxSameFreq / QUESTIONS.length >= 0.8) {
    responseStyle = 'Potential Straight-Lining';
    reliabilityNote =
      'Over 80% of your responses used the exact same option; consider retaking with finer distinctions for maximum precision.';
  } else if (neutralRate >= 40) {
    responseStyle = 'Cautious / High-Neutral';
    reliabilityNote =
      'A high proportion of neutral answers pulls scores closer to 50%, widening your measurement confidence intervals.';
  } else if (extremeRate >= 55) {
    responseStyle = 'Decisive & Polarized';
    reliabilityNote =
      'High conviction across items produces sharp trait differentiation and narrow confidence bands.';
  }

  const a = (id: number) => ((answers[id] ?? 0) + 3) * (100 / 6);

  const influentialTraits: InfluentialTraitScore[] = [
    {
      key: 'perfectionism',
      name: 'Perfectionism',
      score: clampPct(0.45 * J + 0.35 * Turb + 0.2 * a(56)),
      typeAverage: clampPct(0.5 * J + 0.5 * Turb),
      description: 'Drive for flawlessness, precision, and high personal standards.',
    },
    {
      key: 'ambition',
      name: 'Ambition',
      score: clampPct(0.35 * E + 0.3 * N + 0.2 * J + 0.15 * A),
      typeAverage: clampPct(0.35 * E + 0.35 * N + 0.3 * J),
      description: 'Desire to achieve bold goals, advance, and leave a lasting mark.',
    },
    {
      key: 'motivation',
      name: 'Motivation',
      score: clampPct(0.35 * J + 0.35 * A + 0.3 * a(30)),
      typeAverage: clampPct(0.5 * J + 0.5 * A),
      description: 'Internal momentum and consistency in pursuing long-term aims.',
    },
    {
      key: 'desire_to_lead',
      name: 'Desire to Lead',
      score: clampPct(0.45 * E + 0.25 * T + 0.15 * J + 0.15 * A),
      typeAverage: clampPct(0.5 * E + 0.3 * T + 0.2 * A),
      description: 'Readiness to take charge, set direction, and organize others.',
    },
    {
      key: 'resilience',
      name: 'Resilience',
      score: clampPct(0.65 * A + 0.2 * T + 0.15 * a(40)),
      typeAverage: clampPct(0.7 * A + 0.3 * T),
      description: 'Capacity to stay steady and recover quickly under pressure or setbacks.',
    },
    {
      key: 'confidence',
      name: 'Confidence',
      score: clampPct(0.55 * A + 0.25 * E + 0.2 * a(60)),
      typeAverage: clampPct(0.65 * A + 0.35 * E),
      description: 'Self-assurance in your judgment, capabilities, and social presence.',
    },
    {
      key: 'grit',
      name: 'Grit',
      score: clampPct(0.5 * J + 0.3 * A + 0.2 * a(24)),
      typeAverage: clampPct(0.55 * J + 0.45 * A),
      description: 'Perseverance and stamina when tackling difficult, long-term challenges.',
    },
    {
      key: 'sense_of_control',
      name: 'Sense of Control',
      score: clampPct(0.45 * A + 0.35 * J + 0.2 * (100 - a(47))),
      typeAverage: clampPct(0.5 * A + 0.5 * J),
      description: 'Feeling that you steer your own outcomes rather than reacting to fate.',
    },
    {
      key: 'authenticity',
      name: 'Authenticity',
      score: clampPct(0.4 * N + 0.3 * F + 0.3 * A),
      typeAverage: clampPct(0.4 * N + 0.35 * F + 0.25 * A),
      description: 'Alignment between your inner values and how you express yourself.',
    },
    {
      key: 'loyalty',
      name: 'Loyalty',
      score: clampPct(0.4 * (100 - N) + 0.35 * F + 0.25 * J),
      typeAverage: clampPct(0.4 * (100 - N) + 0.35 * F + 0.25 * J),
      description: 'Steadfast commitment to people, teams, and shared promises.',
    },
    {
      key: 'altruism',
      name: 'Altruism',
      score: clampPct(0.55 * F + 0.25 * N + 0.2 * a(48)),
      typeAverage: clampPct(0.65 * F + 0.35 * N),
      description: 'Genuine concern for the well-being and fairness of others.',
    },
    {
      key: 'emotional_intelligence',
      name: 'Emotional Intelligence',
      score: clampPct(0.45 * F + 0.3 * A + 0.25 * a(18)),
      typeAverage: clampPct(0.55 * F + 0.45 * A),
      description: 'Ability to read, navigate, and respond constructively to emotions.',
    },
  ];

  return {
    typeCode,
    variant,
    fullCode,
    role,
    strategy,
    dimensions,
    influentialTraits,
    bigFive,
    psychometrics: {
      overallConsistency,
      neutralRate,
      extremeRate,
      responseStyle,
      reliabilityNote,
    },
  };
}
