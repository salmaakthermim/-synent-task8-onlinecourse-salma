import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  CheckCircle2,
  Clock,
  Headphones,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Sparkles
} from 'lucide-react';
import { Spinner } from '../../components/common/Spinner';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { api } from '../../services/api';

const QUICK_TOPICS = [
  'Course Enrollment Help',
  'Razorpay Test Payment Query',
  'Admin & Instructor Access',
  'General Feedback'
];

export function ContactPage() {
  useDocumentTitle('Contact Us');

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { data } = await api.post('/contact', form);
      toast.success(data.message || 'Message sent successfully!');
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50">
      {/* Animated Hero Banner with Background Image */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=80"
            alt=""
            className="animate-hero-ken-burns h-full w-full object-cover object-center opacity-100 brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-indigo-950/75 to-slate-950/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/35" />
          <div className="animate-hero-aurora-one absolute -left-20 -top-20 h-96 w-96 rounded-full bg-indigo-600/35 blur-3xl mix-blend-screen" />
          <div className="animate-hero-aurora-two absolute -bottom-24 right-10 h-96 w-96 rounded-full bg-emerald-500/25 blur-3xl mix-blend-screen" />
        </div>

        <div className="relative mx-auto flex min-h-[320px] max-w-7xl flex-col justify-center px-4 py-12 sm:min-h-[380px] sm:px-6 sm:py-16 lg:px-8">
          <div className="animate-fade-up min-w-0 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1.5 text-xs font-semibold text-indigo-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              Get in Touch • Learner Support
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.1]">
              We&apos;d Love to{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                Hear From You
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Have questions about course syllabi, Razorpay test checkout, or team onboarding? Send
              us a message and our support team will reply quickly.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-emerald-300 backdrop-blur-md">
              <Headphones className="h-4 w-4" />
              Average response time: under 24 hours
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Contact Info Cards & Photo Highlight */}
          <div className="animate-fade-up lg:col-span-5 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {[
                {
                  icon: Mail,
                  title: 'Email Support',
                  detail: 'salmaakthermim112@gmail.com',
                  sub: 'Direct learner & mentor support',
                  accent: 'bg-indigo-50 text-indigo-600'
                },
                {
                  icon: MapPin,
                  title: 'Learning Hub',
                  detail: 'Dhaka, Bangladesh',
                  sub: 'Synent Technologies Internship Division',
                  accent: 'bg-emerald-50 text-emerald-600'
                },
                {
                  icon: Clock,
                  title: 'Support Hours',
                  detail: 'Sat – Thu, 9:00 AM – 8:00 PM',
                  sub: 'Fast replies for active learners',
                  accent: 'bg-amber-50 text-amber-600'
                }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.accent} transition-transform group-hover:scale-105`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {item.title}
                      </p>
                      <p className="mt-0.5 break-all font-display text-sm font-bold text-slate-900 sm:break-words">
                        {item.detail}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">{item.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Background Image Support Card */}
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white shadow-md">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-indigo-950/80 to-slate-950/85" />
              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                  <MessageSquare className="h-3.5 w-3.5" />
                  Live SMTP Integration
                </span>
                <h3 className="mt-3 font-display text-lg font-bold">
                  Instant Email Dispatch
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Messages submitted through this form are validated on the Express backend and sent
                  directly via Nodemailer SMTP.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="animate-fade-up-delay lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {sent ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-extrabold text-slate-900">
                    Message Received!
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                    Thank you for reaching out to SkillForge. Your inquiry has been delivered to our
                    support inbox and we&apos;ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-extrabold text-slate-900">
                    Send Us a Message
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Pick a quick topic or write your own subject and message below.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {QUICK_TOPICS.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, subject: topic }))}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                          form.subject === topic
                            ? 'bg-indigo-600 text-white'
                            : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300'
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          minLength={2}
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Salma Akther Mim"
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700">Subject *</label>
                      <input
                        type="text"
                        required
                        minLength={3}
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="How can we help?"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700">Message *</label>
                      <textarea
                        rows={5}
                        required
                        minLength={10}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Share details about your question, course, or feedback..."
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60 transition"
                    >
                      {submitting ? (
                        <>
                          <Spinner size="sm" className="text-white" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
