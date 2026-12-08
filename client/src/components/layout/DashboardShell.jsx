import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ExternalLink,
  GraduationCap,
  LogOut,
  Menu,
  Moon,
  Sun,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/formatters';

export function DashboardShell({
  brandSubtitle,
  eyebrow,
  pageTitle,
  statusLabel,
  statusHealthy = true,
  navItems,
  roleLabel,
  viewSiteTo = '/',
  viewSiteLabel = 'View Platform'
}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const renderNavLinks = (onItemClick) => (
    <nav className="mt-6 flex-1 space-y-1 px-3">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onItemClick}
            className={({ isActive }) =>
              `group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600/90 to-indigo-600/20 text-white border-l-2 border-indigo-400 shadow-xs'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <span className="flex items-center gap-3">
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </span>
            {typeof item.badge === 'number' && (
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-slate-200">
                {item.badge}
              </span>
            )}
          </NavLink>
        );
      })}
    </nav>
  );

  const sidebarContent = (onItemClick) => (
    <div className="flex h-full flex-col bg-slate-950 text-slate-100">
      {/* Top Brand */}
      <div className="flex items-center justify-between px-5 pt-6 pb-4">
        <Link to="/" className="flex items-center gap-3" onClick={onItemClick}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 text-white shadow-md shadow-indigo-950/50">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <p className="font-display text-base font-extrabold tracking-tight text-white leading-none">
              SkillForge
            </p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-indigo-400">
              {brandSubtitle}
            </p>
          </div>
        </Link>
        {onItemClick && (
          <button
            type="button"
            onClick={onItemClick}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Nav Links */}
      {renderNavLinks(onItemClick)}

      {/* Bottom User Block & Logout */}
      <div className="mt-auto border-t border-white/10 p-4 space-y-3">
        <div className="flex items-center gap-3 px-1">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-emerald-500 text-xs font-bold text-white">
            {getInitials(user?.name)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-white">{user?.name}</p>
            <p className="truncate text-[11px] font-medium text-indigo-300">{roleLabel}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 py-2.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 hover:text-rose-200 transition"
        >
          <LogOut className="h-3.5 w-3.5" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen w-full overflow-x-clip bg-slate-50">
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-slate-950 lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{sidebarContent()}</div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-64 max-w-[82vw] overflow-y-auto shadow-2xl">
            {sidebarContent(() => setSidebarOpen(false))}
          </aside>
        </div>
      )}

      {/* Right Main Content Workspace */}
      <div
        className={`flex min-w-0 flex-1 flex-col transition-colors duration-200 ${
          darkMode ? 'dashboard-dark' : 'bg-[#F8FAFC] text-slate-900'
        }`}
      >
        <header className="px-4 pt-5 pb-4 sm:px-8 sm:pt-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-xs lg:hidden"
                aria-label="Open navigation sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-widest text-indigo-600 truncate">
                  {eyebrow}
                </p>
                <h1 className="mt-0.5 truncate font-display text-xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {pageTitle}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-xs transition ${
                  darkMode
                    ? 'border border-slate-700 bg-slate-800 text-amber-300 hover:bg-slate-700'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                <span>{darkMode ? 'Light' : 'Dark'}</span>
              </button>

              {statusLabel && (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
                    statusHealthy
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                      : 'border-amber-200 bg-amber-50 text-amber-700'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      statusHealthy ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                  />
                  {statusLabel}
                </span>
              )}

              <Link
                to={viewSiteTo}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs hover:border-indigo-300 hover:text-indigo-600 transition"
              >
                <span>{viewSiteLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 pb-10 pt-2 sm:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
