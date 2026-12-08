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
      label: 'Active Enrollments',
      value: stats?.activeEnrollments || 0,
      sub: 'Across all courses',
      icon: CreditCard,
      accent: 'border-t-indigo-500',
      iconBg: 'bg-indigo-50 text-indigo-600',
      valueColor: 'text-indigo-600'
    },
    {
      label: 'Verified Payments',
      value: stats?.verifiedPaymentsCount || 0,
      sub: 'Confirmed Razorpay orders',
      icon: CheckCircle2,
      accent: 'border-t-emerald-500',
      iconBg: 'bg-emerald-50 text-emerald-600',
      valueColor: 'text-emerald-600'
    },
    {
      label: 'Total Revenue',
      value: formatCurrency(stats?.totalRevenueInr || 0),
      sub: 'Verified transactions',
      icon: IndianRupee,
      accent: 'border-t-amber-500',
      iconBg: 'bg-amber-50 text-amber-600',
      valueColor: 'text-amber-600'
    },
    {
      label: 'Published Courses',
      value: `${publishedCourses}/${totalCourses}`,
      sub: `${totalUsers} total learners`,
      icon: BookOpen,
      accent: 'border-t-rose-500',
      iconBg: 'bg-rose-50 text-rose-600',
      valueColor: 'text-rose-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Top 4 Accent Metric Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={`rounded-2xl border border-slate-200 border-t-4 ${card.accent} bg-white p-5 shadow-sm transition hover:shadow-md`}
            >
              <div className="flex items-center justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.iconBg}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className={`font-display text-2xl font-extrabold ${card.valueColor}`}>
                  {card.value}
                </span>
              </div>
              <h3 className="mt-4 font-display text-sm font-bold text-slate-900">{card.label}</h3>
              <p className="mt-0.5 text-xs text-slate-500">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Bottom Split Cards: Recent Enrollments + Platform Health & Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h2 className="font-display text-base font-bold text-slate-900">Recent Enrollments</h2>
            <Link
              to="/admin/enrollments"
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100 sm:hidden">
            {recentEnrollments.length === 0 ? (
              <div className="px-4 py-10 text-center text-sm text-slate-500">
                No recent enrollments
              </div>
            ) : (
              recentEnrollments.map((enr) => (
                <div key={enr._id} className="space-y-2 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[11px] font-bold text-indigo-700">
                        {getInitials(enr.userId?.name || 'U')}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-slate-900">
                          {enr.userId?.name || 'User'}
                        </p>
                        <p className="truncate text-[11px] text-slate-500">{enr.userId?.email}</p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {formatCurrency(Math.round((enr.paymentId?.amount || 0) / 100))}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-800">
                    {enr.courseId?.title || 'Deleted course'}
                  </p>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Progress: {enr.progressPercent}%</span>
                    <span>{formatDate(enr.enrolledAt || enr.createdAt)}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 text-xs font-semibold text-slate-500">
                <tr>
                  <th className="px-6 py-3">Learner</th>
                  <th className="px-6 py-3">Course</th>
                  <th className="px-6 py-3">Amount</th>
                  <th className="px-6 py-3">Progress</th>
                  <th className="px-6 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentEnrollments.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-sm text-slate-500">
                      No recent enrollments
                    </td>
                  </tr>
                ) : (
                  recentEnrollments.map((enr) => (
                    <tr key={enr._id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[11px] font-bold text-indigo-700">
                            {getInitials(enr.userId?.name || 'U')}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-slate-900">
                              {enr.userId?.name || 'User'}
                            </p>
                            <p className="truncate text-[11px] text-slate-500">
                              {enr.userId?.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3.5 text-xs font-medium text-slate-800 max-w-[180px] truncate">
                        {enr.courseId?.title || 'Deleted course'}
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                          {formatCurrency(Math.round((enr.paymentId?.amount || 0) / 100))}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-xs font-semibold text-slate-700">
                        {enr.progressPercent}%
                      </td>
                      <td className="px-6 py-3.5 text-[11px] text-slate-500 whitespace-nowrap">
                        {formatDate(enr.enrolledAt || enr.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Platform Health & Quick Actions */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-slate-900">
                Platform Health &amp; Actions
              </h2>
              <Link
                to="/admin/courses"
                className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 transition"
              >
                + New Course
              </Link>
            </div>

            <div className="my-5 flex flex-col items-center justify-center rounded-2xl bg-slate-50 py-6 text-center border border-slate-100">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-sm">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <p className="mt-3 text-sm font-bold text-emerald-600">
                All platform systems healthy!
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                {verifiedUsers} of {totalUsers} users verified ({verificationRate}%) •{' '}
                {publishRate}% courses published
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <Link
                to="/admin/curriculum"
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-700 transition"
              >
                <Layers className="h-4 w-4 text-indigo-600" />
                Curriculum Builder
              </Link>
              <Link
                to="/admin/users"
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-700 transition"
              >
                <Users className="h-4 w-4 text-amber-600" />
                Manage Users
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
