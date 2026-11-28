import { Check, X, Sparkles, ArrowRight } from 'lucide-react';
import { useRouter, type Route } from '@/lib/router';

const plans = [
  {
    name: 'Career Plus+',
    price: '₹1,499',
    tagline: 'For students focused on career clarity',
    highlight: false,
    features: [
      { label: '1 Year Validity', included: true },
      { label: '5D Career Assessment', included: true },
      { label: 'Detailed Personalized Report', included: true },
      { label: 'Career Fitment Percentile', included: true },
      { label: '25 Career Pathways', included: true },
      { label: 'Email Support', included: true },
      { label: 'Pre-Assessment Counseling', included: false },
      { label: 'Webinar by Industry Experts', included: false },
      { label: '10D Wellbeing Assessment', included: false },
    ],
    cta: 'Start Career Assessment',
    route: { name: 'assessment', type: 'career' } as Route,
  },
  {
    name: 'Career & Wellbeing Combo Plus+',
    price: '₹2,999',
    tagline: 'The complete integrated solution',
    highlight: true,
    features: [
      { label: '1 Year Validity', included: true },
      { label: '5D Career Assessment', included: true },
      { label: '10D Wellbeing Assessment', included: true },
      { label: 'Detailed Personalized Report', included: true },
      { label: 'Career Fitment Percentile', included: true },
      { label: 'Early Risk Flags', included: true },
      { label: 'Pre-Assessment Counseling', included: true },
      { label: 'Counseling Support (30 min)', included: true },
      { label: 'Webinar by Industry Experts', included: true },
    ],
    cta: 'Get the Combo',
    route: { name: 'assessment', type: 'career' } as Route,
  },
  {
    name: 'Wellbeing Plus+',
    price: '₹1,999',
    tagline: 'Comprehensive mental health diagnostic',
    highlight: false,
    features: [
      { label: '1 Year Validity', included: true },
      { label: '10D Wellbeing Assessment', included: true },
      { label: '4-Lens Wellbeing Insights', included: true },
      { label: 'Early Risk Flags', included: true },
      { label: 'Detailed Personalized Report', included: true },
      { label: 'Counseling Support', included: true },
      { label: 'Email Support', included: true },
      { label: '5D Career Assessment', included: false },
      { label: 'Webinar by Industry Experts', included: false },
    ],
    cta: 'Start Wellbeing Assessment',
    route: { name: 'assessment', type: 'wellbeing' } as Route,
  },
];

export default function PricingPage() {
  const { navigate } = useRouter();
  return (
    <div className="pt-16">
      <section className="section-padding bg-mesh">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-primary-700 shadow-soft ring-1 ring-primary-100">
              <Sparkles className="h-4 w-4" /> Flexible Plans
            </div>
            <h1 className="font-display text-4xl font-extrabold text-ink-900 sm:text-5xl text-balance">
              Choose Your Growth Plan
            </h1>
            <p className="mt-4 text-lg text-ink-600">
              Flexible plans designed for students, parents and schools with career mapping, wellbeing
              insights and expert guidance.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {plans.map((plan, i) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 animate-fade-up ${
                  plan.highlight
                    ? 'bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-glow ring-2 ring-primary-300'
                    : 'bg-white text-ink-900 shadow-card ring-1 ring-ink-100'
                }`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {plan.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent-500 px-4 py-1 text-xs font-bold text-white shadow-soft">
                    Most Popular
                  </span>
                )}
                <h3 className={`font-display text-xl font-bold ${plan.highlight ? 'text-white' : 'text-ink-900'}`}>
                  {plan.name}
                </h3>
                <p className={`mt-1 text-sm ${plan.highlight ? 'text-primary-100' : 'text-ink-500'}`}>
                  {plan.tagline}
                </p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className={`font-display text-4xl font-extrabold ${plan.highlight ? 'text-white' : 'text-ink-900'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlight ? 'text-primary-200' : 'text-ink-400'}`}>/year</span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f.label} className="flex items-center gap-2.5 text-sm">
                      {f.included ? (
                        <Check className={`h-4 w-4 shrink-0 ${plan.highlight ? 'text-secondary-300' : 'text-secondary-600'}`} />
                      ) : (
                        <X className={`h-4 w-4 shrink-0 ${plan.highlight ? 'text-primary-300' : 'text-ink-300'}`} />
                      )}
                      <span className={f.included ? (plan.highlight ? 'text-primary-50' : 'text-ink-700') : (plan.highlight ? 'text-primary-300' : 'text-ink-400')}>
                        {f.label}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => navigate(plan.route)}
                  className={`mt-8 w-full rounded-xl px-6 py-3 text-base font-semibold transition-all active:scale-95 ${
                    plan.highlight
                      ? 'bg-white text-primary-700 hover:bg-primary-50'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  {plan.cta} <ArrowRight className="inline h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-white p-6 text-center shadow-soft ring-1 ring-ink-100">
            <p className="text-sm text-ink-600">
              <strong className="text-ink-900">Schools & Colleges:</strong> We offer bulk pricing and
              institutional dashboards. Contact us for a customized quote.
            </p>
            <button onClick={() => navigate({ name: 'contact' })} className="mt-4 btn-secondary">
              Request Institutional Pricing
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
