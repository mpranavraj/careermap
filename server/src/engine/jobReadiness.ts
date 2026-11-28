export type JrCategory = 'Ability' | 'Personality' | 'Culture' | 'Skill';
export type JrBand = 'Low' | 'Moderate' | 'High';

export interface JrTraitDefinition {
  key: string;
  name: string;
  category: JrCategory;
  description: string;
  lowBehaviours: string[];
  modBehaviours: string[];
  highBehaviours: string[];
  priorityActions: string[];
  strengthenActions: string[];
  sustainActions: string[];
}

export interface JrQuestion {
  id: number;
  traitKey: string;
  text: string;
  pole: 1 | -1;
}

export interface JrTraitScore {
  key: string;
  name: string;
  category: JrCategory;
  description: string;
  sten: number;       // 0.00 to 10.00
  percentile: number; // 1 to 99
  band: JrBand;
  analysis: string;
  behaviours: string[];
  planType: 'PRIORITY' | 'STRENGTHEN' | 'SUSTAIN AND APPLY';
  actions: string[];
}

export interface ConflictPortfolio {
  Compromising: number;
  Collaborating: number;
  Avoiding: number;
  Competing: number;
  Accommodating: number;
}

export interface JobReadinessResult {
  reportId: string;
  candidateName: string;
  institution: string;
  cohort: {
    age: string;
    gender: string;
    occupation: string;
    education: string;
    country: string;
  };
  assessedAt: string;
  durationMinutes: number;
  responseIntegrity: 'Genuine' | 'Cautionary';
  traitFitScore: number;
  overallPercentile: number;
  overallBand: 'Limited Readiness' | 'Moderate Readiness' | 'High Readiness';
  bandCounts: { high: number; moderate: number; low: number };
  categoryAverages: {
    category: JrCategory;
    traitCount: number;
    average: number;
    band: JrBand;
    highestTrait: { name: string; sten: number };
    lowestTrait: { name: string; sten: number };
  }[];
  signatureStrengths: JrTraitScore[];
  priorityAreas: JrTraitScore[];
  traits: JrTraitScore[];
  conflictPortfolio: ConflictPortfolio;
  sixMonthPlan: {
    phase1: { trait: string; action: string }[];
    phase2: { trait: string; action: string }[];
    phase3: { trait: string; action: string }[];
  };
}

