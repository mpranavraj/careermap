import type { AssessmentQuestion } from '@/lib/types';

const likert5 = [
  { value: 1, label: 'Strongly Disagree' },
  { value: 2, label: 'Disagree' },
  { value: 3, label: 'Neutral' },
  { value: 4, label: 'Agree' },
  { value: 5, label: 'Strongly Agree' },
];

export const careerQuestions: AssessmentQuestion[] = [
  // Aptitude
  { id: 'c1', dimension: 'aptitude', text: 'I enjoy solving logical puzzles and numerical problems.', options: likert5 },
  { id: 'c2', dimension: 'aptitude', text: 'I can quickly spot patterns in data or sequences.', options: likert5 },
  { id: 'c3', dimension: 'aptitude', text: 'I find it easy to learn how new software or tools work.', options: likert5 },
  { id: 'c4', dimension: 'aptitude', text: 'I am good at breaking complex problems into smaller steps.', options: likert5 },
  // Personality
  { id: 'c5', dimension: 'personality', text: 'I feel energized when working in a team.', options: likert5 },
  { id: 'c6', dimension: 'personality', text: 'I prefer planned, structured work over spontaneity.', options: likert5 },
  { id: 'c7', dimension: 'personality', text: 'I take initiative and lead group projects.', options: likert5 },
  { id: 'c8', dimension: 'personality', text: 'I stay calm and composed under pressure.', options: likert5 },
  // Interests
  { id: 'c9', dimension: 'interests', text: 'I enjoy creative activities like drawing, writing or music.', options: likert5 },
  { id: 'c10', dimension: 'interests', text: 'I like reading about science, technology or how things work.', options: likert5 },
  { id: 'c11', dimension: 'interests', text: 'I am curious about business and how companies grow.', options: likert5 },
  { id: 'c12', dimension: 'interests', text: 'I enjoy helping and mentoring others.', options: likert5 },
  // Values
  { id: 'c13', dimension: 'values', text: 'Making a positive impact on society matters deeply to me.', options: likert5 },
  { id: 'c14', dimension: 'values', text: 'Job security and stability are very important to me.', options: likert5 },
  { id: 'c15', dimension: 'values', text: 'I value independence and flexibility in my work.', options: likert5 },
  { id: 'c16', dimension: 'values', text: 'Earning a high income is a top priority for me.', options: likert5 },
  // Multiple Intelligence
  { id: 'c17', dimension: 'multiple_intelligence', text: 'I can visualize 3D objects and spaces easily in my mind.', options: likert5 },
  { id: 'c18', dimension: 'multiple_intelligence', text: 'I express ideas clearly through speaking or writing.', options: likert5 },
  { id: 'c19', dimension: 'multiple_intelligence', text: 'I understand people\u2019s emotions and respond sensitively.', options: likert5 },
  { id: 'c20', dimension: 'multiple_intelligence', text: 'I have a strong sense of rhythm, melody or musical pattern.', options: likert5 },
];

export const wellbeingQuestions: AssessmentQuestion[] = [
  // Emotional
  { id: 'w1', dimension: 'emotional', text: 'I generally feel positive and hopeful about my day.', options: likert5 },
  { id: 'w2', dimension: 'emotional', text: 'I can manage my emotions when I feel upset or anxious.', options: likert5 },
  { id: 'w3', dimension: 'emotional', text: 'I rarely feel overwhelmed by sadness or worry.', options: likert5 },
  // Physical
  { id: 'w4', dimension: 'physical', text: 'I feel physically energetic most days.', options: likert5 },
  { id: 'w5', dimension: 'physical', text: 'I eat balanced meals regularly.', options: likert5 },
  { id: 'w6', dimension: 'physical', text: 'I get some physical activity or exercise each week.', options: likert5 },
  // Social
  { id: 'w7', dimension: 'social', text: 'I have people I can talk to when I need support.', options: likert5 },
  { id: 'w8', dimension: 'social', text: 'I feel connected to my friends or community.', options: likert5 },
  // Sleep
  { id: 'w9', dimension: 'sleep', text: 'I get 7-8 hours of sleep most nights.', options: likert5 },
  { id: 'w10', dimension: 'sleep', text: 'I wake up feeling rested.', options: likert5 },
  // Academic
  { id: 'w11', dimension: 'academic', text: 'I feel engaged and interested in my studies.', options: likert5 },
  { id: 'w12', dimension: 'academic', text: 'I can keep up with my academic workload without constant stress.', options: likert5 },
  // Focus
  { id: 'w13', dimension: 'focus', text: 'I can concentrate on a task for a long time without distraction.', options: likert5 },
  { id: 'w14', dimension: 'focus', text: 'I finish tasks I start without procrastinating too much.', options: likert5 },
  // Resilience
  { id: 'w15', dimension: 'resilience', text: 'I bounce back quickly after a setback or failure.', options: likert5 },
  { id: 'w16', dimension: 'resilience', text: 'I see challenges as opportunities to grow.', options: likert5 },
  // Lifestyle
  { id: 'w17', dimension: 'lifestyle', text: 'I spend my free time in ways that feel healthy and balanced.', options: likert5 },
  { id: 'w18', dimension: 'lifestyle', text: 'My screen time feels manageable and intentional.', options: likert5 },
  // Peer
  { id: 'w19', dimension: 'peer', text: 'I feel respected and included by my peers.', options: likert5 },
  { id: 'w20', dimension: 'peer', text: 'I have not experienced bullying or exclusion that bothers me.', options: likert5 },
  // Self-esteem
  { id: 'w21', dimension: 'self_esteem', text: 'I feel confident about who I am.', options: likert5 },
  { id: 'w22', dimension: 'self_esteem', text: 'I believe in my ability to achieve my goals.', options: likert5 },
];

export const freeSampleQuestions: AssessmentQuestion[] = [
  { id: 'f1', dimension: 'procrastination', text: 'I put off starting tasks even when I know they are important.', options: likert5 },
  { id: 'f2', dimension: 'procrastination', text: 'I wait until the last minute to begin assignments.', options: likert5 },
  { id: 'f3', dimension: 'procrastination', text: 'I get distracted easily when I sit down to study or work.', options: likert5 },
  { id: 'f4', dimension: 'procrastination', text: 'I feel guilty about delaying things I need to do.', options: likert5 },
  { id: 'f5', dimension: 'procrastination', text: 'I choose easier, less important tasks over harder, important ones.', options: likert5 },
  { id: 'f6', dimension: 'procrastination', text: 'I tell myself "I\u2019ll do it tomorrow" more often than I should.', options: likert5 },
  { id: 'f7', dimension: 'procrastination', text: 'I struggle to make decisions, which delays my progress.', options: likert5 },
  { id: 'f8', dimension: 'procrastination', text: 'I need pressure or a deadline to get started.', options: likert5 },
  { id: 'f9', dimension: 'procrastination', text: 'I often underestimate how long a task will take.', options: likert5 },
  { id: 'f10', dimension: 'procrastination', text: 'I finish what I plan to do each day.', options: likert5 },
  { id: 'f11', dimension: 'procrastination', text: 'I stick to my study or work schedule consistently.', options: likert5 },
  { id: 'f12', dimension: 'procrastination', text: 'I start important tasks promptly without delay.', options: likert5 },
];

// Note: f10, f11, f12 are positively worded — the 5-point scale still produces a meaningful average;
// for the free sample we interpret higher scores as lower procrastination via reverse items.
export const freeSampleReverseIds = ['f10', 'f11', 'f12'];
