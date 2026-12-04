import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { BookOpen, Calendar, CheckCircle2, PlayCircle, Receipt } from 'lucide-react';
import { EmptyState } from '../../components/common/EmptyState';
import { PageLoader } from '../../components/common/Spinner';
import { courseService } from '../../services/courseService';
import { formatCurrency, formatDate } from '../../utils/formatters';

export function MyCoursesPage() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    courseService
      .getMyEnrollments()
      .then((res) => setEnrollments(res.enrollments || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader label="Loading your courses..." />;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-slate-900">My Courses</h1>
          <p className="mt-1 text-sm text-slate-600">
            All your active course enrollments and verified payment receipts.
          </p>
        </div>
        <Link
          to="/courses"
          className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Browse Catalogue
        </Link>
      </div>

      <div className="mt-8">
        {enrollments.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No active enrollments found"
            description="Enroll in a course from our catalogue to start watching lessons."
            action={
              <Link
                to="/courses"
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Explore Courses
              </Link>
            }
          />
        ) : (
          <div className="space-y-4">
            {enrollments.map((enr) => (
              <div
                key={enr._id}
                className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="h-32 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:w-52">
                  {enr.courseId?.thumbnail ? (
                    <img
                      src={enr.courseId.thumbnail}
                      alt={enr.courseId.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-indigo-600 text-white">
                      <BookOpen className="h-8 w-8" />
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-semibold text-indigo-700">
                      {enr.courseId?.category}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-600">
                      {enr.courseId?.level}
                    </span>
                    {enr.progressPercent === 100 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Completed
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2 font-display text-xl font-bold text-slate-900">
                    {enr.courseId?.title}
                  </h2>

                  <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      Enrolled {formatDate(enr.enrolledAt || enr.createdAt)}
                    </span>
                    {enr.paymentId && (
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Receipt className="h-3.5 w-3.5" />
                        {enr.paymentId.razorpayOrderId} (
                        {formatCurrency(Math.round((enr.paymentId.amount || 0) / 100))})
                      </span>
                    )}
                  </div>

                  <div className="mt-4 max-w-md">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-slate-600">
                        {enr.completedLessonsCount} of {enr.totalLessonsCount} lessons completed
                      </span>
                      <span className="text-indigo-600">{enr.progressPercent}%</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-indigo-600 transition-all"
                        style={{ width: `${enr.progressPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  <Link
                    to={`/learn/${enr.courseId?._id}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition sm:w-auto"
                  >
                    <PlayCircle className="h-4 w-4" />
                    Open Player
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
