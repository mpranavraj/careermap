import type {
  AssessmentResponse,
  Article,
  CareerMappingResult,
  CommentItem,
  JobReadinessResult,
  PersonalityTypeProfile,
  Question,
  ScaleOption,
  SpecializedEvaluation,
  SpecializedTestDetail,
  SpecializedTestSummary,
  User,
} from '../types';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const api = {
  getQuestions: () =>
    request<{
      totalQuestions: number;
      totalSteps: number;
      questionsPerStep: number;
      scaleOptions: ScaleOption[];
      questions: Question[];
    }>('/api/questions'),

  submitAssessment: (payload: {
    answers: Record<number, number>;
    email?: string;
    gender?: string;
    reportTier?: 'free' | 'full';
  }) =>
    request<AssessmentResponse>('/api/assessments', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getResult: (shareCode: string) => request<AssessmentResponse>(`/api/results/${shareCode}`),

  unlockResult: (shareCode: string) =>
    request<{ ok: boolean; reportTier: 'full' }>(`/api/results/${shareCode}/unlock`, { method: 'POST' }),

  submitFeedback: (shareCode: string, rating: number, comment?: string) =>
    request<{ ok: boolean }>(`/api/results/${shareCode}/feedback`, {
      method: 'POST',
      body: JSON.stringify({ rating, comment }),
    }),

  deleteResult: (shareCode: string) =>
    request<{ ok: boolean }>(`/api/results/${shareCode}`, { method: 'DELETE' }),

  getTypes: () =>
    request<{
      types: { code: string; name: string; role: string; tagline: string; populationShare: string }[];
    }>('/api/types'),

  getTypeProfile: (code: string) =>
    request<{ profile: PersonalityTypeProfile; comments: CommentItem[] }>(`/api/types/${code}`),

  postComment: (code: string, payload: { authorName: string; authorType: string; content: string }) =>
    request<CommentItem>(`/api/types/${code}/comments`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  likeComment: (id: string) =>
    request<{ likes: number }>(`/api/comments/${id}/like`, { method: 'POST' }),

  compare: (a: string, b: string) =>
    request<{
      personA: { label: string; evaluation: AssessmentResponse['evaluation']; profile: PersonalityTypeProfile };
      personB: { label: string; evaluation: AssessmentResponse['evaluation']; profile: PersonalityTypeProfile };
      analysis: {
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
      };
    }>(`/api/compare?a=${encodeURIComponent(a)}&b=${encodeURIComponent(b)}`),

  getTeam: (inviteCode: string) =>
    request<{
      team: { id: string; invite_code: string; name: string; owner_name: string; created_at: string };
      members: {
        id: string;
        name: string;
        role_title: string;
        full_code: string;
        mind_pct: number;
        energy_pct: number;
        nature_pct: number;
        tactics_pct: number;
        identity_pct: number;
      }[];
      roleCounts: Record<string, number>;
      averages: { mind: number; energy: number; nature: number; tactics: number; identity: number };
    }>(`/api/teams/${encodeURIComponent(inviteCode)}`),

  createTeam: (name: string, ownerName?: string) =>
    request<{ id: string; inviteCode: string; name: string }>('/api/teams', {
      method: 'POST',
      body: JSON.stringify({ name, ownerName }),
    }),

  addTeamMember: (
    inviteCode: string,
    payload: { name: string; roleTitle?: string; fullCode?: string; shareCode?: string }
  ) =>
    request<{ id: string; fullCode: string }>(`/api/teams/${encodeURIComponent(inviteCode)}/members`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getArticles: (category?: string, q?: string) => {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (q) params.set('q', q);
    return request<{ categories: string[]; articles: Article[] }>(`/api/articles?${params.toString()}`);
  },

  getStats: () =>
    request<{
      localAssessments: number;
      totalTestsBaseline: number;
      testsTodayBaseline: number;
      accuracyRating: string;
      supportedTypes: number;
      questionsCount: number;
    }>('/api/stats'),

  getSpecializedTests: (suite?: 'career' | 'pro') =>
    request<{ tests: SpecializedTestSummary[] }>(
      suite ? `/api/specialized?suite=${suite}` : '/api/specialized'
    ),

  getSpecializedTest: (slug: string) =>
    request<{ test: SpecializedTestDetail; scaleOptions: ScaleOption[] }>(
      `/api/specialized/${encodeURIComponent(slug)}`
    ),

  submitSpecializedTest: (slug: string, answers: Record<number, number>) =>
    request<SpecializedEvaluation>(`/api/specialized/${encodeURIComponent(slug)}/submit`, {
      method: 'POST',
      body: JSON.stringify({ answers }),
    }),

  getSpecializedHistory: () =>
    request<{
      history: { id: string; slug: string; score: number; level: string; result_json: string; created_at: string }[];
    }>('/api/specialized-history'),

  // Pillar 2: Job Readiness Scale
  getJobReadinessQuestions: () =>
    request<{
      totalQuestions: number;
      scaleOptions: ScaleOption[];
      questions: { id: number; traitKey: string; text: string; pole: 1 | -1 }[];
    }>('/api/job-readiness/questions'),

  submitJobReadiness: (answers: Record<number, number>, meta: Record<string, string>) =>
    request<{ shareCode: string; result: JobReadinessResult }>('/api/job-readiness/submit', {
      method: 'POST',
      body: JSON.stringify({ answers, meta }),
    }),

  getJobReadinessResult: (shareCode: string) =>
    request<{ shareCode: string; result: JobReadinessResult }>(
      `/api/job-readiness/results/${encodeURIComponent(shareCode)}`
    ),

  // Pillar 3: Career Mapping (HIGH5 + CliftonStrengths)
  getCareerMappingQuestions: () =>
    request<{
      totalQuestions: number;
      scaleOptions: ScaleOption[];
      questions: { id: number; high5Key: string; text: string }[];
    }>('/api/career-mapping/questions'),

  submitCareerMapping: (answers: Record<number, number>, candidateName: string) =>
    request<{ shareCode: string; result: CareerMappingResult }>('/api/career-mapping/submit', {
      method: 'POST',
      body: JSON.stringify({ answers, candidateName }),
    }),

  getCareerMappingResult: (shareCode: string) =>
    request<{ shareCode: string; result: CareerMappingResult }>(
      `/api/career-mapping/results/${encodeURIComponent(shareCode)}`
    ),

  me: () => request<{ user: User | null }>('/api/auth/me'),
  login: (email: string, password: string) =>
    request<{ user: User }>('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (name: string, email: string, password: string, gender: string) =>
    request<{ user: User }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, gender }),
    }),
  logout: () => request<{ ok: boolean }>('/api/auth/logout', { method: 'POST' }),
  getProfile: () =>
    request<{
      user: User;
      assessments: {
        share_code: string;
        full_code: string;
        role: string;
        strategy: string;
        report_tier: string;
        created_at: string;
      }[];
    }>('/api/profile'),
};
