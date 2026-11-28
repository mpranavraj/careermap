import {
  Compass,
  Brain,
  HeartPulse,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Building2,
  Users,
  Briefcase,
  Landmark,
  ShieldCheck,
  Target,
  TrendingUp,
  BookOpen,
  CheckCircle2,
  Star,
  Quote,
  BarChart3,
  Zap,
} from 'lucide-react';
import { useRouter } from '@/lib/router';

export default function HomePage() {
  const { navigate } = useRouter();

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden bg-mesh">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary-200/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-secondary-200/40 blur-3xl" />

        <div className="container-x relative px-5 pb-20 pt-20 sm:px-8 md:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-sm font-medium text-primary-700 shadow-soft ring-1 ring-primary-100 animate-fade-in">
              <Sparkles className="h-4 w-4" />
              Science-backed assessments for ages 12 to 28
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-tight text-ink-900 sm:text-5xl md:text-6xl text-balance animate-fade-up">
              Discover what <span className="gradient-text">marks don't reveal</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-600 animate-fade-up" style={{ animationDelay: '100ms' }}>
              Take a science-backed assessment to uncover your strengths, interests, and emotional
              landscape. Get an instant personalized report with career pathways and wellbeing insights.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 animate-fade-up" style={{ animationDelay: '200ms' }}>
              <button onClick={() => navigate({ name: 'know-yourself' })} className="btn-primary w-full sm:w-auto">
                1. Know Yourself <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={() => navigate({ name: 'job-readiness' })} className="btn-secondary w-full sm:w-auto">
                2. Job Readiness Test <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={() => navigate({ name: 'strengths-mapping' })} className="btn-secondary w-full sm:w-auto">
                3. Career & Role Mapping <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm text-ink-500 animate-fade-in" style={{ animationDelay: '300ms' }}>
              Devote 5 minutes. Get an instant report. No sign-up required.
            </p>
          </div>

          {/* 3-Pillar Psychometric Assessment Suite */}
          <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-3">
            {[
              {
                icon: Brain,
                tag: 'Pillar 01 · Know Yourself',
                title: 'Cognitive & Personality Inventory',
                desc: '60-item assessment across 5 continuous axes, 15 sub-facets, OCEAN projection, and 6-page PDF dossier.',
                cta: 'Start Know Yourself',
                route: { name: 'know-yourself' } as const,
                color: 'text-primary-600 bg-primary-50',
              },
              {
                icon: Target,
                tag: 'Pillar 02 · Job Readiness',
                title: '18-Trait Readiness Scale (STEN)',
                desc: 'Employer-ready psychometric resume across Ability, Personality, Culture & Skill with 11-page PDF.',
                cta: 'Start Job Readiness',
                route: { name: 'job-readiness' } as const,
                color: 'text-secondary-600 bg-secondary-50',
              },
              {
                icon: Briefcase,
                tag: 'Pillar 03 · Career Mapping',
                title: 'Strengths DNA & Role Mapping',
                desc: '60-item assessment mapping 20 Talent Drivers & 34 Role Competencies to top career tracks + 6-page PDF.',
                cta: 'Start Career Mapping',
                route: { name: 'strengths-mapping' } as const,
                color: 'text-accent-600 bg-accent-50',
              },
            ].map((p) => (
              <div key={p.tag} className="card flex flex-col justify-between text-left transition hover:-translate-y-1 hover:shadow-glow">
                <div>
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${p.color}`}>
                      <p.icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-primary-600">{p.tag}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-ink-900">{p.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-600">{p.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(p.route)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700"
                >
                  {p.cta} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stakeholders */}
      <section className="section-padding bg-white">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">Building Better Futures Together</h2>
            <p className="mt-4 text-lg text-ink-600">
              We partner with every stakeholder who shapes a learner's journey — from adolescence to early adulthood.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Users, title: 'Students & Parents', desc: 'Explore strengths, interests and career options with personalized insights.', color: 'from-primary-500 to-primary-700' },
              { icon: GraduationCap, title: 'Schools', desc: 'Streamline counseling, track wellbeing, and empower every student.', color: 'from-secondary-500 to-secondary-700' },
              { icon: Building2, title: 'Colleges', desc: 'Prepare students for successful careers with data-driven guidance.', color: 'from-accent-500 to-accent-700' },
              { icon: Briefcase, title: 'Skill Development', desc: 'Align training programs with student aptitudes and market needs.', color: 'from-primary-500 to-secondary-500' },
              { icon: Landmark, title: 'Corporate & CSR', desc: 'Empower students through impactful CSR and outreach initiatives.', color: 'from-secondary-500 to-primary-600' },
              { icon: ShieldCheck, title: 'Government', desc: 'Transform student outcomes at scale with integrated diagnostics.', color: 'from-accent-500 to-primary-600' },
            ].map((s, i) => (
              <div
                key={s.title}
                className="group card cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-glow animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
                onClick={() => {
                  if (s.title === 'Schools') navigate({ name: 'schools' });
                  else if (s.title === 'Colleges') navigate({ name: 'colleges' });
                  else navigate({ name: 'career-mapping' });
                }}
              >
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${s.color} text-white shadow-soft`}>
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-semibold text-ink-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-600 transition-transform group-hover:translate-x-1">
                  Learn more <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="section-padding bg-ink-50">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl text-balance">
                Career and Wellbeing are often addressed separately
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-600">
                Students often make career choices influenced by peers, trends or parental expectations —
                without fully understanding their own potential, problem-solving abilities, career fitment and wellbeing.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink-600">
                Career Compass integrates both pillars into a single smart solution, empowering students
                through science-backed psychometric assessments.
              </p>
              <button onClick={() => navigate({ name: 'career-mapping' })} className="mt-8 btn-primary">
                See how it works <ArrowRight className="h-5 w-5" />
              </button>
            </div>
            <div className="grid gap-4">
              {[
                { icon: Target, title: 'Self-Discovery', desc: 'Understand your strengths, interests, and overall wellbeing.' },
                { icon: TrendingUp, title: 'Career Fitment', desc: 'Match your profile with best-fit career pathways based on science.' },
                { icon: HeartPulse, title: 'Early Risk Detection', desc: 'Identify wellbeing concerns before they become a crisis.' },
                { icon: BookOpen, title: 'Expert Guidance', desc: 'Get debriefing sessions with certified career counselors.' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-soft ring-1 ring-ink-100">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-ink-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solutions / Two pillars */}
      <section className="section-padding bg-white">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">Two Critical Pillars, One Platform</h2>
            <p className="mt-4 text-lg text-ink-600">
              Integrated solutions that foster learning, well-being, career readiness, and lifelong success.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Career Mapping */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 p-8 text-white shadow-card">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
              <Brain className="h-10 w-10 text-primary-200" />
              <h3 className="mt-4 font-display text-2xl font-bold">5D Career Mapping</h3>
              <p className="mt-3 text-primary-100">
                A scientifically validated psychometric assessment across five dimensions — aptitude,
                personality, interests, values & belief, and multiple intelligence.
              </p>
              <ul className="mt-6 space-y-2.5">
                {['5D Assessment', 'Career Fitment Percentile', '25 Career Pathways', 'Interactive Dashboards'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-primary-50">
                    <CheckCircle2 className="h-4 w-4 text-secondary-300" /> {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate({ name: 'career-mapping' })}
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-primary-700 transition-all hover:bg-primary-50 active:scale-95"
              >
                Explore Career Mapping <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Wellbeing */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary-600 to-secondary-800 p-8 text-white shadow-card">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
              <HeartPulse className="h-10 w-10 text-secondary-200" />
              <h3 className="mt-4 font-display text-2xl font-bold">10D Wellbeing Diagnostic</h3>
              <p className="mt-3 text-secondary-100">
                A comprehensive diagnostic measuring behavioural, social, academic and psychological
                dimensions — with early risk flags before concerns become crises.
              </p>
              <ul className="mt-6 space-y-2.5">
                {['10D Assessment', '4-Lens Wellbeing Insights', 'Early Risk Flags', 'Counselor Connect'].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-secondary-50">
                    <CheckCircle2 className="h-4 w-4 text-primary-300" /> {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate({ name: 'wellbeing' })}
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-secondary-700 transition-all hover:bg-secondary-50 active:scale-95"
              >
                Explore Wellbeing <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* What makes us unique */}
      <section className="section-padding bg-ink-50">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">What Makes Us Unique?</h2>
            <p className="mt-4 text-lg text-ink-600">
              Science, technology, and human understanding — combined into a single smart solution.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Zap, title: 'Instant Reports', desc: 'Assessment reports and dashboards are generated immediately. No delays, no manual processing.' },
              { icon: BarChart3, title: 'Interactive Dashboards', desc: 'Track strengths, career fitment, stream alignment and growth recommendations in real-time.' },
              { icon: ShieldCheck, title: 'Private & Confidential', desc: 'Your responses are stored securely and never shared without consent.' },
            ].map((item, i) => (
              <div key={item.title} className="card animate-fade-up text-center" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 text-white shadow-soft">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="font-display text-xl font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process steps */}
      <section className="section-padding bg-white">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">Four Steps to Your Roadmap</h2>
            <p className="mt-4 text-lg text-ink-600">
              Designed to be completed in one sitting — no preparation needed, no right or wrong answers.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { step: '01', title: 'Assess', desc: 'Answer scientifically designed questions across multiple dimensions. Just be honest.' },
              { step: '02', title: 'Analyze', desc: 'Instantly receive a detailed personalized report. Responses are scored and benchmarked.' },
              { step: '03', title: 'Map', desc: 'Your profile is matched with best-fit career pathways based on your attributes.' },
              { step: '04', title: 'Grow', desc: 'Learn from experts who walk you through your report and help build an action plan.' },
            ].map((s, i) => (
              <div key={s.step} className="relative animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="card h-full">
                  <span className="font-display text-4xl font-extrabold text-primary-100">{s.step}</span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.desc}</p>
                </div>
                {i < 3 && (
                  <div className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 items-center justify-center text-ink-300 md:flex">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-ink-50">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">Voices of Impact</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { quote: 'The career mapping report gave me clarity I never had. I finally know which stream suits me.', name: 'Aarav S.', role: 'Class 11 Student' },
              { quote: 'As a parent, the wellbeing diagnostic flagged stress signals I had completely missed. So grateful.', name: 'Priya M.', role: 'Parent' },
              { quote: 'Our school rolled this out for 200 students. The dashboards made counseling so much more targeted.', name: 'Mr. Krishnan', role: 'School Counselor' },
            ].map((t, i) => (
              <div key={t.name} className="card animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                <Quote className="h-8 w-8 text-primary-200" />
                <p className="mt-3 text-sm leading-relaxed text-ink-700">{t.quote}</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 font-semibold text-white">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink-900">{t.name}</div>
                    <div className="text-xs text-ink-500">{t.role}</div>
                  </div>
                  <div className="ml-auto flex gap-0.5 text-accent-400">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-700 px-8 py-16 text-center text-white shadow-card sm:px-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="relative">
              <Compass className="mx-auto h-12 w-12 text-white/80" />
              <h2 className="mt-6 font-display text-3xl font-bold sm:text-4xl text-balance">
                Success happens by Design, not by chance.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-primary-100">
                Take the first step towards clarity, confidence and future success with Career Compass.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  onClick={() => navigate({ name: 'free-assessment' })}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-primary-700 transition-all hover:bg-primary-50 active:scale-95"
                >
                  Start Free Assessment <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  onClick={() => navigate({ name: 'pricing' })}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3 text-base font-semibold text-white ring-1 ring-white/30 transition-all hover:bg-white/20 active:scale-95"
                >
                  View Pricing
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
