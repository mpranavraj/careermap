export type DimensionKey = 'mind' | 'energy' | 'nature' | 'tactics' | 'identity';

export interface Question {
  id: number;
  step: number;
  text: string;
  dimension: DimensionKey;
  facet: string;
  /** +1 = E / N / T / J / A, -1 = I / S / F / P / T(Turbulent) */
  pole: 1 | -1;
  /** Psychometric factor loading weight */
  weight: number;
}

export const SCALE_OPTIONS = [
  { value: 3, label: 'I strongly agree', shortLabel: 'Strongly Agree' },
  { value: 2, label: 'I moderately agree', shortLabel: 'Moderately Agree' },
  { value: 1, label: 'I agree', shortLabel: 'Agree' },
  { value: 0, label: 'I am not sure', shortLabel: 'Neutral' },
  { value: -1, label: 'I disagree', shortLabel: 'Disagree' },
  { value: -2, label: 'I moderately disagree', shortLabel: 'Moderately Disagree' },
  { value: -3, label: 'I strongly disagree', shortLabel: 'Strongly Disagree' },
] as const;

export const QUESTIONS: Question[] = [
  // Step 1 of 10
  { id: 1, step: 1, text: 'You regularly make new friends.', dimension: 'mind', facet: 'Sociability', pole: 1, weight: 1.0 },
  { id: 2, step: 1, text: 'You enjoy exploring unfamiliar ideas and viewpoints.', dimension: 'energy', facet: 'Intellect & Philosophy', pole: 1, weight: 0.85 },
  { id: 3, step: 1, text: 'You are not easily swayed by emotional arguments.', dimension: 'nature', facet: 'Logical Objectivity', pole: 1, weight: 1.0 },
  { id: 4, step: 1, text: 'You struggle with deadlines.', dimension: 'tactics', facet: 'Deadline Discipline', pole: -1, weight: 1.35 },
  { id: 5, step: 1, text: 'You rarely feel insecure.', dimension: 'identity', facet: 'Self-Efficacy', pole: 1, weight: 1.0 },
  { id: 6, step: 1, text: 'You avoid making phone calls.', dimension: 'mind', facet: 'Solitude & Communication', pole: -1, weight: 1.0 },

  // Step 2 of 10
  { id: 7, step: 2, text: 'You enjoy debating ethical dilemmas.', dimension: 'energy', facet: 'Intellect & Philosophy', pole: 1, weight: 0.85 },
  { id: 8, step: 2, text: 'You prioritize being sensitive over being completely honest.', dimension: 'nature', facet: 'Empathy & Sensitivity', pole: -1, weight: 1.12 },
  { id: 9, step: 2, text: 'Your living and working spaces are clean and organized.', dimension: 'tactics', facet: 'Organization & Order', pole: 1, weight: 0.85 },
  { id: 10, step: 2, text: 'You often feel overwhelmed.', dimension: 'identity', facet: 'Emotional Stability', pole: -1, weight: 0.85 },
  { id: 11, step: 2, text: 'You enjoy participating in team-based activities.', dimension: 'mind', facet: 'Sociability', pole: 1, weight: 1.0 },
  { id: 12, step: 2, text: 'You enjoy experimenting with new and untested approaches.', dimension: 'energy', facet: 'Experimental Curiosity', pole: 1, weight: 0.85 },

  // Step 3 of 10
  { id: 13, step: 3, text: 'You prioritize facts over people’s feelings when determining a course of action.', dimension: 'nature', facet: 'Logical Objectivity', pole: 1, weight: 1.0 },
  { id: 14, step: 3, text: 'You often allow the day to unfold without any schedule at all.', dimension: 'tactics', facet: 'Spontaneity vs. Structure', pole: -1, weight: 1.35 },
  { id: 15, step: 3, text: 'You rarely worry about whether you make a good impression on people you meet.', dimension: 'identity', facet: 'Worry & Social Vigilance', pole: 1, weight: 1.0 },
  { id: 16, step: 3, text: 'You feel comfortable just walking up to someone you find interesting and striking up a conversation.', dimension: 'mind', facet: 'Social Confidence', pole: 1, weight: 1.0 },
  { id: 17, step: 3, text: 'You are not too interested in discussions about various interpretations of creative works.', dimension: 'energy', facet: 'Imagination & Creativity', pole: -1, weight: 1.45 },
  { id: 18, step: 3, text: 'People’s stories and emotions speak louder to you than numbers or data.', dimension: 'nature', facet: 'Empathy & Sensitivity', pole: -1, weight: 1.12 },

  // Step 4 of 10
  { id: 19, step: 4, text: 'You actively seek out new experiences and knowledge areas to explore.', dimension: 'energy', facet: 'Experimental Curiosity', pole: 1, weight: 0.85 },
  { id: 20, step: 4, text: 'You are prone to worrying that things will take a turn for the worse.', dimension: 'identity', facet: 'Worry & Social Vigilance', pole: -1, weight: 0.85 },
  { id: 21, step: 4, text: 'You enjoy solitary hobbies or activities more than group ones.', dimension: 'mind', facet: 'Solitude & Communication', pole: -1, weight: 1.0 },
  { id: 22, step: 4, text: 'You cannot imagine yourself writing fictional stories for a living.', dimension: 'energy', facet: 'Imagination & Creativity', pole: -1, weight: 1.45 },
  { id: 23, step: 4, text: 'You favor efficiency in decisions, even if it means disregarding some emotional aspects.', dimension: 'nature', facet: 'Logical Objectivity', pole: 1, weight: 1.0 },
  { id: 24, step: 4, text: 'You prefer to do your chores before allowing yourself to relax.', dimension: 'tactics', facet: 'Organization & Order', pole: 1, weight: 0.85 },

  // Step 5 of 10
  { id: 25, step: 5, text: 'In disagreements, you prioritize proving your point over preserving the feelings of others.', dimension: 'nature', facet: 'Conflict & Intuition', pole: 1, weight: 1.0 },
  { id: 26, step: 5, text: 'You usually wait for others to introduce themselves first at social gatherings.', dimension: 'mind', facet: 'Social Confidence', pole: -1, weight: 1.0 },
  { id: 27, step: 5, text: 'Your mood can change very quickly.', dimension: 'identity', facet: 'Emotional Stability', pole: -1, weight: 0.85 },
  { id: 28, step: 5, text: 'You usually feel more persuaded by what resonates emotionally with you than by factual arguments.', dimension: 'nature', facet: 'Empathy & Sensitivity', pole: -1, weight: 1.12 },
  { id: 29, step: 5, text: 'You often end up doing things at the last possible moment.', dimension: 'tactics', facet: 'Deadline Discipline', pole: -1, weight: 1.35 },
  { id: 30, step: 5, text: 'You prioritize and plan tasks effectively, often completing them well before the deadline.', dimension: 'tactics', facet: 'Deadline Discipline', pole: 1, weight: 0.85 },

  // Step 6 of 10
  { id: 31, step: 6, text: 'You usually prefer to be around others rather than on your own.', dimension: 'mind', facet: 'Sociability', pole: 1, weight: 1.0 },
  { id: 32, step: 6, text: 'You become bored or lose interest when the discussion gets highly theoretical.', dimension: 'energy', facet: 'Experimental Curiosity', pole: -1, weight: 1.45 },
  { id: 33, step: 6, text: 'When facts and feelings conflict, you usually find yourself following your heart.', dimension: 'nature', facet: 'Conflict & Intuition', pole: -1, weight: 1.12 },
  { id: 34, step: 6, text: 'You find it challenging to maintain a consistent work or study schedule.', dimension: 'tactics', facet: 'Spontaneity vs. Structure', pole: -1, weight: 1.35 },
  { id: 35, step: 6, text: 'You rarely second-guess the choices that you have made.', dimension: 'identity', facet: 'Self-Efficacy', pole: 1, weight: 1.0 },
  { id: 36, step: 6, text: 'Your friends would describe you as lively and outgoing.', dimension: 'mind', facet: 'Social Confidence', pole: 1, weight: 1.0 },

  // Step 7 of 10
  { id: 37, step: 7, text: 'You are drawn to various forms of creative expression, such as writing.', dimension: 'energy', facet: 'Imagination & Creativity', pole: 1, weight: 0.85 },
  { id: 38, step: 7, text: 'You usually base your choices on objective facts rather than emotional impressions.', dimension: 'nature', facet: 'Logical Objectivity', pole: 1, weight: 1.0 },
  { id: 39, step: 7, text: 'You like to have a to-do list for each day.', dimension: 'tactics', facet: 'Organization & Order', pole: 1, weight: 0.85 },
  { id: 40, step: 7, text: 'You usually stay calm, even under a lot of pressure.', dimension: 'identity', facet: 'Emotional Stability', pole: 1, weight: 1.0 },
  { id: 41, step: 7, text: 'You find the idea of networking or promoting yourself to strangers very daunting.', dimension: 'mind', facet: 'Solitude & Communication', pole: -1, weight: 1.0 },
  { id: 42, step: 7, text: 'Complex and novel ideas excite you more than simple and straightforward ones.', dimension: 'energy', facet: 'Experimental Curiosity', pole: 1, weight: 0.85 },

  // Step 8 of 10
  { id: 43, step: 8, text: 'You can easily connect with people you have just met.', dimension: 'mind', facet: 'Social Confidence', pole: 1, weight: 1.0 },
  { id: 44, step: 8, text: 'If your plans are interrupted, your top priority is to get back on track as soon as possible.', dimension: 'tactics', facet: 'Spontaneity vs. Structure', pole: 1, weight: 0.85 },
  { id: 45, step: 8, text: 'You are still bothered by mistakes that you made a long time ago.', dimension: 'identity', facet: 'Worry & Social Vigilance', pole: -1, weight: 0.85 },
  { id: 46, step: 8, text: 'You are not too interested in discussing theories on what the world could look like in the future.', dimension: 'energy', facet: 'Intellect & Philosophy', pole: -1, weight: 1.45 },
  { id: 47, step: 8, text: 'Your emotions control you more than you control them.', dimension: 'identity', facet: 'Emotional Stability', pole: -1, weight: 0.85 },
  { id: 48, step: 8, text: 'When making decisions, you focus more on how the affected people might feel than on what is most logical or efficient.', dimension: 'nature', facet: 'Empathy & Sensitivity', pole: -1, weight: 1.12 },

  // Step 9 of 10
  { id: 49, step: 9, text: 'Your personal work style is closer to spontaneous bursts of energy than organized and consistent efforts.', dimension: 'tactics', facet: 'Spontaneity vs. Structure', pole: -1, weight: 1.35 },
  { id: 50, step: 9, text: 'When someone thinks highly of you, you wonder how long it will take them to feel disappointed in you.', dimension: 'identity', facet: 'Worry & Social Vigilance', pole: -1, weight: 0.85 },
  { id: 51, step: 9, text: 'You would love a job that requires you to work alone most of the time.', dimension: 'mind', facet: 'Solitude & Communication', pole: -1, weight: 1.0 },
  { id: 52, step: 9, text: 'You believe that pondering abstract philosophical questions is a waste of time.', dimension: 'energy', facet: 'Intellect & Philosophy', pole: -1, weight: 1.45 },
  { id: 53, step: 9, text: 'You feel more drawn to busy, bustling atmospheres than to quiet, intimate places.', dimension: 'mind', facet: 'Sociability', pole: 1, weight: 1.0 },
  { id: 54, step: 9, text: 'If a decision feels right to you, you often act on it without needing further proof.', dimension: 'nature', facet: 'Conflict & Intuition', pole: -1, weight: 1.12 },

  // Step 10 of 10
  { id: 55, step: 10, text: 'Even a small mistake can cause you to doubt your overall abilities and knowledge.', dimension: 'identity', facet: 'Self-Efficacy', pole: -1, weight: 0.85 },
  { id: 56, step: 10, text: 'You complete things methodically without skipping over any steps.', dimension: 'tactics', facet: 'Deadline Discipline', pole: 1, weight: 0.85 },
  { id: 57, step: 10, text: 'You prefer tasks that require you to come up with creative solutions rather than follow concrete steps.', dimension: 'energy', facet: 'Imagination & Creativity', pole: 1, weight: 0.85 },
  { id: 58, step: 10, text: 'You are more likely to rely on emotional intuition than logical reasoning when making a choice.', dimension: 'nature', facet: 'Conflict & Intuition', pole: -1, weight: 1.12 },
  { id: 59, step: 10, text: 'You like to use organizing tools like schedules and lists.', dimension: 'tactics', facet: 'Organization & Order', pole: 1, weight: 0.85 },
  { id: 60, step: 10, text: 'You feel confident that things will work out for you.', dimension: 'identity', facet: 'Self-Efficacy', pole: 1, weight: 1.0 },
];
