import {Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {COMPANY_INFO} from '../data/businessData';
import {PageRoute} from '../types/business';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'سلام، از طریق وب‌سایت گروه رسا برای دریافت مشاوره پیام می‌دهم.'
  )}`;

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-700">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <div className="text-xl font-extrabold text-slate-900">
              {COMPANY_INFO.brandName}
            </div>
            <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
              طراحی و مهندسی وب‌سایت‌های تجاری، هویت بصری برند، سئو تخصصی و
              مشاوره تحول دیجیتال برای کسب‌وکارهایی که به دنبال رشد واقعی و جذب
              مشتریان پایدار هستند.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-100"
              >
                <Phone className="h-3.5 w-3.5 text-blue-800" aria-hidden="true" />
                <span>تماس مستقیم</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                <span>گفت‌وگو در واتساپ</span>
              </a>
            </div>
          </div>

          {/* Navigation links */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-bold text-slate-900">دسترسی سریع</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="text-slate-600 transition-colors hover:text-blue-800"
                >
                  صفحه اصلی
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="text-slate-600 transition-colors hover:text-blue-800"
                >
                  درباره ما و سوابق
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="text-slate-600 transition-colors hover:text-blue-800"
                >
                  خدمات و تعرفه‌ها
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'testimonials');
                  }}
                  className="text-slate-600 transition-colors hover:text-blue-800"
                >
                  نظرات مشتریان
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="text-slate-600 transition-colors hover:text-blue-800"
                >
                  تماس با ما و نقشه
                </a>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-bold text-slate-900">اطلاعات تماس</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  dir="ltr"
                  className="tabular-nums hover:text-blue-800"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-blue-800"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                <span className="leading-6">{COMPANY_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© ۱۴۰۵ {COMPANY_INFO.brandName}. تمامی حقوق مادی و معنوی محفوظ است.</p>
          <p>{COMPANY_INFO.workingHours}</p>
        </div>
      </div>
    </footer>
  );
}
