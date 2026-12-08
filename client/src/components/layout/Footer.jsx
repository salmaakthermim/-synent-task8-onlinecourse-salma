import { Link } from 'react-router-dom';
import { GraduationCap, Mail, ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-bold text-white">SkillForge</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              A full-stack online learning platform featuring structured modules, protected video
              lessons, real-time progress tracking, and server-verified Razorpay checkout.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                JWT &amp; HMAC Secured
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1">
                <Mail className="h-3.5 w-3.5 text-indigo-400" />
                Transactional Notifications
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/courses" className="hover:text-white transition">
                  Course Catalogue
                </Link>
              </li>
              <li>
                <Link to="/paths" className="hover:text-white transition">
                  Learning Paths
                </Link>
              </li>
              <li>
                <Link to="/mentors" className="hover:text-white transition">
                  Course Mentors
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-white transition">
                  Resources &amp; FAQ
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition">
                  About SkillForge
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Account &amp; Support</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/my-courses" className="hover:text-white transition">
                  My Enrolled Courses
                </Link>
              </li>
              <li>
                <Link to="/forgot-password" className="hover:text-white transition">
                  Reset Password
                </Link>
              </li>
              <li>
                <Link to="/verify-email" className="hover:text-white transition">
                  Verify Email
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-white transition">
                  Learner Profile
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} SkillForge Platform • Built by Salma Akther Mim
            (Synent Technologies Task 8)
          </p>
          <p>React • Express • MongoDB Atlas • Firebase • Razorpay Test Mode</p>
        </div>
      </div>
    </footer>
  );
}
