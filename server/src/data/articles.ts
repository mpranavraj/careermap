export interface Article {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  content: string[];
}

export const ARTICLE_CATEGORIES = [
  'Core Theory',
  'Beginners',
  'Personal Growth',
  'Professional Development',
  'Romance',
  'Everyday Life',
  'Research and Insights',
  'Deep Dives',
  'Blog',
  'Personalities in Life and Fiction',
  'A Little Fun',
] as const;

export const ARTICLES: Article[] = [
  {
    slug: 'our-theory',
    title: 'Our Framework: The NERIS Type Explorer® Model',
    category: 'Core Theory',
    readTime: '7 min read',
    summary: 'How NERIS merges Big Five continuous psychometric trait measurement with Jungian-inspired 16-type archetypes.',
    content: [
      'Traditional personality inventories often force people into rigid binary boxes. The NERIS Type Explorer® model takes a different approach: it measures five continuous, bi-directional personality dimensions—Mind, Energy, Nature, Tactics, and Identity—each scored on a 0–100% spectrum centered at 50%.',
      'The first four dimensions (Mind: Extraverted vs. Introverted; Energy: Intuitive vs. Observant; Nature: Thinking vs. Feeling; Tactics: Judging vs. Prospecting) determine your 4-letter personality type. The fifth dimension (Identity: Assertive -A vs. Turbulent -T) captures emotional stability, self-confidence, and sensitivity to stress.',
      'Beyond the 16 individual types, NERIS groups personalities into four Roles (Analysts, Diplomats, Sentinels, Explorers) based on how you perceive information and make decisions, and four Strategies (Confident Individualism, People Mastery, Constant Improvement, Social Engagement) based on Mind × Identity.',
      'Internal consistency across the 60 items (12 statements per dimension, scored on a 7-point Likert scale from I strongly agree to I strongly disagree) achieves Cronbach’s alpha reliability between 0.75 and 0.87, ensuring both nuance near the 50% midpoint and stability at stronger preferences.',
    ],
  },
  {
    slug: 'assertive-vs-turbulent',
    title: 'Assertive (-A) vs. Turbulent (-T): The Identity Dimension',
    category: 'Core Theory',
    readTime: '5 min read',
    summary: 'Why two people with the exact same 4-letter type can experience stress, ambition, and confidence completely differently.',
    content: [
      'The Identity scale is what sets the 5-letter NERIS code apart from classic 4-letter typing. Assertive (-A) individuals tend to be self-assured, even-tempered, and resistant to stress, rarely second-guessing past decisions.',
      'Turbulent (-T) individuals are self-conscious, perfectionistic, and success-driven. While they experience more internal pressure and worry, that very sensitivity often fuels relentless self-improvement and high achievement.',
      'Neither variant is superior: Assertive types excel at staying calm in ambiguity, whereas Turbulent types catch subtle risks and push standards higher.',
    ],
  },
  {
    slug: 'four-roles-and-strategies',
    title: 'Roles & Strategies: Understanding the 4×4 Matrix',
    category: 'Beginners',
    readTime: '4 min read',
    summary: 'A visual guide to Analysts, Diplomats, Sentinels, Explorers, and the four behavioral Strategies.',
    content: [
      'Analysts (INTJ, INTP, ENTJ, ENTP) combine Intuitive and Thinking traits—prizing rationality, systems thinking, and intellectual mastery.',
      'Diplomats (INFJ, INFP, ENFJ, ENFP) pair Intuitive and Feeling traits—focused on empathy, authenticity, and human potential.',
      'Sentinels (ISTJ, ISFJ, ESTJ, ESFJ) combine Observant and Judging traits—building order, reliability, and practical stewardship.',
      'Explorers (ISTP, ISFP, ESTP, ESFP) pair Observant and Prospecting traits—thriving on adaptability, hands-on craft, and spontaneous action.',
    ],
  },
  {
    slug: 'borderline-traits-50-percent',
    title: 'What It Means When Your Trait Scores Near 50%',
    category: 'Research and Insights',
    readTime: '4 min read',
    summary: 'Why a 51%–55% score means you are situationally adaptable rather than mistyped.',
    content: [
      'A percentage score on NERIS does not rank you against other people—it reflects the internal balance of your 12 responses on that dimension.',
      'If you score 53% Extraverted and 47% Introverted, you are effectively ambiverted: you draw energy from social engagement in some contexts while needing quiet recharge in others.',
      'Borderline scores are the most likely to shift across retakes depending on your current life season, workload, or stress level.',
    ],
  },
  {
    slug: 'career-alignment-by-role',
    title: 'Designing a Career That Fits Your Personality Role',
    category: 'Professional Development',
    readTime: '6 min read',
    summary: 'How to audit your daily work against your type’s natural energizers and drainers.',
    content: [
      'Burnout rarely comes from working hard—it comes from working chronically against your cognitive grain. Analysts burn out in politicized, repetitive bureaucracy; Diplomats burn out in cynical, values-misaligned cultures.',
      'Sentinels thrive when expectations, standards, and ownership are crystal clear, while Explorers flourish when given autonomy to solve live, tangible problems.',
    ],
  },
  {
    slug: 'communication-across-thinking-feeling',
    title: 'Bridging the Thinking vs. Feeling Gap in Relationships',
    category: 'Romance',
    readTime: '5 min read',
    summary: 'Practical scripts for when one partner wants solutions and the other wants empathy.',
    content: [
      'One of the most common friction points in couples and teams occurs across the Nature (Thinking vs. Feeling) axis.',
      'Thinking types show care by diagnosing and fixing the problem; Feeling types show care by validating the emotional reality first. Simply asking "Do you want me to listen or problem-solve?" resolves most misunderstandings.',
    ],
  },
  {
    slug: 'personal-growth-shadow-traits',
    title: 'Developing Your Opposite Pole Without Losing Yourself',
    category: 'Personal Growth',
    readTime: '5 min read',
    summary: 'Using your 12 Influential Traits to spot targeted growth opportunities.',
    content: [
      'Personal growth is not about flipping your personality letters—it is about building range on your weaker poles.',
      'High-J types benefit from practicing deliberate spontaneity, while high-P types unlock massive leverage by adopting lightweight daily checklists.',
    ],
  },
  {
    slug: 'team-dynamics-playbook',
    title: 'Building High-Trust Teams Across All Four Roles',
    category: 'Deep Dives',
    readTime: '6 min read',
    summary: 'Why homogeneous teams move fast initially but blind-spot each other at scale.',
    content: [
      'A team of all Analysts generates brilliant architectures that never ship on time; a team of all Sentinels executes flawlessly but may miss disruptive market shifts.',
      'High-performing teams intentionally pair Intuitive visionaries with Observant operators, and Thinking rigor with Feeling cohesion.',
    ],
  },
];
