import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {COMPANY_INFO} from '../data/businessData';
import {PageRoute} from '../types/business';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const NAV_ITEMS: {label: string; page: PageRoute; sectionId?: string}[] = [
  {label: 'صفحه اصلی', page: 'home'},
  {label: 'درباره ما', page: 'about'},
  {label: 'خدمات', page: 'services'},
  {label: 'نظرات مشتریان', page: 'home', sectionId: 'testimonials'},
  {label: 'تماس با ما', page: 'contact'},
];

export function Header({currentPage, onNavigate}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="shrink-0 whitespace-nowrap text-xl font-extrabold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          {COMPANY_INFO.brandName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="منوی اصلی"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              !item.sectionId && currentPage === item.page;
            return (
              <a
                key={item.label}
                href={`#${item.sectionId || item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.page, item.sectionId);
                }}
                className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 ${
                  isActive
                    ? 'border-blue-800 text-slate-900'
                    : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick('contact', 'consultation-form')}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-blue-800 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:inline-flex"
          >
            درخواست مشاوره
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-700 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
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
                      ? 'bg-slate-100 text-blue-900'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('contact', 'consultation-form')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-blue-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-900"
            >
              درخواست مشاوره و سفارش آنلاین
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