export const JR_TRAITS: JrTraitDefinition[] = [
  // ABILITY (3)
  {
    key: 'verbal_ability',
    name: 'Verbal Ability',
    category: 'Ability',
    description: 'Understanding, interpreting and reasoning with written and spoken language, including reports, emails and instructions.',
    lowBehaviours: ['May miss nuances in dense written briefs', 'Struggles to structure concise emails', 'Hesitates when summarizing complex documents'],
    modBehaviours: ['Understands main points of reports and emails accurately', 'Expresses ideas in clear, well-formed sentences', 'May need extra time with dense or technical documents'],
    highBehaviours: ['Distills complex briefs into crisp executive summaries', 'Adapts tone seamlessly across audiences', 'Reads and synthesizes technical material rapidly'],
    priorityActions: ['Summarize one industry article daily in 3 bullet points', 'Use a clear Point-Reason-Example structure in emails', 'Practice rewriting complex paragraphs in plain English'],
    strengthenActions: ['Read one long-form industry report a week and write a 3-line summary', 'Build a working vocabulary from professional reading', 'Practice rewriting a complex paragraph in plain language'],
    sustainActions: ['Lead drafting of team briefs or project documentation', 'Mentor peers on structured business writing', 'Present executive summaries in group reviews'],
  },
  {
    key: 'numerical_ability',
    name: 'Numerical Ability',
    category: 'Ability',
    description: 'Working with numbers, data, charts and basic calculations to draw sound conclusions.',
    lowBehaviours: ['Avoids quantitative tables or metric-heavy discussions', 'Prone to calculation slips under time pressure', 'Struggles to interpret multi-variable charts'],
    modBehaviours: ['Handles basic calculations and percentages comfortably', 'Reads simple tables and charts with reasonable accuracy', 'May slow down or slip on multi-step numerical problems'],
    highBehaviours: ['Spots trends and anomalies in data tables immediately', 'Translates raw numbers into clear business decisions', 'Performs rapid mental estimation with high accuracy'],
    priorityActions: ['Practice 10 minutes of numerical reasoning daily (accuracy first)', 'Revise ratios, percentages, averages, and growth rates', 'Interpret one real business chart or KPI dashboard daily'],
    strengthenActions: ['Practice numerical reasoning questions on most days', 'Focus on multi-step word problems and unit conversions', 'Revise core topics: ratios, percentages, averages and data interpretation'],
    sustainActions: ['Volunteer to own metrics tracking or financial modeling in projects', 'Translate quantitative findings into clear visual stories', 'Challenge yourself with case estimation drills'],
  },
  {
    key: 'reasoning_ability',
    name: 'Reasoning Ability',
    category: 'Ability',
    description: 'Analysing information, spotting patterns and logical relationships, and solving unfamiliar problems.',
    lowBehaviours: ['Gets stuck when problems lack step-by-step instructions', 'Overlooks hidden logical dependencies', 'Jumps to conclusions without testing assumptions'],
    modBehaviours: ['Solves familiar structured problems reliably', 'Identifies obvious cause-and-effect links', 'May need guidance on ambiguous multi-factor puzzles'],
    highBehaviours: ['Spots patterns and links between pieces of information quickly', 'Breaks unfamiliar problems into manageable steps', 'Draws conclusions that follow logically from the evidence'],
    priorityActions: ['Break every assignment into Problem, Constraints, and Hypotheses', 'Practice structured root-cause analysis (5 Whys)', 'Check assumptions explicitly before finalizing recommendations'],
    strengthenActions: ['Solve 2 logic or case-structuring puzzles weekly', 'Write out your reasoning chain step-by-step', 'Compare alternative explanations before picking a conclusion'],
    sustainActions: ['Use this strength visibly in case competitions and projects', 'Explain your reasoning aloud or in writing so others can follow', 'Take on harder problem types such as case analysis or estimation'],
  },

  // PERSONALITY (8)
  {
    key: 'psychological_ownership',
    name: 'Psychological Ownership',
    category: 'Personality',
    description: 'Feeling personally responsible for work and outcomes, taking accountability and acting like an owner rather than a bystander.',
    lowBehaviours: ['Waits for explicit reminders before acting', 'Deflects blame onto external circumstances', 'Treats tasks as checklist items rather than outcomes'],
    modBehaviours: ['Completes assigned tasks reliably when scope is clear', 'Accepts responsibility in familiar team settings', 'May hesitate to step outside defined boundaries'],
    highBehaviours: ['Takes responsibility for tasks from start to finish', 'Owns mistakes and works on fixing them', 'Goes beyond the minimum when the outcome matters'],
    priorityActions: ['Volunteer to own one end-to-end deliverable this month', 'Keep a weekly log of commitments made vs. delivered', 'Stop using passive phrasing—state what you will fix next'],
    strengthenActions: ['Proactively flag risks before deadlines slip', 'Close the loop with stakeholders after completing tasks', 'Take ownership of one cross-team handoff'],
    sustainActions: ['Volunteer to own a defined deliverable in a project from planning to review', 'Keep a short log of commitments made and delivered', 'Mentor a junior or peer on end-to-end accountability'],
  },
  {
    key: 'communication',
    name: 'Communication',
    category: 'Personality',
    description: 'Expressing ideas clearly, listening actively, and adapting message and tone to the audience, in writing and in conversation.',
    lowBehaviours: ['Rambles or buries the main point in conversation', 'Struggles to adapt tone for senior stakeholders', 'Misses key details while waiting to speak'],
    modBehaviours: ['Communicates clearly in familiar, informal settings', 'Listens and responds well in one-to-one conversations', 'May lose structure with senior or unfamiliar audiences'],
    highBehaviours: ['Leads with the headline and backs it with crisp evidence', 'Listens actively and paraphrases to confirm alignment', 'Adapts effortlessly between technical and executive audiences'],
    priorityActions: ['Use Point-Reason-Example for every interview answer', 'Ask one clarifying question before responding in meetings', 'Edit every important email down by 30% before sending'],
    strengthenActions: ['Use a simple structure (point, reason, example) for emails and interviews', 'Ask a mentor or peer for feedback on one email each week', 'Role-play difficult conversations with a friend or counsellor'],
    sustainActions: ['Facilitate group discussions and synthesize differing views', 'Draft key stakeholder updates for team projects', 'Coach peers on crisp, audience-first messaging'],
  },
  {
    key: 'self_awareness',
    name: 'Self Awareness',
    category: 'Personality',
    description: 'Understanding your own strengths, limitations, emotions and impact on others, and seeking feedback in order to grow.',
    lowBehaviours: ['Misreads how tone or habits affect teammates', 'Avoids or dismisses candid feedback', 'Repeats blind spots across projects'],
    modBehaviours: ['Recognises personal strengths and limitations fairly accurately', 'Is generally open to feedback', 'May find critical feedback harder to reflect on under stress'],
    highBehaviours: ['Articulates strengths and blind spots with precision', 'Actively solicits candid feedback without defensiveness', 'Adjusts behavior in real time based on social cues'],
    priorityActions: ['Keep a 2-line weekly reflection: 1 win, 1 blind spot', 'Ask 2 peers for one specific thing you could improve', 'Pause for 24 hours before reacting to critical feedback'],
    strengthenActions: ['Keep a weekly reflection note: one thing that went well and one to improve', 'Ask three people (faculty, peer, mentor) for feedback and look for themes', 'Compare how you see yourself with the feedback you receive'],
    sustainActions: ['Run structured post-mortems after major milestones', 'Model non-defensive feedback reception in teams', 'Pair self-awareness insights with targeted skill sprints'],
  },
  {
    key: 'self_regulation',
    name: 'Self Regulation',
    category: 'Personality',
    description: 'Managing emotions, impulses and reactions, especially under stress, pressure or disappointment.',
    lowBehaviours: ['Reacts impulsively or visibly when frustrated', 'Struggles to regain focus after a setback', 'Lets pressure spill into tone and decisions'],
    modBehaviours: ['Stays composed during routine challenges', 'Recovers from minor setbacks within a day', 'May feel rattled during high-stakes ambiguity'],
    highBehaviours: ['Maintains calm, steady composure under intense pressure', 'Separates emotional trigger from deliberate response', 'Models stability for anxious teammates'],
    priorityActions: ['Use a pause routine: take three slow breaths before responding when triggered', 'Identify your top three stress triggers and prepare a planned response', 'Build sleep, exercise, and break habits that anchor balance'],
    strengthenActions: ['Track emotional triggers for two weeks to spot patterns', 'Practice cognitive reframing after tough feedback', 'Use time-boxed decompression after intense sprints'],
    sustainActions: ['Serve as a stabilizing anchor during crunch periods', 'Share practical stress-reset techniques with peers', 'Maintain recovery rituals even when workload peaks'],
  },
  {
    key: 'managing_relations',
    name: 'Managing Relations',
    category: 'Personality',
    description: 'Building and maintaining productive relationships with peers, seniors and other stakeholders, and handling them with tact.',
    lowBehaviours: ['Works in isolation and neglects stakeholder check-ins', 'Feels awkward initiating professional outreach', 'Struggles to repair rapport after friction'],
    modBehaviours: ['Builds good rapport with peers and classmates', 'Keeps in touch and follows up after interactions', 'May hesitate to approach seniors or new contacts'],
    highBehaviours: ['Builds trust rapidly across peers, seniors, and clients', 'Navigates delicate stakeholder politics with tact', 'Nurtures a warm, reliable professional network'],
    priorityActions: ['Initiate one low-stakes coffee chat or alumni outreach weekly', 'Send a concise thank-you or follow-up note after every meeting', 'Map key stakeholders before starting any group project'],
    strengthenActions: ['Set up two informal conversations a month with alumni, faculty or industry contacts', 'Send a short thank-you note after each interaction', 'Join a club, committee or community group beyond your usual circle'],
    sustainActions: ['Act as relationship bridge across cross-functional teams', 'Mentor newcomers on stakeholder communication', 'Maintain an intentional quarterly network check-in cadence'],
  },
  {
    key: 'empathy',
    name: 'Empathy',
    category: 'Personality',
    description: 'Understanding and considering other people’s feelings, perspectives and needs, and responding with care.',
    lowBehaviours: ['Focuses purely on tasks and misses emotional cues', 'Comes across as brusque during disagreements', 'Struggles to see why others react differently'],
    modBehaviours: ['Listens thoughtfully when concerns are raised directly', 'Shows consideration toward close peers', 'May overlook quieter voices under tight deadlines'],
    highBehaviours: ['Notices when a colleague or classmate is struggling', 'Listens without judgement and responds with care', 'Considers other viewpoints before deciding'],
    priorityActions: ['Practice summarizing the other person’s view before stating yours', 'Check in once a week on how teammates are feeling, not just task status', 'Notice non-verbal cues in group discussions'],
    strengthenActions: ['Invite quieter team members into discussions explicitly', 'Ask open-ended questions to understand user/teammate pain points', 'Balance task urgency with brief human check-ins'],
    sustainActions: ['Use empathy deliberately in group work so quieter members are heard', 'Balance empathy with clear boundaries so support does not become overload', 'Apply it in a peer-support or mentoring role'],
  },
  {
    key: 'self_motivation',
    name: 'Self Motivation',
    category: 'Personality',
    description: 'Driving yourself towards goals with energy and persistence, without depending on external pressure or reward.',
    lowBehaviours: ['Requires external deadlines or supervision to start', 'Abandons goals quickly when initial excitement fades', 'Waits for instructions rather than self-initiating'],
    modBehaviours: ['Sets personal goals and works towards them', 'Shows enthusiasm for tasks of personal interest', 'May lose momentum on routine or long-running tasks'],
    highBehaviours: ['Generates internal momentum even without oversight', 'Persists through tedious or ambiguous phases', 'Turns setbacks into renewed focus'],
    priorityActions: ['Set one non-negotiable daily 45-minute deep-work block', 'Break intimidating goals into 20-minute starter tasks', 'Find an accountability partner for weekly progress check-ins'],
    strengthenActions: ['Break large goals into weekly milestones and track completion', 'Pair routine tasks with a fixed time slot and a small reward', 'Find an accountability partner and check in weekly'],
    sustainActions: ['Channel drive into stretch projects or independent research', 'Inspire team momentum during mid-project lulls', 'Guard against overworking by scheduling deliberate rest'],
  },
  {
    key: 'time_management',
    name: 'Time Management',
    category: 'Personality',
    description: 'Planning, prioritising and protecting time so that work is completed to standard and on schedule.',
    lowBehaviours: ['Tends to start tasks close to the deadline', 'Finds it hard to sequence competing tasks', 'Loses momentum on routine or unstructured work'],
    modBehaviours: ['Meets major deadlines with occasional last-minute sprints', 'Uses basic to-do lists when workload is moderate', 'Underestimates buffer time for unexpected delays'],
    highBehaviours: ['Protects deep-work blocks and sequences priorities ruthlessly', 'Delivers consistently ahead of schedule with zero panic', 'Estimates effort accurately and buffers for risk'],
    priorityActions: ['Plan your week with a simple urgent-versus-important matrix', 'Time-block study and project work and review the plan weekly', 'Treat real deadlines as practice for workplace pacing'],
    strengthenActions: ['Audit where your hours actually went for 5 days', 'Set internal deadlines 48 hours ahead of external due dates', 'Batch shallow emails/admin into two daily windows'],
    sustainActions: ['Lead sprint planning or timeline coordination for group projects', 'Share realistic capacity estimates with managers', 'Protect strategic thinking time from calendar creep'],
  },

  // CULTURE (4)
  {
    key: 'adaptability',
    name: 'Adaptability',
    category: 'Culture',
    description: 'Adjusting approach when conditions, priorities or expectations change, and staying productive through ambiguity.',
    lowBehaviours: ['Freezes or resists when plans change abruptly', 'Clings to familiar methods even when outdated', 'Feels anxious without rigid step-by-step certainty'],
    modBehaviours: ['Adapts to planned changes with reasonable ease', 'Learns new methods when given time and guidance', 'May feel unsettled when priorities shift suddenly'],
    highBehaviours: ['Pivots smoothly when requirements or markets shift', 'Treats ambiguity as normal operating terrain', 'Helps peers reorient quickly after sudden changes'],
    priorityActions: ['Practice small weekly routine changes to build flexibility', 'Ask "What is still true?" when plans get disrupted', 'Shadow peers who thrive in fast-moving environments'],
    strengthenActions: ['Seek out one unfamiliar task or environment each month', 'After any change, note what helped you adjust and what did not', 'Talk to recent graduates about handling their first months at work'],
    sustainActions: ['Volunteer for ambiguous, zero-to-one initiatives', 'Help structure calm next steps when teams face sudden pivots', 'Stay grounded in core principles while flexing tactics'],
  },
  {
    key: 'learning_agility',
    name: 'Learning Agility',
    category: 'Culture',
    description: 'Learning quickly from experience and applying it in new or unfamiliar situations.',
    lowBehaviours: ['Struggles to transfer lessons from one context to another', 'Avoids unfamiliar tools or steep learning curves', 'Repeats prior approaches without iterating'],
    modBehaviours: ['Learns new tools steadily with structured training', 'Reflects on mistakes when prompted', 'Takes time to gain confidence in brand-new domains'],
    highBehaviours: ['Picks up new tools and methods quickly', 'Reflects on mistakes and changes approach', 'Applies lessons from one situation to another'],
    priorityActions: ['Adopt one new tool or skill outside your comfort zone this month', 'Write a 3-bullet "What I learned" note after every project', 'Ask "Where else does this pattern apply?"'],
    strengthenActions: ['Deconstruct how top performers learn new domains fast', 'Run deliberate micro-experiments in weekly assignments', 'Seek feedback early on first drafts'],
    sustainActions: ['Set a learning goal each quarter (certification or new skill)', 'Teach something you have learned to a peer to deepen it', 'Seek stretch assignments outside your comfort zone'],
  },
  {
    key: 'teamwork',
    name: 'Teamwork',
    category: 'Culture',
    description: 'Working effectively with others towards shared goals, contributing reliably and supporting teammates.',
    lowBehaviours: ['Prefers working alone and resists shared ownership', 'Communicates progress late to teammates', 'Struggles to integrate differing work styles'],
    modBehaviours: ['Contributes reliably to group tasks', 'Cooperates and shares information with teammates', 'May wait to be asked before taking a coordinating role'],
    highBehaviours: ['Elevates collective output and unblocks teammates proactively', 'Balances individual ownership with seamless collaboration', 'Builds psychological safety and shared momentum'],
    priorityActions: ['Share progress updates proactively before being asked', 'Offer help to a teammate on a bottleneck once a week', 'Clarify roles and handoffs at the start of group work'],
    strengthenActions: ['Volunteer to coordinate one group task (agenda or tracking actions)', 'Give teammates specific, respectful feedback on how the team is working', 'Reflect after each group project on what worked'],
    sustainActions: ['Lead cross-functional coordination across diverse skill sets', 'Model transparent credit-sharing and mutual support', 'Establish clear team norms early in new collaborations'],
  },
  {
    key: 'conflict_resolution',
    name: 'Conflict Resolution Style',
    category: 'Culture',
    description: 'Handling disagreement constructively, balancing assertiveness with cooperation to reach outcomes that work for everyone.',
    lowBehaviours: ['Either avoids tough conversations completely or escalates defensively', 'Personalizes task disagreements', 'Leaves underlying tension unresolved'],
    modBehaviours: ['Stays calm in minor disagreements', 'Often looks for a middle ground quickly', 'May avoid raising difficult issues directly'],
    highBehaviours: ['Addresses tension early with respect and clarity', 'Separates people from problems to find win-win solutions', 'Flexes smoothly across Collaborating and Compromising modes'],
    priorityActions: ['Practice stating your view calmly with an "I" statement', 'Separate the person from the problem and focus on shared interests', 'Role-play a disagreement with a peer or mentor'],
    strengthenActions: ['Delay conceding too fast—explore root interests first', 'Summarize the other side accurately before proposing a trade-off', 'Use Thomas-Kilmann modes intentionally based on stakes'],
    sustainActions: ['Mediate constructive debates in high-stakes team decisions', 'Coach peers on navigating difficult stakeholder trade-offs', 'Maintain directness paired with genuine warmth'],
  },

  // SKILL (3)
  {
    key: 'leadership',
    name: 'Leadership',
    category: 'Skill',
    description: 'Guiding, motivating and influencing others towards a common goal, and taking initiative when direction is needed.',
    lowBehaviours: ['Holds back even when a group lacks clear direction', 'Avoids making tough calls or delegating', 'Relies on formal authority rather than influence'],
    modBehaviours: ['Takes initiative in familiar or low-risk situations', 'Supports the group’s direction once it is set', 'May hold back from leading in unfamiliar groups'],
    highBehaviours: ['Steps up naturally to align people around a clear vision', 'Delegates effectively and inspires confidence', 'Navigates ambiguity and rallies teams through obstacles'],
    priorityActions: ['Volunteer to lead a small task force or study group', 'Practice setting a clear 3-point agenda at the start of meetings', 'Observe an admired leader and adopt 2 specific habits'],
    strengthenActions: ['Take a leadership role in a club, event or project', 'Practice setting clear goals and roles at the start of a group task', 'Observe a leader you admire and note three specific behaviours to try'],
    sustainActions: ['Take on cross-team leadership in high-visibility initiatives', 'Focus on developing leadership capacity in peers', 'Balance decisive direction with active listening'],
  },
  {
    key: 'entrepreneurial_mindset',
    name: 'Entrepreneurial Mindset',
    category: 'Skill',
    description: 'Spotting opportunities, taking calculated risks and creating value with initiative and resourcefulness.',
    lowBehaviours: ['Waits for existing playbooks before acting', 'Over-indexes on avoiding risk rather than testing small bets', 'Overlooks unmet user or process needs'],
    modBehaviours: ['Notices opportunities and problems worth solving', 'Shows initiative when the path is clear', 'May hesitate to act on ideas without reassurance'],
    highBehaviours: ['Spots high-value gaps and prototypes solutions rapidly', 'Takes calculated, asymmetric bets with resourcefulness', 'Creates momentum without waiting for permission'],
    priorityActions: ['Identify one broken process around you and propose a fix', 'Run a low-cost 1-week experiment to test an idea', 'Study how small teams validate solutions cheaply'],
    strengthenActions: ['Pick one small problem on campus or at work and test a solution', 'Learn how start-ups test ideas cheaply', 'Take one calculated risk each month and reflect on the outcome'],
    sustainActions: ['Spearhead new product, process, or revenue experiments', 'Mentor peers on rapid prototyping and validation', 'Balance bold initiative with disciplined risk management'],
  },
  {
    key: 'effective_presentation',
    name: 'Effective Presentation',
    category: 'Skill',
    description: 'Presenting ideas in a clear, structured and engaging way to an audience, and responding confidently to questions.',
    lowBehaviours: ['Struggles to give a talk a clear beginning, middle and end', 'Leans heavily on slides or notes instead of engaging', 'Feels uneasy answering unplanned questions'],
    modBehaviours: ['Delivers prepared slides clearly to small familiar groups', 'Answers predictable questions adequately', 'Pacing or presence dips when speaking off-the-cuff'],
    highBehaviours: ['Commands the room with clear narrative arc and energy', 'Distills complex ideas into memorable visuals and takeaways', 'Handles tough Q&A with poise and conciseness'],
    priorityActions: ['Use a simple structure: opening, three key points, and close', 'Record a 2-minute practice talk and review pace and clarity', 'Present in low-stakes settings first and build up gradually'],
    strengthenActions: ['Practice opening hooks and crisp 30-second summaries', 'Rehearse Q&A with a friend throwing unexpected curveballs', 'Cut slide text in half and speak to the key insight'],
    sustainActions: ['Lead client demos, pitch competitions, or keynote panels', 'Coach teammates on storytelling and slide design', 'Refine executive presence for board-level briefings'],
  },
];

