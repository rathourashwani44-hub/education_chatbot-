import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { RequireAuth, RequirePremium, PublicOnly, FullPageSpinner } from './components/auth/guards';
import { REQUIRE_LOGIN_FOR_HOME } from './config';
import useDocumentTitle from './hooks/useDocumentTitle';

import HomePage from './pages/HomePage';
import SignInPage from './pages/SignInPage';
import OAuthCallback from './pages/OAuthCallback';
import PricingPage from './pages/PricingPage';
import { PaymentSuccess, PaymentCancel } from './pages/PaymentResult';

// The chatbot pulls in emoji-mart + dompurify, so it only loads when someone opens /chat.
const ChatPage = lazy(() => import('./pages/ChatPage'));
// Learning dashboard for premium members (student performance).
const LearningDashboardPage = lazy(() => import('./pages/LearningDashboardPage'));

export default function App() {
  useDocumentTitle();
  const home = <HomePage />;

  return (
    <Suspense fallback={<FullPageSpinner />}>
      <Routes>
        {/* Visitors who are not signed in land here first */}
        <Route path="/signin" element={<PublicOnly><SignInPage /></PublicOnly>} />
        <Route path="/auth/callback" element={<OAuthCallback />} />

        {/* Main site */}
        <Route path="/" element={REQUIRE_LOGIN_FOR_HOME ? <RequireAuth>{home}</RequireAuth> : home} />

        {/* Course click -> premium plans (sign-in required) */}
        <Route path="/pricing" element={<RequireAuth><PricingPage /></RequireAuth>} />
        <Route path="/payment/success" element={<RequireAuth><PaymentSuccess /></RequireAuth>} />
        <Route path="/payment/cancel" element={<RequireAuth><PaymentCancel /></RequireAuth>} />

        {/* Premium members: "View Course" lands here */}
        <Route path="/learn" element={<RequirePremium><LearningDashboardPage /></RequirePremium>} />

        {/* Header "AI" button -> chatbot (sign-in required) */}
        <Route path="/chat" element={<RequireAuth><ChatPage /></RequireAuth>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
