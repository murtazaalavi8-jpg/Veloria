import {useCallback, useEffect, useState} from 'react';
import {CartDrawer} from './components/CartDrawer';
import {FloatingContactBar} from './components/FloatingContactBar';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {ServicesPage} from './pages/ServicesPage';
import {CartItem, CurrencyCode, PageRoute, ServiceItem} from './types/business';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'VELORIA | Accessories & More — کابل، افغانستان',
  about: 'درباره ما | VELORIA کابل',
  services: 'محصولات، کلکسیون‌ها و خدمات | VELORIA',
  contact: 'تماس با ما، نقشه کابل و ثبت سفارش | VELORIA',
};

const CART_STORAGE_KEY = 'veloria_af_cart_v1';
const CURRENCY_STORAGE_KEY = 'veloria_af_currency_v1';

function resolveInitialPage(): PageRoute {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'about' || hash === 'services' || hash === 'contact') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(resolveInitialPage);
  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (saved === 'AFN' || saved === 'USD') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'AFN';
  });
  const [preselectedServiceId, setPreselectedServiceId] = useState<
    string | undefined
  >(undefined);
  const [prefilledNote, setPrefilledNote] = useState<string | undefined>(
    undefined
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // Ignore storage errors
    }
  }, [currency]);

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
      setPrefilledNote(undefined);
      handleNavigate('contact', 'consultation-form');
    },
    [handleNavigate]
  );

  const handleAddToCart = useCallback((service: ServiceItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.service.id === service.id);
      if (existing) {
        return prev.map((item) =>
          item.service.id === service.id
            ? {...item, quantity: item.quantity + 1}
            : item
        );
      }
      return [...prev, {service, quantity: 1}];
    });
    setCartOpen(true);
  }, []);

  const handleUpdateQty = useCallback((serviceId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.service.id === serviceId
            ? {...item, quantity: item.quantity + delta}
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((serviceId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.service.id !== serviceId)
    );
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleProceedToCheckout = useCallback(() => {
    if (cartItems.length > 0) {
      setPreselectedServiceId(cartItems[0].service.id);
      const summary = cartItems
        .map((c) => `${c.service.title} (${c.quantity} عدد)`)
        .join(' + ');
      setPrefilledNote(`سفارش از سبد خرید: ${summary}\nآدرس در کابل / ولایت: `);
    }
    setCartOpen(false);
    handleNavigate('contact', 'consultation-form');
  }, [cartItems, handleNavigate]);

  const totalCartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF8F6] text-[#1F1918]">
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

      <Header
        currentPage={currentPage}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            currency={currency}
            onCurrencyChange={setCurrency}
            onNavigate={handleNavigate}
            onSelectServiceForOrder={handleSelectServiceForOrder}
            onAddToCart={handleAddToCart}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'services' && (
          <ServicesPage
            currency={currency}
            onCurrencyChange={setCurrency}
            onSelectServiceForOrder={handleSelectServiceForOrder}
            onAddToCart={handleAddToCart}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            preselectedServiceId={preselectedServiceId}
            prefilledNote={prefilledNote}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <FloatingContactBar />
      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        currency={currency}
        onCurrencyChange={setCurrency}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={handleProceedToCheckout}
      />
    </div>
  );
}
