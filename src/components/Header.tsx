import {Menu, ShoppingBag, X} from 'lucide-react';
import {useState} from 'react';
import {COMPANY_INFO} from '../data/businessData';
import {PageRoute} from '../types/business';

interface HeaderProps {
  currentPage: PageRoute;
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const NAV_ITEMS: {label: string; page: PageRoute; sectionId?: string}[] = [
  {label: 'صفحه اصلی', page: 'home'},
  {label: 'درباره ما', page: 'about'},
  {label: 'محصولات و خدمات', page: 'services'},
  {label: 'پیگیری سفارش', page: 'track'},
  {label: 'تماس با ما', page: 'contact'},
];

export function Header({
  currentPage,
  cartCount,
  onOpenCart,
  onNavigate,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8DCD8] bg-[#FBF8F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-veloria shrink-0 whitespace-nowrap text-2xl font-bold tracking-[0.18em] text-[#1F1918] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#854844]"
        >
          {COMPANY_INFO.brandName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="منوی اصلی"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = !item.sectionId && currentPage === item.page;
            return (
              <a
                key={item.label}
                href={`#${item.sectionId || item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.page, item.sectionId);
                }}
                className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#854844] ${
                  isActive
                    ? 'border-[#854844] text-[#1F1918]'
                    : 'border-transparent text-[#6B5E5B] hover:border-[#D5C3BF] hover:text-[#1F1918]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (Shopping Bag) + mobile menu button */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#854844] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6E3936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#854844]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>سبد خرید</span>
            {cartCount > 0 && (
              <span className="tabular-nums text-xs font-bold text-[#F5E4E1]">
                ({cartCount})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8DCD8] bg-white text-[#1F1918] transition-colors hover:bg-[#F5ECEA] focus-visible:outline-2 focus-visible:outline-[#854844] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E8DCD8] bg-white px-4 py-4 md:hidden">
          <nav aria-label="منوی موبایل" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = !item.sectionId && currentPage === item.page;
              return (
                <a
                  key={item.label}
                  href={`#${item.sectionId || item.page}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.page, item.sectionId);
                  }}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F5ECEA] text-[#854844]'
                      : 'text-[#1F1918] hover:bg-[#FBF8F6]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#admin"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('admin');
              }}
              className={`mt-2 flex min-h-[44px] items-center rounded-lg border border-[#E8DCD8] px-3 text-xs font-semibold ${
                currentPage === 'admin'
                  ? 'bg-[#F5ECEA] text-[#854844]'
                  : 'text-[#5E524F] hover:bg-[#FBF8F6]'
              }`}
            >
              پنل مدیریت فروشگاه (درج جنس و سفارش‌ها)
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
