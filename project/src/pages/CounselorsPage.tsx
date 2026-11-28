import { Mail, Phone, Clock, Award, ArrowRight } from 'lucide-react';
import { useRouter } from '@/lib/router';

const counselors = [
  { name: 'Dr. Ananya Rao', specialty: 'Career Psychology', exp: 14, qualifications: 'PhD Psychology, NIMHANS', focus: ['Career Mapping', 'Stream Selection'], rating: 4.9 },
  { name: 'Mr. Vikram Desai', specialty: 'Adolescent Wellbeing', exp: 11, qualifications: 'MPhil Clinical Psychology', focus: ['Wellbeing', 'Stress Management'], rating: 4.8 },
  { name: 'Ms. Sara Khan', specialty: 'Student Counseling', exp: 9, qualifications: 'MA Counseling, RCI Registered', focus: ['Anxiety', 'Peer Issues'], rating: 4.9 },
  { name: 'Dr. Rajesh Iyer', specialty: 'Career & Aptitude', exp: 18, qualifications: 'PhD Education, IIT Delhi', focus: ['Engineering Careers', 'Research'], rating: 5.0 },
  { name: 'Ms. Priya Nair', specialty: 'Mental Health', exp: 8, qualifications: 'MSc Psychology, CBT Certified', focus: ['Depression', 'Self-Esteem'], rating: 4.7 },
  { name: 'Dr. Arjun Mehta', specialty: 'Career Transitions', exp: 12, qualifications: 'PhD Career Development', focus: ['College to Career', 'Skill Gaps'], rating: 4.8 },
];

export default function CounselorsPage() {
  const { navigate } = useRouter();
  return (
    <div className="pt-16">
      <section className="bg-gradient-to-br from-primary-700 to-secondary-700 px-5 py-16 text-white sm:px-8">
        <div className="container-x">
          <h1 className="font-display text-4xl font-extrabold text-balance sm:text-5xl">Counselors Directory</h1>
          <p className="mt-4 max-w-xl text-lg text-primary-100">
            Connect with certified career counselors and mental health professionals specializing in
            adolescent and student wellbeing.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {counselors.map((c, i) => (
              <div key={c.name} className="card animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="flex items-start gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 font-display text-2xl font-bold text-white">
                    {c.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-lg font-semibold text-ink-900">{c.name}</h3>
                    <p className="text-sm text-primary-600">{c.specialty}</p>
                    <div className="mt-1 flex items-center gap-1 text-sm text-accent-500">
                      <Award className="h-3.5 w-3.5" />
                      <span className="font-semibold">{c.rating}</span>
                      <span className="text-ink-400">· {c.exp} yrs exp</span>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm text-ink-600">{c.qualifications}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {c.focus.map((f) => (
                    <span key={f} className="badge bg-primary-50 text-primary-700">{f}</span>
                  ))}
                </div>
                <div className="mt-5 flex gap-2">
                  <button onClick={() => navigate({ name: 'book-session' })} className="btn-primary flex-1 !py-2 !text-sm">
                    Book Session <ArrowRight className="h-4 w-4" />
                  </button>
                  <a href="mailto:support@careercompass.io" onClick={(e) => e.preventDefault()} className="btn-secondary !px-3 !py-2">
                    <Mail className="h-4 w-4" />
                  </a>
                  <a href="tel:18002007474" onClick={(e) => e.preventDefault()} className="btn-secondary !px-3 !py-2">
                    <Phone className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-ink-50 p-8 text-center ring-1 ring-ink-100">
            <Clock className="mx-auto h-8 w-8 text-primary-600" />
            <h3 className="mt-3 font-display text-xl font-semibold text-ink-900">Need urgent support?</h3>
            <p className="mt-2 text-sm text-ink-600">
              Our toll-free helpline is available 24/7 for students in distress.
            </p>
            <a href="tel:18002007474" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white transition-all hover:bg-primary-700 active:scale-95">
              <Phone className="h-5 w-5" /> Call 1800-200-7474
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
