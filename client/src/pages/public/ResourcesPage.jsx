import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  FileCode2,
  Lock,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal
} from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const STUDY_GUIDES = [
  {
    title: 'JWT Authentication & Protected Express Routes',
    category: 'Auth & Payments',
    readTime: '6 min guide',
    icon: Lock,
    summary:
      'How bcrypt password hashing, bearer Authorization headers, and role-based middleware protect student and admin endpoints.'
  },
  {
    title: 'Razorpay Order Flow & HMAC-SHA256 Verification',
    category: 'Auth & Payments',
    readTime: '5 min guide',
    icon: ShieldCheck,
    summary:
      'Never trust client-side payment flags alone: always compute course price on the backend and verify signatures with timingSafeEqual.'
  },
  {
    title: 'MongoDB Schema Modeling for Online Courses',
    category: 'Node & MongoDB',
    readTime: '7 min guide',
    icon: Server,
    summary:
      'Structuring Users, Courses, Modules, Lessons, Enrollments, Payments, and LessonProgress for fast queries and accurate progress %.'
  },
  {
    title: 'Responsive Tailwind CSS Patterns for Dashboards',
    category: 'React & Frontend',
    readTime: '5 min guide',
    icon: FileCode2,
    summary:
      'Combine sticky sidebars, mobile slide-out drawers, and card-to-table breakpoints so apps feel native on 360px phones and 4K monitors.'
  },
  {
    title: 'Git Workflow & Safe Secret Management (.env)',
    category: 'Git & Deployment',
    readTime: '4 min guide',
    icon: Terminal,
    summary:
      'Using .gitignore and .env.example templates to keep MongoDB URIs, JWT secrets, and SMTP passwords out of public GitHub repos.'
  },
  {
    title: 'Firebase Web SDK + Backend JWT Bridge',
    category: 'Auth & Payments',
    readTime: '6 min guide',
    icon: BookOpen,
    summary:
      'Verify Firebase Google Sign-In ID tokens against Google public x509 certificates on Node.js before issuing app-level JWTs.'
  }
];

const CATEGORIES = [
  'All',
  'React & Frontend',
  'Node & MongoDB',
  'Auth & Payments',
  'Git & Deployment'
];

const DETAILED_FAQS = [
  {
    q: 'How do I test Razorpay checkout locally?',
    a: 'Add your rzp_test_* keys in server/.env to open the official Razorpay Test Mode popup, or leave them blank to use the built-in HMAC-verified Razorpay Sandbox modal.'
  },
  {
    q: 'How do I access the Admin Console?',
    a: 'Sign in with an admin account (or use the Fill Admin Demo button on /login), then click the profile avatar/pill in the top-right navbar to jump straight to /admin.'
  },
  {
    q: 'Can I watch a lesson before enrolling in a paid course?',
    a: 'Yes! Lessons marked Free Preview can be played right from the Course Details syllabus before enrolling, while paid lessons remain locked until payment verification.'
  },
  {
    q: 'How does email verification and password reset work?',
    a: 'Both flows generate a single-use cryptographic token with an expiration timestamp. Once used, the token is marked usedAt in MongoDB so it cannot be replayed.'
  }
];

export function ResourcesPage() {
  useDocumentTitle('Resources & FAQ');
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const filteredGuides = STUDY_GUIDES.filter((g) => {
    const matchesCat = category === 'All' || g.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.summary.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="bg-slate-50">
      {/* Animated Hero Banner */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1800&q=80"
            alt=""
            className="animate-hero-ken-burns h-full w-full object-cover object-center opacity-100 brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-indigo-950/75 to-slate-950/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/35" />
          <div className="animate-hero-aurora-one absolute -left-20 -top-20 h-96 w-96 rounded-full bg-indigo-600/35 blur-3xl mix-blend-screen" />
          <div className="animate-hero-aurora-two absolute -bottom-24 right-10 h-96 w-96 rounded-full bg-emerald-500/25 blur-3xl mix-blend-screen" />
        </div>

        <div className="relative mx-auto flex min-h-[380px] max-w-7xl flex-col justify-center px-4 py-14 sm:px-6 lg:px-8">
          <div className="animate-fade-up max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1.5 text-xs font-semibold text-indigo-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              Developer Guides &amp; Help Center
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.1]">
              Engineering{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                Resources &amp; FAQs
              </span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-lg">
              Quick architecture notes, security checklists, and answers to help you navigate
              courses, Razorpay test payments, and project setup.
            </p>
          </div>
        </div>
      </section>

      {/* Guides Hub */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  category === cat
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter guides..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-3 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGuides.map((guide) => {
            const Icon = guide.icon;
            return (
              <article
                key={guide.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                    {guide.category}
                  </span>
                  <span className="text-xs text-slate-400">{guide.readTime}</span>
                </div>
                <div className="mt-4 flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-base font-bold text-slate-900">{guide.title}</h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{guide.summary}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Detailed FAQ Section */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Frequently Asked Questions
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
              Platform &amp; Enrollment Help
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {DETAILED_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-900"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-200 bg-white px-5 py-4 text-sm leading-relaxed text-slate-600">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-slate-950 p-6 text-white sm:flex-row sm:p-8">
            <div>
              <h3 className="font-display text-xl font-bold">Still have questions?</h3>
              <p className="mt-1 text-sm text-slate-300">
                Reach out to our team or start exploring courses right away.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
              >
                Contact Support
              </Link>
              <Link
                to="/courses"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition"
              >
                Browse Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
