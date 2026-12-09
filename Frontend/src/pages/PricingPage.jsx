import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import PlanCard from '../features/pricing/PlanCard';
import { PLANS } from '../features/pricing/plans';
import { useAuth } from '../AuthContext';
import UserMenu from '../components/auth/UserMenu';
import { api } from '../api';
import '../features/pricing/pricing.css';

const FAQS = [
  { q: 'What do I get with a membership?', a: 'Access to the premium courses included in your plan, downloadable course material and instant access once payment is confirmed.' },
  { q: 'Can I switch plans later?', a: 'Plan changes are not available online yet. Contact support and we will help you upgrade or change your plan.' },
  { q: 'How do I cancel?', a: 'Your subscription is monthly and you can cancel at any time. You keep access until the end of the billing period you have already paid for.' },
  { q: 'Is my payment secure?', a: 'Yes. Payments are handled by Stripe on its secure hosted checkout page. Educhat never stores your card details.' },
];

export default function PricingPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [busyPlan, setBusyPlan] = useState(null);
  const [error, setError] = useState('');

  const subscribed = !!user?.isPremium;

  const startCheckout = async (planId) => {
    setError('');
    setBusyPlan(planId);
    try {
      const { url } = await api('/api/payment/create-checkout-session', { method: 'POST', body: { plan: planId } });
      window.location.href = url; // -> Stripe hosted payment page
    } catch (e) {
      if (e.status === 401) return navigate('/signin', { replace: true, state: { from: location } });
      setError(e.message);
      setBusyPlan(null);
    }
  };

  return (
    <div className="pricing-page">
      <div className="container pricing-wrap text-center">
        <div className="pricing-bar">
          <Link to="/" className="pricing-back">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            Back to Educhat
          </Link>
          <UserMenu />
        </div>

        <h1>Become a <em>member</em></h1>
        <p className="lead-text">Unlock every premium course. Pick a plan and start learning today.</p>

        {subscribed && (
          <div className="alert alert-success mt-4 mx-auto" style={{ maxWidth: 520 }} role="status">
            You’re subscribed to the <strong>{user.plan.toUpperCase()}</strong> plan. Plan changes aren’t available online yet — contact support if you need one.
          </div>
        )}
        {error && <div className="alert alert-danger mt-4 mx-auto" style={{ maxWidth: 520 }} role="alert">{error}</div>}

        <section className="row plans g-4 mx-auto" aria-label="Subscription plans">
          {PLANS.map((p) => (
            <div key={p.id} className="col-12 col-md-4">
              <PlanCard
                plan={p}
                onSubscribe={startCheckout}
                busy={busyPlan === p.id}
                current={subscribed && user.plan === p.id}
                locked={subscribed || (busyPlan !== null && busyPlan !== p.id)}
              />
            </div>
          ))}
        </section>

        <ul className="trust-row" aria-label="Membership highlights">
          <li>Secure checkout by Stripe</li>
          <li>Monthly billing</li>
          <li>Cancel anytime</li>
        </ul>

        {!subscribed && (
          <button type="button" className="btn btn-pill primary cta" disabled={busyPlan !== null} onClick={() => startCheckout('premium')}>
            Subscribe and become a member now
          </button>
        )}
        <section className="faq text-start" aria-labelledby="faq-title">
          <h2 id="faq-title" className="faq-title">Frequently asked questions</h2>
          {FAQS.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
      </div>
    </div>
  );
}
