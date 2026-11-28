export type TalentQuadrant = 'Execution' | 'Connection' | 'Influence' | 'Cognition';
export type RoleDomain = 'Delivery' | 'Influence & Drive' | 'Collaboration' | 'Strategy & Analysis';

export interface TalentDriverDef {
  key: string;
  name: string;
  quadrant: TalentQuadrant;
  description: string;
  competencyLinks: string[];
}

export interface RoleCompetencyDef {
  name: string;
  domain: RoleDomain;
  description: string;
}

export interface CareerQuestion {
  id: number;
  driverKey: string;
  text: string;
  pole: 1 | -1;
}

export interface CareerTrackDef {
  title: string;
  family: string;
  idealDrivers: Record<string, number>; // driverKey -> weight
  dayToDay: string;
  interviewPitch: string;
}

export interface RankedDriver {
  rank: number;
  key: string;
  name: string;
  quadrant: TalentQuadrant;
  score: number;
  description: string;
}

export interface RankedCompetency {
  rank: number;
  name: string;
  domain: RoleDomain;
  score: number;
  description: string;
}

export interface CareerMappingResult {
  certificateId: string;
  candidateName: string;
  assessedAt: string;
  consistencyScore: number;
  top5Drivers: RankedDriver[];
  all20Drivers: RankedDriver[];
  quadrantProfile: Record<TalentQuadrant, number>;
  archetypeStyle: 'Domain Specialist' | 'Multi-Domain Integrator';
  top10Competencies: RankedCompetency[];
  all34Competencies: RankedCompetency[];
  roleDomainProfile: Record<RoleDomain, number>;
  recommendedCareers: {
    title: string;
    family: string;
    fitScore: number;
    why: string;
    dayToDay: string;
    interviewPitch: string;
  }[];
  idealEnvironment: string[];
  teamPairing: string[];
  blindSpots: string[];
}

