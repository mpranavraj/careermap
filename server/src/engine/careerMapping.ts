export type High5Domain = 'Doing' | 'Feeling' | 'Motivating' | 'Thinking';
export type CliftonDomain = 'Executing' | 'Influencing' | 'Relationship Building' | 'Strategic Thinking';

export interface High5StrengthDef {
  key: string;
  name: string;
  domain: High5Domain;
  description: string;
  cliftonLinks: string[]; // linked Clifton theme names
  careers: string[];
}

export interface CliftonThemeDef {
  name: string;
  domain: CliftonDomain;
  description: string;
}

export interface CareerQuestion {
  id: number;
  high5Key: string;
  text: string;
}

export interface RankedHigh5 {
  rank: number;
  key: string;
  name: string;
  domain: High5Domain;
  score: number;
  description: string;
}

export interface RankedClifton {
  rank: number;
  name: string;
  domain: CliftonDomain;
  score: number;
  description: string;
}

export interface CareerMappingResult {
  certificateId: string;
  candidateName: string;
  assessedAt: string;
  top5High5: RankedHigh5[];
  all20High5: RankedHigh5[];
  high5DomainProfile: Record<High5Domain, number>;
  archetypeStyle: 'Specialist' | 'Balanced Generalist';
  top5Clifton: RankedClifton[];
  all34Clifton: RankedClifton[];
  cliftonDomainProfile: Record<CliftonDomain, number>;
  recommendedCareers: { title: string; fitScore: number; why: string }[];
  idealEnvironment: string[];
  blindSpots: string[];
}