export const JR_QUESTIONS: JrQuestion[] = [
  // 3 items per trait = 54 items total (interleaved across 9 steps of 6)
  { id: 1, traitKey: 'verbal_ability', text: 'You can quickly distill a dense 5-page report into three clear takeaways.', pole: 1 },
  { id: 2, traitKey: 'numerical_ability', text: 'You feel comfortable interpreting percentage changes, ratios, and data tables on the fly.', pole: 1 },
  { id: 3, traitKey: 'reasoning_ability', text: 'When faced with an unfamiliar problem, you systematically break it into logical steps.', pole: 1 },
  { id: 4, traitKey: 'psychological_ownership', text: 'If a group deliverable slips, you take personal ownership for fixing it rather than blaming others.', pole: 1 },
  { id: 5, traitKey: 'communication', text: 'You struggle to structure your thoughts clearly when speaking to senior stakeholders.', pole: -1 },
  { id: 6, traitKey: 'self_awareness', text: 'You actively ask peers or mentors for candid feedback on your blind spots.', pole: 1 },

  { id: 7, traitKey: 'self_regulation', text: 'Under intense deadline pressure or criticism, your emotions often cloud your judgment.', pole: -1 },
  { id: 8, traitKey: 'managing_relations', text: 'You consistently follow up and maintain rapport with professional contacts after meeting them.', pole: 1 },
  { id: 9, traitKey: 'empathy', text: 'You notice right away when a teammate is overwhelmed and adjust how you support them.', pole: 1 },
  { id: 10, traitKey: 'self_motivation', text: 'You lose momentum quickly on long tasks unless someone checks in on your progress.', pole: -1 },
  { id: 11, traitKey: 'time_management', text: 'You prioritize competing tasks early and rarely scramble at the last minute.', pole: 1 },
  { id: 12, traitKey: 'adaptability', text: 'Sudden changes in project scope or priorities leave you feeling unsettled for days.', pole: -1 },

  { id: 13, traitKey: 'learning_agility', text: 'You pick up brand-new software tools or workflows faster than most of your peers.', pole: 1 },
  { id: 14, traitKey: 'teamwork', text: 'You proactively share progress and step in to unblock teammates without being asked.', pole: 1 },
  { id: 15, traitKey: 'conflict_resolution', text: 'In significant disagreements, you tend to avoid raising the hard issue directly.', pole: -1 },
  { id: 16, traitKey: 'leadership', text: 'When a group lacks direction, you naturally step forward to align goals and roles.', pole: 1 },
  { id: 17, traitKey: 'entrepreneurial_mindset', text: 'You spot broken processes or unmet needs and test practical fixes on your own initiative.', pole: 1 },
  { id: 18, traitKey: 'effective_presentation', text: 'You feel uneasy and lose your train of thought when asked unplanned questions during a talk.', pole: -1 },

  { id: 19, traitKey: 'verbal_ability', text: 'You frequently need extra time to untangle complex written instructions or briefs.', pole: -1 },
  { id: 20, traitKey: 'numerical_ability', text: 'Multi-step numerical calculations under time pressure often cause you to slip up.', pole: -1 },
  { id: 21, traitKey: 'reasoning_ability', text: 'You spot hidden patterns and logical flaws in arguments faster than others.', pole: 1 },
  { id: 22, traitKey: 'psychological_ownership', text: 'You treat assigned tasks as personal commitments and follow through without reminders.', pole: 1 },
  { id: 23, traitKey: 'communication', text: 'You adapt your tone and level of detail seamlessly depending on who you are speaking with.', pole: 1 },
  { id: 24, traitKey: 'self_awareness', text: 'You find it difficult to reflect objectively on critical feedback when stakes are high.', pole: -1 },

  { id: 25, traitKey: 'self_regulation', text: 'You stay composed and measured even when a project hits an unexpected crisis.', pole: 1 },
  { id: 26, traitKey: 'managing_relations', text: 'You hesitate to reach out to senior leaders or people outside your immediate circle.', pole: -1 },
  { id: 27, traitKey: 'empathy', text: 'Before making a decision, you genuinely consider how it will affect others’ feelings and needs.', pole: 1 },
  { id: 28, traitKey: 'self_motivation', text: 'You set ambitious personal milestones and pursue them steadily without external rewards.', pole: 1 },
  { id: 29, traitKey: 'time_management', text: 'You often underestimate how long tasks take and end up rushing before deadlines.', pole: -1 },
  { id: 30, traitKey: 'adaptability', text: 'You stay productive and constructive even when expectations shift mid-project.', pole: 1 },

  { id: 31, traitKey: 'learning_agility', text: 'After making a mistake, you deliberately change your approach and apply the lesson next time.', pole: 1 },
  { id: 32, traitKey: 'teamwork', text: 'You prefer working strictly solo rather than coordinating shared deliverables with a team.', pole: -1 },
  { id: 33, traitKey: 'conflict_resolution', text: 'You address workplace friction calmly and seek solutions that work for all sides.', pole: 1 },
  { id: 34, traitKey: 'leadership', text: 'You hold back from taking charge in unfamiliar groups even when leadership is needed.', pole: -1 },
  { id: 35, traitKey: 'entrepreneurial_mindset', text: 'You hesitate to act on new ideas unless someone else guarantees support first.', pole: -1 },
  { id: 36, traitKey: 'effective_presentation', text: 'Your presentations have a crisp opening, structured key points, and confident delivery.', pole: 1 },

  { id: 37, traitKey: 'verbal_ability', text: 'Your written emails and reports are consistently clear, concise, and persuasive.', pole: 1 },
  { id: 38, traitKey: 'numerical_ability', text: 'You use numbers, metrics, and charts naturally to back up your recommendations.', pole: 1 },
  { id: 39, traitKey: 'reasoning_ability', text: 'You struggle to connect disparate facts when solving open-ended case problems.', pole: -1 },
  { id: 40, traitKey: 'psychological_ownership', text: 'When something goes wrong, you tend to wait for a manager to assign next steps.', pole: -1 },
  { id: 41, traitKey: 'communication', text: 'People often say you are an attentive listener who makes complex ideas easy to grasp.', pole: 1 },
  { id: 42, traitKey: 'self_awareness', text: 'You have an accurate sense of both your top strengths and your recurring limitations.', pole: 1 },

  { id: 43, traitKey: 'self_regulation', text: 'You pause deliberately before replying when an email or comment frustrates you.', pole: 1 },
  { id: 44, traitKey: 'managing_relations', text: 'You handle delicate stakeholder disagreements with tact and professionalism.', pole: 1 },
  { id: 45, traitKey: 'empathy', text: 'In fast-paced tasks, you sometimes overlook how teammates are feeling.', pole: -1 },
  { id: 46, traitKey: 'self_motivation', text: 'Your energy stays high when working toward meaningful goals even on routine days.', pole: 1 },
  { id: 47, traitKey: 'time_management', text: 'You protect dedicated focus blocks on your calendar so key deliverables finish on time.', pole: 1 },
  { id: 48, traitKey: 'adaptability', text: 'You enjoy stepping into unfamiliar environments and figuring out new rules quickly.', pole: 1 },

  { id: 49, traitKey: 'learning_agility', text: 'You stick to familiar methods even when a faster, unfamiliar approach is available.', pole: -1 },
  { id: 50, traitKey: 'teamwork', text: 'Teammates describe you as dependable, cooperative, and easy to collaborate with.', pole: 1 },
  { id: 51, traitKey: 'conflict_resolution', text: 'You balance standing firm on important principles with genuine openness to others’ views.', pole: 1 },
  { id: 52, traitKey: 'leadership', text: 'You inspire peers to stay focused and motivated when a project gets challenging.', pole: 1 },
  { id: 53, traitKey: 'entrepreneurial_mindset', text: 'You are willing to take calculated risks to create tangible value.', pole: 1 },
  { id: 54, traitKey: 'effective_presentation', text: 'You engage audiences directly rather than reading word-for-word off slides.', pole: 1 },
];

