import { Navigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { FullPageSpinner } from '../components/auth/guards';


export default function OAuthCallback() {
  const { user, loading } = useAuth();
  if (loading) return <FullPageSpinner />;
  if (!user) return <Navigate to="/signin?error=oauth_failed" replace />;

  let target = '/';
  try {
    const saved = sessionStorage.getItem('postAuthRedirect');
    sessionStorage.removeItem('postAuthRedirect');
    // Only follow in-app paths (never an absolute/external URL).
    if (saved && saved.startsWith('/') && !saved.startsWith('//')) target = saved;
  } catch { /* ignore */ }
  return <Navigate to={target} replace />;
}
