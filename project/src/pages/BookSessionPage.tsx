import { useState } from 'react';
import { Calendar, Clock, User, Mail, Phone, MessageSquare, CheckCircle2, Loader2, AlertCircle, Sparkles } from 'lucide-react';
import { useRouter } from '@/lib/router';
import { supabase } from '@/lib/supabase';

const sessionTypes = [
  { value: 'career', label: 'Career Guidance', desc: 'Explore career pathways and build your roadmap', icon: '🧭' },
  { value: 'wellbeing', label: 'Wellbeing Counseling', desc: 'Discuss wellbeing concerns and coping strategies', icon: '💚' },
  { value: 'combo', label: 'Career & Wellbeing Combo', desc: 'A combined session covering both pillars', icon: '✨' },
];

const timeSlots = ['09:00 AM', '11:00 AM', '01:00 PM', '03:00 PM', '05:00 PM', '07:00 PM'];

export default function BookSessionPage() {
  const { navigate } = useRouter();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    sessionType: 'career',
    preferredDate: '',
    preferredTime: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.name || !form.email) {
      setError('Please fill in your name and email.');
      return;
    }
    setSubmitting(true);
    const { error: err } = await supabase.from('session_bookings').insert({
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      session_type: form.sessionType,
      preferred_date: form.preferredDate || null,
      preferred_time: form.preferredTime || null,
      notes: form.notes || null,
    });
    setSubmitting(false);
    if (err) {
      setError('Something went wrong. Please try again.');
      return;
    }
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-mesh px-5 pt-16 text-center">
        <div className="card max-w-md">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-100">
            <CheckCircle2 className="h-8 w-8 text-success-600" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-ink-900">Booking Request Sent!</h1>
          <p className="mt-2 text-sm text-ink-600">
            Thank you, {form.name}. Our team will reach out to {form.email} within 24 hours to
            confirm your session.
          </p>
          <button onClick={() => navigate({ name: 'home' })} className="mt-6 btn-primary w-full">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      <section className="bg-gradient-to-br from-primary-700 to-secondary-700 px-5 py-16 text-white sm:px-8">
        <div className="container-x">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium">
            <Sparkles className="h-4 w-4" /> Expert Session
          </div>
          <h1 className="font-display text-4xl font-extrabold text-balance sm:text-5xl">Book an Expert Session</h1>
          <p className="mt-4 max-w-xl text-lg text-primary-100">
            Connect with a certified career counselor or wellbeing expert for a personalized debriefing
            of your assessment results.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-x max-w-3xl">
          <form onSubmit={submit} className="space-y-8">
            {/* Session type */}
            <div>
              <label className="mb-3 block font-display text-lg font-semibold text-ink-900">Session Type</label>
              <div className="grid gap-3 sm:grid-cols-3">
                {sessionTypes.map((st) => (
                  <button
                    key={st.value}
                    type="button"
                    onClick={() => update('sessionType', st.value)}
                    className={`rounded-2xl border-2 p-4 text-left transition-all ${
                      form.sessionType === st.value
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-ink-200 hover:border-primary-300'
                    }`}
                  >
                    <div className="text-2xl">{st.icon}</div>
                    <div className="mt-2 font-semibold text-ink-900">{st.label}</div>
                    <div className="mt-1 text-xs text-ink-500">{st.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Personal info */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-700">
                  <User className="h-4 w-4" /> Full Name
                </label>
                <input
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  className="w-full rounded-lg border border-ink-200 px-3 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  placeholder="Alex Sharma"
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-700">
                  <Mail className="h-4 w-4" /> Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  className="w-full rounded-lg border border-ink-200 px-3 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  placeholder="alex@email.com"
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-700">
                  <Phone className="h-4 w-4" /> Phone (optional)
                </label>
                <input
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className="w-full rounded-lg border border-ink-200 px-3 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-700">
                  <Calendar className="h-4 w-4" /> Preferred Date
                </label>
                <input
                  type="date"
                  value={form.preferredDate}
                  onChange={(e) => update('preferredDate', e.target.value)}
                  className="w-full rounded-lg border border-ink-200 px-3 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                />
              </div>
            </div>

            {/* Time slots */}
            <div>
              <label className="mb-3 flex items-center gap-1.5 text-sm font-medium text-ink-700">
                <Clock className="h-4 w-4" /> Preferred Time
              </label>
              <div className="flex flex-wrap gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => update('preferredTime', slot)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                      form.preferredTime === slot
                        ? 'bg-primary-600 text-white'
                        : 'bg-ink-100 text-ink-700 hover:bg-ink-200'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-700">
                <MessageSquare className="h-4 w-4" /> Anything you'd like to share? (optional)
              </label>
              <textarea
                value={form.notes}
                onChange={(e) => update('notes', e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-ink-200 px-3 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                placeholder="Tell us about your goals or concerns..."
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-lg bg-error-50 px-4 py-3 text-sm text-error-700">
                <AlertCircle className="h-4 w-4 shrink-0" /> {error}
              </div>
            )}

            <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-50">
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> Sending request...
                </>
              ) : (
                'Request Session'
              )}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