/** Normal cumulative distribution approximation for STEN (mean 5.5, sd 2.0) */
function stenToPercentile(sten: number): number {
  const z = (sten - 5.5) / 2.0;
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  const cdf = z > 0 ? 1 - p : p;
  return Math.max(1, Math.min(99, Math.round(cdf * 100)));
}

function getBand(sten: number): JrBand {
  if (sten < 4.0) return 'Low';
  if (sten < 7.0) return 'Moderate';
  return 'High';
}

export function evaluateJobReadiness(
  answers: Record<number, number>,
  meta?: {
    reportId?: string;
    candidateName?: string;
    institution?: string;
    age?: string;
    gender?: string;
    occupation?: string;
    education?: string;
    country?: string;
    durationMinutes?: number;
  }
): JobReadinessResult {
  const traitBuckets: Record<string, number[]> = {};
  const freq: Record<number, number> = {};

  for (const q of JR_QUESTIONS) {
    const raw = Math.max(-3, Math.min(3, Number(answers[q.id] ?? 0)));
    freq[raw] = (freq[raw] || 0) + 1;
    const aligned = raw * q.pole; // -3..+3
    if (!traitBuckets[q.traitKey]) traitBuckets[q.traitKey] = [];
    traitBuckets[q.traitKey].push(aligned);
  }

  const maxFreq = Math.max(...Object.values(freq));
  const responseIntegrity: 'Genuine' | 'Cautionary' =
    maxFreq / JR_QUESTIONS.length >= 0.8 ? 'Cautionary' : 'Genuine';

  const traits: JrTraitScore[] = JR_TRAITS.map((def) => {
    const vals = traitBuckets[def.key] || [0];
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length; // -3..+3
    // Map -3..+3 to STEN 1.0..9.8 centered at 5.5
    const sten = Number(Math.max(0.5, Math.min(9.9, 5.5 + (avg / 3) * 4.3)).toFixed(2));
    const percentile = stenToPercentile(sten);
    const band = getBand(sten);

    const behaviours =
      band === 'High' ? def.highBehaviours : band === 'Moderate' ? def.modBehaviours : def.lowBehaviours;
    const planType =
      band === 'Low' ? 'PRIORITY' : band === 'Moderate' ? 'STRENGTHEN' : 'SUSTAIN AND APPLY';
    const actions =
      band === 'Low' ? def.priorityActions : band === 'Moderate' ? def.strengthenActions : def.sustainActions;

    const analysis =
      band === 'High'
        ? `At STEN ${sten.toFixed(2)} (${percentile}th percentile), the candidate is in the High band—a clear workplace strength that shows up reliably under pressure.`
        : band === 'Moderate'
          ? `At STEN ${sten.toFixed(2)} (${percentile}th percentile), the candidate is in the Moderate band. This capability shows up in stable conditions, and targeted practice will strengthen consistency under pressure.`
          : `At STEN ${sten.toFixed(2)} (${percentile}th percentile), the candidate is in the Low band, making this a priority development area for the campus-to-career transition.`;

    return {
      key: def.key,
      name: def.name,
      category: def.category,
      description: def.description,
      sten,
      percentile,
      band,
      analysis,
      behaviours,
      planType,
      actions,
    };
  });

  const traitFitScore = Number(
    (traits.reduce((s, t) => s + t.sten, 0) / traits.length).toFixed(2)
  );
  const overallPercentile = stenToPercentile(traitFitScore);
  const overallBand =
    traitFitScore < 4.0
      ? 'Limited Readiness'
      : traitFitScore < 7.0
        ? 'Moderate Readiness'
        : 'High Readiness';

  const bandCounts = {
    high: traits.filter((t) => t.band === 'High').length,
    moderate: traits.filter((t) => t.band === 'Moderate').length,
    low: traits.filter((t) => t.band === 'Low').length,
  };

  const categories: JrCategory[] = ['Ability', 'Personality', 'Culture', 'Skill'];
  const categoryAverages = categories.map((cat) => {
    const group = traits.filter((t) => t.category === cat);
    const average = Number((group.reduce((s, t) => s + t.sten, 0) / group.length).toFixed(2));
    const sorted = [...group].sort((a, b) => b.sten - a.sten);
    return {
      category: cat,
      traitCount: group.length,
      average,
      band: getBand(average),
      highestTrait: { name: sorted[0].name, sten: sorted[0].sten },
      lowestTrait: { name: sorted[sorted.length - 1].name, sten: sorted[sorted.length - 1].sten },
    };
  });

  const sortedAll = [...traits].sort((a, b) => b.sten - a.sten);
  const signatureStrengths = sortedAll.slice(0, 3);
  const priorityAreas = [...sortedAll].reverse().slice(0, 3);

  // Thomas-Kilmann 5-mode Conflict Portfolio derived from Conflict Resolution, Empathy, Leadership, Self Regulation
  const getSten = (k: string) => traits.find((t) => t.key === k)?.sten ?? 5.5;
  const cr = getSten('conflict_resolution');
  const emp = getSten('empathy');
  const lead = getSten('leadership');
  const sr = getSten('self_regulation');

  const conflictPortfolio: ConflictPortfolio = {
    Compromising: Number(Math.min(9.5, Math.max(2.0, 0.5 * cr + 0.5 * emp)).toFixed(2)),
    Collaborating: Number(Math.min(9.5, Math.max(2.0, 0.45 * cr + 0.35 * emp + 0.2 * lead)).toFixed(2)),
    Avoiding: Number(Math.min(9.5, Math.max(2.0, 10.5 - 0.55 * cr - 0.3 * lead)).toFixed(2)),
    Competing: Number(Math.min(9.5, Math.max(2.0, 0.6 * lead + 0.4 * (10 - emp))).toFixed(2)),
    Accommodating: Number(Math.min(9.5, Math.max(2.0, 0.55 * emp + 0.45 * sr - 1.0)).toFixed(2)),
  };

  const midTraits = [...sortedAll].reverse().slice(3, 6);

  return {
    reportId: meta?.reportId || `JRS-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`,
    candidateName: meta?.candidateName || 'Candidate',
    institution: meta?.institution || 'Campus to Career Cohort',
    cohort: {
      age: meta?.age || '22',
      gender: meta?.gender || 'Other',
      occupation: meta?.occupation || 'Graduate / Early Career',
      education: meta?.education || 'Graduation/Diploma',
      country: meta?.country || 'India',
    },
    assessedAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    durationMinutes: meta?.durationMinutes || 18,
    responseIntegrity,
    traitFitScore,
    overallPercentile,
    overallBand,
    bandCounts,
    categoryAverages,
    signatureStrengths,
    priorityAreas,
    traits,
    conflictPortfolio,
    sixMonthPlan: {
      phase1: priorityAreas.map((t) => ({ trait: t.name, action: t.actions[0] })),
      phase2: midTraits.map((t) => ({ trait: t.name, action: t.actions[0] })),
      phase3: signatureStrengths.map((t) => ({ trait: t.name, action: t.actions[0] })),
    },
  };
}
