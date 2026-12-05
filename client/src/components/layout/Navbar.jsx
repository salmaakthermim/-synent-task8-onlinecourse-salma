import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ChevronDown,
  CreditCard,
  GraduationCap,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  User,
  Users,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/formatters';

export function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const dashboardPath = isAdmin ? '/admin' : '/dashboard';
  const dashboardLabel = isAdmin ? 'Admin Dashboard' : 'Student Dashboard';

  const handleLogout = async () => {
    setProfileOpen(false);
    setMobileOpen(false);
    await logout();
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 leading-none">
              SkillForge
            </span>
            <span className="text-[10px] font-medium tracking-wider text-slate-400 uppercase mt-0.5">
              Learning Platform
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/courses" className={navLinkClass}>
            Courses
          </NavLink>
          {isAuthenticated && (
            <>
              <NavLink to={dashboardPath} className={navLinkClass}>
                Dashboard
              </NavLink>
              {!isAdmin && (
                <NavLink to="/my-courses" className={navLinkClass}>
                  My Courses
                </NavLink>
              )}
              {isAdmin && (
                <NavLink to="/admin/courses" className={navLinkClass}>
                  Manage Courses
                </NavLink>
              )}
            </>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <div className="flex items-center gap-2.5">
              {isAdmin && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-800 border border-amber-200 hover:bg-amber-100 transition"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Admin
                </Link>
              )}

              {/* Profile Icon & Hover/Click Role-Aware Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setProfileOpen(true)}
                onMouseLeave={() => setProfileOpen(false)}
              >
                <Link
                  to={dashboardPath}
                  onClick={() => setProfileOpen(false)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50 transition"
                  title={`Open ${dashboardLabel}`}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white shadow-xs ${
                      isAdmin
                        ? 'bg-gradient-to-br from-amber-500 to-indigo-600'
                        : 'bg-gradient-to-br from-indigo-600 to-emerald-500'
                    }`}
                  >
                    {getInitials(user?.name)}
                  </span>
                  <span className="max-w-[120px] truncate font-semibold text-slate-800">
                    {user?.name}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-150 ${
                      profileOpen ? 'rotate-180 text-indigo-600' : ''
                    }`}
                  />
                </Link>

                {profileOpen && (
                  <div className="absolute right-0 top-full z-50 w-64 pt-2">
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                      <div className="border-b border-slate-100 bg-slate-50/80 px-4 py-3">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-sm font-bold text-slate-900">{user?.name}</p>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              isAdmin
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-emerald-100 text-emerald-700'
                            }`}
                          >
                            {user?.role}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-slate-500">{user?.email}</p>
                      </div>

                      <div className="p-2 space-y-0.5 text-xs">
                        <Link
                          to={dashboardPath}
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl bg-indigo-50 px-3 py-2.5 font-semibold text-indigo-700 hover:bg-indigo-100 transition"
                        >
                          <LayoutDashboard className="h-4 w-4" />
                          <span>{dashboardLabel}</span>
                        </Link>

                        {isAdmin ? (
                          <>
                            <Link
                              to="/admin/courses"
                              onClick={() => setProfileOpen(false)}
                              className="flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-slate-700 hover:bg-slate-50"
                            >
                              <BookOpen className="h-4 w-4 text-slate-400" />
                              Manage Courses
                            </Link>
                            <Link
                              to="/admin/curriculum"
                              onClick={() => setProfileOpen(false)}
                              className="flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-slate-700 hover:bg-slate-50"
                            >
                              <Layers className="h-4 w-4 text-slate-400" />
                              Modules &amp; Lessons
                            </Link>
                            <Link
                              to="/admin/users"
                              onClick={() => setProfileOpen(false)}
                              className="flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-slate-700 hover:bg-slate-50"
                            >
                              <Users className="h-4 w-4 text-slate-400" />
                              Users
                            </Link>
                            <Link
                              to="/admin/enrollments"
                              onClick={() => setProfileOpen(false)}
                              className="flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-slate-700 hover:bg-slate-50"
                            >
                              <CreditCard className="h-4 w-4 text-slate-400" />
                              Enrollments &amp; Payments
                            </Link>
                          </>
                        ) : (
                          <Link
                            to="/my-courses"
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-slate-700 hover:bg-slate-50"
                          >
                            <BookOpen className="h-4 w-4 text-slate-400" />
                            My Courses
                          </Link>
                        )}

                        <Link
                          to="/profile"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <User className="h-4 w-4 text-slate-400" />
                          Profile &amp; Settings
                        </Link>
                      </div>

                      <div className="border-t border-slate-100 p-2">
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition"
                        >
                          <LogOut className="h-4 w-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-600 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {isAuthenticated && (
              <Link
                to={dashboardPath}
                onClick={() => setMobileOpen(false)}
                className="mb-1 flex items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 p-3"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  {getInitials(user?.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-slate-900">{user?.name}</p>
                  <p className="text-xs font-semibold text-indigo-600">Open {dashboardLabel}</p>
                </div>
              </Link>
            )}

            <NavLink
              to="/"
              end
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Home
            </NavLink>
            <NavLink
              to="/courses"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <BookOpen className="h-4 w-4" />
              Course Catalogue
            </NavLink>
            {isAuthenticated ? (
              <>
                <NavLink
                  to={dashboardPath}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-indigo-700 bg-indigo-50/60"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  {dashboardLabel}
                </NavLink>
                {!isAdmin && (
                  <NavLink
                    to="/my-courses"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    My Courses
                  </NavLink>
                )}
                <NavLink
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  <User className="h-4 w-4" />
                  Profile
                </NavLink>
                {isAdmin && (
                  <NavLink
                    to="/admin/courses"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Manage Courses
                  </NavLink>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-2 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-600"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-slate-200 py-2 text-center text-sm font-semibold text-slate-700"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl bg-indigo-600 py-2 text-center text-sm font-semibold text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
