import { NavLink, Outlet } from 'react-router-dom';
import {
  BookOpen,
  CreditCard,
  Layers,
  LayoutDashboard,
  Users
} from 'lucide-react';

const ADMIN_LINKS = [
  { to: '/admin', end: true, label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/courses', label: 'Manage Courses', icon: BookOpen },
  { to: '/admin/curriculum', label: 'Modules & Lessons', icon: Layers },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/enrollments', label: 'Enrollments & Payments', icon: CreditCard }
];

export function AdminLayout() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Admin Console
          </span>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            Platform Management
          </h1>
        </div>
        <nav className="flex flex-wrap gap-2">
          {ADMIN_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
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
