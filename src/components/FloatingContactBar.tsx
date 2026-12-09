import {MessageCircle, Phone} from 'lucide-react';
import {COMPANY_INFO} from '../data/businessData';

export function FloatingContactBar() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'سلام، از سایت ولوریا (کابل) برای مشوره خرید و ثبت سفارش پیام می‌دهم.'
  )}`;

  return (
    <div
      className="fixed bottom-4 left-4 z-30 flex items-center gap-2"
      aria-label="راه‌های ارتباط سریع"
    >
      <a
        href={COMPANY_INFO.mobileHref}
        title="تماس مستقیم تلفنی"
        className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl border border-[#E8DCD8] bg-white px-3.5 text-xs font-semibold text-[#1F1918] shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#F5ECEA] focus-visible:outline-2 focus-visible:outline-[#854844]"
      >
        <Phone className="h-4 w-4 shrink-0 text-[#854844]" aria-hidden="true" />
        <span className="hidden sm:inline">تماس مستقیم</span>
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="ارسال پیام در واتساپ"
        className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-emerald-700 px-3.5 text-xs font-semibold text-white shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-emerald-700"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>واتساپ</span>
      </a>
    </div>
  );
}
