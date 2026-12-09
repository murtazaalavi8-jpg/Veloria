import {useCallback, useEffect, useState} from 'react';
import {FloatingContactBar} from './components/FloatingContactBar';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {ServicesPage} from './pages/ServicesPage';
import {PageRoute} from './types/business';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'گروه رسا | طراحی وب‌سایت، برندینگ و مشاوره کسب‌وکار',
  about: 'درباره ما و سوابق کاری | گروه رسا',
  services: 'خدمات و تعرفه‌ها | گروه رسا',
  contact: 'تماس با ما، نقشه و ثبت سفارش | گروه رسا',
};

function resolveInitialPage(): PageRoute {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'about' || hash === 'services' || hash === 'contact') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(resolveInitialPage);
  const [preselectedServiceId, setPreselectedServiceId] = useState<
    string | undefined
  >(undefined);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'about' || hash === 'services' || hash === 'contact') {
        setCurrentPage(hash);
      } else if (hash === 'home' || hash === '') {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback(
    (page: PageRoute, sectionId?: string) => {
      setCurrentPage(page);
      window.history.replaceState(null, '', `#${sectionId || page}`);

      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({behavior: 'smooth', block: 'start'});
          } else {
            window.scrollTo({top: 0, behavior: 'smooth'});
          }
        }, 60);
      } else {
        window.scrollTo({top: 0, behavior: 'smooth'});
      }
    },
    []
  );

  const handleSelectServiceForOrder = useCallback(
    (serviceId: string) => {
      setPreselectedServiceId(serviceId);
      handleNavigate('contact', 'consultation-form');
    },
    [handleNavigate]
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-slate-900">
      {mapsQuotaExceeded && (
        <div
          dir="ltr"
          className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm"
        >
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectServiceForOrder={handleSelectServiceForOrder}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'services' && (
          <ServicesPage
            onSelectServiceForOrder={handleSelectServiceForOrder}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage preselectedServiceId={preselectedServiceId} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <FloatingContactBar />
    </div>
  );
}
