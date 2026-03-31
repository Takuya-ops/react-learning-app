import { BrowserRouter, Routes, Route } from 'react-router';
import { Header } from '@/components/layout/Header';
import { HomePage } from '@/routes/HomePage';
import { LessonPage } from '@/routes/LessonPage';
import { DashboardPage } from '@/routes/DashboardPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-surface-secondary">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/lesson/:lessonId" element={<LessonPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
