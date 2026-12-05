import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CreditCard,
  IndianRupee,
  Layers,
  ShieldCheck,
  Users
} from 'lucide-react';
import { PageLoader } from '../../components/common/Spinner';
import { adminService } from '../../services/adminService';
import { formatCurrency, formatDate, getInitials } from '../../utils/formatters';

export function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [recentEnrollments, setRecentEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .getStats()
      .then((res) => {
        setStats(res.stats);
        setRecentEnrollments(res.recentEnrollments || []);
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader label="Loading admin metrics..." />;

  const totalUsers = stats?.totalUsers || 0;
  const verifiedUsers = stats?.verifiedUsers || 0;
  const verificationRate = totalUsers ? Math.round((verifiedUsers / totalUsers) * 100) : 0;

  const totalCourses = stats?.totalCourses || 0;
  const publishedCourses = stats?.publishedCourses || 0;
  const publishRate = totalCourses ? Math.round((publishedCourses / totalCourses) * 100) : 0;

  const cards = [
    {
      label: 'Verified Revenue',
      value: formatCurrency(stats?.totalRevenueInr || 0),
      sub: `${stats?.verifiedPaymentsCount || 0} verified payments`,
      icon: IndianRupee,
      accent: 'border-t-emerald-500',
      color: 'bg-emerald-50 text-emerald-600'
    },
    {
      label: 'Active Enrollments',
      value: stats?.activeEnrollments || 0,
      sub: 'Across all courses',
      icon: CreditCard,
      accent: 'border-t-indigo-500',
      color: 'bg-indigo-50 text-indigo-600'
    },
    {
      label: 'Published Courses',
      value: `${publishedCourses} / ${totalCourses}`,
      sub: `${publishRate}% live in catalogue`,
      icon: BookOpen,
      accent: 'border-t-sky-500',
      color: 'bg-sky-50 text-sky-600'
    },
    {
      label: 'Registered Users',
      value: totalUsers,
      sub: `${verifiedUsers} email verified (${verificationRate}%)`,
      icon: Users,
      accent: 'border-t-amber-500',
      color: 'bg-amber-50 text-amber-600'
    }
  ];

  const quickActions = [
    {
      to: '/admin/courses',
      title: 'Courses CRUD',
      desc: 'Add, edit, publish, or remove courses',
      icon: BookOpen,
      color: 'bg-indigo-50 text-indigo-600'
    },
    {
      to: '/admin/curriculum',
      title: 'Modules & Lessons',
      desc: 'Structure syllabus & upload video links',
      icon: Layers,
      color: 'bg-emerald-50 text-emerald-600'
    },
    {
      to: '/admin/users',
      title: 'Manage Users',
      desc: 'Inspect learners & toggle admin roles',
      icon: Users,
      color: 'bg-amber-50 text-amber-600'
    },
    {
      to: '/admin/enrollments',
      title: 'Payments Ledger',
      desc: 'Audit Razorpay orders & student progress',
      icon: CreditCard,
      color: 'bg-sky-50 text-sky-600'
    }
  ];

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={`rounded-2xl border border-slate-200 border-t-4 ${card.accent} bg-white p-5 shadow-sm transition hover:shadow-md`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">{card.label}</span>
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-slate-900">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-slate-500">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Actions & Platform Health */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
          {quickActions.map((act) => {
            const Icon = act.icon;
            return (
              <Link
                key={act.to}
                to={act.to}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
              >
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${act.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-indigo-600">
                      {act.title}
                    </h3>
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:translate-x-0.5 group-hover:text-indigo-600 transition" />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{act.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-indigo-600" />
              <h3 className="font-display text-base font-bold text-slate-900">Platform Health</h3>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Live database ratios across published catalogue and verified learners.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-600">Published Courses Ratio</span>
                  <span className="text-indigo-600">
                    {publishedCourses}/{totalCourses} ({publishRate}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all"
                    style={{ width: `${publishRate}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-600">Email Verified Users</span>
                  <span className="text-emerald-600">
                    {verifiedUsers}/{totalUsers} ({verificationRate}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${verificationRate}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Enrollments Table */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">Recent Enrollments</h2>
            <p className="text-xs text-slate-500">
              Latest verified student enrollments and course progress
            </p>
          </div>
          <Link
            to="/admin/enrollments"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 transition"
          >
            View all
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-6 py-3 font-semibold">Learner</th>
                <th className="px-6 py-3 font-semibold">Course</th>
                <th className="px-6 py-3 font-semibold">Payment</th>
                <th className="px-6 py-3 font-semibold">Progress</th>
                <th className="px-6 py-3 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {recentEnrollments.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                    No active enrollments yet.
                  </td>
                </tr>
              ) : (
                recentEnrollments.map((enr) => (
                  <tr key={enr._id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                          {getInitials(enr.userId?.name || 'U')}
                        </span>
                        <div>
                          <p className="font-semibold text-slate-900">
                            {enr.userId?.name || 'User'}
                          </p>
                          <p className="text-xs text-slate-500">{enr.userId?.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 font-medium text-slate-800">
                      {enr.courseId?.title || 'Deleted course'}
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" />
                        {formatCurrency(Math.round((enr.paymentId?.amount || 0) / 100))}
                      </span>
                    </td>
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-indigo-600"
                            style={{ width: `${enr.progressPercent}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-slate-700">
                          {enr.progressPercent}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 text-xs text-slate-500">
                      {formatDate(enr.enrolledAt || enr.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