export const HIGH5_STRENGTHS: High5StrengthDef[] = [
  // DOING (5)
  {
    key: 'deliverer',
    name: 'Deliverer',
    domain: 'Doing',
    description: 'Deliverers follow through on commitments relentlessly and take pride in turning promises into finished outcomes.',
    cliftonLinks: ['Responsibility', 'Achiever'],
    careers: ['Operations Manager', 'Program Manager', 'Supply Chain Lead'],
  },
  {
    key: 'problem_solver',
    name: 'Problem Solver',
    domain: 'Doing',
    description: 'Problem Solvers get energized by diagnosing bottlenecks, fixing broken systems, and restoring momentum.',
    cliftonLinks: ['Restorative', 'Deliberative'],
    careers: ['Site Reliability Engineer', 'Management Consultant', 'Turnaround Lead'],
  },
  {
    key: 'time_keeper',
    name: 'Time Keeper',
    domain: 'Doing',
    description: 'Time Keepers thrive on structure, deadlines, and crisp scheduling so teams hit milestones without chaos.',
    cliftonLinks: ['Discipline', 'Consistency'],
    careers: ['Project Director', 'Financial Controller', 'Scrum Master'],
  },
  {
    key: 'believer',
    name: 'Believer',
    domain: 'Doing',
    description: 'Believers are anchored by unwavering core values and do their best work when the mission matters deeply.',
    cliftonLinks: ['Belief', 'Connectedness'],
    careers: ['ESG & Impact Strategist', 'Nonprofit Director', 'Ethics & Policy Lead'],
  },
  {
    key: 'focus_expert',
    name: 'Focus Expert',
    domain: 'Doing',
    description: 'Focus Experts lock onto clear priorities, filter out distractions, and drive straight to the target.',
    cliftonLinks: ['Focus', 'Arranger'],
    careers: ['Principal Engineer', 'Product Delivery Lead', 'Portfolio Manager'],
  },

  // FEELING (5)
  {
    key: 'empathizer',
    name: 'Empathizer',
    domain: 'Feeling',
    description: 'Empathizers intuitively sense what others are feeling and build deep, unspoken trust across teams.',
    cliftonLinks: ['Empathy', 'Relator'],
    careers: ['UX Researcher', 'Clinical Counselor', 'People Partner'],
  },
  {
    key: 'coach',
    name: 'Coach',
    domain: 'Feeling',
    description: 'Coaches love discovering the potential in people and supporting others’ personal growth. It’s hard for them to accept when this potential is being wasted.',
    cliftonLinks: ['Developer', 'Individualization'],
    careers: ['Executive Coach', 'Engineering Manager', 'Talent Development Lead'],
  },
  {
    key: 'optimist',
    name: 'Optimist',
    domain: 'Feeling',
    description: 'Optimists bring contagious energy, spot possibilities in setbacks, and lift team morale when stakes are high.',
    cliftonLinks: ['Positivity', 'Includer'],
    careers: ['Customer Success Director', 'Community Lead', 'Brand Evangelist'],
  },
  {
    key: 'peace_keeper',
    name: 'Peace Keeper',
    domain: 'Feeling',
    description: 'Peace Keepers de-escalate friction, find common ground, and keep diverse groups pulling in the same direction.',
    cliftonLinks: ['Harmony', 'Adaptability'],
    careers: ['Mediator', 'Cross-Functional PM', 'Partnership Manager'],
  },
  {
    key: 'storyteller',
    name: 'Storyteller',
    domain: 'Feeling',
    description: 'Storytellers are masters of communication. They like to host events, speak in public and be heard, thriving when expressing ideas through words.',
    cliftonLinks: ['Communication', 'Woo'],
    careers: ['Product Marketing Lead', 'Keynote Speaker', 'Journalist & Host'],
  },

  // MOTIVATING (5)
  {
    key: 'catalyst',
    name: 'Catalyst',
    domain: 'Motivating',
    description: 'Catalysts spark action, turn hesitation into momentum, and love launching zero-to-one initiatives.',
    cliftonLinks: ['Activator', 'Adaptability'],
    careers: ['Startup Founder', '0-to-1 Product Manager', 'Growth Lead'],
  },
  {
    key: 'commander',
    name: 'Commander',
    domain: 'Motivating',
    description: 'Commanders step up naturally to take charge, make decisive calls, and bring clarity to ambiguous rooms.',
    cliftonLinks: ['Command', 'Self-Assurance'],
    careers: ['Chief Operating Officer', 'Trial Attorney', 'General Manager'],
  },
  {
    key: 'self_believer',
    name: 'Self-Believer',
    domain: 'Motivating',
    description: 'Self-Believers trust their internal compass, stay steady under skepticism, and back bold convictions.',
    cliftonLinks: ['Self-Assurance', 'Significance'],
    careers: ['Venture Founder', 'Independent Strategist', 'Executive Advisor'],
  },
  {
    key: 'winner',
    name: 'Winner',
    domain: 'Motivating',
    description: 'Winners thrive on clear scoreboards, competitive benchmarks, and pushing standards from good to elite.',
    cliftonLinks: ['Competition', 'Maximizer'],
    careers: ['Enterprise Sales Lead', 'Investment Banker', 'Competitive Strategist'],
  },
  {
    key: 'chief',
    name: 'Chief',
    domain: 'Motivating',
    description: 'Chiefs unify teams, take ultimate responsibility for group outcomes, and steer people toward shared excellence.',
    cliftonLinks: ['Significance', 'Arranger'],
    careers: ['VP of Engineering', 'Managing Director', 'Head of Product'],
  },

  // THINKING (5)
  {
    key: 'analyst',
    name: 'Analyst',
    domain: 'Thinking',
    description: 'Analysts get energized when searching for simplicity and clarity within a large amount of data, preferring proven facts and logic.',
    cliftonLinks: ['Analytical', 'Deliberative'],
    careers: ['Data Scientist', 'Quantitative Analyst', 'Systems Architect'],
  },
  {
    key: 'brainstormer',
    name: 'Brainstormer',
    domain: 'Thinking',
    description: 'Brainstormers get excited when asked to come up with ideas where the sky’s the limit, connecting seemingly unconnectable concepts.',
    cliftonLinks: ['Ideation', 'Futuristic'],
    careers: ['Creative Director', 'Innovation Strategist', 'AI Product Designer'],
  },
  {
    key: 'strategist',
    name: 'Strategist',
    domain: 'Thinking',
    description: 'Strategists zoom out to see the whole chessboard, filter clutter, and spot the highest-leverage path forward.',
    cliftonLinks: ['Strategic', 'Futuristic'],
    careers: ['Chief Strategy Officer', 'Management Consultant', 'Venture Capitalist'],
  },
  {
    key: 'thinker',
    name: 'Thinker',
    domain: 'Thinking',
    description: 'Thinkers enjoy deep contemplation, first-principles reasoning, and exploring complex philosophical or technical models.',
    cliftonLinks: ['Intellection', 'Context'],
    careers: ['Research Scientist', 'Policy Architect', 'Principal Philosopher / Author'],
  },
  {
    key: 'philomath',
    name: 'Philomath',
    domain: 'Thinking',
    description: 'Philomaths love learning. They explore many interests, follow new paths and acquire as much knowledge as possible.',
    cliftonLinks: ['Learner', 'Input'],
    careers: ['AI Researcher', 'Technical Educator', 'Venture Analyst'],
  },
];

