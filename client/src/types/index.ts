export type RoleName = 'Analysts' | 'Diplomats' | 'Sentinels' | 'Explorers';
export type DimensionKey = 'mind' | 'energy' | 'nature' | 'tactics' | 'identity';

export interface Question {
  id: number;
  step: number;
  text: string;
}

export interface ScaleOption {
  value: number;
  label: string;
  shortLabel: string;
}

export interface FacetScore {
  name: string;
  percent: number;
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
  confidenceMargin: number;
  isBorderline: boolean;
  consistencyScore: number;
  facets: FacetScore[];
  intensity: string;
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
  overallConsistency: number;
  neutralRate: number;
  extremeRate: number;
  responseStyle: string;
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
  strategy: string;
  dimensions: Record<DimensionKey, DimensionResult>;
  influentialTraits: InfluentialTraitScore[];
  bigFive: BigFiveProfile;
  psychometrics: PsychometricQuality;
}

export interface IdentityVariantGuide {
  code: string;
  label: string;
  headline: string;
  coreMindset: string;
  stressResponse: string;
  careerStyle: string;
  relationshipStyle: string;
  keyRisk: string;
  growthTip: string;
}

export interface ProfileSectionContent {
  key: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
}

export interface PersonalityTypeProfile {
  code: string;
  name: string;
  role: RoleName;
  tagline: string;
  quote: string;
  quoteAuthor: string;
  populationShare: string;
  insightOfTheDay: string;
  overview: string[];
  strengths: { title: string; description: string }[];
  weaknesses: { title: string; description: string }[];
  careers: string[];
  workStyles: string[];
  energizers: string[];
  drainers: string[];
  relationshipSuperpowers: string[];
  relationshipPitfalls: string[];
  famousPeople: { name: string; role: string }[];
  sections: ProfileSectionContent[];
  identityVariants: {
    assertive: IdentityVariantGuide;
    turbulent: IdentityVariantGuide;
  };
}

export interface SpecializedTestSummary {
  slug: string;
  title: string;
  suite: 'career' | 'pro';
  category: string;
  duration: string;
  description: string;
  lowLabel: string;
  highLabel: string;
}

export interface SpecializedTestDetail extends SpecializedTestSummary {
  questions: { id: number; text: string; pole: 1 | -1 }[];
}

export interface SpecializedEvaluation {
  id?: string;
  slug: string;
  title: string;
  suite: 'career' | 'pro';
  score: number;
  lowLabel: string;
  highLabel: string;
  level: string;
  summary: string;
  actions: string[];
}

export interface AssessmentResponse {
  shareCode: string;
  gender: string;
  reportTier: 'free' | 'full';
  createdAt: string;
  feedbackRating?: number | null;
  feedbackComment?: string | null;
  evaluation: EvaluationResult;
  profile: PersonalityTypeProfile;
}

export interface User {
  id: string;
  email: string;
  name: string;
  gender: string;
}

export interface CommentItem {
  id: string;
  type_code: string;
  author_name: string;
  author_type: string;
  content: string;
  likes: number;
  created_at: string;
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  content: string[];
}
