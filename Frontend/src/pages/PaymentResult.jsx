import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { api } from '../api';
import '../features/pricing/pricing.css';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function PaymentSuccess() {
  const [params] = useSearchParams();
  const sessionId = params.get('session_id');
  const { setUser, refresh } = useAuth();
  const [state, setState] = useState(sessionId ? 'checking' : 'error'); // checking | paid | pending | error

  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;

    (async () => {
      // Ask the server to verify the Stripe session (works even if the webhook is delayed or not running).
      for (let attempt = 0; attempt < 5 && !cancelled; attempt++) {
        try {
          const res = await api(`/api/payment/confirm?session_id=${encodeURIComponent(sessionId)}`);
          if (res.status === 'paid') {
            if (!cancelled) { setUser(res.user); setState('paid'); }
            return;
          }
        } catch {
          if (!cancelled) setState('error');
          return;
        }
        await wait(2000);
      }
      if (!cancelled) { await refresh(); setState('pending'); }
    })();

    return () => { cancelled = true; };
  }, [sessionId, setUser, refresh]);

  const copy = {
    checking: { h: <>Confirming your <em>payment</em>…</>, p: 'One moment while we activate your plan.' },
    paid: { h: <>Payment <em>confirmed</em></>, p: 'Your plan is active. Thanks for becoming a member!' },
    pending: { h: <>Payment <em>received</em></>, p: 'Your plan will activate in a moment. Refresh in a few seconds if you don’t see it.' },
    error: { h: <>We couldn’t <em>verify</em> it</>, p: 'If you were charged, your plan will still activate shortly. Otherwise, head back and try again.' },
  }[state];

  return (
    <div className="pricing-page">
      <div className="container pricing-wrap text-center" style={{ paddingTop: 120 }}>
        <h1>{copy.h}</h1>
        <p className="lead-text">{copy.p}</p>
        {state === 'checking' && <div className="spinner-border mt-4" style={{ color: 'var(--gec-accent)' }} role="status" />}
        {state !== 'checking' && (
          <div className="d-flex gap-3 justify-content-center flex-wrap mt-4">
            <Link to={state === 'paid' ? '/learn' : '/'} className="btn btn-pill primary cta m-0">Start learning</Link>
            <Link to="/chat" className="btn btn-pill cta m-0">Open AI assistant</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export function PaymentCancel() {
  return (
    <div className="pricing-page">
      <div className="container pricing-wrap text-center" style={{ paddingTop: 120 }}>
        <h1>Payment <em>cancelled</em></h1>
        <p className="lead-text">No charge was made. You can try again whenever you’re ready.</p>
        <Link to="/pricing" className="btn btn-pill primary cta mt-4">Back to plans</Link>
      </div>
    </div>
  );
}
