import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import {
  MandatoryOnboardingModal,
  ONBOARDING_STORAGE_KEY,
} from '@/components/MandatoryOnboardingModal';
import { useRoute, navigate, PATHS } from '@/lib/router';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ShakhwalaPage } from '@/pages/ShakhwalaPage';
import { FreshDailyPage } from '@/pages/FreshDailyPage';
import { BitesPage } from '@/pages/BitesPage';
import { SurveyPage } from '@/pages/SurveyPage';
import { LaunchPage } from '@/pages/LaunchPage';
import { BulkOrderPage } from '@/pages/BulkOrderPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { OrderPage } from '@/pages/OrderPage';
import { ContactPage } from '@/pages/ContactPage';
import { AdminPage } from '@/pages/AdminPage';
import { AdminLoginPage } from '@/pages/AdminLoginPage';
import { LoginPage } from '@/pages/LoginPage';
import { AccountPage } from '@/pages/AccountPage';
import { CartVendorRegistrationPage } from '@/pages/CartVendorRegistrationPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { TermsPage } from '@/pages/TermsPage';
import { QrOnboardingPage } from '@/pages/QrOnboardingPage';
import { StandeePreviewPage } from '@/pages/StandeePreviewPage';
import { SuperAppHubPage } from '@/pages/SuperAppHubPage';
import { AuthProvider } from '@/lib/auth';
import { LanguageProvider } from '@/lib/i18n';

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </LanguageProvider>
  );
}

function AppRoutes() {
  const route = useRoute();
  const [onboardingDone, setOnboardingDone] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(ONBOARDING_STORAGE_KEY));
    } catch {
      return false;
    }
  });
  const [onboardingDismissed, setOnboardingDismissed] = useState(false);

  if (route.name === 'admin') {
    return <AdminPage />;
  }

  if (route.name === 'admin-login') {
    return <AdminLoginPage />;
  }

  const exemptFromOnboarding =
    route.name === 'launch' || route.name === 'privacy' || route.name === 'terms';

  return (
    <div className="flex min-h-screen flex-col">
      {!onboardingDone && !onboardingDismissed && !exemptFromOnboarding && (
        <MandatoryOnboardingModal
          onComplete={() => {
            setOnboardingDone(true);
            setOnboardingDismissed(false);
          }}
          onDismiss={() => setOnboardingDismissed(true)}
        />
      )}
      {!onboardingDone && onboardingDismissed && !exemptFromOnboarding && (
        <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 max-w-[260px] sm:max-w-md z-50 flex items-center justify-between gap-2 rounded-full border border-amber-300 bg-amber-50/95 px-3 py-1.5 text-[10px] sm:text-xs font-semibold text-amber-950 shadow-md backdrop-blur-sm">
          <span className="truncate sm:hidden">PIN, address &amp; OTP needed</span>
          <span className="hidden sm:inline truncate">PIN, address &amp; OTP required before order.</span>
          <button
            type="button"
            onClick={() => setOnboardingDismissed(false)}
            className="shrink-0 rounded-full bg-emerald-700 px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-extrabold text-white hover:bg-emerald-800"
          >
            Complete
          </button>
        </div>
      )}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      {route.name !== 'launch' && <Navbar />}
      <main id="main" className="flex-1">
        {route.name === 'home' && <HomePage />}
        {route.name === 'about' && <AboutPage />}
        {route.name === 'shakhwala' && <ShakhwalaPage />}
        {route.name === 'fresh-daily' && <FreshDailyPage />}
        {route.name === 'bites' && <BitesPage />}
        {route.name === 'survey' && <SurveyPage />}
        {route.name === 'launch' && <LaunchPage />}
        {route.name === 'bulk' && <BulkOrderPage />}
        {route.name === 'product' && <ProductDetailPage />}
        {route.name === 'order' && <OrderPage />}
        {route.name === 'contact' && <ContactPage />}
        {route.name === 'login' && <LoginPage />}
        {route.name === 'account' && <AccountPage />}
        {route.name === 'vendor-register' && <CartVendorRegistrationPage />}
        {route.name === 'privacy' && <PrivacyPage />}
        {route.name === 'terms' && <TermsPage />}
        {route.name === 'scan' && <QrOnboardingPage />}
        {route.name === 'standee-preview' && <StandeePreviewPage />}
        {route.name === 'super-app' && <SuperAppHubPage />}
      </main>
      {route.name !== 'launch' && (
        <button
          type="button"
          onClick={() => navigate(PATHS.launch)}
          className="fixed bottom-4 left-4 z-40 inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/70 bg-gradient-to-r from-[#EAF5E9] to-[#D7EED6] text-[11px] font-bold text-[#064E35] shadow-md backdrop-blur-md hover:scale-105 hover:border-emerald-500 transition-all sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-1.5"
          title="New to JVLSD? View Launch 2027 & Sign In"
          aria-label="New to JVLSD? Launch 2027"
        >
          <span className="text-sm leading-none">✨</span>
          <span className="hidden sm:inline">New to JVLSD? · Launch 2027</span>
        </button>
      )}
      {route.name !== 'launch' && <Footer />}
    </div>
  );
}

export default App;
