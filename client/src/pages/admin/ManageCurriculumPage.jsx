import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Layers, PlayCircle, Plus, Trash2 } from 'lucide-react';
import { PageLoader } from '../../components/common/Spinner';
import { adminService } from '../../services/adminService';

export function ManageCurriculumPage() {
  const { courseId: routeCourseId } = useParams();
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState(routeCourseId || '');
  const [curriculum, setCurriculum] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newModTitle, setNewModTitle] = useState('');
  const [newModDesc, setNewModDesc] = useState('');

  const [lessonForms, setLessonForms] = useState({});

  useEffect(() => {
    adminService
      .listCourses()
      .then((res) => {
        const list = res.courses || [];
        setCourses(list);
        if (!selectedCourseId && list.length > 0) {
          setSelectedCourseId(list[0]._id);
        }
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadCurriculum = async (id) => {
    if (!id) return;
    try {
      const res = await adminService.getCourseCurriculum(id);
      setCurriculum(res.curriculum || []);
    } catch (err) {
      toast.error(err.message);
    }
  };

  useEffect(() => {
    if (selectedCourseId) {
      loadCurriculum(selectedCourseId);
    }
  }, [selectedCourseId]);

  const handleCourseChange = (nextId) => {
    setSelectedCourseId(nextId);
    navigate(`/admin/courses/${nextId}/curriculum`, { replace: true });
  };

  const handleAddModule = async (e) => {
    e.preventDefault();
    if (!newModTitle.trim()) return;
    try {
      const res = await adminService.createModule(selectedCourseId, {
        title: newModTitle.trim(),
        description: newModDesc.trim()
      });
      toast.success(res.message);
      setNewModTitle('');
      setNewModDesc('');
      await loadCurriculum(selectedCourseId);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDeleteModule = async (moduleId) => {
    if (!window.confirm('Delete this module and all its lessons?')) return;
    try {
      const res = await adminService.deleteModule(moduleId);
      toast.success(res.message);
      await loadCurriculum(selectedCourseId);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const updateLessonDraft = (moduleId, field, value) => {
    setLessonForms((prev) => ({
      ...prev,
      [moduleId]: {
        title: '',
        videoUrl: '',
        durationLabel: '08:00',
        description: '',
        isFreePreview: false,
        ...(prev[moduleId] || {}),
        [field]: value
      }
    }));
  };

  const handleAddLesson = async (e, moduleId) => {
    e.preventDefault();
    const draft = lessonForms[moduleId];
    if (!draft?.title || !draft?.videoUrl) {
      toast.error('Lesson title and video URL are required.');
      return;
    }
    try {
      const res = await adminService.createLesson(moduleId, {
        title: draft.title,
        videoUrl: draft.videoUrl,
        durationLabel: draft.durationLabel || '08:00',
        description: draft.description || '',
        isFreePreview: Boolean(draft.isFreePreview)
      });
      toast.success(res.message);
      setLessonForms((prev) => ({
        ...prev,
        [moduleId]: {
          title: '',
          videoUrl: '',
          durationLabel: '08:00',
          description: '',
          isFreePreview: false
        }
      }));
      await loadCurriculum(selectedCourseId);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDeleteLesson = async (lessonId) => {
    try {
      const res = await adminService.deleteLesson(lessonId);
      toast.success(res.message);
      await loadCurriculum(selectedCourseId);
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <PageLoader label="Loading curriculum builder..." />;

  return (
    <div className="space-y-8">
      {/* Course Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
          Select Course to Manage
        </label>
        <select
          value={selectedCourseId}
          onChange={(e) => handleCourseChange(e.target.value)}
          className="mt-2 w-full max-w-xl rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none"
        >
          {courses.map((c) => (
            <option key={c._id} value={c._id}>
              {c.title} ({c.modulesCount} modules • {c.lessonsCount} lessons)
            </option>
          ))}
        </select>
      </div>

      {/* Add Module Form */}
      {selectedCourseId && (
        <form
          onSubmit={handleAddModule}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
            <Layers className="h-4 w-4 text-indigo-600" />
            Add New Module
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-12">
            <input
              type="text"
              required
              value={newModTitle}
              onChange={(e) => setNewModTitle(e.target.value)}
              placeholder="Module title (e.g. Module 3: Deployment)"
              className="sm:col-span-5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
            <input
              type="text"
              value={newModDesc}
              onChange={(e) => setNewModDesc(e.target.value)}
              placeholder="Short module description (optional)"
              className="sm:col-span-5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              Add Module
            </button>
          </div>
        </form>
      )}

      {/* Existing Modules & Lessons */}
      <div className="space-y-5">
        {curriculum.map((mod, idx) => {
          const draft = lessonForms[mod._id] || {
            title: '',
            videoUrl: '',
            durationLabel: '08:00',
            description: '',
            isFreePreview: false
          };
          return (
            <div
              key={mod._id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                    Module {idx + 1}
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900">{mod.title}</h3>
                  {mod.description && (
                    <p className="text-xs text-slate-500">{mod.description}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteModule(mod._id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete Module
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                {mod.lessons?.map((lesson, lIdx) => (
                  <div
                    key={lesson._id}
                    className="flex items-center justify-between gap-4 px-6 py-3.5 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <PlayCircle className="h-4 w-4 text-indigo-500 shrink-0" />
                      <div>
                        <p className="font-semibold text-slate-800">
                          {lIdx + 1}. {lesson.title}{' '}
                          {lesson.isFreePreview && (
                            <span className="ml-2 rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                              Free Preview
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-slate-400 truncate max-w-md">{lesson.videoUrl}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs text-slate-500">
                        {lesson.durationLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteLesson(lesson._id)}
                        className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                        title="Delete lesson"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Lesson Form */}
              <form
                onSubmit={(e) => handleAddLesson(e, mod._id)}
                className="border-t border-slate-200 bg-slate-50/70 px-6 py-4"
              >
                <p className="text-xs font-semibold text-slate-600 mb-2.5">
                  Add Lesson to {mod.title}
                </p>
                <div className="grid gap-2.5 sm:grid-cols-12">
                  <input
                    type="text"
                    required
                    value={draft.title}
                    onChange={(e) => updateLessonDraft(mod._id, 'title', e.target.value)}
                    placeholder="Lesson title"
                    className="sm:col-span-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs focus:border-indigo-500 focus:outline-none"
                  />
                  <input
                    type="url"
                    required
                    value={draft.videoUrl}
                    onChange={(e) => updateLessonDraft(mod._id, 'videoUrl', e.target.value)}
                    placeholder="Video URL (MP4 or YouTube)"
                    className="sm:col-span-4 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs focus:border-indigo-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={draft.durationLabel}
                    onChange={(e) => updateLessonDraft(mod._id, 'durationLabel', e.target.value)}
                    placeholder="08:00"
                    className="sm:col-span-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs focus:border-indigo-500 focus:outline-none"
                  />
                  <label className="sm:col-span-1 flex items-center justify-center gap-1 text-xs text-slate-700">
                    <input
                      type="checkbox"
                      checked={Boolean(draft.isFreePreview)}
                      onChange={(e) =>
                        updateLessonDraft(mod._id, 'isFreePreview', e.target.checked)
                      }
                    />
                    Free
                  </label>
                  <button
                    type="submit"
                    className="sm:col-span-2 inline-flex items-center justify-center gap-1 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-600"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Lesson
                  </button>
                </div>
              </form>
            </div>
          );
        })}
      </div>
    </div>
  );
}
