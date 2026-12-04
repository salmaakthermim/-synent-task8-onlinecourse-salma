import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { BookOpen, CheckCircle2, CreditCard, IndianRupee, Users } from 'lucide-react';
import { PageLoader } from '../../components/common/Spinner';
import { adminService } from '../../services/adminService';
import { formatCurrency, formatDate } from '../../utils/formatters';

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

  const cards = [
    {
      label: 'Verified Revenue',
      value: formatCurrency(stats?.totalRevenueInr || 0),
      sub: `${stats?.verifiedPaymentsCount || 0} verified payments`,
      icon: IndianRupee,
      color: 'bg-emerald-50 text-emerald-600'
    },
    {
      label: 'Active Enrollments',
      value: stats?.activeEnrollments || 0,
      sub: 'Across all courses',
      icon: CreditCard,
      color: 'bg-indigo-50 text-indigo-600'
    },
    {
      label: 'Published Courses',
      value: `${stats?.publishedCourses || 0} / ${stats?.totalCourses || 0}`,
      sub: 'Live in catalogue',
      icon: BookOpen,
      color: 'bg-sky-50 text-sky-600'
    },
    {
      label: 'Registered Users',
      value: stats?.totalUsers || 0,
      sub: `${stats?.verifiedUsers || 0} email verified`,
      icon: Users,
      color: 'bg-amber-50 text-amber-600'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">{card.label}</span>
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-slate-500">{card.sub}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-slate-900">Recent Enrollments</h2>
          <Link
            to="/admin/enrollments"
            className="text-xs font-semibold text-indigo-600 hover:underline"
          >
            View all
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
                  <tr key={enr._id} className="hover:bg-slate-50/60">
                    <td className="px-6 py-3.5">
                      <p className="font-semibold text-slate-900">{enr.userId?.name || 'User'}</p>
                      <p className="text-xs text-slate-500">{enr.userId?.email}</p>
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
                    <td className="px-6 py-3.5 font-semibold text-slate-700">
                      {enr.progressPercent}%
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
