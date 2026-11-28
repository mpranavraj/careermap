export type AssessmentType = 'career' | 'wellbeing' | 'free_sample';

export interface DimensionScore {
  dimension: string;
  label: string;
  score: number;
  maxScore: number;
}

export interface CareerFit {
  pathway: string;
  label: string;
  percentile: number;
  description: string;
}

export interface RiskFlag {
  dimension: string;
  label: string;
  level: 'mild' | 'moderate' | 'urgent';
  note: string;
}

export interface AssessmentResult {
  id: string;
  assessment_type: AssessmentType;
  respondent_name: string | null;
  respondent_email: string | null;
  respondent_age: number | null;
  dimension_scores: Record<string, number>;
  overall_score: number;
  career_fits: CareerFit[] | null;
  risk_flags: RiskFlag[] | null;
  recommendations: string[];
  created_at: string;
}

export interface AssessmentQuestion {
  id: string;
  dimension: string;
  text: string;
  options: { value: number; label: string }[];
}

export interface CareerPathway {
  id: string;
  name: string;
  icon: string;
  description: string;
  roles: string[];
  relatedDimensions: string[];
}

export interface SessionBooking {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  session_type: string;
  preferred_date: string | null;
  preferred_time: string | null;
  notes: string | null;
  status: string;
  created_at: string;
}
