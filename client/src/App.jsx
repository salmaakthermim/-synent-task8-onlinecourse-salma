import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './routes/ProtectedRoute';

import { HomePage } from './pages/public/HomePage';
import { CoursesPage } from './pages/public/CoursesPage';
import { CourseDetailsPage } from './pages/public/CourseDetailsPage';
import { AboutPage } from './pages/public/AboutPage';
import { ContactPage } from './pages/public/ContactPage';
import { LearningPathsPage } from './pages/public/LearningPathsPage';
import { MentorsPage } from './pages/public/MentorsPage';
import { ResourcesPage } from './pages/public/ResourcesPage';

import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';
import { VerifyEmailPage } from './pages/auth/VerifyEmailPage';

import { StudentLayout } from './pages/student/StudentLayout';
import { StudentDashboardPage } from './pages/student/StudentDashboardPage';
import { MyCoursesPage } from './pages/student/MyCoursesPage';
import { CourseLearningPage } from './pages/student/CourseLearningPage';
import { ProfilePage } from './pages/student/ProfilePage';

import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { ManageCoursesPage } from './pages/admin/ManageCoursesPage';
import { ManageCurriculumPage } from './pages/admin/ManageCurriculumPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminEnrollmentsPage } from './pages/admin/AdminEnrollmentsPage';

function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: { borderRadius: '12px', fontSize: '13px', fontWeight: 500 }
          }}
        />
        <Routes>
          {/* Public */}
          <Route
            path="/"
            element={
              <MainLayout>
                <HomePage />
              </MainLayout>
            }
          />
          <Route
            path="/courses"
            element={
              <MainLayout>
                <CoursesPage />
              </MainLayout>
            }
          />
          <Route
            path="/courses/:id"
            element={
              <MainLayout>
                <CourseDetailsPage />
              </MainLayout>
            }
          />
          <Route
            path="/about"
            element={
              <MainLayout>
                <AboutPage />
              </MainLayout>
            }
          />
          <Route
            path="/contact"
            element={
              <MainLayout>
                <ContactPage />
              </MainLayout>
            }
          />
          <Route
            path="/paths"
            element={
              <MainLayout>
                <LearningPathsPage />
              </MainLayout>
            }
          />
          <Route
            path="/mentors"
            element={
              <MainLayout>
                <MentorsPage />
              </MainLayout>
            }
          />
          <Route
            path="/resources"
            element={
              <MainLayout>
                <ResourcesPage />
              </MainLayout>
            }
          />

          {/* Auth */}
          <Route
            path="/login"
            element={
              <MainLayout>
                <LoginPage />
              </MainLayout>
            }
          />
          <Route
            path="/register"
            element={
              <MainLayout>
                <RegisterPage />
              </MainLayout>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <MainLayout>
                <ForgotPasswordPage />
              </MainLayout>
            }
          />
          <Route
            path="/reset-password"
            element={
              <MainLayout>
                <ResetPasswordPage />
              </MainLayout>
            }
          />
          <Route
            path="/verify-email"
            element={
              <MainLayout>
                <VerifyEmailPage />
              </MainLayout>
            }
          />

          {/* Student & Account Portal (Sidebar Shell) */}
          <Route
            element={
              <ProtectedRoute>
                <StudentLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<StudentDashboardPage />} />
            <Route path="/my-courses" element={<MyCoursesPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          <Route
            path="/learn/:courseId"
            element={
              <ProtectedRoute>
                <CourseLearningPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/learn/:courseId/lesson/:lessonId"
            element={
              <ProtectedRoute>
                <CourseLearningPage />
              </ProtectedRoute>
            }
          />

          {/* Admin Console (Sidebar Shell) */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboardPage />} />
            <Route path="courses" element={<ManageCoursesPage />} />
            <Route path="curriculum" element={<ManageCurriculumPage />} />
            <Route path="courses/:courseId/curriculum" element={<ManageCurriculumPage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="enrollments" element={<AdminEnrollmentsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
