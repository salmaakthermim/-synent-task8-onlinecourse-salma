import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Layers,
  Lock,
  PlayCircle,
  ShieldCheck,
  Star,
  UserCheck,
  Users,
  X
} from 'lucide-react';
import { PageLoader, Spinner } from '../../components/common/Spinner';
import { RazorpayCheckoutModal } from '../../components/courses/RazorpayCheckoutModal';
import { useAuth } from '../../context/AuthContext';
import { courseService } from '../../services/courseService';
import { formatCurrency, getVideoEmbedInfo } from '../../utils/formatters';

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => {
      script.remove();
      resolve(false);
    };
    document.body.appendChild(script);
  });

export function CourseDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [course, setCourse] = useState(null);
  const [curriculum, setCurriculum] = useState([]);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [openModules, setOpenModules] = useState({});
  const [enrolling, setEnrolling] = useState(false);
  const [sandboxOrder, setSandboxOrder] = useState(null);
  const [previewLesson, setPreviewLesson] = useState(null);

  const fetchCourse = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await courseService.getCourseDetails(id);
      setCourse(data.course);
      setCurriculum(data.curriculum || []);
      setIsEnrolled(Boolean(data.isEnrolled));
      setEnrollment(data.enrollment || null);
      if (data.curriculum?.length > 0) {
        setOpenModules({ [data.curriculum[0]._id]: true });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourse();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, user?.id]);

  const handleVerifyPaymentPayload = async (paymentResponse) => {
    const res = await courseService.verifyPayment(paymentResponse);
    toast.success(res.message || 'Enrollment activated!');
    setSandboxOrder(null);
    await fetchCourse();
    navigate(`/learn/${course._id}`);
  };

  const handleEnrollClick = async () => {
    if (!isAuthenticated) {
      toast('Please sign in to enroll in this course.');
      navigate('/login', { state: { from: { pathname: `/courses/${id}` } } });
      return;
    }

    setEnrolling(true);
    try {
      const orderRes = await courseService.createEnrollmentOrder(course._id);

      if (orderRes.freeEnrollment) {
        toast.success(orderRes.message || 'Enrolled successfully!');
        await fetchCourse();
        navigate(`/learn/${course._id}`);
        return;
      }

      if (orderRes.gatewayMode === 'razorpay') {
        const scriptLoaded = await loadRazorpayScript();
        if (!scriptLoaded) {
          toast.error(
            'Unable to load Razorpay Checkout script. Please check internet connection or ad blocker.'
          );
          return;
        }

        const rzp = new window.Razorpay({
          key: orderRes.keyId,
          amount: orderRes.order.amount,
          currency: orderRes.order.currency,
          name: 'SkillForge Platform',
          description: orderRes.course.title,
          order_id: orderRes.order.id,
          prefill: orderRes.prefill,
          theme: { color: '#4f46e5' },
          modal: {
            ondismiss: () => {
              toast('Payment cancelled.');
            }
          },
          handler: async (response) => {
            try {
              await handleVerifyPaymentPayload(response);
            } catch (err) {
              toast.error(err.message);
            }
          }
        });
        rzp.on('payment.failed', (resp) => {
          toast.error(resp?.error?.description || 'Razorpay payment failed.');
        });
        rzp.open();
      } else {
        setSandboxOrder(orderRes);
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <PageLoader label="Loading course details..." />;

  if (error || !course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="font-display text-2xl font-bold text-slate-900">Course Not Available</h2>
        <p className="mt-2 text-sm text-slate-600">{error || 'This course could not be found.'}</p>
        <Link
          to="/courses"
          className="mt-6 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Catalogue
        </Link>
      </div>
    );
  }

  const previewMedia = previewLesson ? getVideoEmbedInfo(previewLesson.videoUrl) : null;

  return (
    <div className="pb-16">
      {/* Dark Header Banner */}
      <section className="bg-slate-950 text-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-indigo-300 border border-indigo-400/20">
                {course.category}
              </span>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-300">
                {course.level}
              </span>
              {isEnrolled && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-300">
                  <UserCheck className="h-3.5 w-3.5" />
                  Enrolled
                </span>
              )}
            </div>

            <h1 className="mt-4 font-display text-2xl font-extrabold sm:text-4xl leading-tight">
              {course.title}
            </h1>
            {course.subtitle && (
              <p className="mt-3 text-base text-slate-300 leading-relaxed sm:text-lg">
                {course.subtitle}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-slate-300 sm:text-sm">
              <span className="inline-flex items-center gap-1.5 text-amber-400 font-semibold">
                <Star className="h-4 w-4 fill-amber-400" />
                {(course.rating || 4.8).toFixed(1)} rating
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-slate-400" />
                {course.enrolledCount || 0} enrolled learners
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-slate-400" />
                {course.modulesCount} modules • {course.lessonsCount} lessons
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-slate-400" />
                {course.duration}
              </span>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-slate-800 pt-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 font-bold text-sm">
                {course.instructorName?.[0] || 'I'}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{course.instructorName}</p>
                <p className="text-xs text-slate-400">{course.instructorRole}</p>
              </div>
            </div>
          </div>

          {/* Sticky Enrollment Card */}
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-xl lg:sticky lg:top-24">
              {course.thumbnail && (
                <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-3xl font-extrabold text-slate-900">
                    {formatCurrency(course.price, course.currency)}
                  </span>
                  {course.originalPrice > course.price && course.price > 0 && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatCurrency(course.originalPrice, course.currency)}
                    </span>
                  )}
                </div>

                {isEnrolled ? (
                  <div className="mt-5 space-y-3">
                    {enrollment && (
                      <div className="rounded-xl bg-emerald-50 p-3 text-xs text-emerald-800 border border-emerald-200">
                        <div className="flex justify-between font-semibold">
                          <span>Your Progress</span>
                          <span>{enrollment.progressPercent || 0}%</span>
                        </div>
                        <div className="mt-1.5 h-2 w-full rounded-full bg-emerald-200">
                          <div
                            className="h-full rounded-full bg-emerald-600"
                            style={{ width: `${enrollment.progressPercent || 0}%` }}
                          />
                        </div>
                      </div>
                    )}
                    <Link
                      to={`/learn/${course._id}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-bold text-white hover:bg-indigo-700 transition"
                    >
                      Continue Learning
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={enrolling}
                    onClick={handleEnrollClick}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-bold text-white shadow-md hover:bg-indigo-700 disabled:opacity-60 transition"
                  >
                    {enrolling ? (
                      <>
                        <Spinner size="sm" className="text-white" />
                        Creating Order...
                      </>
                    ) : course.price === 0 ? (
                      'Enroll Now — Free'
                    ) : (
                      `Enroll Now — ${formatCurrency(course.price, course.currency)}`
                    )}
                  </button>
                )}

                <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <p className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                    Razorpay Test Mode server-verified checkout
                  </p>
                  <p className="flex items-center gap-2">
                    <PlayCircle className="h-4 w-4 text-indigo-500" />
                    Full lifetime access to {course.lessonsCount} video lessons
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto mt-10 grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-8 space-y-10">
          {/* About */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-slate-900">About This Course</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 whitespace-pre-line">
              {course.description}
            </p>

            {course.highlights?.length > 0 && (
              <div className="mt-6 border-t border-slate-100 pt-6">
                <h3 className="text-sm font-bold text-slate-900">What You&apos;ll Learn</h3>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {course.highlights.map((h) => (
                    <div key={h} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Curriculum */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-slate-900">Course Curriculum</h2>
              <span className="text-xs font-medium text-slate-500">
                {curriculum.length} modules • {course.lessonsCount} lessons
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {curriculum.map((mod, idx) => {
                const isOpen = Boolean(openModules[mod._id]);
                return (
                  <div
                    key={mod._id}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenModules((prev) => ({ ...prev, [mod._id]: !prev[mod._id] }))
                      }
                      className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-5"
                    >
                      <div className="min-w-0">
                        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                          Module {idx + 1}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900">{mod.title}</h3>
                        {mod.description && (
                          <p className="mt-0.5 text-xs text-slate-500">{mod.description}</p>
                        )}
                      </div>
                      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <span className="text-xs text-slate-500 whitespace-nowrap">
                          {mod.lessons?.length || 0} lessons
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-slate-500 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="divide-y divide-slate-200 border-t border-slate-200 bg-white">
                        {mod.lessons?.map((lesson) => {
                          const canPreview = isEnrolled || (lesson.isFreePreview && lesson.videoUrl);
                          return (
                            <div
                              key={lesson._id}
                              className="flex flex-col gap-2 px-4 py-3.5 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5"
                            >
                              <div className="flex min-w-0 items-start gap-3 sm:items-center">
                                {canPreview ? (
                                  <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 sm:mt-0" />
                                ) : (
                                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 sm:mt-0" />
                                )}
                                <div className="min-w-0">
                                  <p className="font-medium text-slate-800">{lesson.title}</p>
                                  {lesson.description && (
                                    <p className="text-xs text-slate-500">{lesson.description}</p>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-3 pl-7 shrink-0 sm:pl-0">
                                {lesson.isFreePreview && !isEnrolled && lesson.videoUrl && (
                                  <button
                                    type="button"
                                    onClick={() => setPreviewLesson(lesson)}
                                    className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                                  >
                                    Free Preview
                                  </button>
                                )}
                                <span className="font-mono text-xs text-slate-400">
                                  {lesson.durationLabel}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Requirements sidebar */}
        <div className="lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-display text-base font-bold text-slate-900">Prerequisites</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {(course.requirements?.length
                ? course.requirements
                : ['Curiosity to learn and build real projects']
              ).map((req) => (
                <li key={req} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-indigo-600 shrink-0" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Free Preview Video Modal */}
      {previewLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-3xl overflow-hidden rounded-2xl bg-slate-900 text-white shadow-2xl border border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                  Free Lesson Preview
                </span>
                <h3 className="text-sm font-semibold">{previewLesson.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewLesson(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              {previewMedia?.type === 'iframe' ? (
                <iframe
                  src={previewMedia.src}
                  title={previewLesson.title}
                  className="h-full w-full"
                  allowFullScreen
                />
              ) : (
                <video src={previewMedia?.src} controls autoPlay className="h-full w-full" />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Razorpay Sandbox Checkout Modal */}
      <RazorpayCheckoutModal
        isOpen={Boolean(sandboxOrder)}
        orderInfo={sandboxOrder}
        onClose={() => setSandboxOrder(null)}
        onAuthorizeSandbox={courseService.authorizeSandboxPayment}
        onVerifySuccess={handleVerifyPaymentPayload}
      />
    </div>
  );
}