export const CLIFTON_34_THEMES: CliftonThemeDef[] = [
  // Executing (9)
  { name: 'Achiever', domain: 'Executing', description: 'Constant drive for tangible daily accomplishment and stamina.' },
  { name: 'Arranger', domain: 'Executing', description: 'Orchestrating people and variables for peak operational efficiency.' },
  { name: 'Belief', domain: 'Executing', description: 'Unchanging core values that anchor purpose and ethics.' },
  { name: 'Consistency', domain: 'Executing', description: 'Commitment to fairness, clear rules, and repeatable systems.' },
  { name: 'Deliberative', domain: 'Executing', description: 'Careful risk anticipation and thorough decision vetting.' },
  { name: 'Discipline', domain: 'Executing', description: 'Precision, timelines, and structured routine.' },
  { name: 'Focus', domain: 'Executing', description: 'Clear direction, prioritization, and staying on course.' },
  { name: 'Responsibility', domain: 'Executing', description: 'Psychological ownership and unwavering follow-through.' },
  { name: 'Restorative', domain: 'Executing', description: 'Diagnosing root causes and fixing broken systems.' },
  // Influencing (8)
  { name: 'Activator', domain: 'Influencing', description: 'Turning ideas into immediate action and momentum.' },
  { name: 'Command', domain: 'Influencing', description: 'Stepping up decisively and bringing clarity in tense moments.' },
  { name: 'Communication', domain: 'Influencing', description: 'Bringing ideas to life through vivid storytelling and speech.' },
  { name: 'Competition', domain: 'Influencing', description: 'Measuring progress against benchmarks and striving to win.' },
  { name: 'Maximizer', domain: 'Influencing', description: 'Transforming strong capabilities into world-class excellence.' },
  { name: 'Self-Assurance', domain: 'Influencing', description: 'Deep confidence in judgment and independent direction.' },
  { name: 'Significance', domain: 'Influencing', description: 'Desire for meaningful impact and visible recognition.' },
  { name: 'Woo', domain: 'Influencing', description: 'Winning others over and energizing new social connections.' },
  // Relationship Building (9)
  { name: 'Adaptability', domain: 'Relationship Building', description: 'Thriving in the present moment and flexing smoothly.' },
  { name: 'Connectedness', domain: 'Relationship Building', description: 'Seeing larger meaning and threads uniting people.' },
  { name: 'Developer', domain: 'Relationship Building', description: 'Spotting and cultivating hidden potential in others.' },
  { name: 'Empathy', domain: 'Relationship Building', description: 'Intuitively sensing and honoring others’ emotional reality.' },
  { name: 'Harmony', domain: 'Relationship Building', description: 'Seeking practical consensus and reducing needless friction.' },
  { name: 'Includer', domain: 'Relationship Building', description: 'Expanding the circle so everyone feels welcomed and heard.' },
  { name: 'Individualization', domain: 'Relationship Building', description: 'Understanding what makes each person uniquely effective.' },
  { name: 'Positivity', domain: 'Relationship Building', description: 'Contagious enthusiasm that uplifts rooms and teams.' },
  { name: 'Relator', domain: 'Relationship Building', description: 'Building deep, high-trust long-term relationships.' },
  // Strategic Thinking (8)
  { name: 'Analytical', domain: 'Strategic Thinking', description: 'Insisting on data, proof, and objective cause-and-effect.' },
  { name: 'Context', domain: 'Strategic Thinking', description: 'Understanding the present by studying past blueprints.' },
  { name: 'Futuristic', domain: 'Strategic Thinking', description: 'Painting vivid, inspiring pictures of what could be.' },
  { name: 'Ideation', domain: 'Strategic Thinking', description: 'Connecting unexpected concepts into original ideas.' },
  { name: 'Input', domain: 'Strategic Thinking', description: 'Collecting, curating, and archiving valuable knowledge.' },
  { name: 'Intellection', domain: 'Strategic Thinking', description: 'Deep introspection and love of rigorous mental inquiry.' },
  { name: 'Learner', domain: 'Strategic Thinking', description: 'Energized by the continuous process of mastering new skills.' },
  { name: 'Strategic', domain: 'Strategic Thinking', description: 'Sorting through clutter to spot the optimal path forward.' },
];

