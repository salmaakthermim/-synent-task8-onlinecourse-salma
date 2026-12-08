import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  CreditCard,
  Layers,
  Lock,
  Palette,
  PlayCircle,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users
} from 'lucide-react';
import { CourseCard } from '../../components/courses/CourseCard';
import { useAuth } from '../../context/AuthContext';
import { courseService } from '../../services/courseService';

const HERO_SLIDES = [
  {
    id: 'mern',
    track: 'Full-Stack MERN Mastery',
    mentor: 'Salma Akther Mim',
    role: 'Lead Full-Stack Instructor',
    rating: '4.9',
    learners: '412+ enrolled',
    progress: 74,
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=80',
    lessons: [
      { title: '1. Express & MongoDB Atlas Setup', done: true },
      { title: '2. JWT Auth & Email Verification', done: true },
      { title: '3. Razorpay Signature Verification', done: false }
    ]
  },
  {
    id: 'uiux',
    track: 'UI/UX Design Systems & Tailwind',
    mentor: 'Nadia Rahman',
    role: 'Staff Product Designer',
    rating: '4.9',
    learners: '530+ enrolled',
    progress: 85,
    image:
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1800&q=80',
    lessons: [
      { title: '1. Visual Hierarchy & Typography', done: true },
      { title: '2. Component Tokens in Tailwind CSS', done: true },
      { title: '3. Accessible SaaS Dashboard Grids', done: false }
    ]
  },
  {
    id: 'backend',
    track: 'Node.js Microservices & Security',
    mentor: 'Tariqul Hasan',
    role: 'Principal Backend Architect',
    rating: '4.8',
    learners: '285+ enrolled',
    progress: 62,
    image:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1800&q=80',
    lessons: [
      { title: '1. SHA-256 One-Time Email Tokens', done: true },
      { title: '2. Rate Limiting & Zod Validation', done: true },
      { title: '3. MongoDB Analytics Pipelines', done: false }
    ]
  },
  {
    id: 'cloud',
    track: 'Cloud Deployment, Docker & CI/CD',
    mentor: 'Arif Chowdhury',
    role: 'Cloud Infrastructure Engineer',
    rating: '4.7',
    learners: '198+ enrolled',
    progress: 58,
    image:
      'https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?auto=format&fit=crop&w=1800&q=80',
    lessons: [
      { title: '1. Multi-Stage Docker Containers', done: true },
      { title: '2. GitHub Actions CI Pipelines', done: false },
      { title: '3. Zero-Downtime Cloud Releases', done: false }
    ]
  }
];

const HERO_POPULAR_TAGS = ['MERN Stack', 'UI/UX Design', 'Node.js', 'Docker', 'Python'];

const CATEGORY_META = [
  {
    name: 'Web Development',
    icon: Code2,
    desc: 'React, Tailwind CSS & full-stack MERN projects',
    accent: 'bg-indigo-50 text-indigo-600'
  },
  {
    name: 'Backend & APIs',
    icon: Server,
    desc: 'Node.js, Express, MongoDB & JWT security',
    accent: 'bg-emerald-50 text-emerald-600'
  },
  {
    name: 'UI/UX Design',
    icon: Palette,
    desc: 'Design systems, Figma workflows & accessibility',
    accent: 'bg-amber-50 text-amber-600'
  },
  {
    name: 'Cloud & DevOps',
    icon: Layers,
    desc: 'Docker containers, CI/CD & cloud deployment',
    accent: 'bg-sky-50 text-sky-600'
  },
  {
    name: 'Data & AI',
    icon: Cpu,
    desc: 'Python analytics, data wrangling & visualization',
    accent: 'bg-violet-50 text-violet-600'
  },
  {
    name: 'Mobile & Web Basics',
    icon: BookOpen,
    desc: 'Beginner-friendly HTML, CSS & JavaScript foundations',
    accent: 'bg-rose-50 text-rose-600'
  }
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Create & Verify Account',
    desc: 'Register with email verification or sign in seamlessly via Firebase Auth.',
    icon: ShieldCheck
  },
  {
    step: '02',
    title: 'Browse & Preview Modules',
    desc: 'Search by topic, filter by difficulty, and inspect module syllabi and previews.',
    icon: BookOpen
  },
  {
    step: '03',
    title: 'Razorpay Test Checkout',
    desc: 'Complete order checkout verified by backend HMAC-SHA256 signatures.',
    icon: CreditCard
  },
  {
    step: '04',
    title: 'Watch & Track Progress',
    desc: 'Stream protected video lessons, mark completions, and hit 100% mastery.',
    icon: TrendingUp
  }
];

