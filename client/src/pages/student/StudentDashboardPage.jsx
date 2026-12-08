import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  PlayCircle,
  TrendingUp
} from 'lucide-react';
import { EmptyState } from '../../components/common/EmptyState';
import { PageLoader } from '../../components/common/Spinner';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { courseService } from '../../services/courseService';
import { formatDate } from '../../utils/formatters';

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
  const totalLessonsAcrossCourses = enrollments.reduce(
    (sum, e) => sum + (e.totalLessonsCount || 0),
    0
  );
  const avgProgress =
    totalEnrolled === 0
      ? 0
      : Math.round(
          enrollments.reduce((sum, e) => sum + (e.progressPercent || 0), 0) / totalEnrolled
        );

  const spotlightEnrollment =
    enrollments.find((e) => e.progressPercent > 0 && e.progressPercent < 100) || enrollments[0];

  const cards = [
    {
      label: 'Enrolled Courses',
      value: totalEnrolled,
      sub: 'Active lifetime access',
      icon: BookOpen,
      accent: 'border-t-indigo-500',
      iconBg: 'bg-indigo-50 text-indigo-600',
      valueColor: 'text-indigo-600'
    },
    {
      label: 'Lessons Completed',
      value: `${totalLessonsDone}/${totalLessonsAcrossCourses}`,
      sub: 'Across all modules',
      icon: CheckCircle2,
      accent: 'border-t-emerald-500',
      iconBg: 'bg-emerald-50 text-emerald-600',
      valueColor: 'text-emerald-600'
    },
    {
      label: 'Average Progress',
      value: `${avgProgress}%`,
      sub: 'Overall completion rate',
      icon: TrendingUp,
      accent: 'border-t-amber-500',
      iconBg: 'bg-amber-50 text-amber-600',
      valueColor: 'text-amber-600'
    },
    {
      label: 'Completed Tracks',
      value: completedCourses,
      sub: '100% mastered courses',
      icon: Award,
      accent: 'border-t-rose-500',
      iconBg: 'bg-rose-50 text-rose-600',
      valueColor: 'text-rose-600'
    }
  ];

  return (
    <div className="space-y-6">
      {!user?.isEmailVerified && (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900 sm:flex-row sm:items-center">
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

      {/* Continue Learning Spotlight */}
      {spotlightEnrollment && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3.5 sm:px-6">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Continue Where You Left Off
            </span>
            <span className="text-xs text-slate-500">
              Enrolled {formatDate(spotlightEnrollment.enrolledAt || spotlightEnrollment.createdAt)}
            </span>
          </div>
          <div className="flex flex-col gap-5 p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
            <div className="h-36 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:w-56">
              {spotlightEnrollment.courseId?.thumbnail ? (
                <img
                  src={spotlightEnrollment.courseId.thumbnail}
                  alt={spotlightEnrollment.courseId.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-indigo-600 text-white">
                  <BookOpen className="h-8 w-8" />
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-semibold text-indigo-700">
                  {spotlightEnrollment.courseId?.category}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Clock className="h-3.5 w-3.5" />
                  {spotlightEnrollment.courseId?.duration}
                </span>
              </div>
              <h2 className="mt-2 font-display text-lg font-bold text-slate-900 sm:text-xl">
                {spotlightEnrollment.courseId?.title}
              </h2>

              <div className="mt-4 max-w-lg">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-600">
                    {spotlightEnrollment.completedLessonsCount} of{' '}
                    {spotlightEnrollment.totalLessonsCount} lessons completed
                  </span>
                  <span className="text-emerald-600">{spotlightEnrollment.progressPercent}%</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 transition-all"
                    style={{ width: `${spotlightEnrollment.progressPercent}%` }}
                  />
                </div>
              </div>

              <Link
                to={`/learn/${spotlightEnrollment.courseId?._id}`}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition sm:w-auto"
              >
                <PlayCircle className="h-4 w-4" />
                Open Video Player
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Active Courses Grid */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900">Your Active Courses</h2>
          <Link
            to="/my-courses"
            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline"
          >
            View All
            <ArrowRight className="h-3.5 w-3.5" />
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
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {enrollments.map((enr) => (
              <div
                key={enr._id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                  {enr.courseId?.thumbnail ? (
                    <img
                      src={enr.courseId.thumbnail}
                      alt={enr.courseId.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-indigo-600 text-white">
                      <BookOpen className="h-8 w-8" />
                    </div>
                  )}
                  <span className="absolute right-3 top-3 rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    {enr.progressPercent}% done
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold text-indigo-600">
                    {enr.courseId?.category}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900 line-clamp-2">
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
