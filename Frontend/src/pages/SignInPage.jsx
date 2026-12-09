import { useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { API_URL } from '../config';
import { destinationAfterAuth } from '../components/auth/guards';
import '../features/auth/auth.css';

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const OAUTH_ERRORS = {
  oauth_failed: 'Sign-in with that provider failed. Try again.',
  no_email: 'That account has no verified email. Add one to the provider or sign up with email.',
  google_not_configured: 'Google sign-in is not set up yet.',
  github_not_configured: 'GitHub sign-in is not set up yet.',
  facebook_not_configured: 'Facebook sign-in is not set up yet.',
};

const SOCIALS = [
  { id: 'facebook', icon: 'bi-facebook', label: 'Facebook' },
  { id: 'google', icon: 'bi-google', label: 'Google' },
  { id: 'github', icon: 'bi-github', label: 'GitHub' },
];

function Socials({ verb }) {
  const location = useLocation();
  // OAuth leaves the SPA and returns to /auth/callback, so remember where the visitor was headed.
  const remember = () => {
    try { sessionStorage.setItem('postAuthRedirect', destinationAfterAuth(location)); } catch { /* private mode */ }
  };
  return (
    <div className="socials">
      {SOCIALS.map((s) => (
        <a key={s.id} href={`${API_URL}/api/auth/${s.id}`} onClick={remember} aria-label={`${verb} with ${s.label}`}>
          <i className={`bi ${s.icon}`} />
        </a>
      ))}
    </div>
  );
}

function AuthForm({ mode }) {
  const { login, register } = useAuth();
  const isSignUp = mode === 'signup';
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState({ field: null, text: '' });
  const [busy, setBusy] = useState(false);

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const fail = (field, text) => {
    setError({ field, text });
    document.getElementById(`${mode}-${field}`)?.focus();
  };

  async function onSubmit(e) {
    e.preventDefault();
    setError({ field: null, text: '' });

    if (isSignUp && !values.name.trim()) return fail('name', 'Enter your name.');
    if (!emailOk(values.email)) return fail('email', 'Enter a valid email address.');
    if (values.password.length < 8) return fail('password', 'Password must be at least 8 characters.');

    setBusy(true);
    try {
      if (isSignUp) await register(values.name.trim(), values.email, values.password);
      else await login(values.email, values.password);
      // The PublicOnly route redirects to the page they were heading to once `user` is set
    } catch (err) {
      setError({ field: err.field || null, text: err.message });
    } finally {
      setBusy(false);
    }
  }

  const input = (name, type, placeholder, autoComplete) => (
    <div className="field w-100">
      <input
        id={`${mode}-${name}`}
        className="form-control auth-input"
        type={type}
        name={name}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-label={name[0].toUpperCase() + name.slice(1)}
        aria-invalid={error.field === name || undefined}
        value={values[name]}
        onChange={onChange}
      />
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="d-flex flex-column align-items-center gap-3 w-100">
      {isSignUp && input('name', 'text', 'Name', 'name')}
      {input('email', 'email', 'Email', 'email')}
      {input('password', 'password', isSignUp ? 'Password (8+ characters)' : 'Password', isSignUp ? 'new-password' : 'current-password')}
      <p className="message" role="alert">{error.text}</p>
      <button className="btn auth-btn" type="submit" disabled={busy}>
        {busy ? 'Please wait…' : isSignUp ? 'Sign up' : 'Sign in'}
      </button>
    </form>
  );
}

export default function SignInPage() {
  const [active, setActive] = useState(false); // false = sign in, true = sign up
  const [params] = useSearchParams();
  const oauthError = OAUTH_ERRORS[params.get('error')];

  return (
    <div className="auth-page">
      <main className={`auth-container ${active ? 'active' : ''}`}>
        {/* Sign in */}
        <section className="form-box sign-in">
          <h1>Sign in</h1>
          <Socials verb="Sign in" />
          {oauthError && !active && <div className="alert alert-danger py-2 small mb-0" role="alert">{oauthError}</div>}
          <AuthForm mode="signin" />
          <a className="link" href="#" onClick={(e) => e.preventDefault()}>Forgot your password?</a>
        </section>

        {/* Sign up */}
        <section className="form-box sign-up">
          <h1>Sign up</h1>
          <Socials verb="Sign up" />
          {oauthError && active && <div className="alert alert-danger py-2 small mb-0" role="alert">{oauthError}</div>}
          <AuthForm mode="signup" />
        </section>

        {/* Sliding overlay */}
        <aside className="overlay">
          <div className="panel main">
            <h2>Welcome To<br />Educhat!</h2>
            <p>New Here?</p>
            <button className="btn auth-btn amber" type="button" onClick={() => setActive(true)}>Sign up</button>
          </div>
          <div className="panel alt">
            <h2>Welcome<br />Back!</h2>
            <p>Already have an account?</p>
            <button className="btn auth-btn amber" type="button" onClick={() => setActive(false)}>Sign in</button>
          </div>
        </aside>
      </main>
    </div>
  );
}
