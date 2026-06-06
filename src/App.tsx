import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import AnnouncementBanner from './components/AnnouncementBanner';
import MobileTabBar from './components/MobileTabBar';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ClassesPage from './pages/ClassesPage';
import ClassDetailPage from './pages/ClassDetailPage';
import SchedulePage from './pages/SchedulePage';
import InstructorsPage from './pages/InstructorsPage';
import InstructorProfilePage from './pages/InstructorProfilePage';
import TeacherTrainingPage from './pages/TeacherTrainingPage';
import RetreatsPage from './pages/RetreatsPage';
import MembershipsPage from './pages/MembershipsPage';
import OnlineClassesPage from './pages/OnlineClassesPage';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-cream-dark flex flex-col">
        <AnnouncementBanner />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/classes" element={<ClassesPage />} />
            <Route path="/classes/:slug" element={<ClassDetailPage />} />
            <Route path="/schedule" element={<SchedulePage />} />
            <Route path="/instructors" element={<InstructorsPage />} />
            <Route path="/instructors/:slug" element={<InstructorProfilePage />} />
            <Route path="/teacher-training" element={<TeacherTrainingPage />} />
            <Route path="/retreats" element={<RetreatsPage />} />
            <Route path="/memberships" element={<MembershipsPage />} />
            <Route path="/online-classes" element={<OnlineClassesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <MobileTabBar />
      </div>
    </BrowserRouter>
  );
}

export default App;