export const TALENT_DRIVERS: TalentDriverDef[] = [
  // EXECUTION (5)
  {
    key: 'deliverer',
    name: 'Execution Owner',
    quadrant: 'Execution',
    description: 'Follows through on commitments relentlessly and takes pride in turning promises into finished, high-reliability outcomes.',
    competencyLinks: ['Ownership', 'Drive'],
  },
  {
    key: 'problem_solver',
    name: 'Root-Cause Fixer',
    quadrant: 'Execution',
    description: 'Gets energized by diagnosing bottlenecks, troubleshooting broken systems, and restoring operational momentum.',
    competencyLinks: ['Diagnostics', 'Risk Vigilance'],
  },
  {
    key: 'time_keeper',
    name: 'Cadence Architect',
    quadrant: 'Execution',
    description: 'Thrives on structure, sequencing, and crisp scheduling so teams hit milestones predictably without last-minute chaos.',
    competencyLinks: ['Structured Planning', 'Process Equity'],
  },
  {
    key: 'believer',
    name: 'Principled Anchor',
    quadrant: 'Execution',
    description: 'Guided by unwavering core values and ethics; performs at peak capacity when the underlying mission matters.',
    competencyLinks: ['Core Conviction', 'Purpose Alignment'],
  },
  {
    key: 'focus_expert',
    name: 'Precision Finisher',
    quadrant: 'Execution',
    description: 'Locks onto clear priorities, filters out peripheral noise, and drives straight toward measurable targets.',
    competencyLinks: ['Deep Focus', 'Resource Orchestration'],
  },

  // CONNECTION (5)
  {
    key: 'empathizer',
    name: 'Empathic Sensor',
    quadrant: 'Connection',
    description: 'Intuitively reads emotional undercurrents and builds deep, unspoken psychological safety across teams.',
    competencyLinks: ['Emotional Attunement', 'Trusted Depth'],
  },
  {
    key: 'coach',
    name: 'Talent Multiplier',
    quadrant: 'Connection',
    description: 'Spots hidden potential in others and invests energy in helping teammates grow, stretch, and succeed.',
    competencyLinks: ['Talent Growth', 'Individual Calibration'],
  },
  {
    key: 'optimist',
    name: 'Momentum Uplifter',
    quadrant: 'Connection',
    description: 'Brings contagious resilience, reframes setbacks into possibilities, and lifts collective morale under pressure.',
    competencyLinks: ['Constructive Energy', 'Inclusive Reach'],
  },
  {
    key: 'peace_keeper',
    name: 'Alignment Builder',
    quadrant: 'Connection',
    description: 'De-escalates friction, surfaces shared ground, and keeps diverse stakeholders pulling in the same direction.',
    competencyLinks: ['Consensus Seeking', 'Fluid Adaptability'],
  },
  {
    key: 'storyteller',
    name: 'Narrative Communicator',
    quadrant: 'Connection',
    description: 'Translates complex ideas into vivid, memorable stories and thrives when speaking, hosting, or persuading.',
    competencyLinks: ['Articulate Storytelling', 'Social Magnetism'],
  },

  // INFLUENCE (5)
  {
    key: 'catalyst',
    name: 'Action Catalyst',
    quadrant: 'Influence',
    description: 'Sparks immediate motion, turns hesitation into momentum, and loves launching zero-to-one initiatives.',
    competencyLinks: ['Rapid Initiation', 'Fluid Adaptability'],
  },
  {
    key: 'commander',
    name: 'Decisive Commander',
    quadrant: 'Influence',
    description: 'Steps up naturally to take charge, make tough calls, and bring clarity to ambiguous or tense rooms.',
    competencyLinks: ['Executive Presence', 'Inner Conviction'],
  },
  {
    key: 'self_believer',
    name: 'Autonomous Pioneer',
    quadrant: 'Influence',
    description: 'Trusts their internal compass, stays steady under skepticism, and backs bold, independent convictions.',
    competencyLinks: ['Inner Conviction', 'Impact Drive'],
  },
  {
    key: 'winner',
    name: 'Peak Competitor',
    quadrant: 'Influence',
    description: 'Thrives on clear scoreboards, high benchmarks, and elevating performance from good to world-class.',
    competencyLinks: ['Benchmark Drive', 'Excellence Optimization'],
  },
  {
    key: 'chief',
    name: 'Steward Leader',
    quadrant: 'Influence',
    description: 'Unifies groups, assumes ultimate responsibility for collective outcomes, and steers teams toward shared excellence.',
    competencyLinks: ['Impact Drive', 'Resource Orchestration'],
  },

  // COGNITION (5)
  {
    key: 'analyst',
    name: 'Systems Analyst',
    quadrant: 'Cognition',
    description: 'Energized when searching for simplicity and truth inside complex data, preferring objective evidence and logic.',
    competencyLinks: ['Data Rigor', 'Risk Vigilance'],
  },
  {
    key: 'brainstormer',
    name: 'Divergent Ideator',
    quadrant: 'Cognition',
    description: 'Excited by open-ended invention, connecting seemingly unrelated concepts into original breakthroughs.',
    competencyLinks: ['Creative Synthesis', 'Future Vision'],
  },
  {
    key: 'strategist',
    name: 'Chessboard Strategist',
    quadrant: 'Cognition',
    description: 'Zooms out to see the entire system, filters noise, and identifies the highest-leverage path forward.',
    competencyLinks: ['Pattern Strategy', 'Future Vision'],
  },
  {
    key: 'thinker',
    name: 'First-Principles Thinker',
    quadrant: 'Cognition',
    description: 'Enjoys deep contemplation, conceptual modeling, and examining fundamental assumptions before acting.',
    competencyLinks: ['Deep Inquiry', 'Historical Context'],
  },
  {
    key: 'philomath',
    name: 'Continuous Learner',
    quadrant: 'Cognition',
    description: 'Driven by an insatiable curiosity to explore new domains, master skills, and synthesize broad knowledge.',
    competencyLinks: ['Learning Velocity', 'Knowledge Curation'],
  },
];

