import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CheckCircle2, MailCheck, ShieldAlert } from 'lucide-react';
import { Spinner } from '../../components/common/Spinner';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';

export function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const tokenFromUrl = searchParams.get('token') || '';
  const { user, refreshUser } = useAuth();

  const [manualToken, setManualToken] = useState(tokenFromUrl);
  const [status, setStatus] = useState(tokenFromUrl ? 'verifying' : 'idle');
  const [message, setMessage] = useState('');
  const [resending, setResending] = useState(false);

  const runVerify = async (tokenValue) => {
    setStatus('verifying');
    try {
      const res = await authService.verifyEmail(tokenValue);
      setStatus('success');
      setMessage(res.message);
      await refreshUser();
    } catch (err) {
      setStatus('error');
      setMessage(err.message);
    }
  };

  useEffect(() => {
    if (tokenFromUrl) {
      runVerify(tokenFromUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tokenFromUrl]);

  const handleResend = async () => {
    setResending(true);
    try {
      const res = await authService.resendVerification();
      toast.success(res.message);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="flex min-h-[78vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm text-center">
        {status === 'verifying' && (
          <div className="flex flex-col items-center gap-3 py-6">
            <Spinner size="lg" />
            <h1 className="font-display text-xl font-bold text-slate-900">
              Verifying Your Email...
            </h1>
          </div>
        )}

        {status === 'success' && (
          <div className="py-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
              Email Verified!
            </h1>
            <p className="mt-2 text-sm text-slate-600">{message}</p>
            <Link
              to={user ? '/dashboard' : '/login'}
              className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              {user ? 'Go to Dashboard' : 'Proceed to Login'}
            </Link>
          </div>
        )}

        {status === 'error' && (
          <div className="py-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-600">
              <ShieldAlert className="h-8 w-8" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
              Verification Failed
            </h1>
            <p className="mt-2 text-sm text-rose-600">{message}</p>
            {user && !user.isEmailVerified && (
              <button
                type="button"
                disabled={resending}
                onClick={handleResend}
                className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {resending ? 'Sending...' : 'Resend Verification Email'}
              </button>
            )}
          </div>
        )}

        {status === 'idle' && (
          <div className="text-left">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <MailCheck className="h-6 w-6" />
            </div>
            <h1 className="text-center font-display text-2xl font-extrabold text-slate-900">
              Verify Your Email
            </h1>
            <p className="mt-1.5 text-center text-sm text-slate-500">
              Paste your one-time verification token below or click the link from your email.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (manualToken.trim()) runVerify(manualToken.trim());
              }}
              className="mt-6 space-y-3"
            >
              <input
                type="text"
                required
                value={manualToken}
                onChange={(e) => setManualToken(e.target.value)}
                placeholder="Paste verification token..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Verify Email
              </button>
            </form>
            {user && !user.isEmailVerified && (
              <button
                type="button"
                disabled={resending}
                onClick={handleResend}
                className="mt-3 w-full rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                {resending ? 'Sending...' : 'Resend Verification Link'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
