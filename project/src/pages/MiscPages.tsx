import { useState } from 'react';
import { Compass, Target, HeartPulse, Users, Mail, Phone, MapPin, CheckCircle2, Loader2, AlertCircle, MessageSquare } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export function AboutPage() {
  return (
    <div className="pt-16">
      <section className="bg-gradient-to-br from-primary-700 to-secondary-700 px-5 py-20 text-white sm:px-8">
        <div className="container-x max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium">
            <Compass className="h-4 w-4" /> About Us
          </div>
          <h1 className="font-display text-4xl font-extrabold text-balance sm:text-5xl">
            Shaping careers and wellbeing, together.
          </h1>
          <p className="mt-6 text-lg text-primary-100">
            Career Compass is an integrated platform that combines tech-powered insights, scientific
            assessments, wellbeing intelligence, and expert guidance to help every learner thrive.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-x max-w-4xl">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="card">
              <Target className="h-8 w-8 text-primary-600" />
              <h3 className="mt-3 font-display text-xl font-semibold text-ink-900">Our Mission</h3>
              <p className="mt-2 text-sm text-ink-600">
                To help students make informed career and life decisions based on their true potential
                — not assumptions, influence, or academic performance alone.
              </p>
            </div>
            <div className="card">
              <HeartPulse className="h-8 w-8 text-secondary-600" />
              <h3 className="mt-3 font-display text-xl font-semibold text-ink-900">Our Vision</h3>
              <p className="mt-2 text-sm text-ink-600">
                A world where every student has the clarity, confidence, and emotional resilience to
                build a fulfilling future.
              </p>
            </div>
          </div>

          <div className="mt-8 card">
            <Users className="h-8 w-8 text-accent-600" />
            <h3 className="mt-3 font-display text-xl font-semibold text-ink-900">Who we serve</h3>
            <p className="mt-2 text-sm text-ink-600">
              We support individuals aged 12 to 28, along with their parents and institutions — schools,
              colleges, skill development partners, corporates, and government departments. Every
              stakeholder who shapes a learner's journey.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              { value: '25+', label: 'Career Pathways' },
              { value: '1000+', label: 'Job Roles' },
              { value: '10+', label: 'Wellbeing Dimensions' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl bg-gradient-to-br from-primary-50 to-secondary-50 p-6 text-center ring-1 ring-primary-100">
                <div className="font-display text-3xl font-extrabold text-primary-700">{s.value}</div>
                <div className="mt-1 text-sm text-ink-600">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in your name, email, and message.');
      return;
    }
    setSubmitting(true);
    const { error: err } = await supabase.from('contact_messages').insert({
      name: form.name,
      email: form.email,
      subject: form.subject || null,
      message: form.message,
    });
    setSubmitting(false);
    if (err) {
      setError('Something went wrong. Please try again.');
      return;
    }
    setSuccess(true);
  };

  return (
    <div className="pt-16">
      <section className="bg-gradient-to-br from-primary-700 to-secondary-700 px-5 py-16 text-white sm:px-8">
        <div className="container-x">
          <h1 className="font-display text-4xl font-extrabold text-balance sm:text-5xl">Get in Touch</h1>
          <p className="mt-4 max-w-xl text-lg text-primary-100">
            Questions about assessments, institutional plans, or anything else? We're here to help.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-x max-w-5xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
            {/* Contact info */}
            <div className="space-y-6">
              <div className="card">
                <Mail className="h-6 w-6 text-primary-600" />
                <h3 className="mt-3 font-semibold text-ink-900">Email Us</h3>
                <p className="mt-1 text-sm text-ink-600">support@careercompass.io</p>
              </div>
              <div className="card">
                <Phone className="h-6 w-6 text-primary-600" />
                <h3 className="mt-3 font-semibold text-ink-900">Call Us</h3>
                <p className="mt-1 text-sm text-ink-600">1800-200-7474 (Toll Free)</p>
                <p className="text-xs text-ink-400">Mon–Sat, 9 AM – 7 PM</p>
              </div>
              <div className="card">
                <MapPin className="h-6 w-6 text-primary-600" />
                <h3 className="mt-3 font-semibold text-ink-900">Availability</h3>
                <p className="mt-1 text-sm text-ink-600">Available nationwide. Remote sessions offered.</p>
              </div>
            </div>

            {/* Form */}
            <div className="card">
              {success ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success-100">
                    <CheckCircle2 className="h-8 w-8 text-success-600" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-ink-900">Message Sent!</h3>
                  <p className="mt-2 text-sm text-ink-600">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-primary-600" />
                    <h2 className="font-display text-xl font-semibold text-ink-900">Send a Message</h2>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-sm font-medium text-ink-700">Name</label>
                      <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="w-full rounded-lg border border-ink-200 px-3 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100" required />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium text-ink-700">Email</label>
                      <input type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className="w-full rounded-lg border border-ink-200 px-3 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100" required />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-ink-700">Subject</label>
                    <input value={form.subject} onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))} className="w-full rounded-lg border border-ink-200 px-3 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100" placeholder="How can we help?" />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-ink-700">Message</label>
                    <textarea value={form.message} onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))} rows={5} className="w-full rounded-lg border border-ink-200 px-3 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100" required />
                  </div>
                  {error && (
                    <div className="flex items-center gap-2 rounded-lg bg-error-50 px-4 py-3 text-sm text-error-700">
                      <AlertCircle className="h-4 w-4 shrink-0" /> {error}
                    </div>
                  )}
                  <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-50">
                    {submitting ? (
                      <><Loader2 className="h-5 w-5 animate-spin" /> Sending...</>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
