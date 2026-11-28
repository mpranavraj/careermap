import {
  Brain,
  HeartPulse,
  Target,
  TrendingUp,
  BookOpen,
  Users,
  CheckCircle2,
  ArrowRight,
  Compass,
  Lightbulb,
  BarChart3,
  ShieldAlert,
  Microscope,
  Clock,
} from 'lucide-react';
import { useRouter } from '@/lib/router';
import { careerPathways } from '@/data/pathways';
import { careerDimensionLabels, wellbeingDimensionLabels } from '@/data/labels';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu: Brain,
  Stethoscope: HeartPulse,
  TrendingUp,
  Palette: Lightbulb,
  GraduationCap: BookOpen,
  FlaskConical: Microscope,
  HeartHandshake: Users,
  Mic: Target,
  LineChart: BarChart3,
  Wrench: Compass,
  Music: Lightbulb,
  Scale: ShieldAlert,
};

export function CareerMappingPage() {
  const { navigate } = useRouter();
  const dimensions = Object.entries(careerDimensionLabels);
  const outputs = [
    { icon: Target, title: 'Assess Yourself', desc: '5D psychometric assessment across aptitude, personality, interests, values and multiple intelligence.' },
    { icon: TrendingUp, title: 'Discover Your Career Fit', desc: 'Career Fitment Percentile for every career option, showing how strongly you align.' },
    { icon: Compass, title: 'Explore Career', desc: '25 career pathways and 1000+ job roles mapped across industries.' },
    { icon: BarChart3, title: 'Understand Your Insights', desc: 'Instant reports and interactive dashboards generated immediately after completion.' },
    { icon: Users, title: 'Collaborate with Stakeholders', desc: 'Customised reports for parents and educators to support informed decisions.' },
    { icon: BookOpen, title: 'Take the Next Step', desc: 'Orientation and expert debriefing sessions to interpret results and plan ahead.' },
  ];

  return (
    <div className="pt-16">
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-700 to-primary-900 text-white">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="container-x relative px-5 py-24 sm:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium">
              <Brain className="h-4 w-4" /> 5D Career Mapping
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl text-balance">
              Your future is not a guess. It's a map waiting to be drawn.
            </h1>
            <p className="mt-6 text-lg text-primary-100">
              A science-backed 5D assessment that turns your inherent attributes into a clear,
              personalised career path — built for students of Class 7 to 12.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => navigate({ name: 'assessment', type: 'career' })} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-primary-700 transition-all hover:bg-primary-50 active:scale-95">
                Take the Assessment <ArrowRight className="h-5 w-5" />
              </button>
              <button onClick={() => navigate({ name: 'free-assessment' })} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3 font-semibold text-white ring-1 ring-white/30 transition-all hover:bg-white/20 active:scale-95">
                Try a Free Sample
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Dimensions */}
      <section className="section-padding bg-white">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">5D Assessment Dimensions</h2>
            <p className="mt-4 text-lg text-ink-600">Five scientifically validated dimensions shaping career success.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {dimensions.map(([key, label], i) => (
              <div key={key} className="card text-center animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 font-display text-xl font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="font-display text-base font-semibold text-ink-900">{label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-ink-50">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">Four Steps to Your Roadmap</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { step: 'Assess', desc: 'Answer scientifically designed questions across five dimensions. No preparation required — just be honest.' },
              { step: 'Analyze', desc: 'Instantly receive a detailed personalized report. Responses are scored, benchmarked, and interpreted.' },
              { step: 'Map', desc: 'Your profile is matched with best-fit career pathways based on 5D attributes.' },
              { step: 'Grow', desc: 'Learn from experts who walk you through your report and help build an action plan.' },
            ].map((s, i) => (
              <div key={s.step} className="card animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                <span className="font-display text-4xl font-extrabold text-primary-100">0{i + 1}</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink-900">{s.step}</h3>
                <p className="mt-2 text-sm text-ink-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outputs */}
      <section className="section-padding bg-white">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">More than a report. A plan.</h2>
            <p className="mt-4 text-lg text-ink-600">Six tangible outputs — specific, actionable guidance you can act on the same day.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {outputs.map((o, i) => (
              <div key={o.title} className="card animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <o.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink-900">{o.title}</h3>
                <p className="mt-1.5 text-sm text-ink-600">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pathways */}
      <section className="section-padding bg-ink-50">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">Popular Career Pathways</h2>
            <p className="mt-4 text-lg text-ink-600">Explore structured pathways instead of isolated professions.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {careerPathways.map((p, i) => {
              const Icon = iconMap[p.icon] ?? Compass;
              return (
                <div key={p.id} className="group card cursor-pointer transition-all hover:-translate-y-1 hover:shadow-glow animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-ink-900">{p.name}</h3>
                  <p className="mt-1 text-xs text-ink-500">{p.roles.length}+ roles</p>
                  <p className="mt-2 text-sm text-ink-600">{p.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-x">
          <div className="rounded-3xl bg-gradient-to-br from-primary-600 to-secondary-700 px-8 py-14 text-center text-white shadow-card sm:px-16">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Ready to Discover the Right Career?</h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-100">
              Take the first step towards clarity, confidence and future success.
            </p>
            <button onClick={() => navigate({ name: 'assessment', type: 'career' })} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-primary-700 transition-all hover:bg-primary-50 active:scale-95">
              Start 5D Career Assessment <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function WellbeingPage() {
  const { navigate } = useRouter();
  const dimensions = Object.entries(wellbeingDimensionLabels);
  const outputs = [
    { icon: HeartPulse, title: '10D Assessment', desc: 'Measures behavioural, social, academic and psychological dimensions of wellbeing.' },
    { icon: Compass, title: '4-Lens Wellbeing Insights', desc: 'Interprets every score through four interconnected lenses — home, school, peers, self.' },
    { icon: ShieldAlert, title: 'Early Risk Flags', desc: 'Highlights early warning indicators enabling timely support before concerns escalate.' },
    { icon: BarChart3, title: 'Reports & Dashboards', desc: 'Real-time insights to track wellbeing trends and monitor intervention effectiveness.' },
    { icon: Users, title: 'Stakeholder Insights', desc: 'Customised reports for educators, counselors, and parents.' },
    { icon: BookOpen, title: 'Orientation & Debriefing', desc: 'Structured orientation before and comprehensive debriefing after the assessment.' },
  ];

  return (
    <div className="pt-16">
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary-700 to-secondary-900 text-white">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="container-x relative px-5 py-24 sm:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium">
              <HeartPulse className="h-4 w-4" /> 10D Wellbeing Diagnostic
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl text-balance">
              Your child may be struggling. Most signs go unnoticed until it's too late.
            </h1>
            <p className="mt-6 text-lg text-secondary-100">
              A comprehensive, science-backed diagnostic that measures the real factors affecting a
              young person's wellbeing — before they become a crisis.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => navigate({ name: 'assessment', type: 'wellbeing' })} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-secondary-700 transition-all hover:bg-secondary-50 active:scale-95">
                Take the Diagnostic <ArrowRight className="h-5 w-5" />
              </button>
              <button onClick={() => navigate({ name: 'book-session' })} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3 font-semibold text-white ring-1 ring-white/30 transition-all hover:bg-white/20 active:scale-95">
                Talk to a Counselor
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="section-padding bg-white">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">Wellbeing is not a soft issue anymore.</h2>
            <p className="mt-4 text-lg text-ink-600">
              The pressure to perform, coupled with social media, technology dependency, disrupted sleep
              and reduced fitness, is creating a silent epidemic.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldAlert, title: 'Statutory Mandate', desc: 'Courts have directed institutions to monitor student well-being and ensure timely support.' },
              { icon: BookOpen, title: 'NEP & CBSE Guidelines', desc: 'Guidelines necessitate counseling and support for career and well-being.' },
              { icon: TrendingUp, title: 'Rising Crisis Numbers', desc: 'Reported cases of anxiety, burnout and self-harm have risen sharply post-pandemic.' },
              { icon: Clock, title: 'Prevention over Reaction', desc: 'Every crisis is preceded by signals. We detect them early.' },
            ].map((item, i) => (
              <div key={item.title} className="card animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary-50 text-secondary-600">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-1.5 text-sm text-ink-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dimensions */}
      <section className="section-padding bg-ink-50">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">10D Assessment Dimensions</h2>
            <p className="mt-4 text-lg text-ink-600">Ten+ dimensions covering the full spectrum of student wellbeing.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {dimensions.map(([key, label], i) => (
              <div key={key} className="rounded-xl bg-white p-4 text-center shadow-soft ring-1 ring-ink-100 animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary-50 text-secondary-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <span className="text-sm font-medium text-ink-700">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outputs */}
      <section className="section-padding bg-white">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">Not just a score. A roadmap to stronger wellbeing.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {outputs.map((o, i) => (
              <div key={o.title} className="card animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary-50 text-secondary-600">
                  <o.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink-900">{o.title}</h3>
                <p className="mt-1.5 text-sm text-ink-600">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-ink-50">
        <div className="container-x">
          <div className="rounded-3xl bg-gradient-to-br from-secondary-600 to-primary-700 px-8 py-14 text-center text-white shadow-card sm:px-16">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Ready to Prioritize Emotional Wellbeing?</h2>
            <p className="mx-auto mt-4 max-w-xl text-secondary-100">
              Help students build emotional resilience, confidence and a healthier future.
            </p>
            <button onClick={() => navigate({ name: 'assessment', type: 'wellbeing' })} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-secondary-700 transition-all hover:bg-secondary-50 active:scale-95">
              Start 10D Wellbeing Diagnostic <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function FreeAssessmentPage() {
  const { navigate } = useRouter();
  return (
    <div className="pt-16">
      <section className="relative overflow-hidden bg-gradient-to-br from-accent-500 to-accent-700 text-white">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="container-x relative px-5 py-24 sm:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium">
              <Lightbulb className="h-4 w-4" /> Free Sample Assessment
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl text-balance">
              Test your Procrastination Levels
            </h1>
            <p className="mt-6 text-lg text-accent-100">
              Answer 12 simple questions to get your score. There are no right or wrong answers —
              select the option that best reflects how much you agree with each statement.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => navigate({ name: 'assessment', type: 'free_sample' })} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-accent-700 transition-all hover:bg-accent-50 active:scale-95">
                Start Free Assessment <ArrowRight className="h-5 w-5" />
              </button>
              <button onClick={() => navigate({ name: 'career-mapping' })} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3 font-semibold text-white ring-1 ring-white/30 transition-all hover:bg-white/20 active:scale-95">
                Explore Full 5D Assessment
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-x">
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <div className="card">
              <Clock className="h-8 w-8 text-accent-600" />
              <h3 className="mt-3 font-display text-xl font-semibold text-ink-900">5 Minutes</h3>
              <p className="mt-2 text-sm text-ink-600">Quick and engaging. Designed to feel like a conversation, not an exam.</p>
            </div>
            <div className="card">
              <BarChart3 className="h-8 w-8 text-accent-600" />
              <h3 className="mt-3 font-display text-xl font-semibold text-ink-900">Instant Report</h3>
              <p className="mt-2 text-sm text-ink-600">Get your procrastination score immediately with personalized tips.</p>
            </div>
            <div className="card">
              <ShieldAlert className="h-8 w-8 text-accent-600" />
              <h3 className="mt-3 font-display text-xl font-semibold text-ink-900">No Sign-Up</h3>
              <p className="mt-2 text-sm text-ink-600">No account needed. Your results are saved privately and securely.</p>
            </div>
            <div className="card">
              <TrendingUp className="h-8 w-8 text-accent-600" />
              <h3 className="mt-3 font-display text-xl font-semibold text-ink-900">Actionable Tips</h3>
              <p className="mt-2 text-sm text-ink-600">Walk away with concrete strategies to beat procrastination.</p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button onClick={() => navigate({ name: 'assessment', type: 'free_sample' })} className="btn-accent">
              Start the 12-Question Assessment <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
