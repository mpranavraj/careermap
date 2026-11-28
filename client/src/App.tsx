import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { api } from './lib/api';
import type { User } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { TestPage } from './pages/TestPage';
import { ResultPage } from './pages/ResultPage';
import { TypesDirectoryPage } from './pages/TypesDirectoryPage';
import { TypeProfilePage } from './pages/TypeProfilePage';
import { ComparePage } from './pages/ComparePage';
import { TeamsPage } from './pages/TeamsPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { AuthPage } from './pages/AuthPage';
import { ProfilePage } from './pages/ProfilePage';
import { SuitesPage } from './pages/SuitesPage';
import { JobReadinessPage } from './pages/JobReadinessPage';
import { CareerMappingPage } from './pages/CareerMappingPage';

export function App() {
  const [user, setUser] = useState<User | null>(null);
  const [lastShareCode, setLastShareCode] = useState<string | null>(() =>
    localStorage.getItem('neris_last_share_code')
  );

  useEffect(() => {
    api.me().then((res) => setUser(res.user)).catch(() => {});
  }, []);

  const handleTestComplete = (shareCode: string) => {
    localStorage.setItem('neris_last_share_code', shareCode);
    setLastShareCode(shareCode);
  };

  const handleForget = () => {
    localStorage.removeItem('neris_last_share_code');
    setLastShareCode(null);
  };

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-stone-900">
        <Navbar user={user} lastShareCode={lastShareCode} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage lastShareCode={lastShareCode} />} />
            <Route path="/test" element={<TestPage onComplete={handleTestComplete} />} />
            <Route path="/results/:shareCode" element={<ResultPage onForget={handleForget} />} />
            <Route path="/types" element={<TypesDirectoryPage />} />
            <Route path="/types/:code" element={<TypeProfilePage />} />
            <Route path="/suites" element={<SuitesPage />} />
            <Route path="/suites/:slug" element={<SuitesPage />} />
            <Route path="/job-readiness" element={<JobReadinessPage />} />
            <Route path="/job-readiness/:shareCode" element={<JobReadinessPage />} />
            <Route path="/career-mapping" element={<CareerMappingPage />} />
            <Route path="/career-mapping/:shareCode" element={<CareerMappingPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/teams" element={<TeamsPage />} />
            <Route path="/articles" element={<ArticlesPage />} />
            <Route path="/articles/:slug" element={<ArticlesPage />} />
            <Route path="/auth" element={<AuthPage onAuth={setUser} />} />
            <Route path="/profile" element={<ProfilePage user={user} onLogout={() => setUser(null)} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
