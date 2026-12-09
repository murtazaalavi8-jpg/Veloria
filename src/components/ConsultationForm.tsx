import {CheckCircle2, MessageCircle, Send} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {COMPANY_INFO, SERVICES} from '../data/businessData';
import {ConsultationRequest} from '../types/business';

interface ConsultationFormProps {
  preselectedServiceId?: string;
  prefilledNote?: string;
  compactTitle?: string;
}

const STORAGE_KEY = 'veloria_kabul_requests_v1';

const BUDGET_OPTIONS = [
  'تا ۳,۰۰۰ افغانی (حدود ۴۰ دالر)',
  '۳,۰۰۰ تا ۷,۰۰۰ افغانی (۴۰ تا ۱۰۰ دالر)',
  '۷,۰۰۰ تا ۱۵,۰۰۰ افغانی (۱۰۰ تا ۲۱۰ دالر)',
  'سفارش تحفه‌های محافل و شرکتی (به افغانی یا دالر)',
  'نیاز به مشوره انتخاب دارم',
];

export function ConsultationForm({
  preselectedServiceId,
  prefilledNote,
  compactTitle,
}: ConsultationFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceId, setServiceId] = useState(
    preselectedServiceId || SERVICES[0].id
  );
  const [budgetRange, setBudgetRange] = useState(BUDGET_OPTIONS[4]);
  const [message, setMessage] = useState(prefilledNote || '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRequest, setSubmittedRequest] =
    useState<ConsultationRequest | null>(null);
  const [recentRequests, setRecentRequests] = useState<ConsultationRequest[]>(
    []
  );

  useEffect(() => {
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  useEffect(() => {
    if (prefilledNote) {
      setMessage(prefilledNote);
    }
  }, [prefilledNote]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ConsultationRequest[];
        if (Array.isArray(parsed)) {
          setRecentRequests(parsed.slice(0, 3));
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 3) {
      nextErrors.fullName = 'لطفاً نام و تخلص خود را وارد کنید.';
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (!/^[+\d۰-۹]{8,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'لطفاً یک شماره تماس معتبر (مثلاً ۰۷۰...) وارد کنید.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'فرمت ایمیل واردشده درست نیست.';
    }
    if (message.trim().length < 8) {
      nextErrors.message =
        'لطفاً جزئیات سفارش، آدرس در کابل/ولایات یا پیام خود را بنویسید.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const selectedService =
      SERVICES.find((s) => s.id === serviceId) || SERVICES[0];

    const newReq: ConsultationRequest = {
      id: `VLR-${Date.now().toString().slice(-6)}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || 'ثبت نشده',
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      budgetRange,
      message: message.trim(),
      createdAt: new Date().toLocaleDateString('fa-AF'),
    };

    const updated = [newReq, ...recentRequests].slice(0, 3);
    setRecentRequests(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }

    setSubmittedRequest(newReq);
    setFullName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  const buildWhatsappHref = (req: ConsultationRequest) => {
    const text = `سلام، سفارش/درخواست جدید از سایت ولوریا (کابل):\nکد پیگیری: ${req.id}\nنام: ${req.fullName}\nشماره تماس: ${req.phone}\nانتخاب: ${req.serviceTitle}\nبودجه: ${req.budgetRange}\nجزئیات: ${req.message}`;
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
          مشخصات سفارش، متن کارت تحفه یا آدرس تحویل در کابل و ولایات را ثبت
          کنید تا همکاران ولوریا در کمترین وقت با شما تماس بگیرند.
        </p>
      </div>

      {submittedRequest ? (
        <div className="mt-6 space-y-5">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                aria-hidden="true"
              />
              <div>
                <h4 className="text-base font-bold text-emerald-950">
                  سفارش / درخواست شما با موفقیت ثبت گردید
                </h4>
                <p className="mt-1 text-sm leading-6 text-emerald-900">
                  کد پیگیری شما:{' '}
                  <span className="font-bold tabular-nums" dir="ltr">
                    {submittedRequest.id}
                  </span>{' '}
                  · مورد انتخابی: {submittedRequest.serviceTitle}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsappHref(submittedRequest)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>ارسال فوری جزئیات در واتساپ</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmittedRequest(null)}
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg border border-[#E8DCD8] bg-white px-4 py-2.5 text-sm font-medium text-[#1F1918] transition-colors hover:bg-[#F5ECEA]"
            >
              ثبت سفارش یا پیام جدید
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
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
              htmlFor="consult-service"
              className="mb-1.5 block text-xs font-semibold text-[#4A3F3D]"
            >
              کلکسیون یا خدمت مورد نظر
            </label>
            <select
              id="consult-service"
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3.5 py-2.5 text-sm text-[#1F1918] focus:border-[#854844] focus:bg-white focus:outline-none"
            >
              {SERVICES.map((srv) => (
                <option key={srv.id} value={srv.id}>
                  {srv.number}. {srv.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="consult-message"
              className="mb-1.5 block text-xs font-semibold text-[#4A3F3D]"
            >
              جزئیات سفارش، متن کارت تبریک یا آدرس در کابل{' '}
              <span className="text-rose-600">*</span>
            </label>
            <textarea
              id="consult-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="لطفاً اقلام انتخابی، رنگ دلخواه (رزگلد/طلایی)، متن کارت تبریک و آدرس تحویل در کابل یا ولایت خود را بنویسید..."
              className="w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3.5 py-2.5 text-sm leading-6 text-[#1F1918] placeholder:text-[#A39390] focus:border-[#854844] focus:bg-white focus:outline-none"
            />
            {errors.message && (
              <p className="mt-1.5 text-xs font-medium text-rose-600">
                {errors.message}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <button
              type="submit"
              className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#854844] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6E3936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#854844]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>ثبت سفارش و درخواست مشوره</span>
            </button>

            <span className="text-xs text-[#6B5E5B]">
              پرداخت نقدی هنگام تحویل به افغانی یا دالر در کابل
            </span>
          </div>
        </form>
      )}

      {recentRequests.length > 0 && (
        <div className="mt-7 border-t border-[#F2E9E6] pt-5">
          <div className="text-xs font-semibold text-[#6B5E5B]">
            آخرین سفارش‌ها و درخواست‌های ثبت‌شده شما
          </div>
          <div className="mt-3 divide-y divide-[#F2E9E6]">
            {recentRequests.map((req) => (
              <div
                key={req.id}
                className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs text-[#4A3F3D]"
              >
                <div className="flex items-center gap-2">
                  <span className="font-bold tabular-nums text-[#1F1918]" dir="ltr">
                    {req.id}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{req.serviceTitle}</span>
                </div>
                <span className="tabular-nums text-[#8A7A76]">{req.createdAt}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
