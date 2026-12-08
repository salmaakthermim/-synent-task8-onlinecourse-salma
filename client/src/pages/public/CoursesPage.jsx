import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { EmptyState } from '../../components/common/EmptyState';
import { CourseCard } from '../../components/courses/CourseCard';
import { courseService } from '../../services/courseService';

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'newest', label: 'Newest First' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' }
];

export function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [level, setLevel] = useState(searchParams.get('level') || 'All');
  const [sort, setSort] = useState(searchParams.get('sort') || 'popular');

  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    courseService
      .getCategories()
      .then((res) => setCategories(res.categories || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const params = {
          ...(searchInput.trim() ? { search: searchInput.trim() } : {}),
          ...(category !== 'All' ? { category } : {}),
          ...(level !== 'All' ? { level } : {}),
          sort,
          limit: 24
        };
        const res = await courseService.listCourses(params);
        setCourses(res.courses || []);

        const nextParams = new URLSearchParams();
        if (searchInput.trim()) nextParams.set('search', searchInput.trim());
        if (category !== 'All') nextParams.set('category', category);
        if (level !== 'All') nextParams.set('level', level);
        if (sort !== 'popular') nextParams.set('sort', sort);
        setSearchParams(nextParams, { replace: true });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [searchInput, category, level, sort, setSearchParams]);

  const clearFilters = () => {
    setSearchInput('');
    setCategory('All');
    setLevel('All');
    setSort('popular');
  };

  const hasActiveFilters = searchInput.trim() || category !== 'All' || level !== 'All';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 px-6 py-10 text-white sm:px-10">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
          Course Catalogue
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
          Browse All Industry Tracks
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Filter by technology domain, skill level, or keyword to find your next hands-on course.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search courses by title, stack, or instructor..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900/80 py-3 pl-10 pr-10 text-sm text-white placeholder-slate-400 focus:border-indigo-400 focus:outline-none"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => setSearchInput('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-indigo-300 hidden sm:block" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white focus:border-indigo-400 focus:outline-none sm:w-auto"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Category & Level Filters */}
      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 mr-1">
            <Filter className="h-3.5 w-3.5" />
            Category:
          </span>
          <button
            type="button"
            onClick={() => setCategory('All')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              category === 'All'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              type="button"
              onClick={() => setCategory(cat.name)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                category === cat.name
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.name} ({cat.count})
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Level:</span>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-indigo-500 focus:outline-none"
            >
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="mt-8">
        {error ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm text-rose-700">
            {error}
          </div>
        ) : loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div
                key={idx}
                className="h-96 animate-pulse rounded-2xl border border-slate-200 bg-slate-200/70"
              />
            ))}
          </div>
        ) : courses.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No courses match your filters"
            description="Try clearing your search term or selecting a different category."
            action={
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Show All Courses
              </button>
            }
          />
        ) : (
          <>
            <p className="mb-4 text-xs font-medium text-slate-500">
              Showing {courses.length} {courses.length === 1 ? 'course' : 'courses'}
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
