import type {
  AssessmentResponse,
  CareerMappingResult,
  JobReadinessResult,
  Question,
  ScaleOption,
} from './psychometricTypes';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data as T;
}

export const psychometricApi = {
  // Pillar 1: Know Yourself
  getKnowYourselfQuestions: () =>
    request<{ totalQuestions: number; scaleOptions: ScaleOption[]; questions: Question[] }>('/api/questions'),

  submitKnowYourself: (answers: Record<number, number>, gender = 'Other') =>
    request<AssessmentResponse>('/api/assessments', {
      method: 'POST',
      body: JSON.stringify({ answers, gender, reportTier: 'full' }),
    }),

  getKnowYourselfResult: (shareCode: string) =>
    request<AssessmentResponse>(`/api/results/${encodeURIComponent(shareCode)}`),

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

  // Pillar 3: Career Mapping & Strengths DNA
  getCareerMappingQuestions: () =>
    request<{
      totalQuestions: number;
      scaleOptions: ScaleOption[];
      questions: { id: number; driverKey: string; text: string }[];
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
};