export const ROLE_COMPETENCIES: RoleCompetencyDef[] = [
  // Delivery (9)
  { name: 'Drive', domain: 'Delivery', description: 'Sustained stamina for tangible daily accomplishment.' },
  { name: 'Resource Orchestration', domain: 'Delivery', description: 'Aligning people and variables for maximum operational leverage.' },
  { name: 'Core Conviction', domain: 'Delivery', description: 'Unchanging ethical principles that anchor purpose.' },
  { name: 'Process Equity', domain: 'Delivery', description: 'Fairness, clear rules, and repeatable standards.' },
  { name: 'Risk Vigilance', domain: 'Delivery', description: 'Anticipating obstacles and vetting decisions thoroughly.' },
  { name: 'Structured Planning', domain: 'Delivery', description: 'Precision timelines, order, and predictable execution.' },
  { name: 'Deep Focus', domain: 'Delivery', description: 'Prioritizing critical paths without distraction.' },
  { name: 'Ownership', domain: 'Delivery', description: 'Psychological accountability and unwavering follow-through.' },
  { name: 'Diagnostics', domain: 'Delivery', description: 'Root-cause troubleshooting and restoring broken systems.' },
  // Influence & Drive (8)
  { name: 'Rapid Initiation', domain: 'Influence & Drive', description: 'Converting ideas into immediate momentum.' },
  { name: 'Executive Presence', domain: 'Influence & Drive', description: 'Decisive clarity and composure in high-stakes moments.' },
  { name: 'Articulate Storytelling', domain: 'Influence & Drive', description: 'Making complex concepts vivid and persuasive.' },
  { name: 'Benchmark Drive', domain: 'Influence & Drive', description: 'Measuring progress against elite standards to win.' },
  { name: 'Excellence Optimization', domain: 'Influence & Drive', description: 'Elevating strong capabilities into world-class craft.' },
  { name: 'Inner Conviction', domain: 'Influence & Drive', description: 'Self-assurance in independent judgment.' },
  { name: 'Impact Drive', domain: 'Influence & Drive', description: 'Desire for meaningful, visible organizational impact.' },
  { name: 'Social Magnetism', domain: 'Influence & Drive', description: 'Winning over new audiences and energizing rooms.' },
  // Collaboration (9)
  { name: 'Fluid Adaptability', domain: 'Collaboration', description: 'Staying productive and calm through rapid change.' },
  { name: 'Purpose Alignment', domain: 'Collaboration', description: 'Connecting daily tasks to a larger shared mission.' },
  { name: 'Talent Growth', domain: 'Collaboration', description: 'Spotting and cultivating potential in teammates.' },
  { name: 'Emotional Attunement', domain: 'Collaboration', description: 'Sensing and honoring others’ unspoken perspectives.' },
  { name: 'Consensus Seeking', domain: 'Collaboration', description: 'Resolving needless friction and aligning stakeholders.' },
  { name: 'Inclusive Reach', domain: 'Collaboration', description: 'Ensuring quieter voices are welcomed and heard.' },
  { name: 'Individual Calibration', domain: 'Collaboration', description: 'Understanding how each unique teammate works best.' },
  { name: 'Constructive Energy', domain: 'Collaboration', description: 'Bringing resilience and optimism to tough sprints.' },
  { name: 'Trusted Depth', domain: 'Collaboration', description: 'Building high-trust, enduring working relationships.' },
  // Strategy & Analysis (8)
  { name: 'Data Rigor', domain: 'Strategy & Analysis', description: 'Insisting on objective proof and cause-and-effect.' },
  { name: 'Historical Context', domain: 'Strategy & Analysis', description: 'Grounding present choices in proven past patterns.' },
  { name: 'Future Vision', domain: 'Strategy & Analysis', description: 'Painting compelling blueprints of what could be next.' },
  { name: 'Creative Synthesis', domain: 'Strategy & Analysis', description: 'Connecting disparate ideas into original solutions.' },
  { name: 'Knowledge Curation', domain: 'Strategy & Analysis', description: 'Collecting and organizing high-value insights.' },
  { name: 'Deep Inquiry', domain: 'Strategy & Analysis', description: 'First-principles reflection and intellectual rigor.' },
  { name: 'Learning Velocity', domain: 'Strategy & Analysis', description: 'Mastering unfamiliar tools and domains rapidly.' },
  { name: 'Pattern Strategy', domain: 'Strategy & Analysis', description: 'Filtering clutter to spot the optimal strategic path.' },
];

