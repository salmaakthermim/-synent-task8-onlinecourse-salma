import { useState } from 'react';
import { CreditCard, Lock, ShieldCheck, Smartphone, X } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import { Spinner } from '../common/Spinner';

/**
 * Interactive Razorpay Test Mode Sandbox Checkout Modal used when live rzp_test_* keys
 * are not configured yet. It requests a server-signed sandbox payload and submits
 * to POST /api/payments/verify for real backend HMAC verification.
 */
export function RazorpayCheckoutModal({
  isOpen,
  orderInfo,
  onClose,
  onAuthorizeSandbox,
  onVerifySuccess
}) {
  const [method, setMethod] = useState('card');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen || !orderInfo) return null;

  const amountInr = Math.round((orderInfo.order?.amount || 0) / 100);

  const handleCompleteTestPayment = async (simulateFailure = false) => {
    setErrorMessage('');
    setSubmitting(true);
    try {
      const signedPayload = await onAuthorizeSandbox(orderInfo.order.id, simulateFailure);
      await onVerifySuccess(signedPayload);
    } catch (err) {
      setErrorMessage(err.message || 'Payment verification failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between gap-3 bg-indigo-700 px-5 py-4 text-white sm:px-6">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1 rounded bg-indigo-500/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
              Razorpay Test Mode
            </span>
            <h3 className="mt-1 font-display text-lg font-bold">SkillForge Checkout</h3>
            <p className="truncate text-xs text-indigo-100">
              {orderInfo.course?.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-lg p-1.5 text-indigo-100 hover:bg-indigo-600 hover:text-white transition"
            aria-label="Close checkout"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4 border border-slate-200">
            <div>
              <p className="text-xs font-medium text-slate-500">Order Amount (DB Verified)</p>
              <p className="font-mono text-xs text-slate-400 mt-0.5">{orderInfo.order?.id}</p>
            </div>
            <p className="font-display text-2xl font-extrabold text-slate-900">
              {formatCurrency(amountInr, orderInfo.order?.currency)}
            </p>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Select Test Payment Method
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setMethod('card')}
                className={`flex items-center gap-2 rounded-xl border p-3 text-left text-sm font-medium transition ${
                  method === 'card'
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <CreditCard className="h-4 w-4" />
                Test Card
              </button>
              <button
                type="button"
                onClick={() => setMethod('upi')}
                className={`flex items-center gap-2 rounded-xl border p-3 text-left text-sm font-medium transition ${
                  method === 'upi'
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Smartphone className="h-4 w-4" />
                Test UPI
              </button>
            </div>

            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
              {method === 'card' ? (
                <div className="space-y-1">
                  <p className="font-semibold text-slate-800">Razorpay Test Visa Card</p>
                  <p className="font-mono">4111 1111 1111 1111 • Exp 12/29 • CVV 123</p>
                </div>
              ) : (
                <div className="space-y-1">
                  <p className="font-semibold text-slate-800">Razorpay Test UPI ID</p>
                  <p className="font-mono">success@razorpay</p>
                </div>
              )}
            </div>
          </div>

          {errorMessage && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              {errorMessage}
            </div>
          )}

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              disabled={submitting}
              onClick={() => handleCompleteTestPayment(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60 transition"
            >
              {submitting ? (
                <>
                  <Spinner size="sm" className="text-white" />
                  Verifying HMAC Signature...
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  Pay {formatCurrency(amountInr)} (Simulate Success)
                </>
              )}
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => handleCompleteTestPayment(true)}
              className="w-full rounded-xl border border-rose-200 bg-white py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-60 transition"
            >
              Simulate Failed Payment
            </button>
          </div>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            Enrollment activates only after backend HMAC-SHA256 verification
          </p>
        </div>
      </div>
    </div>
  );
}
