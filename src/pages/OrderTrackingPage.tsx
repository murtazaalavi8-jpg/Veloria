import {
  CheckCircle2,
  Clock,
  MessageCircle,
  PackageCheck,
  Phone,
  Search,
  Truck,
} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {COMPANY_INFO, formatDualPrice} from '../data/businessData';
import {
  formatFirestoreDate,
  getRecentTrackingCodes,
  subscribeOrderStatus,
} from '../services/storeService';
import {
  CurrencyCode,
  ORDER_STATUS_META,
  PageRoute,
  PublicOrderStatus,
} from '../types/business';

interface OrderTrackingPageProps {
  initialTrackingCode?: string;
  currency: CurrencyCode;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const PROGRESS_STEPS = [
  {
    key: 'received',
    title: 'درخواست دریافت شد',
    subtitle: 'سفارش شما در سیستم ولوریا ثبت گردید',
    icon: Clock,
  },
  {
    key: 'preparing',
    title: 'در حال آماده‌سازی',
    subtitle: 'کنترل کیفیت و بسته‌بندی باکس رزگلد',
    icon: PackageCheck,
  },
  {
    key: 'ready',
    title: 'آماده تحویل / ارسال شد',
    subtitle: 'تحویل به پیک کابل یا آماده دریافت حضوری',
    icon: Truck,
  },
  {
    key: 'delivered',
    title: 'تحویل داده شد',
    subtitle: 'سفارش به دست شما رسید',
    icon: CheckCircle2,
  },
] as const;

export function OrderTrackingPage({
  initialTrackingCode,
  currency,
  onNavigate,
}: OrderTrackingPageProps) {
  const [recentCodes, setRecentCodes] = useState<string[]>(() =>
    getRecentTrackingCodes()
  );
  const [inputCode, setInputCode] = useState(
    initialTrackingCode || recentCodes[0] || ''
  );
  const [activeCode, setActiveCode] = useState(
    initialTrackingCode || recentCodes[0] || ''
  );
  const [orderStatus, setOrderStatus] = useState<PublicOrderStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setRecentCodes(getRecentTrackingCodes());
  }, []);

  useEffect(() => {
    if (initialTrackingCode) {
      setInputCode(initialTrackingCode);
      setActiveCode(initialTrackingCode);
    }
  }, [initialTrackingCode]);

  useEffect(() => {
    const clean = activeCode.trim().toUpperCase();
    if (!clean) {
      setOrderStatus(null);
      setNotFound(false);
      return;
    }

    setLoading(true);
    setNotFound(false);
    const unsub = subscribeOrderStatus(
      clean,
      (data) => {
        setLoading(false);
        if (!data) {
          setOrderStatus(null);
          setNotFound(true);
        } else {
          setOrderStatus(data);
          setNotFound(false);
        }
      },
      (err) => {
        setLoading(false);
        setOrderStatus(null);
        setNotFound(true);
        console.error('Order tracking error:', err);
      }
    );
    return unsub;
  }, [activeCode]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    setActiveCode(inputCode.trim().toUpperCase());
  };

  const currentMeta = orderStatus
    ? ORDER_STATUS_META[orderStatus.status]
    : null;
  const price = orderStatus
    ? formatDualPrice(orderStatus.totalAfn, orderStatus.totalUsd, currency)
    : null;

  const whatsappInquiryHref = orderStatus
    ? `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
        `سلام گالری VELORIA، در مورد وضعیت سفارش با کد پیگیری ${orderStatus.trackingCode} سوال داشتم.`
      )}`
    : `https://wa.me/${COMPANY_INFO.whatsappNumber}`;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-[#854844]">
          پیگیری زنده سفارش‌های VELORIA — کابل
        </p>
        <h1 className="mt-2.5 text-3xl font-extrabold leading-[1.3] text-[#1F1918] sm:text-4xl">
          بررسی وضعیت و تاییدیه سفارش شما
        </h1>
        <p className="mt-3 text-sm leading-7 text-[#5E524F]">
          کد پیگیری سفارش خود (مثلاً{' '}
          <span dir="ltr" className="font-bold text-[#1F1918]">
            VLR-482910-A7K2
          </span>
          ) را وارد کنید تا به‌صورت زنده ببینید که فروشگاه درخواست شما را دریافت،
          تایید و در کدام مرحله از آماده‌سازی قرار داده است.
        </p>
      </div>

      {/* Search Card */}
      <div className="mt-8 rounded-2xl border border-[#E8DCD8] bg-white p-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            dir="ltr"
            value={inputCode}
            onChange={(e) => setInputCode(e.target.value)}
            placeholder="VLR-XXXXXX-XXXX"
            className="min-h-[46px] flex-1 rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-4 text-left text-sm font-bold tabular-nums uppercase text-[#1F1918] placeholder:text-[#A39390] focus:border-[#854844] focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#854844] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E3936]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>جست‌وجوی وضعیت سفارش</span>
          </button>
        </form>

        {recentCodes.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#F2E9E6] pt-4 text-xs">
            <span className="font-semibold text-[#6B5E5B]">
              سفارش‌های اخیر این دستگاه:
            </span>
            {recentCodes.map((code) => (
              <button
                key={code}
                type="button"
                dir="ltr"
                onClick={() => {
                  setInputCode(code);
                  setActiveCode(code);
                }}
                className={`rounded-md border px-2.5 py-1 font-bold tabular-nums transition-colors ${
                  activeCode === code
                    ? 'border-[#854844] bg-[#854844] text-white'
                    : 'border-[#E8DCD8] bg-[#FBF8F6] text-[#1F1918] hover:bg-[#F5ECEA]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Live Tracking Result */}
      <div className="mt-8">
        {loading && (
          <div className="rounded-2xl border border-[#E8DCD8] bg-white p-8 text-center text-sm text-[#6B5E5B]">
            در حال بررسی وضعیت زنده سفارش...
          </div>
        )}

        {!loading && notFound && activeCode && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-7 text-center">
            <h2 className="text-base font-bold text-amber-950">
              سفارشی با کد <span dir="ltr">{activeCode}</span> یافت نشد
            </h2>
            <p className="mt-2 text-xs leading-6 text-amber-900">
              لطفاً حروف و ارقام کد پیگیری خود را دقیق چک کنید یا از طریق
              واتساپ با همکاران ما در کابل تماس بگیرید.
            </p>
          </div>
        )}

        {!loading && orderStatus && currentMeta && price && (
          <div className="rounded-2xl border border-[#E8DCD8] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F2E9E6] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    dir="ltr"
                    className="rounded-md border border-[#E8DCD8] bg-[#FBF8F6] px-3 py-1 text-sm font-extrabold tabular-nums text-[#1F1918]"
                  >
                    {orderStatus.trackingCode}
                  </span>
                  <span
                    className={`rounded-md border px-3 py-1 text-xs font-bold ${currentMeta.badgeClass}`}
                  >
                    {currentMeta.label}
                  </span>
                </div>
                <h2 className="mt-3 text-xl font-extrabold text-[#1F1918]">
                  {currentMeta.customerTitle}
                </h2>
                <p className="mt-1 text-sm text-[#5E524F]">
                  {currentMeta.customerHint}
                </p>
              </div>

              <div className="text-left">
                <div className="text-xs text-[#6B5E5B]">مبلغ کل سفارش</div>
                <div className="mt-1 text-lg font-extrabold tabular-nums text-[#854844]">
                  {price.primary}
                </div>
                <div className="text-xs tabular-nums text-[#6B5E5B]">
                  {price.secondary}
                </div>
              </div>
            </div>

            {/* Store Official Confirmation Note */}
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
              <div className="text-xs font-bold text-emerald-950">
                پیام و تاییدیه رسمی فروشگاه VELORIA:
              </div>
              <p className="mt-1.5 text-sm leading-7 text-emerald-900">
                {orderStatus.adminNote
                  ? orderStatus.adminNote
                  : 'درخواست سفارش شما با موفقیت در سیستم فروشگاه ثبت و دریافت شده است. به‌محض بررسی توسط مسئول گالری شهر نو، زمان دقیق ارسال در همین بخش نمایش داده می‌شود.'}
              </p>
            </div>

            {/* 4-Step Progress Stepper */}
            {orderStatus.status !== 'cancelled' && (
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-4">
                {PROGRESS_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  const reached = idx <= currentMeta.stepIndex;
                  const isCurrent = idx === currentMeta.stepIndex;
                  return (
                    <div
                      key={step.key}
                      className={`rounded-xl border p-4 transition-colors ${
                        isCurrent
                          ? 'border-[#854844] bg-[#FBF8F6]'
                          : reached
                          ? 'border-emerald-200 bg-emerald-50/40'
                          : 'border-[#E8DCD8] bg-white opacity-60'
                      }`}
                    >
                      <div
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${
                          isCurrent
                            ? 'bg-[#854844] text-white'
                            : reached
                            ? 'bg-emerald-700 text-white'
                            : 'bg-[#F2E9E6] text-[#8A7A76]'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="mt-3 text-xs font-bold text-[#1F1918]">
                        {step.title}
                      </div>
                      <div className="mt-1 text-[11px] leading-5 text-[#6B5E5B]">
                        {step.subtitle}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Order Summary & Actions */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#F2E9E6] pt-5 text-xs">
              <div className="space-y-1 text-[#5E524F]">
                <div>
                  <span className="font-semibold text-[#1F1918]">اقلام: </span>
                  {orderStatus.itemSummary} ({orderStatus.itemCount} عدد)
                </div>
                <div>
                  <span className="font-semibold text-[#1F1918]">تاریخ ثبت: </span>
                  {formatFirestoreDate(orderStatus.createdAt)}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={whatsappInquiryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>پرس‌وجو در واتساپ</span>
                </a>
                <a
                  href={COMPANY_INFO.mobileHref}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-4 py-2 text-xs font-semibold text-[#1F1918] hover:bg-[#F5ECEA]"
                >
                  <Phone className="h-4 w-4 text-[#854844]" aria-hidden="true" />
                  <span>تماس با گالری</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {!loading && !activeCode && (
          <div className="rounded-2xl border border-[#E8DCD8] bg-white p-8 text-center">
            <p className="text-sm font-bold text-[#1F1918]">
              هنوز سفارشی انتخاب یا جست‌وجو نشده است
            </p>
            <p className="mt-2 text-xs leading-6 text-[#6B5E5B]">
              می‌توانید کلکسیون‌های ولوریا را مشاهده کرده و سفارش جدید ثبت
              نمایید تا کد پیگیری اختصاصی دریافت کنید.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[#854844] px-5 py-2 text-xs font-semibold text-white hover:bg-[#6E3936]"
            >
              مشاهده کلکسیون‌ها و ثبت سفارش
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
