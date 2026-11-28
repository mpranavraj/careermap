import { Router, Response } from 'express';
import { nanoid } from 'nanoid';
import { db } from '../db.js';
import { QUESTIONS, SCALE_OPTIONS } from '../engine/questions.js';
import { evaluateAnswers, EvaluationResult, getRole, getStrategy } from '../engine/scoring.js';
import { compareProfiles } from '../engine/compare.js';
import { PERSONALITY_TYPES, TYPES_BY_CODE } from '../data/types.js';
import { ARTICLES, ARTICLE_CATEGORIES } from '../data/articles.js';
import { SPECIALIZED_TESTS, SPECIALIZED_BY_SLUG, evaluateSpecializedTest } from '../data/specializedTests.js';
import { JR_QUESTIONS, evaluateJobReadiness } from '../engine/jobReadiness.js';
import { CAREER_QUESTIONS, evaluateCareerMapping } from '../engine/careerMapping.js';
import type { AuthRequest } from './auth.js';

export const apiRouter = Router();

// 1. Questionnaire
apiRouter.get('/questions', (_req, res: Response) => {
  res.json({
    totalQuestions: QUESTIONS.length,
    totalSteps: 10,
    questionsPerStep: 6,
    scaleOptions: SCALE_OPTIONS,
    questions: QUESTIONS.map(({ id, step, text }) => ({ id, step, text })),
  });
});

