import { useRouter } from '@/lib/router';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import AssessmentPage from '@/pages/AssessmentPage';
import ResultsPage from '@/pages/ResultsPage';
import PricingPage from '@/pages/PricingPage';
import { CareerMappingPage, WellbeingPage, FreeAssessmentPage } from '@/pages/InfoPages';
import { SchoolsPage, CollegesPage } from '@/pages/InstitutionPages';
import BookSessionPage from '@/pages/BookSessionPage';
import CounselorsPage from '@/pages/CounselorsPage';
import { AboutPage, ContactPage } from '@/pages/MiscPages';
import KnowYourselfPage from '@/pages/KnowYourselfPage';
import JobReadinessPage from '@/pages/JobReadinessPage';
import StrengthsMappingPage from '@/pages/StrengthsMappingPage';

function App() {
  const { route } = useRouter();

  const renderPage = () => {
    switch (route.name) {
      case 'home':
        return <HomePage />;
      case 'career-mapping':
        return <CareerMappingPage />;
      case 'wellbeing':
        return <WellbeingPage />;
      case 'free-assessment':
        return <FreeAssessmentPage />;
      case 'assessment':
        return <AssessmentPage type={route.type} />;
      case 'results':
        return <ResultsPage resultId={route.resultId} />;
      case 'pricing':
        return <PricingPage />;
      case 'schools':
        return <SchoolsPage />;
      case 'colleges':
        return <CollegesPage />;
      case 'book-session':
        return <BookSessionPage />;
      case 'counselors':
        return <CounselorsPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'know-yourself':
        return <KnowYourselfPage shareCode={route.shareCode} />;
      case 'job-readiness':
        return <JobReadinessPage shareCode={route.shareCode} />;
      case 'strengths-mapping':
        return <StrengthsMappingPage shareCode={route.shareCode} />;
      default:
        return <HomePage />;
    }
  };

  const isAssessmentOrResults = route.name === 'assessment' || route.name === 'results';

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      {!isAssessmentOrResults && <Footer />}
    </div>
  );
}

export default App;
