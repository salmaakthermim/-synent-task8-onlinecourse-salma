import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Users
} from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const CORE_VALUES = [
  {
    icon: Code2,
    title: 'Project-First Learning',
    desc: 'Every course focuses on real-world production architectures—from JWT security to live payment workflows.',
    accent: 'bg-indigo-50 text-indigo-600'
  },
  {
    icon: ShieldCheck,
    title: 'Trusted & Verified Access',
    desc: 'Server-verified Razorpay checkout, protected video delivery, and single-use email tokens keep learning secure.',
    accent: 'bg-emerald-50 text-emerald-600'
  },
  {
    icon: Layers,
    title: 'Structured Module Flow',
    desc: 'Clear modules and bite-sized video lessons help learners maintain momentum without feeling overwhelmed.',
    accent: 'bg-amber-50 text-amber-600'
  },
  {
    icon: Target,
    title: 'Measurable Mastery',
    desc: 'Every completed lesson updates your real-time completion percentage across your student dashboard.',
    accent: 'bg-sky-50 text-sky-600'
  }
];

const MENTORS = [
  {
    name: 'Salma Akther Mim',
    role: 'Lead Full-Stack Instructor',
    specialty: 'React, Node.js & MongoDB Atlas',
    rating: '4.9',
    students: '1,300+ learners',
    avatarBg: 'from-indigo-600 to-emerald-500'
  },
  {
    name: 'Tariqul Hasan',
    role: 'Principal Backend Architect',
    specialty: 'Express Security, APIs & Microservices',
    rating: '4.8',
    students: '680+ learners',
    avatarBg: 'from-sky-600 to-indigo-600'
  },
  {
    name: 'Nadia Rahman',
    role: 'Staff Product Designer',
    specialty: 'UI/UX Design Systems & Tailwind CSS',
    rating: '4.9',
    students: '940+ learners',
    avatarBg: 'from-amber-500 to-rose-500'
  },
  {
    name: 'Arif Chowdhury',
    role: 'Cloud Infrastructure Engineer',
    specialty: 'Docker, CI/CD & Production Deployments',
    rating: '4.7',
    students: '520+ learners',
    avatarBg: 'from-emerald-500 to-teal-600'
  }
];

export function AboutPage() {
  useDocumentTitle('About Us');

  return (
    <div className="bg-slate-50">
      {/* Animated Hero Banner with Background Image */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=80"
            alt=""
            className="animate-hero-ken-burns h-full w-full object-cover object-center opacity-100 brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-indigo-950/75 to-slate-950/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/35" />
          <div className="animate-hero-aurora-one absolute -left-20 -top-20 h-96 w-96 rounded-full bg-indigo-600/35 blur-3xl mix-blend-screen" />
          <div className="animate-hero-aurora-two absolute -bottom-24 right-12 h-96 w-96 rounded-full bg-emerald-500/25 blur-3xl mix-blend-screen" />
        </div>

        <div className="relative mx-auto grid min-h-[400px] max-w-7xl items-center gap-8 px-4 py-12 sm:min-h-[460px] sm:gap-10 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-22">
          <div className="animate-fade-up min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1.5 text-xs font-semibold text-indigo-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              About SkillForge Platform
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.1]">
              Empowering Learners to Build{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                Career-Ready Software
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Built as part of the Synent Technologies Web Development Internship (Task 8),
              SkillForge combines structured curriculum, secure full-stack engineering, and
              interactive progress tracking in one cohesive learning hub.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition"
              >
                Explore Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 transition"
              >
                Contact Our Team
              </Link>
            </div>
          </div>

          <div className="animate-fade-up-delay lg:col-span-5 lg:self-end">
            <div className="animate-hero-float rounded-2xl border border-white/20 bg-slate-950/70 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 text-white">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Platform Snapshot
                  </p>
                  <p className="font-display text-lg font-bold text-white">
                    Built for Practical Mastery
                  </p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                {[
                  { label: 'Active Learners', value: '2,650+' },
                  { label: 'Core Tech Tracks', value: '6 Courses' },
                  { label: 'Completion Rate', value: '92%' },
                  { label: 'Mentor Rating', value: '4.9 ★' }
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5"
                  >
                    <p className="font-display text-lg font-extrabold text-white">{stat.value}</p>
                    <p className="text-[11px] text-slate-300">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story & Mission */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80"
                alt="Students collaborating on a software engineering project"
                className="h-80 w-full object-cover transition duration-500 hover:scale-105 sm:h-96"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-slate-950/75 px-4 py-3 text-white backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Compass className="h-5 w-5 text-emerald-400" />
                  <div>
                    <p className="text-xs font-bold">Synent Technologies Internship</p>
                    <p className="text-[11px] text-slate-300">
                      Crafted by Salma Akther Mim • Task 8
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                  Full-Stack
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Our Mission
            </span>
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              Bridging the Gap Between Tutorials and Production Engineering
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Many online courses leave learners stuck watching endless disconnected clips. SkillForge
              was engineered around structured modules, verified enrollment security, and tangible
              lesson-by-lesson completion milestones.
            </p>
            <div className="space-y-3 pt-2">
              {[
                'Role-based Student & Admin portals with JWT & Firebase Authentication',
                'Server-trusted MongoDB pricing & Razorpay HMAC-SHA256 verification',
                'Protected video streaming and real-time lesson completion percentage tracking',
                'Automated transactional emails for verification, resets & enrollment confirmations'
              ].map((point) => (
                <div key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Why SkillForge
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
              Designed Around Learner Success
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:bg-white hover:shadow-lg"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${val.accent} transition-transform duration-200 group-hover:scale-110`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mentors Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Expert Instructors
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
              Meet Our Course Mentors
            </h2>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Browse their courses
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MENTORS.map((mentor) => (
            <div
              key={mentor.name}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${mentor.avatarBg} font-display text-xl font-extrabold text-white shadow-sm`}
              >
                {mentor.name[0]}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                {mentor.name}
              </h3>
              <p className="text-xs font-semibold text-indigo-600">{mentor.role}</p>
              <p className="mt-2 text-xs text-slate-500">{mentor.specialty}</p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {mentor.rating}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <Users className="h-3.5 w-3.5" />
                  {mentor.students}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Animated Image CTA */}
      <section className="relative overflow-hidden bg-slate-950 py-16 text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1800&q=80"
            alt=""
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-indigo-950/85 to-slate-950/90" />
          <div className="animate-hero-aurora-one absolute left-1/4 top-0 h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <Award className="h-3.5 w-3.5" />
            Ready to Level Up?
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
            Start Your Learning Journey With SkillForge Today
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300">
            Explore beginner-friendly tracks or dive deep into full-stack engineering and cloud
            deployments.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
            >
              <BookOpen className="h-4 w-4" />
              Browse Catalogue
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
            >
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