// 2. Submit assessment
apiRouter.post('/assessments', (req: AuthRequest, res: Response) => {
  const { answers, email, gender, reportTier } = req.body ?? {};
  if (!answers || typeof answers !== 'object') {
    res.status(400).json({ error: 'Answers object is required.' });
    return;
  }

  const normalizedAnswers: Record<number, number> = {};
  for (const q of QUESTIONS) {
    const val = answers[q.id] ?? answers[String(q.id)];
    if (val === undefined || val === null || Number.isNaN(Number(val))) {
      res.status(400).json({ error: `Missing answer for question ${q.id}.` });
      return;
    }
    normalizedAnswers[q.id] = Math.max(-3, Math.min(3, Math.round(Number(val))));
  }

  const evaluation = evaluateAnswers(normalizedAnswers);
  const id = nanoid(12);
  const shareCode = nanoid(9).toLowerCase();
  const now = new Date().toISOString();
  const tier = reportTier === 'full' ? 'full' : 'free';

  db.prepare(
    `INSERT INTO assessments
      (id, share_code, user_id, email, gender, report_tier, type_code, variant, full_code, role, strategy, answers_json, result_json, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    shareCode,
    req.user?.id ?? null,
    email ? String(email).trim() : req.user?.email ?? null,
    gender || req.user?.gender || 'Other',
    tier,
    evaluation.typeCode,
    evaluation.variant,
    evaluation.fullCode,
    evaluation.role,
    evaluation.strategy,
    JSON.stringify(normalizedAnswers),
    JSON.stringify(evaluation),
    now
  );

  const profile = TYPES_BY_CODE[evaluation.typeCode];
  res.status(201).json({
    shareCode,
    reportTier: tier,
    gender: gender || req.user?.gender || 'Other',
    createdAt: now,
    evaluation,
    profile,
  });
});

// 3. Get assessment by shareCode
apiRouter.get('/results/:shareCode', (req, res: Response) => {
  const { shareCode } = req.params;
  const row = db
    .prepare('SELECT * FROM assessments WHERE share_code = ?')
    .get(shareCode) as
    | {
        id: string;
        share_code: string;
        email: string | null;
        gender: string;
        report_tier: string;
        type_code: string;
        result_json: string;
        feedback_rating: number | null;
        feedback_comment: string | null;
        created_at: string;
      }
    | undefined;

  if (!row) {
    res.status(404).json({ error: 'Assessment result not found.' });
    return;
  }

  const evaluation = JSON.parse(row.result_json) as EvaluationResult;
  const profile = TYPES_BY_CODE[row.type_code];

  res.json({
    shareCode: row.share_code,
    gender: row.gender,
    reportTier: row.report_tier,
    createdAt: row.created_at,
    feedbackRating: row.feedback_rating,
    feedbackComment: row.feedback_comment,
    evaluation,
    profile,
  });
});

// 4. Unlock full report (simulated instant upgrade)
apiRouter.post('/results/:shareCode/unlock', (req, res: Response) => {
  const { shareCode } = req.params;
  const result = db
    .prepare("UPDATE assessments SET report_tier = 'full' WHERE share_code = ?")
    .run(shareCode);
  if (result.changes === 0) {
    res.status(404).json({ error: 'Result not found.' });
    return;
  }
  res.json({ ok: true, reportTier: 'full' });
});

// 5. Submit feedback
apiRouter.post('/results/:shareCode/feedback', (req, res: Response) => {
  const { shareCode } = req.params;
  const { rating, comment } = req.body ?? {};
  const numRating = Math.max(1, Math.min(5, Number(rating) || 5));
  const result = db
    .prepare('UPDATE assessments SET feedback_rating = ?, feedback_comment = ? WHERE share_code = ?')
    .run(numRating, comment ? String(comment).slice(0, 500) : null, shareCode);

  if (result.changes === 0) {
    res.status(404).json({ error: 'Result not found.' });
    return;
  }
  res.json({ ok: true, rating: numRating });
});

// 6. Forget me / delete result
apiRouter.delete('/results/:shareCode', (req, res: Response) => {
  const { shareCode } = req.params;
  db.prepare('DELETE FROM assessments WHERE share_code = ?').run(shareCode);
  res.json({ ok: true });
});

// 7. Personality types directory
apiRouter.get('/types', (_req, res: Response) => {
  res.json({
    types: PERSONALITY_TYPES.map((t) => ({
      code: t.code,
      name: t.name,
      role: t.role,
      tagline: t.tagline,
      populationShare: t.populationShare,
    })),
  });
});

// 8. Single personality type full 8-section profile + comments
apiRouter.get('/types/:code', (req, res: Response) => {
  const code = String(req.params.code).toUpperCase().replace(/-[AT]$/, '');
  const profile = TYPES_BY_CODE[code];
  if (!profile) {
    res.status(404).json({ error: 'Personality type not found.' });
    return;
  }

  const comments = db
    .prepare('SELECT * FROM comments WHERE type_code = ? ORDER BY created_at DESC LIMIT 50')
    .all(code);

  res.json({ profile, comments });
});

apiRouter.post('/types/:code/comments', (req: AuthRequest, res: Response) => {
  const code = String(req.params.code).toUpperCase().replace(/-[AT]$/, '');
  if (!TYPES_BY_CODE[code]) {
    res.status(404).json({ error: 'Personality type not found.' });
    return;
  }
  const { authorName, authorType, content } = req.body ?? {};
  if (!content || String(content).trim().length < 2) {
    res.status(400).json({ error: 'Comment content is required.' });
    return;
  }

  const id = nanoid(10);
  const now = new Date().toISOString();
  const safeName = (authorName || req.user?.name || 'Anonymous Explorer').toString().slice(0, 40);
  const safeType = (authorType || `${code}-A`).toString().toUpperCase().slice(0, 8);

  db.prepare(
    'INSERT INTO comments (id, type_code, author_name, author_type, content, likes, created_at) VALUES (?, ?, ?, ?, ?, 0, ?)'
  ).run(id, code, safeName, safeType, String(content).trim().slice(0, 600), now);

  res.status(201).json({
    id,
    type_code: code,
    author_name: safeName,
    author_type: safeType,
    content: String(content).trim().slice(0, 600),
    likes: 0,
    created_at: now,
  });
});

apiRouter.post('/comments/:id/like', (req, res: Response) => {
  const { id } = req.params;
  db.prepare('UPDATE comments SET likes = likes + 1 WHERE id = ?').run(id);
  const row = db.prepare('SELECT likes FROM comments WHERE id = ?').get(id) as { likes: number } | undefined;
  res.json({ likes: row?.likes ?? 0 });
});

// 9. Compare two profiles (by shareCode OR typeCode like ENTJ-A)
function syntheticEvalFromType(fullCodeRaw: string): EvaluationResult | null {
  const clean = fullCodeRaw.trim().toUpperCase();
  const match = clean.match(/^([EI][NS][TF][JP])(?:-([AT]))?$/);
  if (!match) return null;
  const base = match[1];
  const variant = (match[2] as 'A' | 'T') || 'A';

  const makeDim = (
    dim: 'mind' | 'energy' | 'nature' | 'tactics' | 'identity',
    title: string,
    desc: string,
    lCode: string,
    rCode: string,
    lLabel: string,
    rLabel: string,
    isLeft: boolean
  ) => {
    const leftPercent = isLeft ? 74 : 26;
    const rightPercent = 100 - leftPercent;
    return {
      dimension: dim,
      title,
      bigFiveEquivalent: title,
      description: desc,
      leftCode: lCode,
      rightCode: rCode,
      leftLabel: lLabel,
      rightLabel: rLabel,
      leftPercent,
      rightPercent,
      dominantCode: isLeft ? lCode : rCode,
      dominantLabel: isLeft ? lLabel : rLabel,
      dominantPercent: 74,
      confidenceMargin: 4,
      isBorderline: false,
      consistencyScore: 86,
      facets: [],
      intensity: 'Strong' as const,
      explanation: `Representative ${isLeft ? lLabel : rLabel} baseline for ${base}-${variant}.`,
    };
  };

  return {
    typeCode: base,
    variant,
    fullCode: `${base}-${variant}`,
    role: getRole(base),
    strategy: getStrategy(base[0], variant),
    dimensions: {
      mind: makeDim('mind', 'Mind', 'Social energy', 'E', 'I', 'Extraverted', 'Introverted', base[0] === 'E'),
      energy: makeDim('energy', 'Energy', 'Information processing', 'N', 'S', 'Intuitive', 'Observant', base[1] === 'N'),
      nature: makeDim('nature', 'Nature', 'Decision-making', 'T', 'F', 'Thinking', 'Feeling', base[2] === 'T'),
      tactics: makeDim('tactics', 'Tactics', 'Planning & structure', 'J', 'P', 'Judging', 'Prospecting', base[3] === 'J'),
      identity: makeDim('identity', 'Identity', 'Stress & confidence', 'A', 'T', 'Assertive', 'Turbulent', variant === 'A'),
    },
    influentialTraits: [],
    bigFive: {
      extraversion: base[0] === 'E' ? 74 : 26,
      openness: base[1] === 'N' ? 74 : 26,
      agreeableness: base[2] === 'F' ? 74 : 26,
      conscientiousness: base[3] === 'J' ? 74 : 26,
      emotionalStability: variant === 'A' ? 74 : 26,
    },
    psychometrics: {
      overallConsistency: 86,
      neutralRate: 0,
      extremeRate: 0,
      responseStyle: 'Balanced & Nuanced',
      reliabilityNote: `Representative baseline for ${base}-${variant}.`,
    },
  };
}

function resolveEvaluation(input: string): { label: string; evaluation: EvaluationResult } | null {
  const row = db
    .prepare('SELECT full_code, result_json FROM assessments WHERE share_code = ?')
    .get(input) as { full_code: string; result_json: string } | undefined;
  if (row) {
    return { label: `Result #${input}`, evaluation: JSON.parse(row.result_json) as EvaluationResult };
  }
  const synth = syntheticEvalFromType(input);
  if (synth) {
    return { label: synth.fullCode, evaluation: synth };
  }
  return null;
}

apiRouter.get('/compare', (req, res: Response) => {
  const aParam = String(req.query.a || 'INTJ-A');
  const bParam = String(req.query.b || 'ENFP-T');

  const resA = resolveEvaluation(aParam);
  const resB = resolveEvaluation(bParam);
  if (!resA || !resB) {
    res.status(400).json({ error: 'Provide valid share codes or personality codes (e.g. INTJ-A, ENFP-T).' });
    return;
  }

  const analysis = compareProfiles(resA.evaluation, resB.evaluation);
  res.json({
    personA: { label: resA.label, evaluation: resA.evaluation, profile: TYPES_BY_CODE[resA.evaluation.typeCode] },
    personB: { label: resB.label, evaluation: resB.evaluation, profile: TYPES_BY_CODE[resB.evaluation.typeCode] },
    analysis,
  });
});

// 10. Teams & Team Dynamics
apiRouter.get('/teams/:inviteCode', (req, res: Response) => {
  const code = String(req.params.inviteCode).toUpperCase();
  const team = db.prepare('SELECT * FROM teams WHERE invite_code = ?').get(code) as
    | { id: string; invite_code: string; name: string; owner_name: string; created_at: string }
    | undefined;

  if (!team) {
    res.status(404).json({ error: 'Team workspace not found.' });
    return;
  }

  const members = db
    .prepare('SELECT * FROM team_members WHERE team_id = ? ORDER BY joined_at ASC')
    .all(team.id) as {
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

  const roleCounts: Record<string, number> = { Analysts: 0, Diplomats: 0, Sentinels: 0, Explorers: 0 };
  let sumM = 0, sumE = 0, sumN = 0, sumT = 0, sumId = 0;

  members.forEach((m) => {
    const base = m.full_code.split('-')[0];
    const r = getRole(base);
    roleCounts[r] = (roleCounts[r] || 0) + 1;
    sumM += m.mind_pct;
    sumE += m.energy_pct;
    sumN += m.nature_pct;
    sumT += m.tactics_pct;
    sumId += m.identity_pct;
  });

  const n = Math.max(1, members.length);
  const averages = {
    mind: Math.round(sumM / n),
    energy: Math.round(sumE / n),
    nature: Math.round(sumN / n),
    tactics: Math.round(sumT / n),
    identity: Math.round(sumId / n),
  };

  res.json({ team, members, roleCounts, averages });
});

apiRouter.post('/teams', (req: AuthRequest, res: Response) => {
  const { name, ownerName } = req.body ?? {};
  if (!name) {
    res.status(400).json({ error: 'Team name is required.' });
    return;
  }
  const id = nanoid(10);
  const inviteCode = `NERIS-${nanoid(5).toUpperCase()}`;
  const now = new Date().toISOString();
  db.prepare('INSERT INTO teams (id, invite_code, name, owner_name, created_at) VALUES (?, ?, ?, ?, ?)').run(
    id,
    inviteCode,
    String(name).trim(),
    (ownerName || req.user?.name || 'Team Lead').toString(),
    now
  );
  res.status(201).json({ id, inviteCode, name: String(name).trim() });
});

apiRouter.post('/teams/:inviteCode/members', (req, res: Response) => {
  const code = String(req.params.inviteCode).toUpperCase();
  const team = db.prepare('SELECT id FROM teams WHERE invite_code = ?').get(code) as { id: string } | undefined;
  if (!team) {
    res.status(404).json({ error: 'Team not found.' });
    return;
  }

  const { name, roleTitle, fullCode, shareCode } = req.body ?? {};
  if (!name) {
    res.status(400).json({ error: 'Member name is required.' });
    return;
  }

  let resolvedCode = String(fullCode || 'INTJ-A').toUpperCase();
  let m = 50, e = 50, n = 50, t = 50, idPct = 50;

  if (shareCode) {
    const resolved = resolveEvaluation(String(shareCode));
    if (resolved) {
      resolvedCode = resolved.evaluation.fullCode;
      m = resolved.evaluation.dimensions.mind.leftPercent;
      e = resolved.evaluation.dimensions.energy.leftPercent;
      n = resolved.evaluation.dimensions.nature.leftPercent;
      t = resolved.evaluation.dimensions.tactics.leftPercent;
      idPct = resolved.evaluation.dimensions.identity.leftPercent;
    }
  } else {
    const synth = syntheticEvalFromType(resolvedCode);
    if (synth) {
      resolvedCode = synth.fullCode;
      m = synth.dimensions.mind.leftPercent;
      e = synth.dimensions.energy.leftPercent;
      n = synth.dimensions.nature.leftPercent;
      t = synth.dimensions.tactics.leftPercent;
      idPct = synth.dimensions.identity.leftPercent;
    }
  }

  const memberId = nanoid(10);
  db.prepare(
    'INSERT INTO team_members (id, team_id, name, role_title, full_code, mind_pct, energy_pct, nature_pct, tactics_pct, identity_pct, joined_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(
    memberId,
    team.id,
    String(name).trim(),
    String(roleTitle || 'Team Member').trim(),
    resolvedCode,
    m,
    e,
    n,
    t,
    idPct,
    new Date().toISOString()
  );

  res.status(201).json({ id: memberId, fullCode: resolvedCode });
});

// 11. Articles / Knowledge Base
apiRouter.get('/articles', (req, res: Response) => {
  const category = req.query.category ? String(req.query.category) : null;
  const q = req.query.q ? String(req.query.q).toLowerCase() : null;

  let filtered = ARTICLES;
  if (category && category !== 'All') {
    filtered = filtered.filter((a) => a.category === category);
  }
  if (q) {
    filtered = filtered.filter(
      (a) => a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q)
    );
  }
  res.json({ categories: ARTICLE_CATEGORIES, articles: filtered });
});

// 12. User profile & history
apiRouter.get('/profile', (req: AuthRequest, res: Response) => {
  if (!req.user) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }

  const assessments = db
    .prepare(
      'SELECT share_code, full_code, role, strategy, report_tier, created_at FROM assessments WHERE user_id = ? ORDER BY created_at DESC'
    )
    .all(req.user.id);

  res.json({ user: req.user, assessments });
});

