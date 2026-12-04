import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  PlayCircle,
  TrendingUp
} from 'lucide-react';
import { EmptyState } from '../../components/common/EmptyState';
import { PageLoader } from '../../components/common/Spinner';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { courseService } from '../../services/courseService';

export function StudentDashboardPage() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    courseService
      .getMyEnrollments()
      .then((res) => setEnrollments(res.enrollments || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleResendVerification = async () => {
    setResending(true);
    try {
      const res = await authService.resendVerification();
      toast.success(res.message);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setResending(false);
    }
  };

  if (loading) return <PageLoader label="Loading your dashboard..." />;

  const totalEnrolled = enrollments.length;
  const completedCourses = enrollments.filter((e) => e.progressPercent === 100).length;
  const totalLessonsDone = enrollments.reduce(
    (sum, e) => sum + (e.completedLessonsCount || 0),
    0
  );
  const avgProgress =
    totalEnrolled === 0
      ? 0
      : Math.round(
          enrollments.reduce((sum, e) => sum + (e.progressPercent || 0), 0) / totalEnrolled
        );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {!user?.isEmailVerified && (
        <div className="mb-6 flex flex-col justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <p className="font-semibold">Verify your email address</p>
              <p className="text-xs text-amber-800">
                Complete email verification to secure account recovery and notifications.
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={resending}
            onClick={handleResendVerification}
            className="shrink-0 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700 disabled:opacity-60"
          >
            {resending ? 'Sending...' : 'Resend Verification Email'}
          </button>
        </div>
      )}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-slate-900">
            Welcome back, {user?.name?.split(' ')[0]}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track your active courses, resume lessons, and reach 100% completion.
          </p>
        </div>
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition"
        >
          Explore More Courses
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Enrolled Courses',
            value: totalEnrolled,
            icon: BookOpen,
            color: 'bg-indigo-50 text-indigo-600'
          },
          {
            label: 'Lessons Completed',
            value: totalLessonsDone,
            icon: CheckCircle2,
            color: 'bg-emerald-50 text-emerald-600'
          },
          {
            label: 'Average Progress',
            value: `${avgProgress}%`,
            icon: TrendingUp,
            color: 'bg-sky-50 text-sky-600'
          },
          {
            label: 'Completed Tracks',
            value: completedCourses,
            icon: Award,
            color: 'bg-amber-50 text-amber-600'
          }
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                <p className="font-display text-2xl font-extrabold text-slate-900">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Enrolled Courses */}
      <div className="mt-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-xl font-bold text-slate-900">Your Active Courses</h2>
          <Link to="/my-courses" className="text-sm font-semibold text-indigo-600 hover:underline">
            View all
          </Link>
        </div>

        {enrollments.length === 0 ? (
          <EmptyState
            icon={GraduationCap}
            title="You haven't enrolled in any courses yet"
            description="Browse our curated full-stack, backend, and UI/UX courses to start learning today."
            action={
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Browse Courses
              </Link>
            }
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {enrollments.map((enr) => (
              <div
                key={enr._id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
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

                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold text-indigo-600">
                    {enr.courseId?.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-slate-900 line-clamp-2">
                    {enr.courseId?.title}
                  </h3>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-slate-500">
                        {enr.completedLessonsCount}/{enr.totalLessonsCount} lessons
                      </span>
                      <span className="text-emerald-600">{enr.progressPercent}%</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${enr.progressPercent}%` }}
                      />
                    </div>
                  </div>

                  <Link
                    to={`/learn/${enr.courseId?._id}`}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-indigo-600 transition"
                  >
                    <PlayCircle className="h-4 w-4" />
                    {enr.progressPercent > 0 ? 'Continue Learning' : 'Start Course'}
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
