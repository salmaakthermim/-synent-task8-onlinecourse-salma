import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { PageLoader } from '../../components/common/Spinner';
import { adminService } from '../../services/adminService';
import { formatCurrency, formatDate } from '../../utils/formatters';

export function AdminEnrollmentsPage() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .listEnrollments()
      .then((res) => setEnrollments(res.enrollments || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader label="Loading enrollments & payments..." />;

  return (
    <>
      {/* Mobile Cards */}
      <div className="space-y-3 md:hidden">
        {enrollments.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            No enrollment transactions recorded yet.
          </div>
        ) : (
          enrollments.map((enr) => (
            <div
              key={enr._id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-bold text-slate-900">
                    {enr.userId?.name || 'Deleted User'}
                  </p>
                  <p className="break-all text-xs text-slate-500">{enr.userId?.email}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                    enr.status === 'active'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {enr.status}
                </span>
              </div>
              <p className="text-sm font-medium text-slate-800">
                {enr.courseId?.title || 'Deleted Course'}
              </p>
              <div className="rounded-xl bg-slate-50 p-2.5 font-mono text-[11px] text-slate-600 break-all">
                <div>Order: {enr.paymentId?.razorpayOrderId || '—'}</div>
                <div className="text-slate-400">
                  Payment: {enr.paymentId?.razorpayPaymentId || '—'}
                </div>
              </div>
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="font-bold text-slate-900">
                  {formatCurrency(Math.round((enr.paymentId?.amount || 0) / 100))}
                </span>
                <span className="text-slate-500">
                  Progress: <strong>{enr.progressPercent}%</strong> •{' '}
                  {formatDate(enr.enrolledAt || enr.createdAt)}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-6 py-3 font-semibold">Student</th>
                <th className="px-6 py-3 font-semibold">Course</th>
                <th className="px-6 py-3 font-semibold">Razorpay Order / Payment</th>
                <th className="px-6 py-3 font-semibold">Amount</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold">Progress</th>
                <th className="px-6 py-3 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {enrollments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-slate-500">
                    No enrollment transactions recorded yet.
                  </td>
                </tr>
              ) : (
                enrollments.map((enr) => (
                  <tr key={enr._id} className="hover:bg-slate-50/60">
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900">
                        {enr.userId?.name || 'Deleted User'}
                      </p>
                      <p className="text-xs text-slate-500">{enr.userId?.email}</p>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-800">
                      {enr.courseId?.title || 'Deleted Course'}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-600">
                      <div>{enr.paymentId?.razorpayOrderId || '—'}</div>
                      <div className="text-slate-400">
                        {enr.paymentId?.razorpayPaymentId || '—'}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-900">
                      {formatCurrency(Math.round((enr.paymentId?.amount || 0) / 100))}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                          enr.status === 'active'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {enr.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-700">
                      {enr.progressPercent}%
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500">
                      {formatDate(enr.enrolledAt || enr.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