// 13. Platform Stats
apiRouter.get('/stats', (_req, res: Response) => {
  const countRow = db.prepare('SELECT COUNT(*) as c FROM assessments').get() as { c: number };
  res.json({
    localAssessments: countRow.c,
    totalTestsBaseline: 1590000000 + countRow.c,
    testsTodayBaseline: 65420 + countRow.c,
    accuracyRating: '91.2%',
    supportedTypes: 16,
    questionsCount: QUESTIONS.length,
  });
});

// 14. Specialized Tests (Career Suite & Pro Suite)
apiRouter.get('/specialized', (req, res: Response) => {
  const suite = req.query.suite ? String(req.query.suite) : null;
  const list = suite ? SPECIALIZED_TESTS.filter((t) => t.suite === suite) : SPECIALIZED_TESTS;
  res.json({
    tests: list.map(({ slug, title, suite: s, category, duration, description, lowLabel, highLabel }) => ({
      slug,
      title,
      suite: s,
      category,
      duration,
      description,
      lowLabel,
      highLabel,
    })),
  });
});

apiRouter.get('/specialized/:slug', (req, res: Response) => {
  const test = SPECIALIZED_BY_SLUG[String(req.params.slug)];
  if (!test) {
    res.status(404).json({ error: 'Specialized test not found.' });
    return;
  }
  res.json({ test, scaleOptions: SCALE_OPTIONS });
});