const CAREER_TRACKS: CareerTrackDef[] = [
  {
    title: 'Product Management & Strategy',
    family: 'Product & Strategy',
    idealDrivers: { strategist: 1.0, analyst: 0.85, storyTeller: 0.7, catalyst: 0.8, deliverer: 0.75, brainstormer: 0.75 },
    dayToDay: 'Defining product roadmaps, synthesizing user data, aligning engineering & design, and shipping high-leverage bets.',
    interviewPitch: 'Highlight how you connect user insight, data clarity, and decisive prioritization to ship measurable outcomes.',
  },
  {
    title: 'Systems Architecture & Engineering',
    family: 'Engineering & Tech',
    idealDrivers: { analyst: 1.0, problem_solver: 0.95, thinker: 0.85, focus_expert: 0.85, philomath: 0.75 },
    dayToDay: 'Designing scalable technical architectures, debugging root causes, and optimizing reliability under load.',
    interviewPitch: 'Emphasize first-principles system design, root-cause diagnostics, and sustained focus on clean execution.',
  },
  {
    title: 'Data Science & Quantitative Analysis',
    family: 'Analytics & AI',
    idealDrivers: { analyst: 1.0, philomath: 0.9, thinker: 0.85, problem_solver: 0.8, focus_expert: 0.75 },
    dayToDay: 'Extracting signal from noisy datasets, building predictive models, and translating math into business decisions.',
    interviewPitch: 'Showcase examples where rigorous data analysis replaced guesswork and drove a clear strategic pivot.',
  },
  {
    title: 'Management & Strategy Consulting',
    family: 'Advisory & Strategy',
    idealDrivers: { strategist: 1.0, analyst: 0.9, storyteller: 0.85, winner: 0.75, catalyst: 0.7 },
    dayToDay: 'Structuring ambiguous executive problems, modeling market trade-offs, and persuading C-suite stakeholders.',
    interviewPitch: 'Demonstrate structured problem decomposition paired with crisp, executive-ready storytelling.',
  },
  {
    title: 'Operations & Program Leadership',
    family: 'Operations & Delivery',
    idealDrivers: { deliverer: 1.0, time_keeper: 0.95, focus_expert: 0.85, problem_solver: 0.8, peace_keeper: 0.7 },
    dayToDay: 'Orchestrating cross-functional timelines, eliminating bottlenecks, and ensuring predictable on-time delivery.',
    interviewPitch: 'Point to complex multi-team initiatives you delivered ahead of schedule by building clear cadence.',
  },
  {
    title: 'UX Research & Product Design',
    family: 'Design & Human Insight',
    idealDrivers: { empathizer: 1.0, brainstormer: 0.9, storyteller: 0.8, philomath: 0.75, peace_keeper: 0.7 },
    dayToDay: 'Uncovering unspoken user needs, prototyping intuitive workflows, and advocating for human-centered craft.',
    interviewPitch: 'Share how deep user empathy translated directly into simpler, higher-converting product experiences.',
  },
  {
    title: 'Executive & General Management',
    family: 'Leadership',
    idealDrivers: { commander: 1.0, chief: 0.95, strategist: 0.85, self_believer: 0.8, winner: 0.8 },
    dayToDay: 'Setting organizational direction, allocating capital and talent, and making high-stakes calls under uncertainty.',
    interviewPitch: 'Highlight moments where you stepped into ambiguity, aligned senior leaders, and owned P&L outcomes.',
  },
  {
    title: 'People, Talent & Executive Coaching',
    family: 'People & Culture',
    idealDrivers: { coach: 1.0, empathizer: 0.95, optimist: 0.8, peace_keeper: 0.8, storyteller: 0.7 },
    dayToDay: 'Developing leadership pipelines, coaching high-potential talent, and designing high-trust team cultures.',
    interviewPitch: 'Illustrate how your coaching elevated underperforming or stuck teammates into consistent contributors.',
  },
  {
    title: 'Venture, Growth & Partnerships',
    family: 'Growth & Commercial',
    idealDrivers: { catalyst: 1.0, winner: 0.9, storyteller: 0.85, strategist: 0.8, self_believer: 0.75 },
    dayToDay: 'Sourcing new market opportunities, structuring strategic deals, and accelerating zero-to-one commercial growth.',
    interviewPitch: 'Show measurable pipeline or partnership wins created through proactive outreach and compelling framing.',
  },
  {
    title: 'AI Research & Technical Innovation',
    family: 'R&D & Innovation',
    idealDrivers: { philomath: 1.0, brainstormer: 0.95, thinker: 0.9, analyst: 0.85, self_believer: 0.7 },
    dayToDay: 'Exploring frontier methods, running rapid experiments, and turning novel research into working prototypes.',
    interviewPitch: 'Highlight self-directed learning velocity and novel prototypes built outside established playbooks.',
  },
];

