import {Lock, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {COMPANY_INFO} from '../data/businessData';
import {PageRoute} from '../types/business';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'سلام، از سایت ولوریا (کابل) برای مشوره و ثبت سفارش پیام می‌گذارم.'
  )}`;

  return (
    <footer className="border-t border-[#E8DCD8] bg-white text-[#574A47]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <div className="font-veloria text-2xl font-bold tracking-[0.18em] text-[#1F1918]">
              {COMPANY_INFO.brandName}
            </div>
            <p className="mt-3 max-w-md text-sm leading-7 text-[#6B5E5B]">
              گالری و فروشگاه تخصصی زیورآلات ظریف، کیف و اسکارف ابریشمی و
              باکس‌های تحفه اختصاصی در کابل، افغانستان با قیمت شفاف به افغانی و
              دالر.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3.5 py-2 text-xs font-semibold text-[#1F1918] transition-colors hover:bg-[#F5ECEA]"
              >
                <Phone className="h-3.5 w-3.5 text-[#854844]" aria-hidden="true" />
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
            <h2 className="text-sm font-bold text-[#1F1918]">دسترسی سریع</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="text-[#6B5E5B] transition-colors hover:text-[#854844]"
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
                  className="text-[#6B5E5B] transition-colors hover:text-[#854844]"
                >
                  درباره ما
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="text-[#6B5E5B] transition-colors hover:text-[#854844]"
                >
                  محصولات و خدمات
                </a>
              </li>
              <li>
                <a
                  href="#track"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('track');
                  }}
                  className="text-[#6B5E5B] transition-colors hover:text-[#854844]"
                >
                  پیگیری وضعیت سفارش
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'testimonials');
                  }}
                  className="text-[#6B5E5B] transition-colors hover:text-[#854844]"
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
                  className="text-[#6B5E5B] transition-colors hover:text-[#854844]"
                >
                  تماس با ما و نقشه کابل
                </a>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-bold text-[#1F1918]">نشانی و تماس گالری کابل</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#6B5E5B]">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#854844]" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.mobileHref}
                  dir="ltr"
                  className="tabular-nums hover:text-[#854844]"
                >
                  {COMPANY_INFO.mobileDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#854844]" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-[#854844]"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#854844]" aria-hidden="true" />
                <span className="leading-6">{COMPANY_INFO.address}</span>
              </li>
            </ul>

            <div className="mt-5 border-t border-[#F2E9E6] pt-4">
              <a
                href="#admin"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('admin');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#854844] hover:underline"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>پنل مدیریت فروشگاه (درج جنس و تایید سفارش)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#F2E9E6] pt-6 text-xs text-[#8A7A76] sm:flex-row sm:items-center">
          <p>© ۱۴۰۵ {COMPANY_INFO.fullBrandTitle} — کابل، افغانستان. تمامی حقوق محفوظ است.</p>
          <p>{COMPANY_INFO.workingHours}</p>
        </div>
      </div>
    </footer>
  );
}