apiRouter.post('/specialized/:slug/submit', (req: AuthRequest, res: Response) => {
  const test = SPECIALIZED_BY_SLUG[String(req.params.slug)];
  if (!test) {
    res.status(404).json({ error: 'Specialized test not found.' });
    return;
  }
  const { answers } = req.body ?? {};
  if (!answers || typeof answers !== 'object') {
    res.status(400).json({ error: 'Answers are required.' });
    return;
  }
  const result = evaluateSpecializedTest(test, answers);
  const id = nanoid(10);
  const now = new Date().toISOString();
  db.prepare(
    'INSERT INTO specialized_results (id, slug, user_id, score, level, result_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(id, test.slug, req.user?.id ?? null, result.score, result.level, JSON.stringify(result), now);

  res.status(201).json({ id, createdAt: now, ...result });
});

apiRouter.get('/specialized-history', (req: AuthRequest, res: Response) => {
  const rows = req.user
    ? db
        .prepare('SELECT id, slug, score, level, result_json, created_at FROM specialized_results WHERE user_id = ? ORDER BY created_at DESC LIMIT 20')
        .all(req.user.id)
    : db
        .prepare('SELECT id, slug, score, level, result_json, created_at FROM specialized_results ORDER BY created_at DESC LIMIT 10')
        .all();
  res.json({ history: rows });
});

// 15. Pillar 2: Job Readiness Scale (18-Trait STEN Assessment)
apiRouter.get('/job-readiness/questions', (_req, res: Response) => {
  res.json({
    totalQuestions: JR_QUESTIONS.length,
    scaleOptions: SCALE_OPTIONS,
    questions: JR_QUESTIONS,
  });
});

apiRouter.post('/job-readiness/submit', (req: AuthRequest, res: Response) => {
  const { answers, meta } = req.body ?? {};
  if (!answers || typeof answers !== 'object') {
    res.status(400).json({ error: 'Answers object is required.' });
    return;
  }
  const result = evaluateJobReadiness(answers, meta);
  const id = nanoid(12);
  const shareCode = nanoid(9).toLowerCase();
  const now = new Date().toISOString();

  db.prepare(
    'INSERT INTO job_readiness_results (id, share_code, user_id, candidate_name, trait_fit_score, overall_band, result_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(id, shareCode, req.user?.id ?? null, result.candidateName, result.traitFitScore, result.overallBand, JSON.stringify(result), now);

  res.status(201).json({ shareCode, result });
});

apiRouter.get('/job-readiness/results/:shareCode', (req, res: Response) => {
  const row = db
    .prepare('SELECT share_code, result_json FROM job_readiness_results WHERE share_code = ?')
    .get(req.params.shareCode) as { share_code: string; result_json: string } | undefined;
  if (!row) {
    res.status(404).json({ error: 'Job Readiness report not found.' });
    return;
  }
  res.json({ shareCode: row.share_code, result: JSON.parse(row.result_json) });
});

// 16. Pillar 3: Career Mapping (HIGH5 20 Strengths + CliftonStrengths 34 Themes)
apiRouter.get('/career-mapping/questions', (_req, res: Response) => {
  res.json({
    totalQuestions: CAREER_QUESTIONS.length,
    scaleOptions: SCALE_OPTIONS,
    questions: CAREER_QUESTIONS,
  });
});

apiRouter.post('/career-mapping/submit', (req: AuthRequest, res: Response) => {
  const { answers, candidateName } = req.body ?? {};
  if (!answers || typeof answers !== 'object') {
    res.status(400).json({ error: 'Answers object is required.' });
    return;
  }
  const result = evaluateCareerMapping(answers, candidateName);
  const id = nanoid(12);
  const shareCode = nanoid(9).toLowerCase();
  const now = new Date().toISOString();

  db.prepare(
    'INSERT INTO career_mapping_results (id, share_code, user_id, candidate_name, top_high5, top_clifton, result_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(
    id,
    shareCode,
    req.user?.id ?? null,
    result.candidateName,
    result.top5Drivers.map((s) => s.name).join(', '),
    result.top10Competencies.slice(0, 5).map((c) => c.name).join(', '),
    JSON.stringify(result),
    now
  );

  res.status(201).json({ shareCode, result });
});

apiRouter.get('/career-mapping/results/:shareCode', (req, res: Response) => {
  const row = db
    .prepare('SELECT share_code, result_json FROM career_mapping_results WHERE share_code = ?')
    .get(req.params.shareCode) as { share_code: string; result_json: string } | undefined;
  if (!row) {
    res.status(404).json({ error: 'Career Mapping report not found.' });
    return;
  }
  res.json({ shareCode: row.share_code, result: JSON.parse(row.result_json) });
});