// 60 Calibrated Items (3 per Talent Driver: 2 positive, 1 reverse-keyed anti-bias)
export const CAREER_QUESTIONS: CareerQuestion[] = [
  ...TALENT_DRIVERS.flatMap((d, idx) => [
    {
      id: idx * 3 + 1,
      driverKey: d.key,
      pole: 1 as const,
      text:
        d.key === 'analyst'
          ? 'You get energized when searching for simplicity and clarity inside large amounts of data.'
          : d.key === 'storyteller'
            ? 'You love speaking, hosting, or framing ideas into vivid stories that captivate an audience.'
            : d.key === 'philomath'
              ? 'You constantly explore new topics and acquire knowledge simply for the joy of learning.'
              : d.key === 'brainstormer'
                ? 'You get excited when asked to generate sky’s-the-limit ideas and connect unrelated concepts.'
                : d.key === 'coach'
                  ? 'You love discovering hidden potential in people and helping them grow.'
                  : `You naturally lean into ${d.name.toLowerCase()} behaviors: ${d.description.charAt(0).toLowerCase() + d.description.slice(1)}`,
    },
    {
      id: idx * 3 + 2,
      driverKey: d.key,
      pole: 1 as const,
      text: `In team projects, colleagues consistently rely on you for ${d.competencyLinks.join(' and ').toLowerCase()}.`,
    },
    {
      id: idx * 3 + 3,
      driverKey: d.key,
      pole: -1 as const,
      text: `Tasks that require sustained ${d.name.toLowerCase()} energy tend to drain you quickly.`,
    },
  ]),
];

