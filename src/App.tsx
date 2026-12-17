import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useRoute, navigate, PATHS } from '@/lib/router';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ShakhwalaPage } from '@/pages/ShakhwalaPage';
import { FreshDailyPage } from '@/pages/FreshDailyPage';
import { BitesPage } from '@/pages/BitesPage';
import { SurveyPage } from '@/pages/SurveyPage';
import { LaunchPage } from '@/pages/LaunchPage';
import { BulkOrderPage } from '@/pages/BulkOrderPage';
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

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

function AppRoutes() {
  const route = useRoute();

  if (route.name === 'admin') {
    return <AdminPage />;
  }

  if (route.name === 'admin-login') {
    return <AdminLoginPage />;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        {route.name === 'home' && <HomePage />}
        {route.name === 'about' && <AboutPage />}
        {route.name === 'shakhwala' && <ShakhwalaPage />}
        {route.name === 'fresh-daily' && <FreshDailyPage />}
        {route.name === 'bites' && <BitesPage />}
        {route.name === 'survey' && <SurveyPage />}
        {route.name === 'launch' && <LaunchPage />}
        {route.name === 'bulk' && <BulkOrderPage />}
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
          className="fixed bottom-4 left-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-emerald-300/60 bg-[#064E35] text-xs font-extrabold text-white shadow-lg hover:bg-emerald-900 transition-all sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-2"
          title="New to JVLSD? View Launch 2027 & Sign In"
          aria-label="New to JVLSD? Launch 2027"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400 animate-pulse sm:h-2 sm:w-2" />
          <span className="hidden sm:inline">New to JVLSD? · Launch 2027</span>
        </button>
      )}
      <Footer />
    </div>
  );
}

export default App;
