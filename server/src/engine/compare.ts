import type { EvaluationResult } from './scoring.js';

export interface ComparisonAnalysis {
  compatibilityScore: number;
  summary: string;
  synergies: string[];
  frictionPoints: string[];
  communicationTips: string[];
  dimensionDeltas: {
    dimension: string;
    leftLabel: string;
    rightLabel: string;
    personAPercent: number;
    personBPercent: number;
    personADominant: string;
    personBDominant: string;
    delta: number;
    alignment: 'High Alignment' | 'Complementary' | 'Dynamic Contrast';
  }[];
}

export function compareProfiles(a: EvaluationResult, b: EvaluationResult): ComparisonAnalysis {
  const dims = ['mind', 'energy', 'nature', 'tactics', 'identity'] as const;
  const dimensionDeltas = dims.map((dim) => {
    const da = a.dimensions[dim];
    const db = b.dimensions[dim];
    const delta = Math.abs(da.leftPercent - db.leftPercent);
    const samePole = da.dominantCode === db.dominantCode;
    const alignment: 'High Alignment' | 'Complementary' | 'Dynamic Contrast' =
      samePole && delta <= 20
        ? 'High Alignment'
        : delta <= 35
          ? 'Complementary'
          : 'Dynamic Contrast';

    return {
      dimension: da.title,
      leftLabel: da.leftLabel,
      rightLabel: da.rightLabel,
      personAPercent: da.leftPercent,
      personBPercent: db.leftPercent,
      personADominant: `${da.dominantPercent}% ${da.dominantLabel}`,
      personBDominant: `${db.dominantPercent}% ${db.dominantLabel}`,
      delta,
      alignment,
    };
  });

  // Compute balanced compatibility score (60..96) valuing shared Energy/Nature & complementary Mind/Tactics
  const energyAlign = 100 - Math.abs(a.dimensions.energy.leftPercent - b.dimensions.energy.leftPercent);
  const natureAlign = 100 - Math.abs(a.dimensions.nature.leftPercent - b.dimensions.nature.leftPercent);
  const mindBalance = 100 - Math.abs(a.dimensions.mind.leftPercent - b.dimensions.mind.leftPercent) * 0.5;
  const tacticsBalance = 100 - Math.abs(a.dimensions.tactics.leftPercent - b.dimensions.tactics.leftPercent) * 0.55;
  const identityBalance = 100 - Math.abs(a.dimensions.identity.leftPercent - b.dimensions.identity.leftPercent) * 0.45;

  const rawScore = 0.28 * energyAlign + 0.25 * natureAlign + 0.16 * mindBalance + 0.16 * tacticsBalance + 0.15 * identityBalance;
  const compatibilityScore = Math.max(54, Math.min(97, Math.round(rawScore)));

  const synergies: string[] = [];
  const frictionPoints: string[] = [];
  const communicationTips: string[] = [];

  if (a.dimensions.energy.dominantCode === b.dimensions.energy.dominantCode) {
    synergies.push(
      `Shared ${a.dimensions.energy.dominantLabel} lens: you naturally process ideas and spot patterns at a similar level of abstraction.`
    );
  } else {
    synergies.push(
      `Intuitive-Observant balance: one anchors conversations in concrete reality while the other explores future possibilities.`
    );
    frictionPoints.push(
      `Abstraction gap: ${a.fullCode} and ${b.fullCode} may talk past each other when switching between big-picture theory and practical details.`
    );
  }

  if (a.dimensions.nature.dominantCode === b.dimensions.nature.dominantCode) {
    synergies.push(
      `Aligned ${a.dimensions.nature.dominantLabel} decision style: you weigh priorities using comparable criteria.`
    );
  } else {
    frictionPoints.push(
      `Logic vs. Empathy tension: under stress, a Thinking preference can feel blunt to a Feeling preference, and vice versa.`
    );
    communicationTips.push(
      `Name whether a conversation is seeking objective problem-solving or emotional validation before diving in.`
    );
  }

  if (a.dimensions.tactics.dominantCode !== b.dimensions.tactics.dominantCode) {
    frictionPoints.push(
      `Planning rhythm difference: Judging prefers settled plans and early milestones, while Prospecting thrives on flexibility.`
    );
    communicationTips.push(
      `Agree on non-negotiable deadlines early, while leaving room for spontaneous adaptation on how you get there.`
    );
  } else {
    synergies.push(
      `Synchronized ${a.dimensions.tactics.dominantLabel} pace: you share expectations around structure, deadlines, and closure.`
    );
  }

  if (a.dimensions.mind.dominantCode !== b.dimensions.mind.dominantCode) {
    synergies.push(
      `Complementary social energy: Extraverted energy opens doors while Introverted depth sustains focus.`
    );
    communicationTips.push(
      `Respect recharge cycles—schedule dedicated social time alongside uninterrupted quiet time.`
    );
  } else {
    communicationTips.push(
      `Since you share a ${a.dimensions.mind.dominantLabel} orientation, check in regularly to ensure neither of you feels over- or under-stimulated.`
    );
  }

  const summary = `${a.fullCode} (${a.role}) and ${b.fullCode} (${b.role}) share a ${compatibilityScore}% overall synergy index, combining ${synergies.length} core strengths with ${frictionPoints.length || 1} growth edge(s).`;

  return {
    compatibilityScore,
    summary,
    synergies,
    frictionPoints,
    communicationTips,
    dimensionDeltas,
  };
}
