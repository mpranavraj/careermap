import { useEffect, useState } from 'react';
import { Users, Plus } from 'lucide-react';
import { api } from '../lib/api';
import { RadarChart } from '../components/RadarChart';

export function TeamsPage() {
  const [inviteCode, setInviteCode] = useState('NERIS-ALPHA');
  const [teamData, setTeamData] = useState<Awaited<ReturnType<typeof api.getTeam>> | null>(null);
  const [newTeamName, setNewTeamName] = useState('');
  const [memberName, setMemberName] = useState('');
  const [memberRole, setMemberRole] = useState('');
  const [memberType, setMemberType] = useState('INTJ-A');
  const [error, setError] = useState<string | null>(null);

  const loadTeam = (code: string) => {
    setError(null);
    api.getTeam(code).then(setTeamData).catch((err) => setError(err.message));
  };

  useEffect(() => {
    loadTeam(inviteCode);
  }, []);

  const handleCreateTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;
    const created = await api.createTeam(newTeamName.trim());
    setInviteCode(created.inviteCode);
    setNewTeamName('');
    loadTeam(created.inviteCode);
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberName.trim() || !teamData) return;
    await api.addTeamMember(teamData.team.invite_code, {
      name: memberName.trim(),
      roleTitle: memberRole.trim() || 'Team Member',
      fullCode: memberType,
    });
    setMemberName('');
    setMemberRole('');
    loadTeam(teamData.team.invite_code);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-700">
            <Users className="h-3.5 w-3.5" />
            Team Assessments & Dynamics
          </div>
          <h1 className="mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">Team Intelligence Workspace</h1>
          <p className="mt-2 max-w-2xl text-sm text-stone-600">
            Analyze collective Role balance, average 5-axis NERIS tendencies, and communication dynamics across your organization.
          </p>
        </div>

        <form onSubmit={handleCreateTeam} className="flex gap-2">
          <input
            type="text"
            value={newTeamName}
            onChange={(e) => setNewTeamName(e.target.value)}
            placeholder="New team name..."
            className="rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs text-stone-900 placeholder-stone-400 focus:border-teal-700 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800"
          >
            <Plus className="h-3.5 w-3.5" /> Create Team
          </button>
        </form>
      </div>

      {error && <div className="mt-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-800">{error}</div>}

      {teamData && (
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-xl border border-stone-200 bg-white p-6">
              <div>
                <h2 className="text-xl font-bold text-stone-900">{teamData.team.name}</h2>
                <p className="text-xs text-stone-500">
                  Invite Code: <span className="font-mono font-bold text-teal-700">{teamData.team.invite_code}</span> · {teamData.members.length} members
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {Object.entries(teamData.roleCounts).map(([role, count]) => (
                  <div key={role} className="rounded-lg border border-stone-200 bg-stone-50 p-3.5 text-center">
                    <div className="font-mono text-2xl font-bold text-stone-900">{count}</div>
                    <div className="text-xs font-medium text-stone-500">{role}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-2.5">
                {teamData.members.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between rounded-lg border border-stone-200 bg-stone-50 px-4 py-3"
                  >
                    <div>
                      <div className="text-sm font-bold text-stone-900">{m.name}</div>
                      <div className="text-xs text-stone-500">{m.role_title}</div>
                    </div>
                    <span className="rounded border border-stone-200 bg-white px-2.5 py-1 font-mono text-xs font-bold text-teal-800">
                      {m.full_code}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleAddMember} className="rounded-xl border border-stone-200 bg-white p-6">
              <h3 className="text-sm font-bold text-stone-900">Add Team Member</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-4">
                <input
                  type="text"
                  value={memberName}
                  onChange={(e) => setMemberName(e.target.value)}
                  placeholder="Name"
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900"
                />
                <input
                  type="text"
                  value={memberRole}
                  onChange={(e) => setMemberRole(e.target.value)}
                  placeholder="Job Title"
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900"
                />
                <input
                  type="text"
                  value={memberType}
                  onChange={(e) => setMemberType(e.target.value)}
                  placeholder="Type (e.g. ENFP-T)"
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-900"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                >
                  Add Member
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-stone-200 bg-white p-6 text-center">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Aggregate Team Radar
              </div>
              <RadarChart
                values={[
                  { label: 'Extraversion', value: teamData.averages.mind },
                  { label: 'Intuition', value: teamData.averages.energy },
                  { label: 'Thinking', value: teamData.averages.nature },
                  { label: 'Judging', value: teamData.averages.tactics },
                  { label: 'Assertive', value: teamData.averages.identity },
                ]}
              />
              <div className="mt-4 grid grid-cols-5 gap-1 font-mono text-[11px] text-stone-500">
                <div>E: <strong className="text-stone-900">{teamData.averages.mind}%</strong></div>
                <div>N: <strong className="text-stone-900">{teamData.averages.energy}%</strong></div>
                <div>T: <strong className="text-stone-900">{teamData.averages.nature}%</strong></div>
                <div>J: <strong className="text-stone-900">{teamData.averages.tactics}%</strong></div>
                <div>A: <strong className="text-stone-900">{teamData.averages.identity}%</strong></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
