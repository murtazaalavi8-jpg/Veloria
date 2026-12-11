import {CheckCircle2, MessageCircle, Search, Send} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {COMPANY_INFO, SERVICES} from '../data/businessData';
import {getRecentTrackingCodes, submitOrder} from '../services/storeService';
import {CartItem, CurrencyCode, ServiceItem} from '../types/business';

interface ConsultationFormProps {
  products?: ServiceItem[];
  cartItems?: CartItem[];
  currency?: CurrencyCode;
  preselectedServiceId?: string;
  prefilledNote?: string;
  compactTitle?: string;
  onClearCart?: () => void;
  onOrderSuccess?: (trackingCode: string) => void;
}

const BUDGET_OPTIONS = [
  'تا ۳,۰۰۰ افغانی (حدود ۴۰ دالر)',
  '۳,۰۰۰ تا ۷,۰۰۰ افغانی (۴۰ تا ۱۰۰ دالر)',
  '۷,۰۰۰ تا ۱۵,۰۰۰ افغانی (۱۰۰ تا ۲۱۰ دالر)',
  'سفارش تحفه‌های محافل و شرکتی (به افغانی یا دالر)',
  'پرداخت مطابق مبلغ کل سبد / محصول انتخابی',
];

interface SubmittedOrderSummary {
  trackingCode: string;
  fullName: string;
  phone: string;
  address: string;
  serviceTitle: string;
  budgetRange: string;
  message: string;
}

