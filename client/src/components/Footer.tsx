import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#F3F0EA] py-12 text-sm text-stone-600">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-stone-900">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-stone-900 text-xs font-bold text-white">
              16
            </span>
            <span className="font-bold">NERIS Type Explorer®</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-stone-500">
            Psychometric personality intelligence combining continuous 5-axis trait scoring with 16 rich behavioral archetypes.
          </p>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-stone-900">Assessments</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/test" className="hover:text-stone-900">60-Question Personality Test</Link></li>
            <li><Link to="/suites" className="hover:text-stone-900">15 Career & Pro Diagnostics</Link></li>
            <li><Link to="/compare" className="hover:text-stone-900">Compatibility & Compare</Link></li>
            <li><Link to="/teams" className="hover:text-stone-900">Team Dynamics Workspace</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-stone-900">Theory & Types</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/articles/our-theory" className="hover:text-stone-900">NERIS Evaluation Framework</Link></li>
            <li><Link to="/types" className="hover:text-stone-900">All 16 Personality Types</Link></li>
            <li><Link to="/types/INTJ" className="hover:text-stone-900">Analysts (INTJ · INTP · ENTJ · ENTP)</Link></li>
            <li><Link to="/types/INFJ" className="hover:text-stone-900">Diplomats (INFJ · INFP · ENFJ · ENFP)</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-semibold text-stone-900">Account</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/auth" className="hover:text-stone-900">Log in / Create Account</Link></li>
            <li><Link to="/profile" className="hover:text-stone-900">Saved Results & History</Link></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-stone-200 px-4 pt-6 text-xs text-stone-500 sm:flex-row sm:px-6">
        <p>NERIS Type Explorer® — 60 Items · 5 Continuous Axes · 15 Sub-Facets · 16 Profiles</p>
        <p>Editorial Psychometric Edition</p>
      </div>
    </footer>
  );
}
