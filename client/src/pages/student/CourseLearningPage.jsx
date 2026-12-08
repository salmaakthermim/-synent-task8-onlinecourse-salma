import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  ExternalLink,
  PlayCircle
} from 'lucide-react';
import { PageLoader, Spinner } from '../../components/common/Spinner';
import { courseService } from '../../services/courseService';
import { getVideoEmbedInfo } from '../../utils/formatters';

export function CourseLearningPage() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [curriculum, setCurriculum] = useState([]);
  const [progress, setProgress] = useState({
    progressPercent: 0,
    completedLessonsCount: 0,
    totalLessonsCount: 0
  });
  const [activeLessonId, setActiveLessonId] = useState(lessonId || '');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toggling, setToggling] = useState(false);

  useEffect(() => {
    let active = true;
    const loadLearningData = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await courseService.getEnrolledCourseContent(courseId);
        if (!active) return;
        setCourse(res.course);
        setCurriculum(res.curriculum || []);
        setProgress(res.progress);

        const allLessons = (res.curriculum || []).flatMap((m) => m.lessons || []);
        const preferred =
          lessonId ||
          res.progress?.lastAccessedLessonId ||
          allLessons.find((l) => !l.isCompleted)?._id ||
          allLessons[0]?._id ||
          '';
        setActiveLessonId(preferred);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadLearningData();
    return () => {
      active = false;
    };
  }, [courseId, lessonId]);

  const flatLessons = useMemo(
    () => curriculum.flatMap((mod) => mod.lessons || []),
    [curriculum]
  );

  const activeIndex = flatLessons.findIndex((l) => l._id === activeLessonId);
  const activeLesson = activeIndex >= 0 ? flatLessons[activeIndex] : flatLessons[0] || null;
  const prevLesson = activeIndex > 0 ? flatLessons[activeIndex - 1] : null;
  const nextLesson =
    activeIndex >= 0 && activeIndex < flatLessons.length - 1
      ? flatLessons[activeIndex + 1]
      : null;

  const selectLesson = (id) => {
    setActiveLessonId(id);
    navigate(`/learn/${courseId}/lesson/${id}`, { replace: true });
  };

  const handleToggleComplete = async () => {
    if (!activeLesson) return;
    setToggling(true);
    const nextCompleted = !activeLesson.isCompleted;
    try {
      const res = await courseService.updateLessonProgress(activeLesson._id, {
        isCompleted: nextCompleted
      });
      setCurriculum((prev) =>
        prev.map((mod) => ({
          ...mod,
          lessons: mod.lessons.map((l) =>
            l._id === activeLesson._id ? { ...l, isCompleted: nextCompleted } : l
          )
        }))
      );
      setProgress(res.courseProgress);
      toast.success(nextCompleted ? 'Lesson marked complete!' : 'Lesson marked incomplete.');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setToggling(false);
    }
  };

  if (loading) return <PageLoader label="Opening protected course player..." />;

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h2 className="font-display text-2xl font-bold text-slate-900">Access Restricted</h2>
        <p className="mt-2 text-sm text-rose-600">{error}</p>
        <Link
          to={`/courses/${courseId}`}
          className="mt-6 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Go to Course Details
        </Link>
      </div>
    );
  }

  const videoInfo = activeLesson ? getVideoEmbedInfo(activeLesson.videoUrl) : { type: 'none' };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Bar */}
      <div className="border-b border-slate-800 bg-slate-900/90 px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to="/my-courses"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              My Courses
            </Link>
            <h1 className="min-w-0 truncate font-display text-sm font-bold text-white sm:text-base">
              {course?.title}
            </h1>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <div className="text-xs sm:text-right">
              <span className="font-semibold text-emerald-400">
                {progress.progressPercent}% complete
              </span>
              <span className="ml-2 text-slate-400">
                ({progress.completedLessonsCount}/{progress.totalLessonsCount})
              </span>
            </div>
            <div className="h-2 w-28 shrink-0 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${progress.progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Video & Controls */}
        <div className="lg:col-span-8 space-y-5">
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-black aspect-video shadow-2xl">
            {activeLesson ? (
              videoInfo.type === 'iframe' ? (
                <iframe
                  key={activeLesson._id}
                  src={videoInfo.src}
                  title={activeLesson.title}
                  className="h-full w-full"
                  allowFullScreen
                />
              ) : (
                <video
                  key={activeLesson._id}
                  src={videoInfo.src}
                  controls
                  className="h-full w-full"
                />
              )
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-400">
                No lessons published in this course yet.
              </div>
            )}
          </div>

          {activeLesson && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-indigo-400">
                    Lesson {activeIndex + 1} of {flatLessons.length} • {activeLesson.durationLabel}
                  </span>
                  <h2 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                    {activeLesson.title}
                  </h2>
                  {activeLesson.description && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {activeLesson.description}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  disabled={toggling}
                  onClick={handleToggleComplete}
                  className={`inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition sm:w-auto ${
                    activeLesson.isCompleted
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'border border-slate-700 bg-slate-800 text-slate-200 hover:bg-indigo-600 hover:border-indigo-600'
                  }`}
                >
                  {toggling ? (
                    <Spinner size="sm" className="text-white" />
                  ) : activeLesson.isCompleted ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Circle className="h-4 w-4" />
                  )}
                  {activeLesson.isCompleted ? 'Completed' : 'Mark as Complete'}
                </button>
              </div>

              {activeLesson.resources?.length > 0 && (
                <div className="mt-5 border-t border-slate-800 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Lesson Resources
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeLesson.resources.map((res) => (
                      <a
                        key={res.url}
                        href={res.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-indigo-300 hover:bg-slate-700"
                      >
                        {res.title}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
                <button
                  type="button"
                  disabled={!prevLesson}
                  onClick={() => prevLesson && selectLesson(prevLesson._id)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-700 px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-800 disabled:opacity-40 sm:flex-none sm:py-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous Lesson
                </button>
                <button
                  type="button"
                  disabled={!nextLesson}
                  onClick={() => nextLesson && selectLesson(nextLesson._id)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-40 sm:flex-none sm:py-2"
                >
                  Next Lesson
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Curriculum Sidebar */}
        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
            <h3 className="font-display text-base font-bold text-white px-2">Course Content</h3>
            <div className="mt-4 max-h-[55vh] space-y-4 overflow-y-auto pr-1 lg:max-h-[75vh]">
              {curriculum.map((mod, mIdx) => (
                <div key={mod._id} className="rounded-xl border border-slate-800 bg-slate-950/60">
                  <div className="border-b border-slate-800 px-3.5 py-2.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                      Module {mIdx + 1}
                    </span>
                    <p className="text-xs font-bold text-slate-100">{mod.title}</p>
                  </div>
                  <div className="divide-y divide-slate-800/70">
                    {mod.lessons?.map((lesson) => {
                      const isCurrent = lesson._id === activeLesson?._id;
                      return (
                        <button
                          key={lesson._id}
                          type="button"
                          onClick={() => selectLesson(lesson._id)}
                          className={`flex w-full items-start gap-2.5 px-3.5 py-3 text-left text-xs transition ${
                            isCurrent
                              ? 'bg-indigo-600/20 text-white'
                              : 'text-slate-300 hover:bg-slate-800/60'
                          }`}
                        >
                          {lesson.isCompleted ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          ) : (
                            <PlayCircle
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isCurrent ? 'text-indigo-400' : 'text-slate-500'
                              }`}
                            />
                          )}
                          <div className="flex-1">
                            <p className="font-medium leading-snug">{lesson.title}</p>
                            <span className="mt-0.5 block font-mono text-[11px] text-slate-500">
                              {lesson.durationLabel}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