export function ConsultationForm({
  products,
  cartItems = [],
  currency = 'AFN',
  preselectedServiceId,
  prefilledNote,
  compactTitle,
  onClearCart,
  onOrderSuccess,
}: ConsultationFormProps) {
  const catalog = products && products.length > 0 ? products : SERVICES;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [serviceId, setServiceId] = useState(
    preselectedServiceId || catalog[0]?.id || SERVICES[0].id
  );
  const [budgetRange, setBudgetRange] = useState(BUDGET_OPTIONS[4]);
  const [message, setMessage] = useState(prefilledNote || '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedOrder, setSubmittedOrder] =
    useState<SubmittedOrderSummary | null>(null);
  const [recentCodes, setRecentCodes] = useState<string[]>(() =>
    getRecentTrackingCodes()
  );

  useEffect(() => {
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
    } else if (catalog.length > 0 && !catalog.some((p) => p.id === serviceId)) {
      setServiceId(catalog[0].id);
    }
  }, [preselectedServiceId, catalog, serviceId]);

  useEffect(() => {
    if (prefilledNote) {
      setMessage(prefilledNote);
    }
  }, [prefilledNote]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'لطفاً نام و تخلص خود را وارد کنید.';
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (!/^[+\d۰-۹]{7,18}$/.test(cleanPhone)) {
      nextErrors.phone = 'لطفاً یک شماره تماس معتبر (مثلاً ۰۷۰...) وارد کنید.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'فرمت ایمیل واردشده درست نیست.';
    }
    if (address.trim().length < 3) {
      nextErrors.address =
        'لطفاً آدرس تحویل در شهر کابل یا نام ولایت را بنویسید.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    const selectedService =
      catalog.find((s) => s.id === serviceId) || catalog[0] || SERVICES[0];

    const orderItems =
      cartItems.length > 0
        ? cartItems.map((c) => ({
            productId: c.service.id,
            title: c.service.title,
            quantity: c.quantity,
            priceAfn: c.service.priceAfn,
            priceUsd: c.service.priceUsd,
          }))
        : [
            {
              productId: selectedService.id,
              title: selectedService.title,
              quantity: 1,
              priceAfn: selectedService.priceAfn,
              priceUsd: selectedService.priceUsd,
            },
          ];

    setSubmitting(true);
    try {
      const {trackingCode} = await submitOrder({
        customerName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        address: address.trim(),
        items: orderItems,
        currency,
        budgetRange,
        message: message.trim() || undefined,
      });

      const summaryTitle =
        cartItems.length > 1
          ? `${cartItems[0].service.title} و ${cartItems.length - 1} مورد دیگر`
          : orderItems[0].title;

      setSubmittedOrder({
        trackingCode,
        fullName: fullName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        serviceTitle: summaryTitle,
        budgetRange,
        message: message.trim(),
      });
      setRecentCodes(getRecentTrackingCodes());
      if (cartItems.length > 0 && onClearCart) {
        onClearCart();
      }
      setFullName('');
      setPhone('');
      setEmail('');
      setAddress('');
      setMessage('');
      setErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error && err.message.includes('Quota exceeded')
          ? 'سقف ثبت سفارش روزانه موقتاً تکمیل شده است. لطفاً از طریق واتساپ سفارش دهید.'
          : 'ثبت سفارش با خطا مواجه شد. لطفاً اتصال انترنت را بررسی کرده یا از طریق واتساپ اقدام کنید.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const buildWhatsappHref = (req: SubmittedOrderSummary) => {
    const text = `سلام گالری VELORIA، سفارش جدید در سایت ثبت کردم:\nکد پیگیری: ${req.trackingCode}\nنام: ${req.fullName}\nشماره تماس: ${req.phone}\nآدرس: ${req.address}\nانتخاب: ${req.serviceTitle}${
      req.message ? `\nتوضیحات: ${req.message}` : ''
    }`;
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  };

  return (
    <div
      id="consultation-form"
      className="rounded-2xl border border-[#E8DCD8] bg-white p-6 sm:p-8"
    >
      <div className="border-b border-[#F2E9E6] pb-5">
        <h3 className="text-xl font-bold text-[#1F1918]">
          {compactTitle || 'ثبت سفارش آنلاین و درخواست مشوره رایگان'}
        </h3>
        <p className="mt-2 text-sm leading-6 text-[#6B5E5B]">
          سفارش شما مستقیم در سیستم گالری ولوریا ثبت می‌شود و بلافاصله یک{' '}
          <span className="font-semibold text-[#1F1918]">کد پیگیری زنده</span>{' '}
          دریافت می‌کنید تا مراحل آماده‌سازی و تاییدیه فروشگاه را مشاهده نمایید.
        </p>
      </div>

      {cartItems.length > 0 && !submittedOrder && (
        <div className="mt-5 rounded-xl border border-[#854844]/25 bg-[#FBF8F6] p-4">
          <div className="text-xs font-bold text-[#854844]">
            اقلام سبد خرید آماده ثبت نهایی ({cartItems.length} نوع کالا):
          </div>
          <ul className="mt-2 space-y-1 text-xs text-[#4A3F3D]">
            {cartItems.map((item) => (
              <li key={item.service.id}>
                • {item.service.title} ({item.quantity} عدد)
              </li>
            ))}
          </ul>
        </div>
      )}

      {submittedOrder ? (
        <div className="mt-6 space-y-5">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <div>
                <h4 className="text-base font-bold text-emerald-950">
                  سفارش شما در سیستم فروشگاه ثبت و دریافت شد
                </h4>
                <p className="mt-1.5 text-sm leading-6 text-emerald-900">
                  کد پیگیری اختصاصی شما:{' '}
                  <span
                    className="rounded bg-white px-2 py-0.5 font-extrabold tabular-nums text-[#1F1918] border border-emerald-300"
                    dir="ltr"
                  >
                    {submittedOrder.trackingCode}
                  </span>
                </p>
                <p className="mt-1.5 text-xs leading-6 text-emerald-800">
                  این کد را نزد خود نگه دارید. تیم ولوریا سفارش شما را دریافت کرده
                  و پس از بررسی، تاییدیه و زمان ارسال را در صفحه «پیگیری سفارش» و
                  واتساپ به شما اعلام می‌کند.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onOrderSuccess && (
              <button
                type="button"
                onClick={() => onOrderSuccess(submittedOrder.trackingCode)}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#854844] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E3936]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>مشاهده وضعیت زنده سفارش</span>
              </button>
            )}
            <a
              href={buildWhatsappHref(submittedOrder)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>ارسال فوری کد پیگیری در واتساپ</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmittedOrder(null)}
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg border border-[#E8DCD8] bg-white px-4 py-2.5 text-sm font-medium text-[#1F1918] transition-colors hover:bg-[#F5ECEA]"
            >
              ثبت سفارش جدید
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          {submitError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800">
              {submitError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="consult-name"
                className="mb-1.5 block text-xs font-semibold text-[#4A3F3D]"
              >
                نام و تخلص <span className="text-rose-600">*</span>
              </label>
              <input
                id="consult-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="مثال: مریم عظیمی"
                className="min-h-[44px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3.5 py-2.5 text-sm text-[#1F1918] placeholder:text-[#A39390] focus:border-[#854844] focus:bg-white focus:outline-none"
              />
              {errors.fullName && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="consult-phone"
                className="mb-1.5 block text-xs font-semibold text-[#4A3F3D]"
              >
                شماره تماس / واتساپ <span className="text-rose-600">*</span>
              </label>
              <input
                id="consult-phone"
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+93 70 000 0000"
                className="min-h-[44px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3.5 py-2.5 text-left text-sm tabular-nums text-[#1F1918] placeholder:text-[#A39390] focus:border-[#854844] focus:bg-white focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="consult-address"
                className="mb-1.5 block text-xs font-semibold text-[#4A3F3D]"
              >
                آدرس دقیق در کابل یا ولایت <span className="text-rose-600">*</span>
              </label>
              <input
                id="consult-address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="مثال: کابل، شهر نو، کوچه گل‌فروشی، خانه شماره..."
                className="min-h-[44px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3.5 py-2.5 text-sm text-[#1F1918] placeholder:text-[#A39390] focus:border-[#854844] focus:bg-white focus:outline-none"
              />
              {errors.address && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {errors.address}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="consult-email"
                className="mb-1.5 block text-xs font-semibold text-[#4A3F3D]"
              >
                ایمیل (اختیاری)
              </label>
              <input
                id="consult-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="min-h-[44px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3.5 py-2.5 text-left text-sm text-[#1F1918] placeholder:text-[#A39390] focus:border-[#854844] focus:bg-white focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="consult-service"
                className="mb-1.5 block text-xs font-semibold text-[#4A3F3D]"
              >
                محصول یا خدمت مورد نظر
              </label>
              <select
                id="consult-service"
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3.5 py-2.5 text-sm text-[#1F1918] focus:border-[#854844] focus:bg-white focus:outline-none"
              >
                {catalog.map((srv) => (
                  <option key={srv.id} value={srv.id}>
                    {srv.number}. {srv.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="consult-budget"
                className="mb-1.5 block text-xs font-semibold text-[#4A3F3D]"
              >
                محدوده بودجه (افغانی / دالر)
              </label>
              <select
                id="consult-budget"
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3.5 py-2.5 text-sm text-[#1F1918] focus:border-[#854844] focus:bg-white focus:outline-none"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="consult-message"
              className="mb-1.5 block text-xs font-semibold text-[#4A3F3D]"
            >
              توضیحات تکمیلی، رنگ دلخواه یا متن کارت تحفه (اختیاری)
            </label>
            <textarea
              id="consult-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="رنگ رزگلد یا طلایی، متن کارت تبریک و زمان مناسب تحویل در کابل..."
              className="w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3.5 py-2.5 text-sm leading-6 text-[#1F1918] placeholder:text-[#A39390] focus:border-[#854844] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#854844] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6E3936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#854844] disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>
                {submitting ? 'در حال ثبت سفارش...' : 'ثبت قطعی سفارش و دریافت کد پیگیری'}
              </span>
            </button>

            <span className="text-xs text-[#6B5E5B]">
              پرداخت نقدی هنگام تحویل به افغانی یا دالر در کابل
            </span>
          </div>
        </form>
      )}

      {recentCodes.length > 0 && (
        <div className="mt-7 border-t border-[#F2E9E6] pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#6B5E5B]">
              کدهای پیگیری سفارش‌های اخیر شما:
            </span>
            {onOrderSuccess && (
              <div className="flex flex-wrap gap-2">
                {recentCodes.slice(0, 3).map((code) => (
                  <button
                    key={code}
                    type="button"
                    dir="ltr"
                    onClick={() => onOrderSuccess(code)}
                    className="rounded-md border border-[#E8DCD8] bg-[#FBF8F6] px-2.5 py-1 text-xs font-bold tabular-nums text-[#854844] hover:bg-[#F5ECEA]"
                  >
                    {code}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
