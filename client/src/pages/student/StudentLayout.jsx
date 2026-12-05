import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  BookOpen,
  Compass,
  CreditCard,
  Layers,
  LayoutDashboard,
  User,
  Users
} from 'lucide-react';
import { DashboardShell } from '../../components/layout/DashboardShell';
import { useAuth } from '../../context/AuthContext';
import { courseService } from '../../services/courseService';

export function StudentLayout() {
  const { user, isAdmin } = useAuth();
  const { pathname } = useLocation();
  const [enrolledCount, setEnrolledCount] = useState(undefined);

  useEffect(() => {
    if (!isAdmin) {
      courseService
        .getMyEnrollments()
        .then((res) => setEnrolledCount((res.enrollments || []).length))
        .catch(() => {});
    }
  }, [isAdmin, pathname]);

  if (isAdmin) {
    const adminNavItems = [
      { to: '/admin', end: true, label: 'Overview', icon: LayoutDashboard },
      { to: '/admin/courses', label: 'Manage Courses', icon: BookOpen },
      { to: '/admin/curriculum', label: 'Modules & Lessons', icon: Layers },
      { to: '/admin/users', label: 'Users', icon: Users },
      { to: '/admin/enrollments', label: 'Enrollments & Payments', icon: CreditCard },
      { to: '/profile', label: 'Profile & Settings', icon: User }
    ];

    return (
      <DashboardShell
        brandSubtitle="ADMIN CONSOLE"
        eyebrow="SKILLFORGE OPERATIONS"
        pageTitle="Account Profile"
        statusLabel="Admin Verified"
        statusHealthy
        navItems={adminNavItems}
        roleLabel="Platform Admin"
        viewSiteTo="/"
        viewSiteLabel="View Platform"
      />
    );
  }

  const pageTitle = pathname.startsWith('/my-courses')
    ? 'My Enrolled Courses'
    : pathname.startsWith('/profile')
      ? 'Account Profile'
      : 'Learning Overview';

  const studentNavItems = [
    { to: '/dashboard', end: true, label: 'Overview', icon: LayoutDashboard },
    { to: '/my-courses', label: 'My Courses', icon: BookOpen, badge: enrolledCount },
    { to: '/courses', label: 'Browse Courses', icon: Compass },
    { to: '/profile', label: 'Profile & Security', icon: User }
  ];

  return (
    <DashboardShell
      brandSubtitle="STUDENT PORTAL"
      eyebrow="LEARNER WORKSPACE"
      pageTitle={pageTitle}
      statusLabel={user?.isEmailVerified ? 'Email Verified' : 'Verify Email'}
      statusHealthy={Boolean(user?.isEmailVerified)}
      navItems={studentNavItems}
      roleLabel="Student Learner"
      viewSiteTo="/courses"
      viewSiteLabel="Explore Courses"
    />
  );
}