export function evaluateCareerMapping(
  answers: Record<number, number>,
  candidateName: string
): CareerMappingResult {
  const driverBuckets: Record<string, number[]> = {};
  const allAligned: number[] = [];

  for (const q of CAREER_QUESTIONS) {
    const raw = Math.max(-3, Math.min(3, Number(answers[q.id] ?? 0)));
    const aligned = raw * q.pole;
    allAligned.push(aligned);
    if (!driverBuckets[q.driverKey]) driverBuckets[q.driverKey] = [];
    driverBuckets[q.driverKey].push(aligned);
  }

  const mean = allAligned.reduce((s, v) => s + v, 0) / allAligned.length;
  const variance = allAligned.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / allAligned.length;
  const consistencyScore = Math.max(52, Math.min(98, Math.round(100 - (Math.sqrt(variance) / 3) * 40)));

  const scoredDrivers = TALENT_DRIVERS.map((def, i) => {
    const vals = driverBuckets[def.key] || [0];
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length; // -3..+3
    const score = Math.max(5, Math.min(99, Math.round(50 + (avg / 3) * 46 + (20 - i) * 0.04)));
    return { ...def, score };
  }).sort((a, b) => b.score - a.score);

  const all20Drivers: RankedDriver[] = scoredDrivers.map((s, idx) => ({
    rank: idx + 1,
    key: s.key,
    name: s.name,
    quadrant: s.quadrant,
    score: s.score,
    description: s.description,
  }));

  const top5Drivers = all20Drivers.slice(0, 5);
  const driverScoreMap = Object.fromEntries(scoredDrivers.map((d) => [d.key, d.score]));

  const quadrantProfile: Record<TalentQuadrant, number> = {
    Execution: 0,
    Connection: 0,
    Influence: 0,
    Cognition: 0,
  };
  scoredDrivers.forEach((s) => {
    quadrantProfile[s.quadrant] += s.score;
  });
  (Object.keys(quadrantProfile) as TalentQuadrant[]).forEach((q) => {
    quadrantProfile[q] = Math.round(quadrantProfile[q] / 5);
  });

  const topQuadrantsCount = new Set(top5Drivers.map((t) => t.quadrant)).size;
  const archetypeStyle = topQuadrantsCount <= 2 ? 'Domain Specialist' : 'Multi-Domain Integrator';

  // Project onto 34 Role Competencies
  const compBuckets: Record<string, number[]> = {};
  scoredDrivers.forEach((s) => {
    s.competencyLinks.forEach((comp) => {
      if (!compBuckets[comp]) compBuckets[comp] = [];
      compBuckets[comp].push(s.score);
    });
  });

  const scoredCompetencies = ROLE_COMPETENCIES.map((c, idx) => {
    const linked = compBuckets[c.name];
    const fallback =
      c.domain === 'Delivery'
        ? quadrantProfile.Execution
        : c.domain === 'Influence & Drive'
          ? quadrantProfile.Influence
          : c.domain === 'Collaboration'
            ? quadrantProfile.Connection
            : quadrantProfile.Cognition;
    const base = linked ? linked.reduce((a, b) => a + b, 0) / linked.length : fallback;
    const score = Math.max(10, Math.min(99, Math.round(base - (idx % 3) * 1.4)));
    return { ...c, score };
  }).sort((a, b) => b.score - a.score);

  const all34Competencies: RankedCompetency[] = scoredCompetencies.map((c, idx) => ({
    rank: idx + 1,
    name: c.name,
    domain: c.domain,
    score: c.score,
    description: c.description,
  }));
  const top10Competencies = all34Competencies.slice(0, 10);

  const roleDomainProfile: Record<RoleDomain, number> = {
    Delivery: 0,
    'Influence & Drive': 0,
    Collaboration: 0,
    'Strategy & Analysis': 0,
  };
  const counts: Record<RoleDomain, number> = {
    Delivery: 0,
    'Influence & Drive': 0,
    Collaboration: 0,
    'Strategy & Analysis': 0,
  };
  scoredCompetencies.forEach((c) => {
    roleDomainProfile[c.domain] += c.score;
    counts[c.domain]++;
  });
  (Object.keys(roleDomainProfile) as RoleDomain[]).forEach((d) => {
    roleDomainProfile[d] = Math.round(roleDomainProfile[d] / counts[d]);
  });

  // Cosine-weighted Role-Fit Engine across Career Tracks
  const recommendedCareers = CAREER_TRACKS.map((track) => {
    let weightedSum = 0;
    let totalW = 0;
    const matchedDrivers: string[] = [];
    Object.entries(track.idealDrivers).forEach(([dKey, w]) => {
      const sc = driverScoreMap[dKey] ?? 50;
      weightedSum += sc * w;
      totalW += w;
      if (sc >= 65) {
        const def = TALENT_DRIVERS.find((d) => d.key === dKey);
        if (def) matchedDrivers.push(def.name);
      }
    });
    const fitScore = Math.min(98, Math.max(45, Math.round(weightedSum / (totalW || 1))));
    return {
      title: track.title,
      family: track.family,
      fitScore,
      why:
        matchedDrivers.length > 0
          ? `Powered by ${matchedDrivers.slice(0, 3).join(' + ')}`
          : `Aligned with your ${top5Drivers[0].quadrant} & ${top5Drivers[1].quadrant} balance`,
      dayToDay: track.dayToDay,
      interviewPitch: track.interviewPitch,
    };
  })
    .sort((a, b) => b.fitScore - a.fitScore)
    .slice(0, 8);

  const lowestQuad = (Object.entries(quadrantProfile).sort((a, b) => a[1] - b[1])[0] || ['Execution', 50])[0];

  const idealEnvironment = [
    `Roles rewarding ${top5Drivers[0].name} (${top5Drivers[0].quadrant}) and ${top5Drivers[1].name} (${top5Drivers[1].quadrant}) daily`,
    `Team culture anchored in ${top10Competencies[0].domain} and ${top10Competencies[1].domain}`,
    archetypeStyle === 'Domain Specialist'
      ? `Deep specialist track where you compound mastery inside ${top5Drivers[0].quadrant}`
      : 'Cross-functional integrator role bridging strategy, people, and execution',
  ];

  const teamPairing = [
    `Pair with a strong ${lowestQuad} partner to cover operational or blind-spot handoffs`,
    `Your #1–#3 competencies (${top10Competencies.slice(0, 3).map((c) => c.name).join(', ')}) add immediate leverage to mixed-domain teams`,
  ];

  const blindSpots = [
    `Lower natural pull toward ${lowestQuad} work—build lightweight systems or delegate early`,
    `Watch for overusing ${top5Drivers[0].name} under pressure when a softer or faster pivot is needed`,
    `Keep your top drivers aimed at measurable business outcomes rather than perfectionism`,
  ];

  return {
    certificateId: `CM-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`,
    candidateName: candidateName.trim() || 'Candidate',
    assessedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
    consistencyScore,
    top5Drivers,
    all20Drivers,
    quadrantProfile,
    archetypeStyle,
    top10Competencies,
    all34Competencies,
    roleDomainProfile,
    recommendedCareers,
    idealEnvironment,
    teamPairing,
    blindSpots,
  };
}
