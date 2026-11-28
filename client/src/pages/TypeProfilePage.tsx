import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Lightbulb, MessageSquare, Quote, ThumbsUp, Users } from 'lucide-react';
import { api } from '../lib/api';
import type { CommentItem, PersonalityTypeProfile } from '../types';
import { ROLE_STYLES } from '../components/RoleTheme';

export function TypeProfilePage() {
  const { code } = useParams<{ code: string }>();
  const [profile, setProfile] = useState<PersonalityTypeProfile | null>(null);
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [authorName, setAuthorName] = useState('');
  const [authorType, setAuthorType] = useState('');
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!code) return;
    setLoading(true);
    setActiveSectionIdx(0);
    api
      .getTypeProfile(code)
      .then((res) => {
        setProfile(res.profile);
        setComments(res.comments);
        setAuthorType(`${res.profile.code}-A`);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [code]);

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile || !commentText.trim()) return;
    const created = await api.postComment(profile.code, {
      authorName: authorName.trim() || 'Community Explorer',
      authorType: authorType || `${profile.code}-A`,
      content: commentText.trim(),
    });
    setComments((prev) => [created, ...prev]);
    setCommentText('');
  };

  const handleLike = async (id: string) => {
    const res = await api.likeComment(id);
    setComments((prev) => prev.map((c) => (c.id === id ? { ...c, likes: res.likes } : c)));
  };

  if (loading) return <div className="py-24 text-center text-stone-500">Loading personality profile...</div>;
  if (!profile) return <div className="py-24 text-center text-stone-500">Personality type not found.</div>;

  const style = ROLE_STYLES[profile.role];
  const currentSection = profile.sections[activeSectionIdx] || profile.sections[0];

  return (
    <div className="pb-20">
      <section className={`border-b border-stone-200 bg-gradient-to-b ${style.glow} py-12`}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className={`rounded border px-2.5 py-0.5 font-bold ${style.badge}`}>{profile.role}</span>
            <span className="rounded border border-stone-200 bg-white px-2.5 py-0.5 text-stone-600">
              {profile.populationShare} of population
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-bold text-stone-900 sm:text-5xl">
            {profile.name} <span className={style.text}>{profile.code}</span>
          </h1>
          <p className="mt-2 max-w-2xl text-lg text-stone-700">{profile.tagline}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={`/compare?a=${profile.code}-A&b=ENFP-T`}
              className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50"
            >
              Compare {profile.code} With Another Type
            </Link>
            <Link
              to="/test"
              className="rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800"
            >
              Take the Test Yourself
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-10 grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="sticky top-24 rounded-xl border border-stone-200 bg-white p-4">
            <h3 className="px-2 text-xs font-bold uppercase tracking-wider text-stone-500">
              Explore This Type
            </h3>
            <nav className="mt-3 space-y-1">
              {profile.sections.map((sec, idx) => (
                <button
                  key={sec.key}
                  type="button"
                  onClick={() => setActiveSectionIdx(idx)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${
                    activeSectionIdx === idx
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  <span>
                    {idx + 1}. {sec.title}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <main className="space-y-8 lg:col-span-6">
          <article className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
            <div className="text-xs font-bold uppercase tracking-wider text-teal-700">
              Section {activeSectionIdx + 1} of {profile.sections.length}
            </div>
            <h2 className="mt-1 text-2xl font-bold text-stone-900">{currentSection.title}</h2>
            <p className="mt-1 text-sm font-medium text-stone-500">{currentSection.subtitle}</p>

            {activeSectionIdx === 0 && (
              <blockquote className="my-6 rounded-lg border-l-4 border-teal-700 bg-stone-50 p-5">
                <Quote className="h-4 w-4 text-teal-700" />
                <p className="mt-2 text-sm italic leading-relaxed text-stone-800">“{profile.quote}”</p>
                <footer className="mt-2 text-xs font-semibold text-stone-500">— {profile.quoteAuthor}</footer>
              </blockquote>
            )}

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-stone-700">
              {currentSection.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {currentSection.key === 'strengths_weaknesses' && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800">Strengths</h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-stone-700">
                    {profile.strengths.map((s) => (
                      <li key={s.title}>• {s.title}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800">Weaknesses</h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-stone-700">
                    {profile.weaknesses.map((w) => (
                      <li key={w.title}>• {w.title}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {currentSection.key === 'career_paths' && (
              <div className="mt-6 flex flex-wrap gap-2">
                {profile.careers.map((c) => (
                  <span key={c} className="rounded border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-900">
                    {c}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 flex items-center justify-between border-t border-stone-200 pt-5">
              <button
                type="button"
                disabled={activeSectionIdx === 0}
                onClick={() => setActiveSectionIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-950 disabled:opacity-30"
              >
                <ArrowLeft className="h-4 w-4" /> Go back
              </button>
              <button
                type="button"
                disabled={activeSectionIdx === profile.sections.length - 1}
                onClick={() => setActiveSectionIdx((i) => Math.min(profile.sections.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900 disabled:opacity-30"
              >
                Next: {profile.sections[activeSectionIdx + 1]?.title || 'End'} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>

          {profile.identityVariants && (
            <section className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
              <div className="text-xs font-bold uppercase tracking-wider text-rose-700">
                Identity Dimension Deep Dive
              </div>
              <h3 className="mt-1 text-xl font-bold text-stone-900">
                {profile.identityVariants.assertive.code} vs. {profile.identityVariants.turbulent.code}
              </h3>
              <p className="mt-1 text-xs text-stone-500">
                How Assertive (-A) and Turbulent (-T) identities express the {profile.name} archetype differently.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  { data: profile.identityVariants.assertive, accent: 'border-emerald-200 bg-emerald-50/40', badge: 'text-emerald-800' },
                  { data: profile.identityVariants.turbulent, accent: 'border-rose-200 bg-rose-50/40', badge: 'text-rose-800' },
                ].map(({ data: v, accent, badge }) => (
                  <div key={v.code} className={`rounded-lg border p-5 ${accent}`}>
                    <div className={`font-mono text-xs font-bold uppercase tracking-wider ${badge}`}>{v.code} · {v.label}</div>
                    <p className="mt-1 text-sm font-bold text-stone-900">{v.headline}</p>
                    <div className="mt-3 space-y-2 text-xs leading-relaxed text-stone-700">
                      <p><strong className="text-stone-900">Mindset:</strong> {v.coreMindset}</p>
                      <p><strong className="text-stone-900">Under Stress:</strong> {v.stressResponse}</p>
                      <p><strong className="text-stone-900">Career Style:</strong> {v.careerStyle}</p>
                      <p><strong className="text-stone-900">Relationships:</strong> {v.relationshipStyle}</p>
                      <p><strong className="text-amber-800">Watch Out:</strong> {v.keyRisk}</p>
                      <p><strong className="text-teal-800">Growth Tip:</strong> {v.growthTip}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-teal-700" />
              <h3 className="text-lg font-bold text-stone-900">Community Reflections ({comments.length})</h3>
            </div>

            <form onSubmit={handlePostComment} className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs text-stone-900 placeholder-stone-400 focus:border-teal-700 focus:outline-none"
                />
                <input
                  type="text"
                  value={authorType}
                  onChange={(e) => setAuthorType(e.target.value)}
                  placeholder="Your type (e.g. INTJ-A)"
                  className="rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs text-stone-900 placeholder-stone-400 focus:border-teal-700 focus:outline-none"
                />
              </div>
              <textarea
                rows={2}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder={`Share your perspective on ${profile.name} (${profile.code})...`}
                className="w-full rounded-lg border border-stone-300 bg-white p-3 text-xs text-stone-900 placeholder-stone-400 focus:border-teal-700 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800"
              >
                Post Comment
              </button>
            </form>

            <div className="mt-6 space-y-3">
              {comments.map((c) => (
                <div key={c.id} className="rounded-lg border border-stone-200 bg-stone-50 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-stone-900">{c.author_name}</span>
                      <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-teal-800 border border-stone-200">
                        {c.author_type}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleLike(c.id)}
                      className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-teal-700"
                    >
                      <ThumbsUp className="h-3.5 w-3.5" /> {c.likes}
                    </button>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-stone-700">{c.content}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        <aside className="space-y-6 lg:col-span-3">
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
              <Lightbulb className="h-4 w-4" />
              Insight of the Day
            </div>
            <p className="mt-2 text-xs leading-relaxed text-stone-700">{profile.insightOfTheDay}</p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-600">
              <Users className="h-4 w-4 text-teal-700" />
              {profile.name}s You May Know
            </div>
            <ul className="mt-3 space-y-2.5">
              {profile.famousPeople.map((fp) => (
                <li key={fp.name} className="border-b border-stone-100 pb-2 last:border-none last:pb-0">
                  <div className="text-xs font-bold text-stone-900">{fp.name}</div>
                  <div className="text-[11px] text-stone-500">{fp.role}</div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