const TESTIMONIALS = [
  {
    name: 'Rafiul Islam',
    role: 'Junior Full-Stack Developer',
    course: 'Full-Stack MERN Mastery',
    quote:
      'The structured module breakdown and hands-on payment verification architecture helped me land my first developer internship.'
  },
  {
    name: 'Tasnim Jahan',
    role: 'Product UI Designer',
    course: 'UI/UX Design Systems with Tailwind',
    quote:
      'Tracking lesson progress percentage kept me consistent every evening. Converting Figma specs into clean components finally clicked.'
  },
  {
    name: 'Mehedi Hasan',
    role: 'Backend Engineer Intern',
    course: 'Node.js Microservices & Security',
    quote:
      'Learning real-world JWT middleware, SHA-256 single-use email tokens, and MongoDB aggregations made my portfolio stand out.'
  }
];

const FAQS = [
  {
    q: 'How do I unlock full video lessons in a course?',
    a: 'Click Enroll Now on any course detail page. Once Razorpay Test Mode checkout finishes and our backend verifies the payment signature, the course appears immediately in My Courses.'
  },
  {
    q: 'Are there free courses or lesson previews available?',
    a: 'Yes! Courses marked Free can be enrolled in one click, and paid courses include free preview lessons so you can test the teaching quality before enrolling.'
  },
  {
    q: 'How is my course progress percentage calculated?',
    a: 'Every time you toggle a lesson as completed inside the learning player, the backend recalculates your completed lessons against the total lessons in that course.'
  },
  {
    q: 'Can administrators add courses, modules, and lessons?',
    a: 'Yes. Accounts with the admin role have access to a full Admin Portal for managing courses, modules, lessons, learners, and verified enrollments.'
  }
];

