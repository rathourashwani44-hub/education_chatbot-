import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../AuthContext';
import './user-menu.css';

const initialsOf = (name = '') =>
  name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('') || '?';

/** Profile photo from Google/Facebook/GitHub, or the user's initials when there is no photo (or it fails to load). */
function Avatar({ user }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [user.avatar]);

  return user.avatar && !failed ? (
    // referrerPolicy: Google's image servers refuse requests that carry our localhost referrer
    <img src={user.avatar} alt="" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
  ) : (
    <span className="um-initials" aria-hidden="true">{initialsOf(user.name)}</span>
  );
}

/**
 * Round profile button -> dropdown with name, email, plan, quick links and Sign out.
 * tone="light" forces light colours (the chat page is always light); default follows the site theme.
 */
export default function UserMenu({ tone = 'auto' }) {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => { if (!rootRef.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); rootRef.current?.querySelector('.um-trigger')?.focus(); } };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!user) return null;

  const signOut = async () => {
    setBusy(true);
    await logout(); // route guards then send the visitor to /signin
  };

  const planLabel = user.isPremium ? `${user.plan.toUpperCase()} member` : 'Free account';
  const links = [
    { to: '/', label: 'Home', icon: 'bi-house-door' },
    ...(user.isPremium ? [{ to: '/learn', label: 'My learning', icon: 'bi-mortarboard' }] : []),
    { to: '/pricing', label: user.isPremium ? 'Your plan' : 'Upgrade to premium', icon: 'bi-gem' },
    { to: '/chat', label: 'AI assistant', icon: 'bi-robot' },
  ].filter((l) => l.to !== pathname);

  return (
    <div className={`um${tone === 'light' ? ' um-light' : ''}`} ref={rootRef}>
      <button
        type="button"
        className="um-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Account menu for ${user.name}`}
        title={user.email}
        onClick={() => setOpen((o) => !o)}
      >
        <Avatar user={user} />
      </button>

      {open && (
        <div className="um-menu" role="menu" aria-label="Account">
          <div className="um-head">
            <span className="um-big"><Avatar user={user} /></span>
            <div className="um-id">
              <strong className="um-name">{user.name}</strong>
              <span className="um-email" title={user.email}>{user.email}</span>
              <span className={`um-plan${user.isPremium ? ' is-premium' : ''}`}>{planLabel}</span>
            </div>
          </div>

          {links.length > 0 && <div className="um-sep" role="separator" />}
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="um-item" role="menuitem">
              <i className={`bi ${l.icon}`} aria-hidden="true" />
              {l.label}
            </Link>
          ))}

          <div className="um-sep" role="separator" />
          <button type="button" className="um-item um-signout" role="menuitem" onClick={signOut} disabled={busy}>
            <i className="bi bi-box-arrow-right" aria-hidden="true" />
            {busy ? 'Signing out…' : 'Sign out'}
          </button>
        </div>
      )}
    </div>
  );
}
