import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, ArrowRight } from 'lucide-react';
import { api } from '../lib/api';
import type { User } from '../types';

interface ProfilePageProps {
  user: User | null;
  onLogout: () => void;
}

export function ProfilePage({ user, onLogout }: ProfilePageProps) {
  const navigate = useNavigate();
  const [assessments, setAssessments] = useState<
    { share_code: string; full_code: string; role: string; strategy: string; report_tier: string; created_at: string }[]
  >([]);

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    api.getProfile().then((res) => setAssessments(res.assessments)).catch(() => {});
  }, [user, navigate]);

  const handleLogout = async () => {
    await api.logout();
    onLogout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">{user.name}</h1>
          <p className="text-xs text-stone-500">{user.email}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
        >
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-stone-900">Your Assessment History</h2>
          <Link to="/test" className="text-xs font-semibold text-teal-700 hover:text-teal-800">
            + Take New Test
          </Link>
        </div>

        {assessments.length === 0 ? (
          <div className="mt-4 rounded-xl border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">
            No saved assessments yet. Take the 60-question test while logged in to track your results over time.
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {assessments.map((a) => (
              <Link
                key={a.share_code}
                to={`/results/${a.share_code}`}
                className="flex items-center justify-between rounded-xl border border-stone-200 bg-white p-5 hover:border-teal-700"
              >
                <div>
                  <div className="font-mono text-lg font-bold text-stone-900">{a.full_code}</div>
                  <div className="text-xs text-stone-600">
                    {a.role} · {a.strategy}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-stone-400">
                    {new Date(a.created_at).toLocaleDateString()} · #{a.share_code}
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-teal-700" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
