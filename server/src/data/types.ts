import type { RoleName } from '../engine/scoring.js';

export interface TraitPoint {
  title: string;
  description: string;
}

export interface ProfileSectionContent {
  key:
    | 'introduction'
    | 'strengths_weaknesses'
    | 'romantic_relationships'
    | 'friendships'
    | 'parenthood'
    | 'career_paths'
    | 'workplace_habits'
    | 'conclusion';
  title: string;
  subtitle: string;
  paragraphs: string[];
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
  strengths: TraitPoint[];
  weaknesses: TraitPoint[];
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

interface TypeSeed {
  code: string;
  name: string;
  role: RoleName;
  tagline: string;
  quote: string;
  quoteAuthor: string;
  populationShare: string;
  insightOfTheDay: string;
  coreFocus: string;
  growthEdge: string;
  strengthTitles: [string, string, string, string, string, string];
  weaknessTitles: [string, string, string, string, string, string];
  careers: string[];
  workStyles: string[];
  energizers: string[];
  drainers: string[];
  relationshipSuperpowers: string[];
  relationshipPitfalls: string[];
  famousPeople: { name: string; role: string }[];
}

const SEEDS: TypeSeed[] = [
  {
    code: 'INTJ',
    name: 'Architect',
    role: 'Analysts',
    tagline: 'Imaginative and strategic thinkers, with a plan for everything.',
    quote: 'Thought constitutes the greatness of man. Man is a reed, the feeblest thing in nature, but he is a thinking reed.',
    quoteAuthor: 'Blaise Pascal',
    populationShare: '2.1%',
    insightOfTheDay: '82% of Architects (INTJ) say they prefer solving complex systemic problems independently over attending status meetings.',
    coreFocus: 'long-range systems architecture, intellectual rigor, and independent mastery',
    growthEdge: 'communicating emotional context and embracing imperfect iteration with teammates',
    strengthTitles: ['Rational & Strategic', 'Independent & Decisive', 'High Standards', 'Systems-Level Foresight', 'Intellectually Curious', 'Self-Driven Execution'],
    weaknessTitles: ['Overly Critical', 'Dismissive of Emotion', 'Impatient with Inefficiency', 'Combative in Debate', 'Reluctant to Delegate', 'Perfectionistic Paralysis'],
    careers: ['Systems Architect', 'Quantitative Analyst', 'Principal Software Engineer', 'Management Consultant', 'Venture Strategist', 'AI Research Scientist', 'Corporate Lawyer', 'Product Strategist', 'Biomedical Researcher', 'Chief Technology Officer'],
    workStyles: ['Deep uninterrupted focus', 'Objective meritocracy', 'Autonomy over execution', 'Clear long-term KPIs', 'Minimal bureaucracy', 'First-principles problem solving'],
    energizers: ['Designing elegant frameworks', 'Mastering difficult domains', 'Strategic debates with peers', 'Solving root causes', 'Quiet intellectual solitude', 'Seeing a 5-year plan click'],
    drainers: ['Repetitive busywork', 'Politicized meetings', 'Micromanagement', 'Emotional theatrics', 'Short-sighted compromises', 'Constant context switching'],
    relationshipSuperpowers: ['Unwavering loyalty', 'Deep intellectual intimacy', 'Thoughtful problem-solving', 'Honest, direct communication', 'Long-term commitment', 'Respect for autonomy'],
    relationshipPitfalls: ['Over-analyzing feelings', 'Appearing emotionally distant', 'High unspoken expectations', 'Blunt critiques under stress', 'Forgetting small affirmations', 'Withdrawing during conflict'],
    famousPeople: [{ name: 'Elon Musk', role: 'Technologist & Entrepreneur' }, { name: 'Michelle Obama', role: 'Author & Former First Lady' }, { name: 'Christopher Nolan', role: 'Film Director' }, { name: 'Isaac Newton', role: 'Physicist & Mathematician' }, { name: 'Friedrich Nietzsche', role: 'Philosopher' }, { name: 'Arnold Schwarzenegger', role: 'Actor & Politician' }],
  },
  {
    code: 'INTP',
    name: 'Logician',
    role: 'Analysts',
    tagline: 'Innovative inventors with an unquenchable thirst for knowledge.',
    quote: 'The important thing is not to stop questioning. Curiosity has its own reason for existence.',
    quoteAuthor: 'Albert Einstein',
    populationShare: '3.3%',
    insightOfTheDay: '79% of Logicians (INTP) report getting their best breakthroughs during late-night solo exploration rather than structured brainstorms.',
    coreFocus: 'first-principles logic, theoretical exploration, and unconventional pattern synthesis',
    growthEdge: 'turning brilliant prototypes into finished,shipped outcomes and tending to routine follow-through',
    strengthTitles: ['Analytical & Objective', 'Original Thinker', 'Open-Minded Explorer', 'Enthusiastic About Ideas', 'Unbiased Truth-Seeker', 'Calm Under Intellectual Debate'],
    weaknessTitles: ['Absent-Minded on Details', 'Disconnected from Emotion', 'Condescending When Frustrated', 'Prone to Second-Guessing', 'Struggles with Routine', 'Over-Complicates Simple Tasks'],
    careers: ['Machine Learning Engineer', 'Theoretical Physicist', 'Software Architect', 'Economist', 'Cryptographer', 'UX Systems Researcher', 'Philosophy Professor', 'Data Scientist', 'Technical Writer', 'Game Designer'],
    workStyles: ['Flexible hours & autonomy', 'Intellectual freedom', 'Low-hierarchy environments', 'Complex open-ended problems', 'Asynchronous communication', 'R&D and prototyping'],
    energizers: ['Connecting disparate theories', 'Debating abstract concepts', 'Building clever prototypes', 'Unstructured research time', 'Finding logical flaws', 'Learning new mental models'],
    drainers: ['Rigid administrative rules', 'Small talk at mixers', 'Emotional manipulation', 'Enforcing arbitrary deadlines', 'Polishing finished slides', 'Social conformity pressure'],
    relationshipSuperpowers: ['Playful wit & curiosity', 'Zero-drama honesty', 'Accepting partner as they are', 'Creative problem solving', 'Loyal when committed', 'Low maintenance'],
    relationshipPitfalls: ['Forgetting anniversaries/routines', 'Disappearing into thought', 'Missing subtle emotional cues', 'Treating feelings as puzzles', 'Indecisiveness on plans', 'Conflict avoidance'],
    famousPeople: [{ name: 'Albert Einstein', role: 'Theoretical Physicist' }, { name: 'Bill Gates', role: 'Technologist & Philanthropist' }, { name: 'Marie Curie', role: 'Physicist & Chemist' }, { name: 'René Descartes', role: 'Philosopher' }, { name: 'Kristen Stewart', role: 'Actor' }, { name: 'Larry Page', role: 'Co-founder of Google' }],
  },
  {
    code: 'ENTJ',
    name: 'Commander',
    role: 'Analysts',
    tagline: 'Bold, imaginative and strong-willed leaders, always finding a way – or making one.',
    quote: 'Your time is limited, so don’t waste it living someone else’s life.',
    quoteAuthor: 'Steve Jobs',
    populationShare: '1.8%',
    insightOfTheDay: '85% of Commanders (ENTJ) say they would enjoy launching and scaling a new venture from scratch.',
    coreFocus: 'decisive strategic leadership, organizational momentum, and turning bold vision into measurable reality',
    growthEdge: 'slowing down to validate team morale and listening without immediately optimizing',
    strengthTitles: ['Efficient & Decisive', 'Energetic & Inspiring', 'Self-Confident', 'Strong-Willed Execution', 'Strategic Thinker', 'Charismatic Authority'],
    weaknessTitles: ['Stubborn & Dominant', 'Intolerant of Indecision', 'Impatient with Pace', 'Arrogant Under Pressure', 'Poor Handling of Vulnerability', 'Cold When Focused'],
    careers: ['Chief Executive Officer', 'Management Consultant', 'Investment Banker', 'Corporate Strategist', 'Entrepreneur', 'Trial Attorney', 'VP of Engineering', 'Political Strategist', 'Operations Director', 'Venture Capitalist'],
    workStyles: ['High-stakes leadership', 'Fast-paced execution', 'Clear accountability', 'Merit-based advancement', 'Transformational projects', 'Direct feedback culture'],
    energizers: ['Leading ambitious teams', 'Turning chaos into order', 'Winning competitive challenges', 'High-leverage negotiations', 'Executing bold roadmaps', 'Mentoring driven talent'],
    drainers: ['Indecisive committees', 'Complacency & excuses', 'Slow bureaucratic approvals', 'Lack of ambition', 'Passive-aggressive behavior', 'Unproductive small talk'],
    relationshipSuperpowers: ['Fiercely protective & committed', 'Growth-oriented partnership', 'Direct & transparent', 'Generous with resources', 'Dependable in crises', 'Inspiring ambition'],
    relationshipPitfalls: ['Treating relationships like projects', 'Steamrolling softer voices', 'Difficulty slowing down', 'Impatience with emotional processing', 'Workaholism', 'Overly blunt feedback'],
    famousPeople: [{ name: 'Steve Jobs', role: 'Co-founder of Apple' }, { name: 'Gordon Ramsay', role: 'Chef & Restaurateur' }, { name: 'Margaret Thatcher', role: 'Former UK Prime Minister' }, { name: 'Franklin D. Roosevelt', role: '32nd U.S. President' }, { name: 'Harrison Ford', role: 'Actor' }, { name: 'Jim Carrey', role: 'Actor & Comedian' }],
  },
  {
    code: 'ENTP',
    name: 'Debater',
    role: 'Analysts',
    tagline: 'Smart and curious thinkers who cannot resist an intellectual challenge.',
    quote: 'Follow the path of the unsafe, independent thinker. Expose your ideas to the dangers of controversy.',
    quoteAuthor: 'Thomas J. Watson',
    populationShare: '3.2%',
    insightOfTheDay: '81% of Debaters (ENTP) thrive when asked to challenge conventional wisdom and pitch disruptive alternatives.',
    coreFocus: 'rapid ideation, devil’s-advocate inquiry, and reframing problems in unexpected ways',
    growthEdge: 'committing to one direction long enough to finish execution and sensing when debate feels personal',
    strengthTitles: ['Quick & Agile Mind', 'Original & Inventive', 'Knowledgeable Generalist', 'Charismatic & Witty', 'Energetic Brainstormer', 'Fearless Challenger'],
    weaknessTitles: ['Argumentative for Sport', 'Insensitive to Tone', 'Intolerant of Routine', 'Struggles to Focus', 'Dislikes Practical Follow-Up', 'Easily Bored'],
    careers: ['Startup Founder', 'Product Manager', 'Creative Director', 'Venture Analyst', 'Constitutional Lawyer', 'Growth Marketer', 'Political Commentator', 'Innovation Consultant', 'Solutions Architect', 'Investigative Journalist'],
    workStyles: ['Dynamic & fast-moving', 'Idea-meritocracy', 'Cross-functional variety', 'Zero-to-one building', 'Open debate culture', 'Minimal repetitive admin'],
    energizers: ['Sparring with sharp minds', 'Inventing new business models', 'Pitching bold concepts', 'Connecting unrelated fields', 'Improvising on stage', 'Breaking outdated rules'],
    drainers: ['Rigid SOPs & checklists', 'Censorship of ideas', 'Slow, repetitive maintenance', 'Overly sensitive environments', 'Micromanaged schedules', 'Predictable routines'],
    relationshipSuperpowers: ['Endless curiosity & humor', 'Spontaneous adventures', 'Open-minded acceptance', 'Stimulating conversations', 'Adaptable & resilient', 'Playful energy'],
    relationshipPitfalls: ['Debating when partner wants empathy', 'Commitment hesitation early on', 'Forgetting practical chores', 'Restlessness in routine', 'Testing boundaries', 'Distracted by shiny new ideas'],
    famousPeople: [{ name: 'Tom Hanks', role: 'Actor & Filmmaker' }, { name: 'Thomas Edison', role: 'Inventor' }, { name: 'Celine Dion', role: 'Singer' }, { name: 'Sacha Baron Cohen', role: 'Comedian & Writer' }, { name: 'Mark Twain', role: 'Author & Humorist' }, { name: 'Sarah Silverman', role: 'Comedian' }],
  },
  {
    code: 'INFJ',
    name: 'Advocate',
    role: 'Diplomats',
    tagline: 'Quiet and mystical, yet very inspiring and tireless idealists.',
    quote: 'Treat people as if they were what they ought to be and you help them to become what they are capable of being.',
    quoteAuthor: 'Johann Wolfgang von Goethe',
    populationShare: '1.5%',
    insightOfTheDay: '84% of Advocates (INFJ) say meaningful alignment with a mission matters more to them than salary or title alone.',
    coreFocus: 'deep human insight, moral purpose, and quietly catalyzing positive transformation',
    growthEdge: 'setting firm personal boundaries so empathy does not lead to silent burnout',
    strengthTitles: ['Insightful & Empathic', 'Principled Idealism', 'Creative & Visionary', 'Passionate & Purpose-Driven', 'Altruistic Connector', 'Decisive When Aligned'],
    weaknessTitles: ['Sensitive to Criticism', 'Reluctant to Open Up', 'Perfectionistic Idealist', 'Prone to Burnout', 'Avoids Ordinary Conflict', 'Overly Private'],
    careers: ['Clinical Psychologist', 'UX Researcher', 'Nonprofit Director', 'Author & Editor', 'Organizational Coach', 'Human Rights Attorney', 'Design Strategist', 'Counselor', 'Medical Ethicist', 'Educator'],
    workStyles: ['Mission-driven culture', 'One-on-one depth', 'Quiet creative space', 'Values-aligned leadership', 'Meaningful human impact', 'Thoughtful autonomy'],
    energizers: ['Deep 1-on-1 conversations', 'Helping someone unlock potential', 'Writing & creative synthesis', 'Aligned ethical missions', 'Quiet reflection', 'Pattern-spotting human behavior'],
    drainers: ['Shallow networking', 'Cynical or manipulative politics', 'Loud chaotic environments', 'Values compromises', 'Constant interruptions', 'Transactional relationships'],
    relationshipSuperpowers: ['Profound emotional attunement', 'Unconditional encouragement', 'Deep loyalty & devotion', 'Thoughtful gestures', 'Growth-minded', 'Authentic intimacy'],
    relationshipPitfalls: ['Expecting mind-reading', 'Doorslamming after silent hurt', 'Over-giving then resenting', 'Idealizing partners early', 'Hiding own needs', 'Conflict aversion'],
    famousPeople: [{ name: 'Martin Luther King Jr.', role: 'Civil Rights Leader' }, { name: 'Nelson Mandela', role: 'Statesman' }, { name: 'Mother Teresa', role: 'Humanitarian' }, { name: 'Marie Kondo', role: 'Author & Consultant' }, { name: 'Lady Gaga', role: 'Musician & Actor' }, { name: 'Morgan Freeman', role: 'Actor' }],
  },
  {
    code: 'INFP',
    name: 'Mediator',
    role: 'Diplomats',
    tagline: 'Poetic, kind and altruistic people, always eager to help a good cause.',
    quote: 'All that is gold does not glitter, not all those who wander are lost.',
    quoteAuthor: 'J.R.R. Tolkien',
    populationShare: '4.4%',
    insightOfTheDay: '86% of Mediators (INFP) feel most alive when expressing authentic values through art, writing, or helping others.',
    coreFocus: 'authentic self-expression, inner moral harmony, and compassionate imagination',
    growthEdge: 'anchoring ideals in practical daily habits and not taking constructive critique as personal rejection',
    strengthTitles: ['Empathetic & Compassionate', 'Generous & Caring', 'Open-Minded', 'Creative & Poetic', 'Passionate Idealist', 'Deeply Authentic'],
    weaknessTitles: ['Unrealistic Expectations', 'Self-Isolating Under Stress', 'Unfocused on Logistics', 'Emotionally Vulnerable', 'Desperate to Please', 'Self-Critical'],
    careers: ['Novelist & Screenwriter', 'Art Therapist', 'Graphic & Brand Designer', 'Social Worker', 'Psychotherapist', 'Musician', 'Documentary Filmmaker', 'Librarian & Archivist', 'Community Organizer', 'Copywriter'],
    workStyles: ['Creative autonomy', 'Values-first mission', 'Supportive, kind teammates', 'Flexible pacing', 'Storytelling & human focus', 'Low-pressure environments'],
    energizers: ['Creative writing & art', 'Championing an underdog', 'Heartfelt conversations', 'Nature & quiet solitude', 'Exploring meaning & metaphor', 'Aligning work with conscience'],
    drainers: ['Cutthroat competition', 'Cold corporate bureaucracy', 'Values-violating tasks', 'Harsh public criticism', 'Rigid micromanagement', 'Superficial hype'],
    relationshipSuperpowers: ['Deeply romantic & devoted', 'Non-judgmental listening', 'Creative expressions of love', 'Celebrates partner’s uniqueness', 'Gentle & supportive', 'Emotionally honest'],
    relationshipPitfalls: ['Taking criticism personally', 'Avoiding hard conversations', 'Over-idealizing romance', 'Withdrawing into silence', 'Struggling with shared chores', 'Self-doubt'],
    famousPeople: [{ name: 'J.R.R. Tolkien', role: 'Author' }, { name: 'William Shakespeare', role: 'Playwright & Poet' }, { name: 'Johnny Depp', role: 'Actor' }, { name: 'Alicia Keys', role: 'Musician' }, { name: 'Julia Roberts', role: 'Actor' }, { name: 'Björk', role: 'Musician & Artist' }],
  },
  {
    code: 'ENFJ',
    name: 'Protagonist',
    role: 'Diplomats',
    tagline: 'Charismatic and inspiring leaders, able to mesmerize their listeners.',
    quote: 'Everything you do right now ripples outward and affects everyone.',
    quoteAuthor: 'David Foster Wallace',
    populationShare: '2.5%',
    insightOfTheDay: '88% of Protagonists (ENFJ) report feeling energized when mentoring someone through a breakthrough.',
    coreFocus: 'empathetic leadership, community cohesion, and inspiring people toward their best selves',
    growthEdge: 'remembering that you cannot carry everyone else’s emotional outcomes on your own shoulders',
    strengthTitles: ['Receptive & Empathetic', 'Reliable & Follow-Through', 'Passionate Communicator', 'Altruistic Leader', 'Natural Charisma', 'Inclusive Bridge-Builder'],
    weaknessTitles: ['Unrealistic Idealism', 'Condescending When Overprotective', 'Intense & Over-Involved', 'Overly Empathetic', 'Struggles with Tough Decisions', 'Neglects Own Needs'],
    careers: ['People & Culture VP', 'Executive Coach', 'University Professor', 'Public Relations Director', 'Nonprofit Executive', 'Politician & Diplomat', 'HR Business Partner', 'Keynote Speaker', 'Clinical Counselor', 'Sales Leadership'],
    workStyles: ['Collaborative & people-first', 'Coaching & mentorship', 'Shared vision & purpose', 'High-trust team culture', 'Communicative leadership', 'Community impact'],
    energizers: ['Uniting divided teams', 'Mentoring rising talent', 'Public speaking & inspiring', 'Deep relational harmony', 'Celebrating others’ wins', 'Purposeful group projects'],
    drainers: ['Chronic team conflict', 'Cold, transactional cultures', 'Feeling unappreciated', 'Isolated solo spreadsheets', 'Cynicism & apathy', 'Letting people down'],
    relationshipSuperpowers: ['Warm, attentive devotion', 'Masterful communication', 'Cheerleader for partner’s growth', 'Emotionally present', 'Thoughtful planner', 'Deeply loyal'],
    relationshipPitfalls: ['Over-functioning for partner', 'Difficulty saying no', 'Taking partner’s mood personally', 'Avoiding blunt truths', 'Burnout from caregiving', 'Expecting equal intensity'],
    famousPeople: [{ name: 'Barack Obama', role: '44th U.S. President' }, { name: 'Oprah Winfrey', role: 'Media Executive & Philanthropist' }, { name: 'Maya Angelou', role: 'Poet & Civil Rights Activist' }, { name: 'Ben Affleck', role: 'Actor & Director' }, { name: 'Malala Yousafzai', role: 'Activist' }, { name: 'Matthew McConaughey', role: 'Actor' }],
  },
  {
    code: 'ENFP',
    name: 'Campaigner',
    role: 'Diplomats',
    tagline: 'Enthusiastic, creative and sociable free spirits, who can always find a reason to smile.',
    quote: 'It doesn’t interest me what you do for a living. I want to know what you ache for.',
    quoteAuthor: 'Oriah Mountain Dreamer',
    populationShare: '8.1%',
    insightOfTheDay: '83% of Campaigners (ENFP) say variety and human connection are non-negotiable for sustained motivation.',
    coreFocus: 'infectious enthusiasm, human-centered creativity, and discovering meaningful possibilities',
    growthEdge: 'building lightweight systems to finish projects after the initial spark of inspiration',
    strengthTitles: ['Curious & Perceptive', 'Enthusiastic & Energetic', 'Excellent Communicator', 'Festive & Warm', 'Empathetic Connector', 'Creative Improviser'],
    weaknessTitles: ['People-Pleasing', 'Unfocused & Scattered', 'Disorganized on Routine', 'Overly Accommodating', 'Overthinks Hidden Meanings', 'Restless'],
    careers: ['Brand Strategist', 'Journalist & Host', 'Creative Producer', 'Experience Designer', 'Talent Recruiter', 'Entrepreneur', 'Event & Community Lead', 'Actor & Performer', 'Career Counselor', 'Marketing Director'],
    workStyles: ['Collaborative brainstorming', 'Creative freedom', 'People-facing variety', 'Supportive, upbeat culture', 'Storytelling & ideation', 'Flexible structure'],
    energizers: ['Sparking new collaborations', 'Meeting fascinating people', 'Brainstorming wild possibilities', 'Traveling & new cultures', 'Encouraging friends', 'Expressing big ideas'],
    drainers: ['Strict 9-to-5 repetition', 'Micromanagement', 'Cold, rigid hierarchies', 'Long solo data entry', 'Being boxed into one role', 'Cynical negativity'],
    relationshipSuperpowers: ['Infectious joy & warmth', 'Deep curiosity about partner', 'Spontaneous romance', 'Encouraging & affectionate', 'Emotionally expressive', 'Loyal & forgiving'],
    relationshipPitfalls: ['Overcommitting socially', 'Struggling with mundane logistics', 'Over-reading silence', 'Restlessness when bored', 'People-pleasing over honesty', 'Scattered attention'],
    famousPeople: [{ name: 'Robin Williams', role: 'Actor & Comedian' }, { name: 'Robert Downey Jr.', role: 'Actor' }, { name: 'Walt Disney', role: 'Animator & Entrepreneur' }, { name: 'Quentin Tarantino', role: 'Filmmaker' }, { name: 'Kelly Clarkson', role: 'Singer' }, { name: 'Will Smith', role: 'Actor & Musician' }],
  },
  {
    code: 'ISTJ',
    name: 'Logistician',
    role: 'Sentinels',
    tagline: 'Practical and fact-minded individuals, whose reliability cannot be doubted.',
    quote: 'My observation is that whenever one person is found adequate to the discharge of a duty, it is worse executed by two.',
    quoteAuthor: 'George Washington',
    populationShare: '11.6%',
    insightOfTheDay: '89% of Logisticians (ISTJ) say clear expectations and reliable follow-through are the foundation of trust.',
    coreFocus: 'methodical reliability, factual precision, and honoring commitments without fanfare',
    growthEdge: 'staying open to unconventional change when proven systems no longer fit new realities',
    strengthTitles: ['Honest & Direct', 'Strong-Willed & Dutiful', 'Very Responsible', 'Calm & Practical', 'Creates & Enforces Order', 'Jacks-of-All-Trades in Execution'],
    weaknessTitles: ['Stubborn on Tradition', 'Insensitive to Nuance', 'Always by the Book', 'Judgmental of Chaos', 'Often Unreasonably Blame Self', 'Resistant to Sudden Change'],
    careers: ['Certified Public Accountant', 'Operations Director', 'Civil Engineer', 'Database Administrator', 'Compliance Officer', 'Financial Auditor', 'Logistics Manager', 'Military Officer', 'Pharmacist', 'Systems Administrator'],
    workStyles: ['Clear SOPs & expectations', 'Predictable milestones', 'Factual accountability', 'Quiet focused execution', 'Proven best practices', 'High integrity culture'],
    energizers: ['Checking off every deliverable', 'Bringing order to messy data', 'Keeping promises on time', 'Working with competent peers', 'Structured planning', 'Mastering practical craft'],
    drainers: ['Last-minute chaos', 'Vague, shifting goals', 'Unreliable teammates', 'Emotional drama at work', 'Unproven hype', 'Disregard for rules'],
    relationshipSuperpowers: ['Rock-solid dependability', 'Acts of service & protection', 'Honest & faithful', 'Steady in emergencies', 'Remembers practical details', 'Long-term devotion'],
    relationshipPitfalls: ['Difficulty expressing soft feelings', 'Rigid about household routines', 'Bluntness without tact', 'Slow to adapt to surprises', 'Over-working out of duty', 'Bottling up stress'],
    famousPeople: [{ name: 'George Washington', role: '1st U.S. President' }, { name: 'Angela Merkel', role: 'Former German Chancellor' }, { name: 'Natalie Portman', role: 'Actor' }, { name: 'Warren Buffett', role: 'Investor' }, { name: 'Denzel Washington', role: 'Actor' }, { name: 'Anthony Hopkins', role: 'Actor' }],
  },
  {
    code: 'ISFJ',
    name: 'Defender',
    role: 'Sentinels',
    tagline: 'Very dedicated and warm protectors, always ready to defend their loved ones.',
    quote: 'Love only grows by sharing. You can only have more for yourself by giving it away to others.',
    quoteAuthor: 'Brian Tracy',
    populationShare: '13.8%',
    insightOfTheDay: '87% of Defenders (ISFJ) remember personal details and milestones of colleagues and loved ones effortlessly.',
    coreFocus: 'warm practical stewardship, quiet loyalty, and creating safe, harmonious environments',
    growthEdge: 'claiming credit for your invisible labor and saying no before overextension sets in',
    strengthTitles: ['Supportive & Kind', 'Reliable & Patient', 'Imaginative & Observant', 'Enthusiastic Helper', 'Loyal & Hardworking', 'Good Practical Skills'],
    weaknessTitles: ['Humble to a Fault', 'Takes Things Personally', 'Represses Feelings', 'Overloads Self', 'Reluctant to Change', 'Too Altruistic'],
    careers: ['Registered Nurse', 'Elementary Teacher', 'Customer Success Lead', 'Interior Designer', 'Social Worker', 'Office & Operations Manager', 'Pediatrician', 'HR Specialist', 'Museum Curator', 'Paralegal'],
    workStyles: ['Warm, supportive team', 'Clear service mission', 'Structured & steady pace', 'Tangible help to people', 'Appreciative leadership', 'Behind-the-scenes excellence'],
    energizers: ['Making someone’s day easier', 'Creating cozy, orderly spaces', 'Preserving meaningful traditions', 'One-on-one care', 'Reliable teamwork', 'Noticing thoughtful details'],
    drainers: ['Harsh, adversarial conflict', 'Sudden unannounced upheaval', 'Feeling taken for granted', 'Aggressive self-promotion', 'Cold impersonal metrics', 'Chaotic disorganization'],
    relationshipSuperpowers: ['Deeply nurturing & attentive', 'Fiercely loyal protector', 'Thoughtful practical care', 'Patient listener', 'Committed to harmony', 'Remembers what matters'],
    relationshipPitfalls: ['Swallowing hurt to keep peace', 'Over-giving until resentful', 'Taking critique to heart', 'Struggling to ask for help', 'Fear of confrontation', 'Clinging to past routines'],
    famousPeople: [{ name: 'Beyoncé', role: 'Musician & Entrepreneur' }, { name: 'Queen Elizabeth II', role: 'Monarch' }, { name: 'Kate Middleton', role: 'Princess of Wales' }, { name: 'Vin Diesel', role: 'Actor' }, { name: 'Anne Hathaway', role: 'Actor' }, { name: 'Selena Gomez', role: 'Musician & Actor' }],
  },
  {
    code: 'ESTJ',
    name: 'Executive',
    role: 'Sentinels',
    tagline: 'Excellent administrators, unsurpassed at managing things – or people.',
    quote: 'Good order is the foundation of all things.',
    quoteAuthor: 'Edmund Burke',
    populationShare: '8.7%',
    insightOfTheDay: '84% of Executives (ESTJ) step up naturally to organize resources and establish accountability in ambiguous situations.',
    coreFocus: 'decisive organization, civic & institutional standards, and disciplined execution',
    growthEdge: 'recognizing that emotional buy-in is as essential to sustainable execution as clear rules',
    strengthTitles: ['Dedicated & Dutiful', 'Strong-Willed', 'Direct & Honest', 'Loyal, Patient & Reliable', 'Enjoys Creating Order', 'Excellent Organizer'],
    weaknessTitles: ['Inflexible & Stubborn', 'Uncomfortable with Unconventional', 'Judgmental', 'Too Focused on Social Status', 'Difficult to Relax', 'Struggles Expressing Emotion'],
    careers: ['Chief Operating Officer', 'Project Director', 'Judge & Magistrate', 'Financial Controller', 'Supply Chain Director', 'School Principal', 'Real Estate Developer', 'Military Commander', 'Insurance Executive', 'Hotel General Manager'],
    workStyles: ['Clear hierarchy & roles', 'Measurable KPIs', 'Decisive leadership', 'Tradition & proven methods', 'High accountability', 'Structured execution'],
    energizers: ['Organizing large initiatives', 'Enforcing fair standards', 'Hitting operational targets', 'Leading dependable teams', 'Solving practical bottlenecks', 'Community leadership'],
    drainers: ['Laziness & missed deadlines', 'Unstructured theorizing', 'Insubordination & chaos', 'Unclear authority', 'Passive-aggressive excuses', 'Constant rule-breaking'],
    relationshipSuperpowers: ['Dependable provider & protector', 'Clear expectations', 'Loyal & family-oriented', 'Takes initiative on logistics', 'Honest & straightforward', 'Stands by commitments'],
    relationshipPitfalls: ['Controlling household details', 'Impatience with vulnerability', 'Work-life imbalance', 'Bluntness during disagreements', 'Resistance to unconventional views', 'Difficulty unwinding'],
    famousPeople: [{ name: 'Sonia Sotomayor', role: 'U.S. Supreme Court Justice' }, { name: 'Judge Judy', role: 'Television Judge' }, { name: 'Frank Sinatra', role: 'Singer & Actor' }, { name: 'John D. Rockefeller', role: 'Industrialist' }, { name: 'Martha Stewart', role: 'Entrepreneur & Author' }, { name: 'Lyndon B. Johnson', role: '36th U.S. President' }],
  },
  {
    code: 'ESFJ',
    name: 'Consul',
    role: 'Sentinels',
    tagline: 'Extraordinarily caring, social and popular people, always eager to help.',
    quote: 'Be kind, for everyone you meet is fighting a hard battle.',
    quoteAuthor: 'Ian Maclaren',
    populationShare: '12.3%',
    insightOfTheDay: '86% of Consuls (ESFJ) take pride in being the social glue that keeps friend groups and teams connected.',
    coreFocus: 'social harmony, hospitality, and dependable community care',
    growthEdge: 'validating your own worth internally rather than relying on everyone’s approval',
    strengthTitles: ['Strong Practical Skills', 'Strong Sense of Duty', 'Very Loyal', 'Sensitive & Warm', 'Good at Connecting People', 'Reliable Organizer'],
    weaknessTitles: ['Worried About Social Status', 'Inflexible', 'Reluctant to Innovate', 'Vulnerable to Criticism', 'Often Too Needy', 'Too Selfless'],
    careers: ['Event & Hospitality Director', 'Healthcare Administrator', 'Public Relations Manager', 'School Counselor', 'Account Executive', 'Community Manager', 'HR Director', 'Real Estate Agent', 'Pediatric Nurse', 'Fundraising Lead'],
    workStyles: ['People-centered teamwork', 'Clear social norms', 'Collaborative events', 'Structured client care', 'Appreciative feedback', 'Warm office culture'],
    energizers: ['Hosting memorable gatherings', 'Helping teammates feel included', 'Celebrating milestones', 'Practical problem-solving together', 'Community traditions', 'Positive social feedback'],
    drainers: ['Hostile or cold environments', 'Social exclusion or gossip', 'Working alone in silence', 'Unpredictable abstract theory', 'Unresolved interpersonal tension', 'Harsh criticism'],
    relationshipSuperpowers: ['Warm, affectionate partner', 'Attentive to celebrations', 'Deeply loyal & family-focused', 'Socially graceful', 'Supportive & practical', 'Creates welcoming home'],
    relationshipPitfalls: ['Seeking constant reassurance', 'Avoiding hard truths for harmony', 'Over-scheduling social life', 'Taking criticism personally', 'Struggling with unconventional partners', 'People-pleasing'],
    famousPeople: [{ name: 'Taylor Swift', role: 'Singer-Songwriter' }, { name: 'Jennifer Garner', role: 'Actor' }, { name: 'Bill Clinton', role: '42nd U.S. President' }, { name: 'Steve Harvey', role: 'Host & Comedian' }, { name: 'Hugh Jackman', role: 'Actor' }, { name: 'Jessica Alba', role: 'Actor & Entrepreneur' }],
  },
  {
    code: 'ISTP',
    name: 'Virtuoso',
    role: 'Explorers',
    tagline: 'Bold and practical experimenters, masters of all kinds of tools.',
    quote: 'I wanted to live deep and suck out all the marrow of life.',
    quoteAuthor: 'Henry David Thoreau',
    populationShare: '5.4%',
    insightOfTheDay: '85% of Virtuosos (ISTP) learn fastest by taking a system apart hands-on rather than reading a manual.',
    coreFocus: 'tactical troubleshooting, hands-on mechanical/technical mastery, and calm crisis response',
    growthEdge: 'communicating intentions proactively before others misread your quiet independence as disinterest',
    strengthTitles: ['Optimistic & Energetic', 'Creative & Practical', 'Spontaneous & Rational', 'Knows How to Prioritize', 'Great in a Crisis', 'Relaxed & Unpretentious'],
    weaknessTitles: ['Stubborn', 'Insensitive', 'Private & Reserved', 'Easily Bored', 'Dislikes Commitment', 'Risky Behavior'],
    careers: ['Mechanical / Robotics Engineer', 'Cybersecurity Analyst', 'Commercial Pilot', 'Emergency Physician', 'DevOps / SRE Lead', 'Forensic Scientist', 'Industrial Designer', 'Cinematographer', 'Athletic Coach', 'Software Debugger'],
    workStyles: ['Hands-on autonomy', 'Real-time problem solving', 'Minimal meetings', 'Tangible technical output', 'Flexible action', 'Crisis-ready roles'],
    energizers: ['Fixing complex broken systems', 'Mastering physical or digital tools', 'High-adrenaline challenges', 'Uninterrupted tinkering', 'Practical efficiency', 'Solo outdoor adventures'],
    drainers: ['Long emotional meetings', 'Rigid micromanagement', 'Abstract theory with no use', 'Small talk & office politics', 'Over-planned itineraries', 'Slow bureaucratic red tape'],
    relationshipSuperpowers: ['Calm, grounded presence', 'Shows love through action', 'Zero-drama & independent', 'Fun spontaneous dates', 'Respects partner’s space', 'Resourceful in crises'],
    relationshipPitfalls: ['Emotionally hard to read', 'Pulling away when pressured', 'Blunt, unfiltered honesty', 'Restlessness with routine', 'Avoiding future-planning talks', 'Forgetting verbal reassurance'],
    famousPeople: [{ name: 'Clint Eastwood', role: 'Actor & Director' }, { name: 'Michael Jordan', role: 'Basketball Legend' }, { name: 'Tom Cruise', role: 'Actor' }, { name: 'Scarlett Johansson', role: 'Actor' }, { name: 'Bear Grylls', role: 'Adventurer' }, { name: 'Bruce Lee', role: 'Martial Artist & Actor' }],
  },
  {
    code: 'ISFP',
    name: 'Adventurer',
    role: 'Explorers',
    tagline: 'Flexible and charming artists, always ready to explore and experience something new.',
    quote: 'I change during the course of a day. I wake and I’m one person, and when I go to sleep I know for certain I’m somebody else.',
    quoteAuthor: 'Bob Dylan',
    populationShare: '8.8%',
    insightOfTheDay: '82% of Adventurers (ISFP) express their deepest values through aesthetics, craft, and lived experience rather than speeches.',
    coreFocus: 'sensory aesthetics, authentic present-moment living, and gentle creative independence',
    growthEdge: 'building long-term financial and career structure without feeling your freedom is compromised',
    strengthTitles: ['Charming & Approachable', 'Sensitive to Others', 'Imaginative', 'Passionate', 'Curious', 'Artistic & Aesthetic'],
    weaknessTitles: ['Fiercely Independent', 'Unpredictable', 'Easily Stressed', 'Overly Competitive', 'Fluctuating Self-Esteem', 'Avoids Long-Term Planning'],
    careers: ['UI/UX Visual Designer', 'Fashion Designer', 'Chef & Culinary Artist', 'Photographer', 'Veterinarian', 'Physical Therapist', 'Musician', 'Landscape Architect', 'Illustrator', 'Craft Entrepreneur'],
    workStyles: ['Aesthetic & tactile work', 'Gentle autonomy', 'Flexible deadlines', 'Authentic expression', 'Low-conflict environment', 'Hands-on craft'],
    energizers: ['Creating visual or musical art', 'Exploring nature & beauty', 'Spontaneous road trips', 'Quiet 1-on-1 warmth', 'Hands-on experimentation', 'Living in the present'],
    drainers: ['Harsh corporate rigidity', 'Cold critical judgment', 'Long-term rigid forecasting', 'High-conflict debates', 'Ugly, sterile environments', 'Being forced into a mold'],
    relationshipSuperpowers: ['Warm, sensual presence', 'Deeply accepting & kind', 'Thoughtful sensory surprises', 'Loyal & attentive', 'Lives in the moment together', 'Authentic affection'],
    relationshipPitfalls: ['Shutting down during conflict', 'Hard to pin down long-term', 'Taking critique personally', 'Hiding true feelings', 'Impulse decisions', 'Self-doubt'],
    famousPeople: [{ name: 'Frida Kahlo', role: 'Painter' }, { name: 'Bob Dylan', role: 'Singer-Songwriter' }, { name: 'Lana Del Rey', role: 'Musician' }, { name: 'Kevin Costner', role: 'Actor' }, { name: 'Britney Spears', role: 'Pop Icon' }, { name: 'Ryan Gosling', role: 'Actor' }],
  },
  {
    code: 'ESTP',
    name: 'Entrepreneur',
    role: 'Explorers',
    tagline: 'Smart, energetic and very perceptive people, who truly enjoy living on the edge.',
    quote: 'Life is either a daring adventure or nothing at all.',
    quoteAuthor: 'Helen Keller',
    populationShare: '4.3%',
    insightOfTheDay: '86% of Entrepreneurs (ESTP) prefer learning by diving straight into live action rather than studying theory first.',
    coreFocus: 'rapid tactical opportunity, high-energy persuasion, and thriving in live, high-stakes environments',
    growthEdge: 'pausing to weigh long-term second-order consequences before leaping into high-risk moves',
    strengthTitles: ['Bold & Action-Oriented', 'Rational & Practical', 'Original & Improvisational', 'Perceptive of Dynamics', 'Direct Communicator', 'Sociable & Magnetic'],
    weaknessTitles: ['Insensitive', 'Impatient', 'Risk-Prone', 'Unstructured', 'May Miss the Bigger Picture', 'Defiant of Authority'],
    careers: ['Sales Executive', 'Startup Founder', 'Emergency Paramedic', 'Sports Agent', 'Stock & Options Trader', 'Film Stunt Coordinator', 'Marketing Lead', 'Real Estate Broker', 'Event Producer', 'Crisis Negotiator'],
    workStyles: ['Fast-paced & high-stakes', 'Performance-based rewards', 'Hands-on negotiation', 'Minimal desk paperwork', 'Immediate feedback loops', 'Dynamic field work'],
    energizers: ['Closing high-stakes deals', 'Improvising under pressure', 'Competitive sports & action', 'Networking at live events', 'Solving immediate crises', 'Tangible wins'],
    drainers: ['Slow academic lectures', 'Long-range abstract planning', 'Rigid bureaucratic rules', 'Sitting alone all day', 'Overly cautious committees', 'Repetitive paperwork'],
    relationshipSuperpowers: ['Exciting, spontaneous fun', 'Confident & protective', 'Direct & drama-free', 'Generous & adventurous', 'Reads body language well', 'Lives life fully'],
    relationshipPitfalls: ['Impatient with deep emotions', 'Restless in quiet routines', 'Bluntness without filter', 'Impulse choices', 'Commitment hesitation', 'Overlooking subtle needs'],
    famousPeople: [{ name: 'Ernest Hemingway', role: 'Author' }, { name: 'Eddie Murphy', role: 'Actor & Comedian' }, { name: 'Madonna', role: 'Musician' }, { name: 'Bruce Willis', role: 'Actor' }, { name: 'Jack Nicholson', role: 'Actor' }, { name: 'Mila Kunis', role: 'Actor' }],
  },
  {
    code: 'ESFP',
    name: 'Entertainer',
    role: 'Explorers',
    tagline: 'Spontaneous, energetic and enthusiastic people – life is never boring around them.',
    quote: 'I’m selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle.',
    quoteAuthor: 'Marilyn Monroe',
    populationShare: '8.5%',
    insightOfTheDay: '88% of Entertainers (ESFP) say bringing joy and energy to a room is one of their greatest natural strengths.',
    coreFocus: 'vibrant present-moment connection, experiential generosity, and effortless social warmth',
    growthEdge: 'creating simple anchors for long-term planning so spontaneity stays sustainable',
    strengthTitles: ['Bold & Expressive', 'Original Style', 'Aesthetics & Showmanship', 'Practical & Observant', 'Observant of People', 'Excellent People Skills'],
    weaknessTitles: ['Sensitive to Conflict', 'Conflict-Averse', 'Easily Bored', 'Poor Long-Term Planners', 'Unfocused on Theory', 'Impulse-Driven'],
    careers: ['Event Planner', 'Actor & Entertainer', 'Tour & Travel Director', 'Brand Ambassador', 'Interior Stylist', 'Fitness & Wellness Coach', 'Public Relations Specialist', 'Retail Experience Lead', 'Flight Attendant', 'Social Media Producer'],
    workStyles: ['Lively people-centric team', 'Hands-on variety', 'Creative presentation', 'Immediate human impact', 'Flexible day-to-day', 'Positive, energetic culture'],
    energizers: ['Celebrating with friends', 'Performing & entertaining', 'Trying new food & travel', 'Making people laugh', 'Spontaneous adventures', 'Stylish, vibrant spaces'],
    drainers: ['Isolated solo spreadsheets', 'Dry theoretical debates', 'Harsh criticism or conflict', 'Rigid 5-year schedules', 'Boring repetitive tasks', 'Overly serious atmospheres'],
    relationshipSuperpowers: ['Warm, affectionate & fun', 'Generous with experiences', 'Attentive to partner’s mood', 'Zero pretension', 'Spontaneous surprises', 'Loyal & loving'],
    relationshipPitfalls: ['Avoiding hard money/future talks', 'Distracted by social buzz', 'Taking rejection hard', 'Disliking strict budgets', 'Restless when routine sets in', 'Conflict avoidance'],
    famousPeople: [{ name: 'Marilyn Monroe', role: 'Actor & Cultural Icon' }, { name: 'Elton John', role: 'Musician' }, { name: 'Jamie Foxx', role: 'Actor & Musician' }, { name: 'Adele', role: 'Singer-Songwriter' }, { name: 'Miley Cyrus', role: 'Musician' }, { name: 'Leonardo DiCaprio', role: 'Actor' }],
  },
];

function buildSections(s: TypeSeed): ProfileSectionContent[] {
  const isE = s.code[0] === 'E';
  const isN = s.code[1] === 'N';
  const isT = s.code[2] === 'T';
  const isJ = s.code[3] === 'J';

  return [
    {
      key: 'introduction',
      title: 'Introduction',
      subtitle: `The ${s.name} (${s.code}) Blueprint`,
      paragraphs: [
        `${s.name}s (${s.code}) represent roughly ${s.populationShare} of the population and belong to the ${s.role} role family. Defined by ${s.coreFocus}, they bring a distinct lens to how they interpret events, make decisions, and engage with the world.`,
        `Cognitively, ${s.name}s draw energy from ${isE ? 'dynamic interaction with people, live momentum, and external engagement' : 'deep internal reflection, focused solitude, and selective high-trust dialogue'}. They process reality primarily through ${isN ? 'abstract patterns, future possibilities, and conceptual synthesis' : 'concrete evidence, lived experience, and tangible real-world detail'}.`,
        `When evaluating choices, ${s.code} personalities lean on ${isT ? 'objective logic, systemic consistency, and unvarnished truth' : 'human values, emotional resonance, and relational impact'}, while organizing their day-to-day life with ${isJ ? 'deliberate structure, closure, and clear milestones' : 'spontaneous adaptability, open options, and real-time responsiveness'}.`,
        `At their best, ${s.name}s channel ${s.strengthTitles[0].toLowerCase()} and ${s.strengthTitles[1].toLowerCase()} energy into meaningful impact. Their signature challenge—${s.growthEdge}—is where their deepest personal evolution unfolds.`,
      ],
    },
    {
      key: 'strengths_weaknesses',
      title: 'Strengths & Weaknesses',
      subtitle: 'Core Capabilities and Blind Spots',
      paragraphs: [
        `Key strengths include ${s.strengthTitles.slice(0, 3).join(', ')}, and ${s.strengthTitles[3]}. These qualities allow ${s.code} personalities to stand out whenever ${s.coreFocus} is required.`,
        `In high-leverage environments, ${s.name}s naturally gravitate toward ${s.energizers[0].toLowerCase()} and ${s.energizers[1].toLowerCase()}, often outperforming peers who lack their natural ${s.strengthTitles[4].toLowerCase()} instinct.`,
        `Conversely, under sustained pressure, ${s.name}s can lean into ${s.weaknessTitles[0].toLowerCase()}, ${s.weaknessTitles[1].toLowerCase()}, or ${s.weaknessTitles[2].toLowerCase()}. Most ${s.code} blind spots are simply their greatest strengths pushed past the point of diminishing returns.`,
        `Recognizing these patterns early—especially when exposed to ${s.drainers[0].toLowerCase()}—turns potential friction into deliberate growth levers.`,
      ],
    },
    {
      key: 'romantic_relationships',
      title: 'Romantic Relationships',
      subtitle: 'Love, Intimacy, and Partnership',
      paragraphs: [
        `In romance, ${s.name}s offer ${s.relationshipSuperpowers.slice(0, 3).join(', ').toLowerCase()}. They thrive with partners who appreciate their authentic rhythm rather than trying to force them into an unnatural mold.`,
        `Because ${s.code}s value ${isT ? 'intellectual honesty and competence' : 'emotional sincerity and shared meaning'}, they are most fulfilled when daily partnership includes ${s.relationshipSuperpowers[3].toLowerCase()} and ${s.relationshipSuperpowers[4].toLowerCase()}.`,
        `Common friction points center on ${s.relationshipPitfalls.slice(0, 3).join(', ').toLowerCase()}. Under relationship stress, ${s.name}s may inadvertently trigger misunderstandings by defaulting to ${s.relationshipPitfalls[3].toLowerCase()}.`,
        `Mutual curiosity and explicit communication about expectations—especially around ${s.growthEdge}—transform these friction points into lasting trust.`,
      ],
    },
    {
      key: 'friendships',
      title: 'Friendships',
      subtitle: 'Social Circles and Loyalty',
      paragraphs: [
        `${s.name}s gravitate toward friendships built around ${s.energizers[0].toLowerCase()} and ${s.energizers[1].toLowerCase()}. They value authenticity over superficial social posturing.`,
        `Rather than collecting casual acquaintances out of obligation, ${s.code}s invest in people who share their appreciation for ${isN ? 'ideas and growth' : 'shared experiences and reliability'}.`,
        `While they may feel drained by ${s.drainers[0].toLowerCase()} or ${s.drainers[1].toLowerCase()}, their close friends experience them as ${s.strengthTitles[0].toLowerCase()}, memorable, and deeply dependable.`,
        `The strongest friendships for ${s.name}s often pair someone who mirrors their core values with someone whose opposite-pole perspective keeps them grounded.`,
      ],
    },
    {
      key: 'parenthood',
      title: 'Parenthood',
      subtitle: 'Guiding the Next Generation',
      paragraphs: [
        `As parents, ${s.name}s naturally model ${s.strengthTitles[1].toLowerCase()} and encourage their children to develop independent resilience. They care deeply about passing on core principles and practical capability.`,
        `Their household rhythm tends to emphasize ${isJ ? 'predictable routines, clear expectations, and steady follow-through' : 'curiosity, adaptability, and room for organic discovery'}.`,
        `Their growth edge in parenting lies in ${s.growthEdge}, ensuring that children with different temperaments feel equally heard and supported rather than pressured to mirror the parent’s exact wiring.`,
        `When ${s.code} parents balance their natural standards with patient emotional presence, they raise confident, self-directed young adults.`,
      ],
    },
    {
      key: 'career_paths',
      title: 'Career Paths',
      subtitle: 'High-Alignment Roles & Environments',
      paragraphs: [
        `${s.name}s flourish in roles such as ${s.careers.slice(0, 5).join(', ')}. These paths reward ${s.coreFocus} while minimizing ${s.drainers[0].toLowerCase()}.`,
        `Adjacent high-fit trajectories include ${s.careers.slice(5, 8).join(', ')}, where ${s.strengthTitles[2].toLowerCase()} and ${s.strengthTitles[3].toLowerCase()} compound over time.`,
        `When evaluating opportunities, ${s.code} professionals should look for ${s.workStyles.slice(0, 3).join(', ').toLowerCase()}, and watch carefully for early signs of ${s.drainers[1].toLowerCase()}.`,
        `Long-term career satisfaction for a ${s.name} rarely comes from chasing prestige alone—it comes from daily alignment with ${s.energizers[2].toLowerCase()}.`,
      ],
    },
    {
      key: 'workplace_habits',
      title: 'Workplace Habits',
      subtitle: 'Collaboration, Leadership & Execution',
      paragraphs: [
        `Whether as individual contributors or leaders, ${s.name}s bring ${s.workStyles[0].toLowerCase()} and ${s.workStyles[1].toLowerCase()} to their teams. Colleagues rely on them for ${s.strengthTitles[2].toLowerCase()} standards.`,
        `As managers, ${s.code}s tend to motivate others through ${isT ? 'clarity of logic, meritocracy, and high expectations' : 'shared purpose, encouragement, and psychological safety'}. As peers, they shine when given ${s.workStyles[2].toLowerCase()}.`,
        `They perform at peak capacity when protected from ${s.drainers.slice(0, 2).join(' and ').toLowerCase()}, and when paired with teammates who complement their ${s.growthEdge}.`,
        `Building simple rituals around cross-type communication ensures their best work is understood and adopted across the organization.`,
      ],
    },
    {
      key: 'conclusion',
      title: 'Conclusion',
      subtitle: 'Unlocking Your Full Potential',
      paragraphs: [
        `Understanding your ${s.code} profile is not a box—it is a compass. By leaning into ${s.energizers[0].toLowerCase()} while intentionally practicing ${s.growthEdge}, ${s.name}s achieve both external mastery and inner fulfillment.`,
        `Your Assertive (-A) vs. Turbulent (-T) identity nuance further shapes how you experience confidence, perfectionism, and stress recovery as a ${s.name}.`,
        `Use the specialized Career Suite and Pro Suite diagnostics to pinpoint your exact burnout triggers, leadership style, and hidden cross-pole strengths.`,
      ],
    },
  ];
}

function buildIdentityVariants(s: TypeSeed) {
  return {
    assertive: {
      code: `${s.code}-A`,
      label: `Assertive ${s.name}`,
      headline: `Steady, self-assured, and resilient under pressure`,
      coreMindset: `Assertive ${s.name}s (${s.code}-A) trust their own judgment on ${s.coreFocus} and rarely dwell on past mistakes.`,
      stressResponse: `Under stress, ${s.code}-A maintains emotional equilibrium, treats setbacks as external puzzles, and resists spiraling into self-doubt.`,
      careerStyle: `Calm, decisive presence in high-stakes rooms; pursues advancement steadily without imposter syndrome.`,
      relationshipStyle: `Brings grounded stability and low-drama confidence, though may occasionally overlook subtle emotional check-ins.`,
      keyRisk: `Can brush off valid constructive feedback too quickly or under-prepare for edge-case risks.`,
      growthTip: `Invite candid outside perspectives deliberately before locking in major decisions.`,
    },
    turbulent: {
      code: `${s.code}-T`,
      label: `Turbulent ${s.name}`,
      headline: `Perfectionistic, vigilant, and relentlessly growth-driven`,
      coreMindset: `Turbulent ${s.name}s (${s.code}-T) hold themselves to exacting standards around ${s.coreFocus} and constantly spot ways to refine their craft.`,
      stressResponse: `Under stress, ${s.code}-T feels pressure intensely, replays past errors, and faces higher burnout risk if perfectionism goes unchecked.`,
      careerStyle: `Meticulous, detail-attuned, and hungry for mastery; catches flaws others miss, though vulnerable to imposter syndrome.`,
      relationshipStyle: `Deeply attentive to partner cues and eager to improve the bond, though sensitive to perceived criticism.`,
      keyRisk: `Overthinking, chronic self-criticism, and emotional exhaustion from never feeling "done."`,
      growthTip: `Separate your self-worth from your latest output and celebrate completed milestones before raising the bar again.`,
    },
  };
}

export const PERSONALITY_TYPES: PersonalityTypeProfile[] = SEEDS.map((s) => ({
  code: s.code,
  name: s.name,
  role: s.role,
  tagline: s.tagline,
  quote: s.quote,
  quoteAuthor: s.quoteAuthor,
  populationShare: s.populationShare,
  insightOfTheDay: s.insightOfTheDay,
  overview: [
    `${s.name} (${s.code}) is a personality type within the ${s.role} role, characterized by ${s.coreFocus}.`,
    `In everyday life, ${s.name}s stand out for being ${s.strengthTitles.slice(0, 3).join(', ').toLowerCase()}, while navigating the ongoing growth edge of ${s.growthEdge}.`,
    `Accounting for roughly ${s.populationShare} of the population, ${s.code} individuals bring indispensable perspective to teams, relationships, and creative endeavors.`,
  ],
  strengths: s.strengthTitles.map((title) => ({
    title,
    description: `A hallmark ${s.name} capability rooted in ${s.coreFocus}.`,
  })),
  weaknesses: s.weaknessTitles.map((title) => ({
    title,
    description: `A common ${s.code} blind spot that surfaces when ${s.growthEdge} is neglected.`,
  })),
  careers: s.careers,
  workStyles: s.workStyles,
  energizers: s.energizers,
  drainers: s.drainers,
  relationshipSuperpowers: s.relationshipSuperpowers,
  relationshipPitfalls: s.relationshipPitfalls,
  famousPeople: s.famousPeople,
  sections: buildSections(s),
  identityVariants: buildIdentityVariants(s),
}));

export const TYPES_BY_CODE: Record<string, PersonalityTypeProfile> = Object.fromEntries(
  PERSONALITY_TYPES.map((t) => [t.code, t])
);
