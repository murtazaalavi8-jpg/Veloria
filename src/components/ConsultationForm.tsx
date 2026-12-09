import {CheckCircle2, MessageCircle, Send} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {COMPANY_INFO, SERVICES} from '../data/businessData';
import {ConsultationRequest} from '../types/business';

interface ConsultationFormProps {
  preselectedServiceId?: string;
  compactTitle?: string;
}

const STORAGE_KEY = 'rasa_consultation_requests_v1';

const BUDGET_OPTIONS = [
  'تا ۴۰ میلیون تومان',
  '۴۰ تا ۸۰ میلیون تومان',
  '۸۰ تا ۱۵۰ میلیون تومان',
  'بالای ۱۵۰ میلیون تومان / پروژه سازمانی',
  'نیاز به برآورد و مشاوره دارم',
];

export function ConsultationForm({
  preselectedServiceId,
  compactTitle,
}: ConsultationFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceId, setServiceId] = useState(
    preselectedServiceId || SERVICES[0].id
  );
  const [budgetRange, setBudgetRange] = useState(BUDGET_OPTIONS[4]);
  const [message, setMessage] = useState('');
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
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ConsultationRequest[];
        if (Array.isArray(parsed)) {
          setRecentRequests(parsed.slice(0, 3));
        }
      }
    } catch {
      // Ignore storage read issues
    }
  }, []);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 3) {
      nextErrors.fullName = 'لطفاً نام و نام خانوادگی خود را وارد کنید.';
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (!/^[+\d۰-۹]{8,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'لطفاً یک شماره تماس معتبر وارد کنید.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'فرمت ایمیل واردشده صحیح نیست.';
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        'لطفاً توضیح کوتاهی درباره نیاز یا سفارش خود بنویسید (حداقل ۱۰ کاراکتر).';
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
      id: `REQ-${Date.now().toString().slice(-6)}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || 'ثبت نشده',
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      budgetRange,
      message: message.trim(),
      createdAt: new Date().toLocaleDateString('fa-IR'),
    };

    const updated = [newReq, ...recentRequests].slice(0, 3);
    setRecentRequests(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write issues
    }

    setSubmittedRequest(newReq);
    setFullName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  const buildWhatsappHref = (req: ConsultationRequest) => {
    const text = `سلام، درخواست مشاوره و سفارش جدید از سایت گروه رسا:\nکد پیگیری: ${req.id}\nنام: ${req.fullName}\nشماره تماس: ${req.phone}\nخدمت درخواستی: ${req.serviceTitle}\nبودجه: ${req.budgetRange}\nتوضیحات: ${req.message}`;
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  };

  return (
    <div
      id="consultation-form"
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div className="border-b border-slate-100 pb-5">
        <h3 className="text-xl font-bold text-slate-900">
          {compactTitle || 'ثبت سفارش آنلاین و درخواست مشاوره رایگان'}
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          مشخصات پروژه یا درخواست خود را ثبت کنید تا کارشناسان تخصصی رسا در کمتر
          از ۲ ساعت کاری با شما تماس بگیرند.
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
                  درخواست شما با موفقیت ثبت شد
                </h4>
                <p className="mt-1 text-sm leading-6 text-emerald-900">
                  کد پیگیری شما:{' '}
                  <span className="font-bold tabular-nums" dir="ltr">
                    {submittedRequest.id}
                  </span>{' '}
                  · خدمت انتخاب‌شده: {submittedRequest.serviceTitle}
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
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              ثبت درخواست جدید
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="consult-name"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                نام و نام خانوادگی <span className="text-rose-600">*</span>
              </label>
              <input
                id="consult-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="مثال: علی محمدی"
                className="min-h-[44px] w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none"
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
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                شماره تماس / واتساپ <span className="text-rose-600">*</span>
              </label>
              <input
                id="consult-phone"
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+971 50 000 0000"
                className="min-h-[44px] w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-left text-sm tabular-nums text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none"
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
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                ایمیل (اختیاری)
              </label>
              <input
                id="consult-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="min-h-[44px] w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-left text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none"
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
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                بودجه یا اولویت برآورد
              </label>
              <select
                id="consult-budget"
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none"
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
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              خدمت مورد نظر
            </label>
            <select
              id="consult-service"
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none"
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
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              شرح نیاز کسب‌وکار یا جزئیات سفارش <span className="text-rose-600">*</span>
            </label>
            <textarea
              id="consult-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="لطفاً درباره زمینه فعالیت، اهداف سایت یا پروژه و زمان‌بندی مدنظر خود بنویسید..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm leading-6 text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white focus:outline-none"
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
              className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg bg-blue-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>ارسال درخواست مشاوره و ثبت سفارش</span>
            </button>

            <span className="text-xs text-slate-500">
              پاسخگویی کارشناسی در کمتر از ۲ ساعت کاری
            </span>
          </div>
        </form>
      )}

      {recentRequests.length > 0 && (
        <div className="mt-7 border-t border-slate-100 pt-5">
          <div className="text-xs font-semibold text-slate-500">
            آخرین درخواست‌های ثبت‌شده در این مرورگر
          </div>
          <div className="mt-3 divide-y divide-slate-100">
            {recentRequests.map((req) => (
              <div
                key={req.id}
                className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs text-slate-700"
              >
                <div className="flex items-center gap-2">
                  <span className="font-bold tabular-nums text-slate-900" dir="ltr">
                    {req.id}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{req.serviceTitle}</span>
                </div>
                <span className="tabular-nums text-slate-500">{req.createdAt}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
