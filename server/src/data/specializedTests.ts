export interface SpecializedQuestion {
  id: number;
  text: string;
  pole: 1 | -1;
}

export interface SpecializedTest {
  slug: string;
  title: string;
  suite: 'career' | 'pro';
  category: string;
  duration: string;
  description: string;
  lowLabel: string;
  highLabel: string;
  questions: SpecializedQuestion[];
  bands: {
    min: number;
    max: number;
    level: string;
    summary: string;
    actions: string[];
  }[];
}

export const SPECIALIZED_TESTS: SpecializedTest[] = [
  {
    slug: 'job-burnout',
    title: 'Job Burnout Diagnostic',
    suite: 'career',
    category: 'Well-Being & Sustainability',
    duration: '2 min',
    description: 'Diagnoses emotional exhaustion, cynicism, and efficacy erosion before chronic burnout sets in.',
    lowLabel: 'Sustainable Energy',
    highLabel: 'High Burnout Risk',
    questions: [
      { id: 1, text: 'You feel emotionally drained before the workday even begins.', pole: 1 },
      { id: 2, text: 'You have become noticeably more cynical or detached about your daily projects.', pole: 1 },
      { id: 3, text: 'Even after a weekend off, you still wake up feeling unrecovered.', pole: 1 },
      { id: 4, text: 'You feel genuinely energized and proud of what you accomplish at work.', pole: -1 },
      { id: 5, text: 'Small unexpected requests trigger disproportionate frustration or overwhelm.', pole: 1 },
      { id: 6, text: 'You have clear, protected boundaries between work hours and personal recovery.', pole: -1 },
    ],
    bands: [
      {
        min: 0,
        max: 35,
        level: 'Low Risk — Sustainable Pace',
        summary: 'Your energy reserves and boundaries are healthy. You recover effectively between sprints.',
        actions: ['Protect your current recovery rituals', 'Audit meeting load quarterly to prevent creep'],
      },
      {
        min: 36,
        max: 65,
        level: 'Moderate Strain — Early Warning',
        summary: 'Signs of friction and fatigue are accumulating. Small boundary adjustments now prevent deeper exhaustion.',
        actions: ['Eliminate 1–2 low-leverage recurring commitments', 'Schedule 90-minute uninterrupted focus blocks', 'Clarify top 3 weekly priorities with your lead'],
      },
      {
        min: 66,
        max: 100,
        level: 'Elevated Burnout Risk',
        summary: 'Chronic depletion is impacting both motivation and emotional resilience. Immediate workload triage is needed.',
        actions: ['Take dedicated restorative time off', 'Renegotiate deadlines or delegate non-core tasks', 'Realign daily responsibilities with your core type energizers'],
      },
    ],
  },
  {
    slug: 'job-preferences',
    title: 'Job Preferences & Work Environment',
    suite: 'career',
    category: 'Career Alignment',
    duration: '2 min',
    description: 'Maps whether you thrive in structured institutional clarity or autonomous, fast-changing environments.',
    lowLabel: 'Structured & Predictable',
    highLabel: 'Autonomous & Dynamic',
    questions: [
      { id: 1, text: 'You prefer defining your own methods over following established standard operating procedures.', pole: 1 },
      { id: 2, text: 'Ambiguous, rapidly shifting goals excite you more than predictable quarterly roadmaps.', pole: 1 },
      { id: 3, text: 'Clear hierarchy and well-defined role boundaries help you do your best work.', pole: -1 },
      { id: 4, text: 'You thrive when wearing multiple hats across unrelated domains.', pole: 1 },
      { id: 5, text: 'You feel most secure when expectations and evaluation criteria are explicitly documented.', pole: -1 },
      { id: 6, text: 'You would trade job predictability for higher creative freedom and upside.', pole: 1 },
    ],
    bands: [
      {
        min: 0,
        max: 40,
        level: 'Structured Architect',
        summary: 'You excel in well-organized, high-clarity environments with transparent expectations and reliable systems.',
        actions: ['Target established orgs or structured operational roles', 'Ask about onboarding docs and KPIs during interviews'],
      },
      {
        min: 41,
        max: 65,
        level: 'Balanced Hybrid',
        summary: 'You adapt smoothly between structured execution and open-ended exploration.',
        actions: ['Look for scale-ups with clear mission but flexible execution', 'Pair strategic autonomy with weekly milestone check-ins'],
      },
      {
        min: 66,
        max: 100,
        level: 'Autonomous Explorer',
        summary: 'You need high agency, variety, and room to experiment without rigid micromanagement.',
        actions: ['Prioritize zero-to-one teams, startups, or independent consulting', 'Avoid heavily bureaucratic approval chains'],
      },
    ],
  },
  {
    slug: 'leadership-style',
    title: 'Leadership Style & Authority',
    suite: 'career',
    category: 'Leadership',
    duration: '2 min',
    description: 'Identifies your natural balance between directive strategic command and people-first coaching.',
    lowLabel: 'Empathic & Coaching',
    highLabel: 'Directive & Strategic',
    questions: [
      { id: 1, text: 'In a crisis, you naturally step in to issue clear, decisive directives.', pole: 1 },
      { id: 2, text: 'You spend more time building consensus and morale than optimizing metrics.', pole: -1 },
      { id: 3, text: 'You believe tough, direct feedback is kinder than softening the message.', pole: 1 },
      { id: 4, text: 'Your primary goal as a leader is unlocking each teammate’s personal growth.', pole: -1 },
      { id: 5, text: 'You set ambitious, non-negotiable standards and expect rapid execution.', pole: 1 },
      { id: 6, text: 'You regularly pause project momentum to check on team emotional well-being.', pole: -1 },
    ],
    bands: [
      {
        min: 0,
        max: 40,
        level: 'Servant & Coaching Leader',
        summary: 'You lead through trust, psychological safety, and long-term talent development.',
        actions: ['Pair your warmth with explicit accountability deadlines', 'Practice delivering crisp, direct course-corrections'],
      },
      {
        min: 41,
        max: 65,
        level: 'Adaptive Situational Leader',
        summary: 'You fluidly shift between strategic direction and empathetic coaching depending on team maturity.',
        actions: ['State explicitly when a decision is consultative vs. final', 'Mentor emerging leads in balancing rigor and care'],
      },
      {
        min: 66,
        max: 100,
        level: 'Decisive Strategic Commander',
        summary: 'You cut through ambiguity fast, set high bars, and mobilize teams toward bold targets.',
        actions: ['Schedule intentional listening sessions without problem-solving', 'Celebrate team wins publicly to sustain morale'],
      },
    ],
  },
  {
    slug: 'career-fulfillment',
    title: 'Career Pivot & Fulfillment Index',
    suite: 'career',
    category: 'Career Strategy',
    duration: '2 min',
    description: 'Evaluates how well your current path leverages your natural strengths and growth ceiling.',
    lowLabel: 'Misaligned / Pivot Ready',
    highLabel: 'High Alignment',
    questions: [
      { id: 1, text: 'Your daily work regularly puts you into a state of deep engagement.', pole: 1 },
      { id: 2, text: 'You feel your core natural strengths are underutilized in your current role.', pole: -1 },
      { id: 3, text: 'You see a clear, exciting 3-year growth trajectory where you are.', pole: 1 },
      { id: 4, text: 'You frequently browse unrelated job descriptions out of restlessness.', pole: -1 },
      { id: 5, text: 'Your work aligns meaningfully with your personal values.', pole: 1 },
      { id: 6, text: 'You feel boxed in by the expectations of your current industry.', pole: -1 },
    ],
    bands: [
      {
        min: 0,
        max: 40,
        level: 'Pivot Window Open',
        summary: 'Significant misalignment exists between your daily tasks and your natural cognitive strengths.',
        actions: ['Audit which 20% of tasks energize you most', 'Run 3 informational interviews in adjacent roles'],
      },
      {
        min: 41,
        max: 69,
        level: 'Partial Alignment — Job Crafting Needed',
        summary: 'Solid foundation, but specific drains are capping your ceiling.',
        actions: ['Propose a 20% scope shift toward higher-leverage projects', 'Identify a sponsor for your next stretch assignment'],
      },
      {
        min: 70,
        max: 100,
        level: 'Strong Career Fit',
        summary: 'Your role resonates with both your natural strengths and long-term values.',
        actions: ['Double down on mastery and asymmetric impact', 'Document your playbook to scale your influence'],
      },
    ],
  },
  {
    slug: 'team-role-fit',
    title: 'Team Role Fit (Strategist vs. Operator)',
    suite: 'career',
    category: 'Collaboration',
    duration: '2 min',
    description: 'Pinpoints whether you add maximum team leverage as a big-picture architect or reliable finisher.',
    lowLabel: 'Hands-On Operator',
    highLabel: 'Visionary Strategist',
    questions: [
      { id: 1, text: 'You gravitate toward defining what problem to solve rather than executing the checklist.', pole: 1 },
      { id: 2, text: 'Teammates rely on you to turn messy brainstorms into concrete, shipped deliverables.', pole: -1 },
      { id: 3, text: 'You spot 2-year market shifts before anyone else on the team.', pole: 1 },
      { id: 4, text: 'You take pride in catching edge-case details and ensuring zero-defect execution.', pole: -1 },
      { id: 5, text: 'You lose steam once a project moves from architecture into routine maintenance.', pole: 1 },
      { id: 6, text: 'You prefer tangible daily progress over abstract strategic debates.', pole: -1 },
    ],
    bands: [
      {
        min: 0,
        max: 40,
        level: 'Core Operator & Finisher',
        summary: 'You are the execution backbone that turns vision into reliable reality.',
        actions: ['Partner with big-picture strategists early to scope feasibility', 'Own critical-path delivery milestones'],
      },
      {
        min: 41,
        max: 65,
        level: 'Bridge Builder (Strategy + Execution)',
        summary: 'You translate high-level strategy into actionable team roadmaps.',
        actions: ['Own product/program management or technical lead interfaces', 'Keep both visionaries and operators aligned'],
      },
      {
        min: 66,
        max: 100,
        level: 'Systems Strategist & Visionary',
        summary: 'Your highest leverage lies in framing direction, spotting patterns, and architecting zero-to-one bets.',
        actions: ['Pair with a strong operational partner for follow-through', 'Focus on problem framing and high-leverage decisions'],
      },
    ],
  },
  {
    slug: 'interview-networking',
    title: 'Interview & Networking Energy',
    suite: 'career',
    category: 'Professional Presence',
    duration: '2 min',
    description: 'Measures your social stamina and persuasion style in high-stakes networking and interviews.',
    lowLabel: 'Reflective & Prepared',
    highLabel: 'Spontaneous & Magnetic',
    questions: [
      { id: 1, text: 'You enjoy thinking on your feet during unscripted Q&A sessions.', pole: 1 },
      { id: 2, text: 'You feel drained after 30 minutes of casual small talk at industry mixers.', pole: -1 },
      { id: 3, text: 'You naturally weave compelling stories on the fly.', pole: 1 },
      { id: 4, text: 'You perform best when given time to prepare structured examples beforehand.', pole: -1 },
      { id: 5, text: 'Reaching out cold to senior leaders feels exciting rather than intimidating.', pole: 1 },
      { id: 6, text: 'You prefer demonstrating competence through written work samples over live pitches.', pole: -1 },
    ],
    bands: [
      {
        min: 0,
        max: 40,
        level: 'Depth-First Communicator',
        summary: 'You shine brightest with structured prep, thoughtful 1-on-1s, and tangible portfolio proof.',
        actions: ['Prepare 5 STAR stories in advance', 'Favor 1-on-1 coffee chats over large noisy mixers'],
      },
      {
        min: 41,
        max: 65,
        level: 'Prepared Adaptor',
        summary: 'You combine solid preparation with comfortable conversational agility.',
        actions: ['Use a 3-bullet outline for answers so you stay crisp yet natural', 'Follow up conversations with concise written value'],
      },
      {
        min: 66,
        max: 100,
        level: 'Live-Room Catalyst',
        summary: 'You build instant rapport and thrive in dynamic, unscripted conversations.',
        actions: ['Anchor your charisma with concrete metrics and outcomes', 'Leave space for interviewers to finish their prompts'],
      },
    ],
  },
  {
    slug: 'stress-patterns',
    title: 'Stress Patterns & Triggers',
    suite: 'pro',
    category: 'Stress & Resilience',
    duration: '2 min',
    description: 'Uncovers your cognitive and emotional reactivity patterns under acute or chronic pressure.',
    lowLabel: 'Stoic & Insulated',
    highLabel: 'High Vigilance / Reactive',
    questions: [
      { id: 1, text: 'When plans go sideways, your mind immediately races through worst-case scenarios.', pole: 1 },
      { id: 2, text: 'You remain outwardly and inwardly calm even when others around you panic.', pole: -1 },
      { id: 3, text: 'Unresolved interpersonal tension lingers in your thoughts for days.', pole: 1 },
      { id: 4, text: 'You compartmentalize setbacks quickly and move on to the next task.', pole: -1 },
      { id: 5, text: 'Physical tension or sleep disruption shows up quickly during busy weeks.', pole: 1 },
      { id: 6, text: 'Criticism rarely shakes your baseline confidence.', pole: -1 },
    ],
    bands: [
      {
        min: 0,
        max: 38,
        level: 'Low Reactivity — Steady Anchor',
        summary: 'You absorb pressure with high composure, though you may occasionally underestimate subtle warning signs.',
        actions: ['Check in proactively with more sensitive teammates', 'Avoid dismissing valid stress signals in your body'],
      },
      {
        min: 39,
        max: 65,
        level: 'Moderate Sensitivity',
        summary: 'You respond proportionally to real stressors and recover with intentional routines.',
        actions: ['Use a 5-minute end-of-day brain dump', 'Separate controllable actions from background noise'],
      },
      {
        min: 66,
        max: 100,
        level: 'High Vigilance & Stress Absorption',
        summary: 'You catch risks early, but internalizing pressure can trigger rumination and fatigue.',
        actions: ['Practice cognitive defusion: label worries as hypotheses, not facts', 'Schedule daily decompression without screens'],
      },
    ],
  },
  {
    slug: 'coping-mechanisms',
    title: 'Coping Mechanisms & Recovery',
    suite: 'pro',
    category: 'Stress & Resilience',
    duration: '2 min',
    description: 'Assesses whether you default to active problem-solving or emotional/avoidant coping.',
    lowLabel: 'Avoidant / Emotional',
    highLabel: 'Active Problem-Focused',
    questions: [
      { id: 1, text: 'When overwhelmed, you break the problem into the next smallest concrete step.', pole: 1 },
      { id: 2, text: 'You tend to procrastinate or distract yourself when a task feels emotionally heavy.', pole: -1 },
      { id: 3, text: 'You seek direct, honest feedback to fix what is not working.', pole: 1 },
      { id: 4, text: 'You bottle up frustration until it spills over unexpectedly.', pole: -1 },
      { id: 5, text: 'You use structured routines (exercise, journaling, planning) to reset under pressure.', pole: 1 },
      { id: 6, text: 'You withdraw from people completely when facing personal difficulties.', pole: -1 },
    ],
    bands: [
      {
        min: 0,
        max: 42,
        level: 'Avoidance-Prone Under Load',
        summary: 'High emotional weight can trigger withdrawal or delay rather than direct action.',
        actions: ['Use the 5-minute rule to start daunting tasks', 'Share one honest challenge with a trusted ally weekly'],
      },
      {
        min: 43,
        max: 68,
        level: 'Mixed Coping Repertoire',
        summary: 'You alternate between practical action and emotional processing.',
        actions: ['Identify your top 2 healthy reset habits and keep them visible', 'Tackle the hardest step before midday'],
      },
      {
        min: 69,
        max: 100,
        level: 'Proactive Problem-Solver',
        summary: 'You confront stressors head-on with structured decomposition and healthy resets.',
        actions: ['Remember to process emotions too—not everything is purely an engineering problem'],
      },
    ],
  },
  {
    slug: 'hidden-traits',
    title: 'Hidden Traits & Shadow Functions',
    suite: 'pro',
    category: 'Self-Discovery',
    duration: '2 min',
    description: 'Reveals how strongly you express traits from your opposite personality pole.',
    lowLabel: 'Pure Archetype Expression',
    highLabel: 'High Cross-Pole Range',
    questions: [
      { id: 1, text: 'People are often surprised by how well you flex into the opposite of your usual style.', pole: 1 },
      { id: 2, text: 'You feel equally comfortable in deep solitude and lively group settings.', pole: 1 },
      { id: 3, text: 'You blend cold objective analysis with genuine emotional attunement.', pole: 1 },
      { id: 4, text: 'You stick strictly to one predictable mode of operating in almost every situation.', pole: -1 },
      { id: 5, text: 'You enjoy both big-picture abstract theory and hands-on practical detail.', pole: 1 },
      { id: 6, text: 'You can be highly organized when needed, yet effortlessly spontaneous on weekends.', pole: 1 },
    ],
    bands: [
      {
        min: 0,
        max: 40,
        level: 'Focused Specialist',
        summary: 'You have a sharp, unmistakable signature style with clear preferences.',
        actions: ['Practice one opposite-pole habit for 10 minutes a day', 'Partner with complementary types for blind-spot coverage'],
      },
      {
        min: 41,
        max: 68,
        level: 'Balanced Versatility',
        summary: 'You maintain a clear core identity while flexing into secondary traits when needed.',
        actions: ['Notice which situations cost extra energy when flexing', 'Build recovery after opposite-pole sprints'],
      },
      {
        min: 69,
        max: 100,
        level: 'High-Range Integrator',
        summary: 'You have developed remarkable range across opposing cognitive poles.',
        actions: ['Leverage your translator role across diverse teams', 'Anchor your core values so adaptability never feels like drift'],
      },
    ],
  },
  {
    slug: 'conflict-resolution',
    title: 'Conflict Resolution Style',
    suite: 'pro',
    category: 'Relationships & Teams',
    duration: '2 min',
    description: 'Measures your instinct toward direct confrontation vs. diplomatic accommodation.',
    lowLabel: 'Harmony & Accommodating',
    highLabel: 'Direct & Confronting',
    questions: [
      { id: 1, text: 'You address disagreements immediately rather than letting them simmer.', pole: 1 },
      { id: 2, text: 'You often concede small points just to preserve group harmony.', pole: -1 },
      { id: 3, text: 'You view healthy debate as a sign of trust rather than hostility.', pole: 1 },
      { id: 4, text: 'Raised voices or sharp disagreements make you want to exit the room.', pole: -1 },
      { id: 5, text: 'You state your non-negotiables clearly even if it creates temporary awkwardness.', pole: 1 },
      { id: 6, text: 'You prioritize how everyone feels after a conflict over winning the argument.', pole: -1 },
    ],
    bands: [
      {
        min: 0,
        max: 40,
        level: 'Diplomatic Peacemaker',
        summary: 'You de-escalate tension naturally, though unspoken needs can build up if suppressed.',
        actions: ['Practice stating one clear boundary early', 'Use "I notice / I need" framing'],
      },
      {
        min: 41,
        max: 65,
        level: 'Collaborative Negotiator',
        summary: 'You seek win-win clarity while respecting emotional stakes.',
        actions: ['Summarize the other person’s point before offering yours', 'Separate relationship warmth from task critique'],
      },
      {
        min: 66,
        max: 100,
        level: 'Direct Challenger',
        summary: 'You surface issues fast and value transparent, unfiltered truth.',
        actions: ['Check tone and timing before diving into critique', 'Ask if the other person is ready to brainstorm solutions'],
      },
    ],
  },
  {
    slug: 'decision-bias',
    title: 'Decision-Making & Cognitive Style',
    suite: 'pro',
    category: 'Cognition',
    duration: '2 min',
    description: 'Evaluates your speed-vs-deliberation trade-off and reliance on data vs. intuition.',
    lowLabel: 'Deliberate & Analytical',
    highLabel: 'Rapid & Intuitive',
    questions: [
      { id: 1, text: 'You often trust a strong gut instinct even before all data is gathered.', pole: 1 },
      { id: 2, text: 'You prefer building a pros-and-cons matrix before major commitments.', pole: -1 },
      { id: 3, text: 'You make fast reversible decisions and adjust on the fly.', pole: 1 },
      { id: 4, text: 'You dislike committing until you have examined every plausible risk.', pole: -1 },
      { id: 5, text: 'In fast-moving situations, speed beats 100% certainty.', pole: 1 },
      { id: 6, text: 'You frequently revisit past decisions to check if a more optimal path existed.', pole: -1 },
    ],
    bands: [
      {
        min: 0,
        max: 40,
        level: 'Precision Deliberator',
        summary: 'You minimize unforced errors through thorough analysis, though analysis paralysis can slow reversible bets.',
        actions: ['Distinguish one-way doors from two-way doors', 'Set a decision timer for low-stakes choices'],
      },
      {
        min: 41,
        max: 65,
        level: 'Calibrated Decision-Maker',
        summary: 'You blend data rigor with timely intuition.',
        actions: ['Pre-commit to your decision criteria before reviewing options', 'Run quick post-mortems on key bets'],
      },
      {
        min: 66,
        max: 100,
        level: 'Rapid Intuitive Decider',
        summary: 'You maintain high velocity and spot pattern-level opportunities quickly.',
        actions: ['Pause for a 5-minute pre-mortem on irreversible decisions', 'Invite one skeptical reviewer for blind-spot checks'],
      },
    ],
  },
  {
    slug: 'emotional-regulation',
    title: 'Emotional Regulation & Resilience',
    suite: 'pro',
    category: 'Emotional Intelligence',
    duration: '2 min',
    description: 'Assesses how effectively you notice, name, and reframe intense emotional states.',
    lowLabel: 'Reactive / Immersed',
    highLabel: 'Grounded & Regulated',
    questions: [
      { id: 1, text: 'You can name what you are feeling in the moment without acting impulsively on it.', pole: 1 },
      { id: 2, text: 'A single frustrating email can derail your mood for hours.', pole: -1 },
      { id: 3, text: 'You consciously reframe setbacks into learning opportunities.', pole: 1 },
      { id: 4, text: 'When upset, you struggle to think clearly about next steps.', pole: -1 },
      { id: 5, text: 'You stay empathetic toward others even when you are personally stressed.', pole: 1 },
      { id: 6, text: 'You often regret things you said in the heat of the moment.', pole: -1 },
    ],
    bands: [
      {
        min: 0,
        max: 42,
        level: 'Developing Regulation',
        summary: 'Emotions hit with high intensity; adding a short pause before reacting will unlock huge clarity.',
        actions: ['Insert a 10-second breath or 24-hour rule on heated replies', 'Practice labeling emotions specifically'],
      },
      {
        min: 43,
        max: 68,
        level: 'Steady Self-Awareness',
        summary: 'You manage everyday emotional waves well, with occasional dips under heavy load.',
        actions: ['Protect sleep and physical movement as regulation anchors', 'Use journaling to untangle complex feelings'],
      },
      {
        min: 69,
        max: 100,
        level: 'High Emotional Mastery',
        summary: 'You stay grounded, empathetic, and clear-headed even in turbulent moments.',
        actions: ['Share your calm frameworks with teammates during high-stress sprints'],
      },
    ],
  },
  {
    slug: 'flow-productivity',
    title: 'Flow State & Deep Work',
    suite: 'pro',
    category: 'Productivity',
    duration: '2 min',
    description: 'Identifies your optimal focus architecture and susceptibility to context-switching.',
    lowLabel: 'Fragmented / Reactive',
    highLabel: 'Deep Flow Mastery',
    questions: [
      { id: 1, text: 'You regularly protect 90+ minute blocks of distraction-free deep work.', pole: 1 },
      { id: 2, text: 'Notifications and chat messages constantly pull you out of concentration.', pole: -1 },
      { id: 3, text: 'You lose track of time when immersed in a challenging craft.', pole: 1 },
      { id: 4, text: 'Your days are mostly spent reacting to other people’s urgent requests.', pole: -1 },
      { id: 5, text: 'You batch shallow administrative tasks separately from creative work.', pole: 1 },
      { id: 6, text: 'You switch tabs or tasks every few minutes when working alone.', pole: -1 },
    ],
    bands: [
      {
        min: 0,
        max: 42,
        level: 'High Context-Switching',
        summary: 'Fragmented attention is draining your best cognitive hours.',
        actions: ['Silence notifications for one 60-minute morning block', 'Batch email/chat into two fixed windows'],
      },
      {
        min: 43,
        max: 68,
        level: 'Structured Focus',
        summary: 'You achieve solid focus when calendars cooperate.',
        actions: ['Block recurring deep-work holds on your calendar', 'Define a clear single outcome before each session'],
      },
      {
        min: 69,
        max: 100,
        level: 'Deep Work Specialist',
        summary: 'You enter flow states reliably and guard your cognitive bandwidth.',
        actions: ['Schedule intentional breaks so intense flow does not lead to fatigue'],
      },
    ],
  },
  {
    slug: 'romantic-attachment',
    title: 'Romantic Attachment & Intimacy',
    suite: 'pro',
    category: 'Relationships & Teams',
    duration: '2 min',
    description: 'Explores your balance between emotional closeness, trust, and personal autonomy in romance.',
    lowLabel: 'Guarded / Anxious',
    highLabel: 'Secure & Connected',
    questions: [
      { id: 1, text: 'You feel comfortable expressing vulnerability and asking for support from a partner.', pole: 1 },
      { id: 2, text: 'You worry frequently that people you care about will pull away.', pole: -1 },
      { id: 3, text: 'You balance deep togetherness with healthy personal independence.', pole: 1 },
      { id: 4, text: 'When a partner gets too emotionally close, you feel an urge to create distance.', pole: -1 },
      { id: 5, text: 'You trust your partner’s intentions without needing constant reassurance.', pole: 1 },
      { id: 6, text: 'Small misunderstandings quickly trigger fears about the whole relationship.', pole: -1 },
    ],
    bands: [
      {
        min: 0,
        max: 42,
        level: 'Protective / Sensitive Attachment',
        summary: 'Past hurts or high sensitivity can trigger either clinging or distancing under stress.',
        actions: ['Name your attachment trigger out loud rather than acting on it', 'Build predictable check-in rituals'],
      },
      {
        min: 43,
        max: 68,
        level: 'Growing Security',
        summary: 'Mostly grounded intimacy with occasional vulnerability under conflict.',
        actions: ['Practice direct requests instead of hinting', 'Reaffirm shared commitment after tough talks'],
      },
      {
        min: 69,
        max: 100,
        level: 'Secure & Grounded',
        summary: 'You combine warmth, trust, and healthy autonomy effortlessly.',
        actions: ['Model calm reassurance when a partner feels temporarily insecure'],
      },
    ],
  },
  {
    slug: 'growth-readiness',
    title: 'Growth Readiness & Habits',
    suite: 'pro',
    category: 'Self-Discovery',
    duration: '2 min',
    description: 'Measures your feedback receptivity, deliberate practice habits, and adaptability.',
    lowLabel: 'Comfort-Zone Anchored',
    highLabel: 'High Growth Velocity',
    questions: [
      { id: 1, text: 'You actively seek out candid feedback on your blind spots.', pole: 1 },
      { id: 2, text: 'You avoid tasks where you might look inexperienced in front of others.', pole: -1 },
      { id: 3, text: 'You run small weekly experiments to upgrade your habits or skills.', pole: 1 },
      { id: 4, text: 'Once you master a routine, you rarely feel motivated to change it.', pole: -1 },
      { id: 5, text: 'Setbacks make you curious about what to adjust next.', pole: 1 },
      { id: 6, text: 'Constructive criticism makes you defensive before you can hear the message.', pole: -1 },
    ],
    bands: [
      {
        min: 0,
        max: 42,
        level: 'Stability-Focused',
        summary: 'You value proven comfort; small, low-risk experiments will unlock fresh momentum.',
        actions: ['Pick one 15-minute skill experiment per week', 'Ask one trusted peer: "What is one thing I could do 10% better?"'],
      },
      {
        min: 43,
        max: 68,
        level: 'Steady Learner',
        summary: 'You welcome growth when goals are clear and meaningful.',
        actions: ['Track one keystone habit for 30 days', 'Schedule monthly reflection reviews'],
      },
      {
        min: 69,
        max: 100,
        level: 'Compounding Growth Engine',
        summary: 'You treat feedback as fuel and continuously iterate on yourself.',
        actions: ['Ensure you also celebrate milestones instead of endlessly moving the goalpost'],
      },
    ],
  },
];

export const SPECIALIZED_BY_SLUG: Record<string, SpecializedTest> = Object.fromEntries(
  SPECIALIZED_TESTS.map((t) => [t.slug, t])
);

export function evaluateSpecializedTest(test: SpecializedTest, answers: Record<number, number>) {
  let sum = 0;
  let max = 0;
  for (const q of test.questions) {
    const val = Math.max(-3, Math.min(3, Number(answers[q.id] ?? 0)));
    sum += val * q.pole;
    max += 3;
  }
  const score = Math.max(0, Math.min(100, Math.round(50 + (sum / max) * 50)));
  const band =
    test.bands.find((b) => score >= b.min && score <= b.max) || test.bands[test.bands.length - 1];

  return {
    slug: test.slug,
    title: test.title,
    suite: test.suite,
    score,
    lowLabel: test.lowLabel,
    highLabel: test.highLabel,
    level: band.level,
    summary: band.summary,
    actions: band.actions,
  };
}
