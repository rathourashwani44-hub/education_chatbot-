import { CURRENCY_SYMBOL, ICONS } from './plans';

export default function PlanCard({ plan, onSubscribe, busy, current, locked }) {
  return (
    <article className={`plan h-100${plan.featured ? ' featured' : ''}${current ? ' is-current' : ''}`}>
      {plan.featured && !current && <span className="plan-flag">Most popular</span>}
      {current && <span className="plan-flag">Your plan</span>}

      <div className="badge-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d={ICONS[plan.icon]} /></svg>
      </div>
      <h2>{plan.name}</h2>
      <p className="for">{plan.blurb}</p>

      <div className="price">
        <span className="cur">{CURRENCY_SYMBOL}</span>
        <span className="val">{plan.price}</span>
        <span className="per">/month</span>
      </div>

      <ul className="feats">
        {plan.features.map((f) => <li key={f}>{f}</li>)}
      </ul>

      <button
        type="button"
        className={`btn btn-pill w-100${plan.featured ? ' primary' : ''}`}
        disabled={busy || locked}
        onClick={() => onSubscribe(plan.id)}
      >
        {current ? 'Current plan' : busy ? 'Please wait…' : 'Subscribe now'}
      </button>
    </article>
  );
}