export function HomePage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [categoryCounts, setCategoryCounts] = useState({});
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);
  const [heroSearch, setHeroSearch] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const query = heroSearch.trim();
    navigate(query ? `/courses?search=${encodeURIComponent(query)}` : '/courses');
  };

  useEffect(() => {
    let active = true;
    const loadHomeData = async () => {
      try {
        const [coursesRes, catsRes] = await Promise.all([
          courseService.listCourses({ limit: 6, sort: 'popular' }),
          courseService.getCategories()
        ]);
        if (!active) return;
        setFeaturedCourses(coursesRes.courses || []);
        const map = {};
        for (const cat of catsRes.categories || []) {
          map[cat.name] = cat.count;
        }
        setCategoryCounts(map);
      } catch {
        // Handled gracefully with empty state
      } finally {
        if (active) setLoadingCourses(false);
      }
    };
    loadHomeData();
    return () => {
      active = false;
    };
  }, []);

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <div className="bg-slate-50">
      {/* SECTION 1: Fiverr-Style Animated Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-slate-950 text-white">
        {/* Crossfading Ken Burns Background Scenes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  key={isActive ? `${slide.id}-active` : slide.id}
                  src={slide.image}
                  alt=""
                  className={`h-full w-full object-cover object-center brightness-95 contrast-105 ${
                    isActive ? 'animate-hero-ken-burns' : ''
                  }`}
                />
              </div>
            );
          })}

          {/* Directional Scrim (dark behind text on left, clear vivid scene on right) */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/35" />
          <div className="animate-hero-aurora-one absolute -left-24 -top-24 h-96 w-96 rounded-full bg-indigo-600/35 blur-3xl mix-blend-screen" />
          <div className="animate-hero-aurora-two absolute -bottom-24 right-10 h-[28rem] w-[28rem] rounded-full bg-emerald-500/25 blur-3xl mix-blend-screen" />
        </div>

        <div className="relative mx-auto grid min-h-[500px] max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:min-h-[540px] lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1.5 text-[11px] font-semibold text-indigo-200 backdrop-blur-md sm:px-3.5 sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="truncate">Synent Technologies • Full-Stack Learning Platform</span>
            </div>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              Master Modern Tech Skills &amp; Build{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                Production Apps
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
              Enroll in structured, mentor-led engineering and design tracks. Watch protected HD
              video lessons, complete hands-on modules, and monitor real-time completion progress.
            </p>

            {/* Fiverr-Inspired Hero Search Bar */}
            <form
              onSubmit={handleHeroSearch}
              className="mt-6 flex max-w-xl items-center overflow-hidden rounded-2xl border border-white/15 bg-white p-1.5 shadow-2xl shadow-indigo-950/60 sm:mt-7"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2 pl-2.5 sm:gap-2.5 sm:pl-3">
                <Search className="h-4 w-4 shrink-0 text-slate-400" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search React, Node.js, UI/UX..."
                  className="min-w-0 w-full bg-transparent py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500 transition sm:px-5 sm:text-sm"
              >
                Search
              </button>
            </form>

            {/* Popular Quick Topics */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-slate-400">Popular:</span>
              {HERO_POPULAR_TAGS.map((tag) => (
                <Link
                  key={tag}
                  to={`/courses?search=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-medium text-slate-200 backdrop-blur-sm hover:border-emerald-400/50 hover:bg-white/10 transition"
                >
                  {tag}
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition"
              >
                Explore Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={isAuthenticated ? '/dashboard' : '/register'}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 transition"
              >
                {isAuthenticated ? 'Go to Dashboard' : 'Start Learning Free'}
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs font-medium text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Verified Razorpay Test Checkout
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Firebase + JWT Authentication
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Lifetime Lesson Progress Sync
              </span>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5 lg:self-end">
            <div className="animate-hero-float rounded-2xl border border-white/20 bg-slate-950/65 p-4 text-white shadow-2xl backdrop-blur-md sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 shadow-md">
                    <PlayCircle className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-indigo-300">
                      Featured Live Track
                    </p>
                    <p className="truncate text-sm font-bold text-white">{currentSlide.track}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                  {currentSlide.learners}
                </span>
              </div>

              <div className="mt-5 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300">Course Completion Momentum</span>
                  <span className="font-semibold text-emerald-400">
                    {currentSlide.progress}% Complete
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-700"
                    style={{ width: `${currentSlide.progress}%` }}
                  />
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                {currentSlide.lessons.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5 text-xs"
                  >
                    <span className={item.done ? 'text-slate-100' : 'text-slate-400'}>
                      {item.title}
                    </span>
                    {item.done ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    ) : (
                      <PlayCircle className="h-4 w-4 text-indigo-400 shrink-0" />
                    )}
                  </div>
                ))}
              </div>

              {/* Fiverr-style Featured Mentor Attribution & Slide Dots */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                    {currentSlide.mentor[0]}
                  </div>
                  <div className="text-xs">
                    <p className="font-semibold text-white">{currentSlide.mentor}</p>
                    <p className="text-[11px] text-slate-400">
                      {currentSlide.role} • ★ {currentSlide.rating}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Show ${s.track}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeSlide
                          ? 'w-6 bg-emerald-400'
                          : 'w-2 bg-slate-600 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Platform Impact & Metrics */}
      <section className="border-b border-slate-200 bg-white py-8 sm:py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3.5 px-4 sm:gap-6 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { label: 'Active Learners', value: '2,650+', sub: 'Across engineering tracks' },
            { label: 'Structured Courses', value: '6 Core Tracks', sub: 'Updated for 2026' },
            { label: 'Completion Rate', value: '92%', sub: 'Module-by-module clarity' },
            { label: 'Average Rating', value: '4.9 / 5.0', sub: 'Verified student reviews' }
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-xs sm:p-5"
            >
              <p className="font-display text-xl font-extrabold text-slate-900 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-indigo-600">{stat.label}</p>
              <p className="mt-0.5 text-xs text-slate-500">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Explore Categories */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Curated Pathways
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
                Explore Top Categories
              </h2>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Browse full catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_META.map((cat) => {
              const Icon = cat.icon;
              const count = categoryCounts[cat.name] ?? 1;
              return (
                <Link
                  key={cat.name}
                  to={`/courses?category=${encodeURIComponent(cat.name)}`}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
                >
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${cat.accent}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-indigo-600">
                        {cat.name}
                      </h3>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                        {count} {count === 1 ? 'course' : 'courses'}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-500">{cat.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: Featured Courses */}
      <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Most Popular Tracks
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
                Featured Courses
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Start with a free launchpad or enroll in a comprehensive full-stack track with
                verified modules and interactive video lessons.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 transition"
            >
              View All Courses
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loadingCourses ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="h-96 animate-pulse rounded-2xl border border-slate-200 bg-slate-100"
                />
              ))}
            </div>
          ) : featuredCourses.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredCourses.map((course) => (
                <CourseCard key={course._id} course={course} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
              Courses are currently being published. Check back shortly!
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5: How It Works */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Simple Learning Flow
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
              How SkillForge Works
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Go from account registration to completing your first course in four clear steps.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-2xl font-extrabold text-slate-200">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: Platform Highlights / Why Learn With Us */}
      <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Built for Serious Learners
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
              Everything You Need to Learn Without Friction
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Every detail of SkillForge is engineered end-to-end: secure authentication,
              server-verified enrollments, protected video delivery, and transparent progress
              analytics.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: Lock,
                  title: 'Protected Lesson Access',
                  desc: 'Only verified, enrolled learners receive protected video URLs and downloadable guides.'
                },
                {
                  icon: Award,
                  title: 'Live Completion Milestones',
                  desc: 'Mark lessons complete inside the player and watch your dashboard progress update live.'
                },
                {
                  icon: Users,
                  title: 'Role-Based Student & Admin Portals',
                  desc: 'Learners enjoy distraction-free study while admins manage courses, modules, and users.'
                }
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <div key={feat.title} className="flex gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{feat.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{feat.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-emerald-50 p-4 shadow-sm sm:p-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                    Security &amp; Payment Architecture
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    Verified Flow
                  </span>
                </div>
                <div className="mt-5 space-y-3 text-xs">
                  {[
                    ['1. Price Lookup', 'Fetched directly from MongoDB Course record'],
                    ['2. Order Created', 'Razorpay Test Order generated server-side'],
                    ['3. HMAC Signature Check', 'Verified via SHA-256 before activation'],
                    ['4. Instant Confirmation', 'Enrollment email dispatched via Nodemailer']
                  ].map(([title, desc]) => (
                    <div
                      key={title}
                      className="flex flex-col gap-1 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span className="font-semibold text-slate-900">{title}</span>
                      <span className="text-slate-500 sm:text-right">{desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Student Testimonials */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Learner Voices
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
              Trusted by Growing Developers &amp; Designers
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {item.role} • <span className="text-indigo-600">{item.course}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: FAQ & Final CTA Banner */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Quick Answers
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="mt-6 space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-semibold text-slate-900"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-600">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 flex items-center">
            <div className="w-full rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 p-6 text-white shadow-xl sm:p-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-indigo-100">
                <Sparkles className="h-3.5 w-3.5" />
                Ready to Start?
              </span>
              <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                Launch Your Next Tech Milestone Today
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-indigo-100">
                Create your free learner account, explore our full-stack and UI/UX curriculum, and
                start tracking your progress lesson by lesson.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  to={isAuthenticated ? '/courses' : '/register'}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50 transition"
                >
                  {isAuthenticated ? 'Browse All Courses' : 'Create Free Account'}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  Explore Syllabus
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
