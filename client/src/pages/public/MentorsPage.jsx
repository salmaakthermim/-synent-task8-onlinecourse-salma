import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Code2,
  MessageSquare,
  Sparkles,
  Star,
  Users
} from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const MENTORS_LIST = [
  {
    name: 'Salma Akther Mim',
    role: 'Lead Full-Stack Instructor',
    specialty: 'Full-Stack',
    bio: 'Guides learners through React, Express REST APIs, MongoDB Atlas modeling, and Razorpay Test Mode security.',
    skills: ['React', 'Node.js', 'MongoDB', 'Firebase'],
    courses: 2,
    students: '1,302+',
    rating: '4.9',
    searchQuery: 'Full-Stack',
    avatarBg: 'from-indigo-600 to-emerald-500'
  },
  {
    name: 'Tariqul Hasan',
    role: 'Principal Backend Architect',
    specialty: 'Backend & Cloud',
    bio: 'Specializes in production Express middleware, JWT authorization, Zod validation, and high-speed aggregation pipelines.',
    skills: ['Express', 'JWT Security', 'MongoDB', 'Nodemailer'],
    courses: 1,
    students: '285+',
    rating: '4.8',
    searchQuery: 'Microservices',
    avatarBg: 'from-sky-600 to-indigo-600'
  },
  {
    name: 'Nadia Rahman',
    role: 'Staff Product Designer',
    specialty: 'UI/UX Design',
    bio: 'Teaches typographic hierarchy, accessible component libraries, and Figma-to-Tailwind production workflows.',
    skills: ['Figma', 'Design Systems', 'Tailwind CSS', 'Accessibility'],
    courses: 1,
    students: '530+',
    rating: '4.9',
    searchQuery: 'UI/UX',
    avatarBg: 'from-amber-500 to-rose-500'
  },
  {
    name: 'Arif Chowdhury',
    role: 'Cloud Infrastructure Engineer',
    specialty: 'Backend & Cloud',
    bio: 'Helps engineers containerize full-stack apps with Docker and ship automated CI/CD pipelines cleanly.',
    skills: ['Docker', 'CI/CD', 'Vercel', 'Render'],
    courses: 1,
    students: '198+',
    rating: '4.7',
    searchQuery: 'Docker',
    avatarBg: 'from-emerald-500 to-teal-600'
  },
  {
    name: 'Farhana Kabir',
    role: 'Lead Data Scientist',
    specialty: 'Data & AI',
    bio: 'Focuses on applied Python data wrangling, cohort analytics, and executive dashboard storytelling.',
    skills: ['Python', 'Data Analytics', 'Visualization', 'Statistics'],
    courses: 1,
    students: '344+',
    rating: '4.8',
    searchQuery: 'Python',
    avatarBg: 'from-violet-600 to-indigo-600'
  }
];

const SPECIALTIES = ['All', 'Full-Stack', 'Backend & Cloud', 'UI/UX Design', 'Data & AI'];

export function MentorsPage() {
  useDocumentTitle('Mentors');
  const [filter, setFilter] = useState('All');

  const visibleMentors =
    filter === 'All'
      ? MENTORS_LIST
      : MENTORS_LIST.filter((m) => m.specialty === filter);

  return (
    <div className="bg-slate-50">
      {/* Animated Hero Banner */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1800&q=80"
            alt=""
            className="animate-hero-ken-burns h-full w-full object-cover object-center opacity-100 brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-indigo-950/75 to-slate-950/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/35" />
          <div className="animate-hero-aurora-one absolute -left-20 -top-20 h-96 w-96 rounded-full bg-indigo-600/35 blur-3xl mix-blend-screen" />
          <div className="animate-hero-aurora-two absolute -bottom-24 right-10 h-96 w-96 rounded-full bg-emerald-500/25 blur-3xl mix-blend-screen" />
        </div>

        <div className="relative mx-auto grid min-h-[400px] max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="animate-fade-up min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1.5 text-xs font-semibold text-indigo-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              Learn From Industry Practitioners
            </span>
            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.1]">
              Meet the{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                Mentors &amp; Engineers
              </span>{' '}
              Behind SkillForge
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-lg">
              Every SkillForge track is crafted by practitioners who ship full-stack software,
              cloud infrastructure, and design systems daily.
            </p>
          </div>

          <div className="animate-fade-up-delay min-w-0 lg:col-span-5 lg:self-end">
            <div className="animate-hero-float rounded-2xl border border-white/20 bg-slate-950/70 p-5 shadow-2xl backdrop-blur-md">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="font-display text-xl font-extrabold text-white">5</p>
                  <p className="text-[11px] text-slate-300">Lead Mentors</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="font-display text-xl font-extrabold text-emerald-400">4.8+</p>
                  <p className="text-[11px] text-slate-300">Avg Rating</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="font-display text-xl font-extrabold text-indigo-300">2.6k+</p>
                  <p className="text-[11px] text-slate-300">Learners</p>
                </div>
              </div>
              <Link
                to="/contact"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition"
              >
                <MessageSquare className="h-4 w-4" />
                Connect With Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Specialty Filter & Cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {SPECIALTIES.map((spec) => (
              <button
                key={spec}
                type="button"
                onClick={() => setFilter(spec)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  filter === spec
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
          <span className="text-xs font-medium text-slate-500">
            Showing {visibleMentors.length} mentor{visibleMentors.length === 1 ? '' : 's'}
          </span>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleMentors.map((mentor) => (
            <div
              key={mentor.name}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${mentor.avatarBg} font-display text-xl font-extrabold text-white shadow-sm`}
                  >
                    {mentor.name[0]}
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900">{mentor.name}</h2>
                    <p className="text-xs font-semibold text-indigo-600">{mentor.role}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {mentor.rating}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">{mentor.bio}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {mentor.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-5">
                <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <div className="flex items-center gap-3 text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-indigo-500" />
                      {mentor.students}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5 text-emerald-500" />
                      {mentor.courses} track{mentor.courses > 1 ? 's' : ''}
                    </span>
                  </div>
                  <Link
                    to={`/courses?search=${encodeURIComponent(mentor.searchQuery)}`}
                    className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    View Courses
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mentorship Highlights */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            {
              icon: Code2,
              title: 'Production Patterns',
              desc: 'Learn clean code conventions, validation, and secure backend design instead of shortcuts.'
            },
            {
              icon: Award,
              title: 'Structured Progression',
              desc: 'Every module builds logically onto the next so you never hit unexplained gaps.'
            },
            {
              icon: Users,
              title: 'Direct Support Channel',
              desc: 'Stuck on an exercise or payment flow? Reach out anytime via our Contact page.'
            }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
