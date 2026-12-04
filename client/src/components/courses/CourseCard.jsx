import { Link } from 'react-router-dom';
import { BookOpen, Clock, Layers, Star, Users } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export function CourseCard({ course }) {
  const discountPct =
    course.originalPrice && course.originalPrice > course.price && course.price > 0
      ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
      : 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      <Link to={`/courses/${course._id}`} className="relative block aspect-[16/9] overflow-hidden bg-slate-100">
        {course.thumbnail ? (
          <img
            src={course.thumbnail}
            alt={course.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
            <BookOpen className="h-10 w-10 opacity-80" />
          </div>
        )}
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-sm">
            {course.category}
          </span>
          <span className="rounded-full bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {course.level}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 font-medium text-amber-600">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {(course.rating || 4.8).toFixed(1)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5 text-slate-400" />
            {course.enrolledCount || 0} learners
          </span>
        </div>

        <Link to={`/courses/${course._id}`} className="mt-2.5 block">
          <h3 className="font-display text-lg font-bold text-slate-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
            {course.title}
          </h3>
        </Link>

        <p className="mt-2 text-sm text-slate-600 line-clamp-2">
          {course.subtitle || course.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Layers className="h-3.5 w-3.5 text-indigo-500" />
            {course.modulesCount ?? 0} modules • {course.lessonsCount ?? 0} lessons
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-indigo-500" />
            {course.duration || '8h+'}
          </span>
        </div>

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-xl font-extrabold text-slate-900">
                {formatCurrency(course.price, course.currency)}
              </span>
              {discountPct > 0 && (
                <>
                  <span className="text-xs text-slate-400 line-through">
                    {formatCurrency(course.originalPrice, course.currency)}
                  </span>
                  <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    {discountPct}% off
                  </span>
                </>
              )}
            </div>
            <Link
              to={`/courses/${course._id}`}
              className="rounded-xl bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-600 hover:text-white transition"
            >
              View Course
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
