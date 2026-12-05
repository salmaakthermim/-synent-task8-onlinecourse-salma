import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  BookOpen,
  CreditCard,
  Layers,
  LayoutDashboard,
  Plus,
  ShieldCheck,
  Users
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ADMIN_LINKS = [
  { to: '/admin', end: true, label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/courses', label: 'Manage Courses', icon: BookOpen },
  { to: '/admin/curriculum', label: 'Modules & Lessons', icon: Layers },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/enrollments', label: 'Enrollments & Payments', icon: CreditCard }
];

export function AdminLayout() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-6 text-white shadow-xl sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-60 w-60 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 left-1/3 h-48 w-48 rounded-full bg-amber-500/15 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-200">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
              Admin Control Center • {user?.name}
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Platform Management Console
            </h1>
            <p className="mt-1.5 text-sm text-slate-300">
              Create courses, build modules &amp; video lessons, review learners, and audit verified
              Razorpay enrollments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/admin/courses"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-md hover:bg-emerald-400 transition"
            >
              <Plus className="h-4 w-4" />
              Manage Courses
            </Link>
            <Link
              to="/admin/curriculum"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20 transition"
            >
              <Layers className="h-4 w-4" />
              Curriculum Builder
            </Link>
          </div>
        </div>

        <nav className="relative mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
          {ADMIN_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <Outlet />
    </div>
  );
}
