import {
  GraduationCap,
  Building2,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  Users,
  ShieldCheck,
  HeartPulse,
  Brain,
  Clock,
  TrendingUp,
  BookOpen,
} from 'lucide-react';
import { useRouter } from '@/lib/router';

export function SchoolsPage() {
  const { navigate } = useRouter();
  const features = [
    { icon: BarChart3, title: 'Wellbeing Mapping', desc: 'Identify everyday wellbeing indicators — lifestyle habits, learning behaviors, peer relationships and emerging risks — across every student.' },
    { icon: Brain, title: 'Career Mapping', desc: 'Help students discover the right stream and career with 5D psychometric assessments and fitment percentiles.' },
    { icon: Users, title: 'Stakeholder Dashboards', desc: 'Customised views for principals, counselors, teachers and parents — everyone gets the insights they need.' },
    { icon: ShieldCheck, title: 'Early Risk Detection', desc: 'Flag wellbeing concerns early and connect at-risk students with counselors before issues escalate.' },
    { icon: TrendingUp, title: 'Outcome Tracking', desc: 'Monitor the effectiveness of interventions over time with trend reports and cohort analytics.' },
    { icon: BookOpen, title: 'Curriculum Aligned', desc: 'Aligned with NEP guidelines and CBSE circulars on student counseling and wellbeing support.' },
  ];

  return (
    <div className="pt-16">
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary-600 to-secondary-800 text-white">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="container-x relative px-5 py-24 sm:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium">
              <GraduationCap className="h-4 w-4" /> For Schools
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl text-balance">
              Empower every student with data-driven guidance.
            </h1>
            <p className="mt-6 text-lg text-secondary-100">
              Streamline counseling, track wellbeing, and guide career choices — all from a single
              integrated platform designed for schools.
            </p>
            <button onClick={() => navigate({ name: 'contact' })} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-secondary-700 transition-all hover:bg-secondary-50 active:scale-95">
              Request a Demo <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">Everything your school needs</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div key={f.title} className="card animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary-50 text-secondary-600">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink-900">{f.title}</h3>
                <p className="mt-1.5 text-sm text-ink-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-ink-50">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl text-balance">How it works for schools</h2>
              <ul className="mt-6 space-y-4">
                {[
                  'Onboard your students in minutes — no software to install.',
                  'Assign career and wellbeing assessments to cohorts or classes.',
                  'Review aggregated dashboards to spot trends and at-risk students.',
                  'Connect flagged students with your in-house or our network counselors.',
                  'Track outcomes and generate reports for stakeholders and compliance.',
                ].map((step) => (
                  <li key={step} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary-600" />
                    <span className="text-ink-700">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card bg-gradient-to-br from-secondary-50 to-primary-50">
              <h3 className="font-display text-xl font-semibold text-ink-900">Compliance Ready</h3>
              <p className="mt-2 text-sm text-ink-600">
                Aligned with NEP guidelines and CBSE circulars on student counseling and wellbeing.
                Generate compliance-ready reports in one click.
              </p>
              <div className="mt-6 space-y-3">
                {['NEP 2020 aligned', 'CBSE circular compliant', 'Supreme Court directive ready', 'Privacy-first data handling'].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm font-medium text-ink-700">
                    <ShieldCheck className="h-4 w-4 text-secondary-600" /> {b}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-x">
          <div className="rounded-3xl bg-gradient-to-br from-secondary-600 to-primary-700 px-8 py-14 text-center text-white shadow-card">
            <h2 className="font-display text-3xl font-bold">Transform your school's counseling today</h2>
            <p className="mx-auto mt-4 max-w-xl text-secondary-100">Get a personalized walkthrough and bulk pricing for your institution.</p>
            <button onClick={() => navigate({ name: 'contact' })} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-secondary-700 transition-all hover:bg-secondary-50 active:scale-95">
              Contact Us <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function CollegesPage() {
  const { navigate } = useRouter();
  const features = [
    { icon: Brain, title: 'Career Roadmap', desc: 'Help students map their future with science-backed career assessments and personalized roadmaps.' },
    { icon: HeartPulse, title: 'Wellbeing Diagnostics', desc: 'Monitor student mental health across 10+ dimensions with early risk flagging.' },
    { icon: BarChart3, title: 'Placement Insights', desc: 'Align student strengths with placement opportunities and industry demand.' },
    { icon: Users, title: 'Counselor Tools', desc: 'Equip your counseling cell with dashboards, trend reports, and intervention tracking.' },
    { icon: TrendingUp, title: 'Alumni Pathways', desc: 'Track career outcomes and build data-driven program improvement loops.' },
    { icon: ShieldCheck, title: 'Institutional Compliance', desc: 'Meet regulatory requirements for student wellbeing with auditable reports.' },
  ];

  return (
    <div className="pt-16">
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-700 to-primary-900 text-white">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="container-x relative px-5 py-24 sm:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium">
              <Building2 className="h-4 w-4" /> For Colleges & Universities
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl text-balance">
              Prepare students for successful careers and lives.
            </h1>
            <p className="mt-6 text-lg text-primary-100">
              Science-backed Career Mapping, Career Roadmaps, and Wellbeing Diagnostics for higher
              education institutions.
            </p>
            <button onClick={() => navigate({ name: 'contact' })} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-primary-700 transition-all hover:bg-primary-50 active:scale-95">
              Request a Demo <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">Built for higher education</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div key={f.title} className="card animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink-900">{f.title}</h3>
                <p className="mt-1.5 text-sm text-ink-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-ink-50">
        <div className="container-x">
          <div className="rounded-3xl bg-gradient-to-br from-primary-600 to-secondary-700 px-8 py-14 text-center text-white shadow-card">
            <h2 className="font-display text-3xl font-bold">Drive institutional impact</h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-100">
              Empower your placement cell, counseling team, and students with integrated insights.
            </p>
            <button onClick={() => navigate({ name: 'contact' })} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-primary-700 transition-all hover:bg-primary-50 active:scale-95">
              Talk to Our Team <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
