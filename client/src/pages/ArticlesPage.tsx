import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BookOpen, Search } from 'lucide-react';
import { api } from '../lib/api';
import type { Article } from '../types';

export function ArticlesPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [categories, setCategories] = useState<string[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  useEffect(() => {
    api
      .getArticles(selectedCategory === 'All' ? undefined : selectedCategory, query || undefined)
      .then((res) => {
        setCategories(res.categories);
        setArticles(res.articles);
        if (slug) {
          const found = res.articles.find((a) => a.slug === slug);
          if (found) setActiveArticle(found);
        } else if (!activeArticle && res.articles.length > 0) {
          setActiveArticle(res.articles[0]);
        }
      })
      .catch(() => {});
  }, [selectedCategory, query, slug]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-700">
            <BookOpen className="h-3.5 w-3.5" />
            Knowledge Base & Theory
          </div>
          <h1 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">NERIS Framework & Articles</h1>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-10 pr-4 text-xs text-stone-900 placeholder-stone-400 focus:border-teal-700 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {['All', ...categories].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              selectedCategory === cat
                ? 'border-stone-900 bg-stone-900 text-white'
                : 'border-stone-200 bg-white text-stone-600 hover:text-stone-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          {articles.map((a) => (
            <button
              key={a.slug}
              type="button"
              onClick={() => setActiveArticle(a)}
              className={`w-full rounded-xl border p-4 text-left transition ${
                activeArticle?.slug === a.slug
                  ? 'border-teal-700 bg-teal-50/50'
                  : 'border-stone-200 bg-white hover:border-stone-300'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-teal-700">
                <span>{a.category}</span>
                <span className="text-stone-400">{a.readTime}</span>
              </div>
              <h3 className="mt-1 text-sm font-bold text-stone-900">{a.title}</h3>
              <p className="mt-1 text-xs text-stone-500">{a.summary}</p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-7">
          {activeArticle && (
            <article className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3 text-xs font-bold text-teal-700">
                <span>{activeArticle.category}</span>
                <span>·</span>
                <span className="text-stone-400">{activeArticle.readTime}</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-stone-900 sm:text-3xl">{activeArticle.title}</h2>
              <p className="mt-2 text-sm font-medium text-stone-500">{activeArticle.summary}</p>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-stone-700">
                {activeArticle.content.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