export const CAREER_QUESTIONS: CareerQuestion[] = HIGH5_STRENGTHS.flatMap((s, idx) => [
  {
    id: idx * 2 + 1,
    high5Key: s.key,
    text:
      s.key === 'analyst'
        ? 'You get energized when searching for simplicity and clarity inside large amounts of data.'
        : s.key === 'storyteller'
          ? 'You love speaking, hosting, or framing ideas into vivid stories that captivate an audience.'
          : s.key === 'philomath'
            ? 'You constantly explore new topics and acquire knowledge simply for the joy of learning.'
            : s.key === 'brainstormer'
              ? 'You get excited when asked to generate sky’s-the-limit ideas and connect unrelated concepts.'
              : s.key === 'coach'
                ? 'You love discovering hidden potential in people and helping them grow.'
                : `You naturally lean into ${s.name.toLowerCase()} behaviors: ${s.description.charAt(0).toLowerCase() + s.description.slice(1)}`,
  },
  {
    id: idx * 2 + 2,
    high5Key: s.key,
    text: `In team projects, peers consistently rely on you for ${s.name.toLowerCase()}-driven impact (${s.cliftonLinks.join(' & ')}).`,
  },
]);

export function evaluateCareerMapping(
  answers: Record<number, number>,
  candidateName?: string
): CareerMappingResult {
  const high5Raw: Record<string, number[]> = {};
  for (const q of CAREER_QUESTIONS) {
    const val = Math.max(-3, Math.min(3, Number(answers[q.id] ?? 0)));
    if (!high5Raw[q.high5Key]) high5Raw[q.high5Key] = [];
    high5Raw[q.high5Key].push(val);
  }

  const scoredHigh5 = HIGH5_STRENGTHS.map((def, i) => {
    const vals = high5Raw[def.key] || [0];
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length; // -3..+3
    // Tiny deterministic tie-breaker so rankings are always crisp
    const score = Math.max(5, Math.min(99, Math.round(50 + (avg / 3) * 46 + (20 - i) * 0.05)));
    return { ...def, score };
  }).sort((a, b) => b.score - a.score);

  const all20High5: RankedHigh5[] = scoredHigh5.map((s, idx) => ({
    rank: idx + 1,
    key: s.key,
    name: s.name,
    domain: s.domain,
    score: s.score,
    description: s.description,
  }));

  const top5High5 = all20High5.slice(0, 5);

  const h5Domains: Record<High5Domain, number> = { Doing: 0, Feeling: 0, Motivating: 0, Thinking: 0 };
  scoredHigh5.forEach((s) => {
    h5Domains[s.domain] += s.score;
  });
  (Object.keys(h5Domains) as High5Domain[]).forEach((d) => {
    h5Domains[d] = Math.round(h5Domains[d] / 5);
  });

  const topDomainsCount = new Set(top5High5.map((t) => t.domain)).size;
  const archetypeStyle = topDomainsCount <= 2 ? 'Specialist' : 'Balanced Generalist';

  // Project scores onto all 34 CliftonStrengths themes
  const cliftonBuckets: Record<string, number[]> = {};
  scoredHigh5.forEach((s) => {
    s.cliftonLinks.forEach((theme) => {
      if (!cliftonBuckets[theme]) cliftonBuckets[theme] = [];
      cliftonBuckets[theme].push(s.score);
    });
  });

  const scoredClifton = CLIFTON_34_THEMES.map((t, idx) => {
    const linked = cliftonBuckets[t.name];
    const domainFallback =
      t.domain === 'Executing'
        ? h5Domains.Doing
        : t.domain === 'Influencing'
          ? h5Domains.Motivating
          : t.domain === 'Relationship Building'
            ? h5Domains.Feeling
            : h5Domains.Thinking;
    const baseScore = linked ? linked.reduce((a, b) => a + b, 0) / linked.length : domainFallback;
    const score = Math.max(10, Math.min(99, Math.round(baseScore - (idx % 3) * 1.5)));
    return { ...t, score };
  }).sort((a, b) => b.score - a.score);

  const all34Clifton: RankedClifton[] = scoredClifton.map((c, idx) => ({
    rank: idx + 1,
    name: c.name,
    domain: c.domain,
    score: c.score,
    description: c.description,
  }));

  const top5Clifton = all34Clifton.slice(0, 5);

  const cliftonDomainProfile: Record<CliftonDomain, number> = {
    Executing: 0,
    Influencing: 0,
    'Relationship Building': 0,
    'Strategic Thinking': 0,
  };
  const counts: Record<CliftonDomain, number> = {
    Executing: 0,
    Influencing: 0,
    'Relationship Building': 0,
    'Strategic Thinking': 0,
  };
  scoredClifton.forEach((c) => {
    cliftonDomainProfile[c.domain] += c.score;
    counts[c.domain]++;
  });
  (Object.keys(cliftonDomainProfile) as CliftonDomain[]).forEach((d) => {
    cliftonDomainProfile[d] = Math.round(cliftonDomainProfile[d] / counts[d]);
  });

  // Aggregate top recommended careers from Top 5 HIGH5 strengths
  const careerMap = new Map<string, { score: number; reasons: string[] }>();
  top5High5.forEach((top, i) => {
    const def = HIGH5_STRENGTHS.find((d) => d.key === top.key);
    if (!def) return;
    def.careers.forEach((c) => {
      const prev = careerMap.get(c) || { score: 0, reasons: [] };
      prev.score += (5 - i) * 18 + top.score * 0.2;
      prev.reasons.push(top.name);
      careerMap.set(c, prev);
    });
  });

  const recommendedCareers = Array.from(careerMap.entries())
    .sort((a, b) => b[1].score - a[1].score)
    .slice(0, 8)
    .map(([title, info]) => ({
      title,
      fitScore: Math.min(98, Math.max(72, Math.round(70 + info.score * 0.25))),
      why: `Powered by ${info.reasons.join(' + ')}`,
    }));

  const idealEnvironment = [
    `Roles that reward ${top5High5[0].name} (${top5High5[0].domain}) and ${top5High5[1].name} (${top5High5[1].domain}) daily`,
    `Strong alignment with ${top5Clifton[0].domain} and ${top5Clifton[1].domain} team culture`,
    archetypeStyle === 'Specialist'
      ? 'Deep specialist track where you can double down on your signature domain'
      : 'Cross-functional generalist role bridging multiple domains',
  ];

  const lowestDomain = (Object.entries(h5Domains).sort((a, b) => a[1] - b[1])[0] || ['Doing', 50])[0];
  const blindSpots = [
    `Lower natural pull toward ${lowestDomain} tasks—partner with teammates strong in ${lowestDomain}`,
    `Guard against overusing ${top5High5[0].name} under stress`,
    `Keep your Top 5 CliftonThemes (${top5Clifton.map((c) => c.name).slice(0, 3).join(', ')}) aimed at measurable outcomes`,
  ];

  return {
    certificateId: `CM-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`,
    candidateName: candidateName || 'Candidate',
    assessedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
    top5High5,
    all20High5,
    high5DomainProfile: h5Domains,
    archetypeStyle,
    top5Clifton,
    all34Clifton,
    cliftonDomainProfile,
    recommendedCareers,
    idealEnvironment,
    blindSpots,
  };
}
