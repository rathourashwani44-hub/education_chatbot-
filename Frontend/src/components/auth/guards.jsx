import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../AuthContext';

export function FullPageSpinner() {
  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }} role="status" aria-label="Loading">
      <div className="spinner-border" style={{ color: 'var(--gec-accent, #ee9b00)' }} />
    </div>
  );
}

/** Where to go after signing in: the page the visitor was trying to open, or home. */
export const destinationAfterAuth = (location) => {
  const from = location.state?.from;
  return from ? `${from.pathname}${from.search || ''}${from.hash || ''}` : '/';
};

/** Not signed in -> /signin (remembering where they were headed). */
export function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <FullPageSpinner />;
  if (!user) return <Navigate to="/signin" replace state={{ from: location }} />;
  return children;
}

/** Premium members only. Signed-out visitors go to sign-in; signed-in free users go to pricing. */
export function RequirePremium({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <FullPageSpinner />;
  if (!user) return <Navigate to="/signin" replace state={{ from: location }} />;
  if (!user.isPremium) return <Navigate to="/pricing" replace />;
  return children;
}

/** Sign-in page is only for signed-out visitors; signed-in ones continue to where they were going. */
export function PublicOnly({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <FullPageSpinner />;
  if (user) return <Navigate to={destinationAfterAuth(location)} replace />;
  return children;
}
