import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Cpu,
  Layers,
  Palette,
  Server,
  Sparkles
} from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { courseService } from '../../services/courseService';

const TRACKS = [
  {
    id: 'fullstack',
    title: 'Full-Stack MERN Engineer',
    level: 'Beginner to Job-Ready',
    duration: '18+ Hours',
    category: 'Web Development',
    icon: Code2,
    accent: 'from-indigo-600 to-violet-600',
    badge: 'Most Popular',
    summary:
      'Go from HTML/CSS fundamentals to shipping production React + Express + MongoDB platforms with JWT auth and Razorpay payments.',
    milestones: [
      'Phase 1: Semantic HTML, Flexbox, Grid & ES6+ Foundations',
      'Phase 2: React Components, Client Routing & Auth Context',
      'Phase 3: Express REST APIs, Mongoose Models & JWT Security',
      'Phase 4: Razorpay Signature Verification & Cloud Deployment'
    ]
  },
  {
    id: 'backend',
    title: 'Backend & Cloud Security Architect',
    level: 'Intermediate to Advanced',
    duration: '20+ Hours',
    category: 'Backend & APIs',
    icon: Server,
    accent: 'from-emerald-600 to-teal-600',
    badge: 'High Demand',
    summary:
      'Master production Node.js patterns, cryptographic one-time tokens, MongoDB aggregations, Docker containers, and CI/CD pipelines.',
    milestones: [
      'Phase 1: Zod Schema Validation & Global Error Pipelines',
      'Phase 2: SHA-256 Email Tokens, Rate Limiting & Helmet',
      'Phase 3: Docker Multi-Stage Builds & Container Orchestration',
      'Phase 4: Zero-Downtime CI/CD & Health Monitoring'
    ]
  },
  {
    id: 'design',
    title: 'Product UI/UX & Design Systems',
    level: 'Beginner to Intermediate',
    duration: '12+ Hours',
    category: 'UI/UX Design',
    icon: Palette,
    accent: 'from-amber-500 to-rose-500',
    badge: 'Creative Track',
    summary:
      'Learn visual hierarchy, accessible contrast systems, responsive layout grids, and scalable Tailwind CSS component architecture.',
    milestones: [
      'Phase 1: Typography Scale, Color Tokens & Spacing Rhythm',
      'Phase 2: Responsive Wireframes & Component States',
      'Phase 3: Translating Design Systems into Tailwind CSS',
      'Phase 4: Interactive SaaS Dashboards & Mobile Audits'
    ]
  },
  {
    id: 'data',
    title: 'Python & Applied Data Analytics',
    level: 'Beginner Friendly',
    duration: '14+ Hours',
    category: 'Data & AI',
    icon: Cpu,
    accent: 'from-sky-600 to-indigo-600',
    badge: 'Analytics Track',
    summary:
      'Turn raw business datasets into clear insights through Python data cleaning, exploratory statistics, and executive dashboards.',
    milestones: [
      'Phase 1: Python Foundations & Tabular Data Structures',
      'Phase 2: Cleaning Missing Values & Outlier Diagnostics',
      'Phase 3: Cohort Grouping, Aggregations & KPI Metrics',
      'Phase 4: Storytelling Visualizations & Reporting'
    ]
  }
];

export function LearningPathsPage() {
  useDocumentTitle('Learning Paths');
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    courseService
      .listCourses({ limit: 12 })
      .then((res) => setCourses(res.courses || []))
      .catch(() => {});
  }, []);

  return (
    <div className="bg-slate-50">
      {/* Animated Hero Banner */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1800&q=80"
            alt=""
            className="animate-hero-ken-burns h-full w-full object-cover object-center opacity-100 brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-indigo-950/75 to-slate-950/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/35" />
          <div className="animate-hero-aurora-one absolute -left-20 -top-20 h-96 w-96 rounded-full bg-indigo-600/35 blur-3xl mix-blend-screen" />
          <div className="animate-hero-aurora-two absolute -bottom-24 right-10 h-96 w-96 rounded-full bg-emerald-500/25 blur-3xl mix-blend-screen" />
        </div>

        <div className="relative mx-auto grid min-h-[420px] max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="animate-fade-up min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1.5 text-xs font-semibold text-indigo-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              Structured Career Roadmaps
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.1]">
              Follow Clear{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                Learning Paths
              </span>{' '}
              From Zero to Mastery
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-lg">
              Not sure which course to take first? Pick a guided career track that connects
              foundational modules with real-world capstone engineering.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition"
              >
                Browse All Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 transition"
              >
                Start Free Account
              </Link>
            </div>
          </div>

          <div className="animate-fade-up-delay min-w-0 lg:col-span-5 lg:self-end">
            <div className="animate-hero-float rounded-2xl border border-white/20 bg-slate-950/70 p-5 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500">
                  <Compass className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    4 Guided Tracks
                  </p>
                  <p className="font-display text-base font-bold text-white">
                    Step-by-Step Milestones
                  </p>
                </div>
              </div>
              <div className="mt-4 space-y-2.5 text-xs">
                {TRACKS.map((t) => (
                  <a
                    key={t.id}
                    href={`#track-${t.id}`}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-slate-200 hover:border-emerald-400/50 hover:bg-white/10 transition"
                  >
                    <span className="font-semibold truncate pr-2">{t.title}</span>
                    <span className="shrink-0 text-[11px] text-indigo-300">{t.duration}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmaps Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {TRACKS.map((track) => {
            const Icon = track.icon;
            const matchingCourse = courses.find((c) => c.category === track.category);
            return (
              <div
                id={`track-${track.id}`}
                key={track.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className={`bg-gradient-to-r ${track.accent} p-6 text-white`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                      <Icon className="h-3.5 w-3.5" />
                      {track.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-white/90">
                      <Clock className="h-3.5 w-3.5" />
                      {track.duration} • {track.level}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-extrabold">{track.title}</h2>
                  <p className="mt-2 text-sm text-white/90 leading-relaxed">{track.summary}</p>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Roadmap Milestones
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {track.milestones.map((step) => (
                      <div
                        key={step}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 mt-6">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Layers className="h-4 w-4 text-indigo-500" />
                      <span>Category: {track.category}</span>
                    </div>
                    <Link
                      to={
                        matchingCourse
                          ? `/courses/${matchingCourse._id}`
                          : `/courses?category=${encodeURIComponent(track.category)}`
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-600 transition"
                    >
                      Start Track
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
