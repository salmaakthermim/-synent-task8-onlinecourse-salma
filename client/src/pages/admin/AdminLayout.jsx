import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  BookOpen,
  CreditCard,
  Layers,
  LayoutDashboard,
  User,
  Users
} from 'lucide-react';
import { DashboardShell } from '../../components/layout/DashboardShell';
import { adminService } from '../../services/adminService';

const ROUTE_TITLES = [
  { match: '/admin/courses', title: 'Manage Courses' },
  { match: '/admin/curriculum', title: 'Modules & Lessons' },
  { match: '/admin/users', title: 'Users Directory' },
  { match: '/admin/enrollments', title: 'Enrollments & Payments' },
  { match: '/admin', title: 'Platform Overview' }
];

export function AdminLayout() {
  const { pathname } = useLocation();
  const [counts, setCounts] = useState({ courses: undefined, users: undefined });

  useEffect(() => {
    adminService
      .getStats()
      .then((res) => {
        setCounts({
          courses: res.stats?.totalCourses,
          users: res.stats?.totalUsers
        });
      })
      .catch(() => {});
  }, [pathname]);

  const currentHeading = pathname.includes('/curriculum')
    ? 'Modules & Lessons'
    : ROUTE_TITLES.find((r) => pathname.startsWith(r.match))?.title || 'Platform Overview';

  const navItems = [
    { to: '/admin', end: true, label: 'Overview', icon: LayoutDashboard },
    {
      to: '/admin/courses',
      label: 'Manage Courses',
      icon: BookOpen,
      badge: counts.courses
    },
    { to: '/admin/curriculum', label: 'Modules & Lessons', icon: Layers },
    { to: '/admin/users', label: 'Users', icon: Users, badge: counts.users },
    { to: '/admin/enrollments', label: 'Enrollments & Payments', icon: CreditCard },
    { to: '/profile', label: 'Profile & Settings', icon: User }
  ];

  return (
    <DashboardShell
      brandSubtitle="ADMIN CONSOLE"
      eyebrow="SKILLFORGE OPERATIONS"
      pageTitle={currentHeading}
      statusLabel="MongoDB Atlas Live"
      statusHealthy
      navItems={navItems}
      roleLabel="Platform Admin"
      viewSiteTo="/"
      viewSiteLabel="View Platform"
    />
  );
}
