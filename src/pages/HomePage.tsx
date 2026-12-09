import {ArrowLeft, Check, MessageCircle, Phone, Star} from 'lucide-react';
import {ConsultationForm} from '../components/ConsultationForm';
import {MediaFrame} from '../components/MediaFrame';
import {
  CASE_STUDIES,
  COMPANY_INFO,
  IMPACT_METRICS,
  SERVICES,
  TESTIMONIALS,
} from '../data/businessData';
import {PageRoute} from '../types/business';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectServiceForOrder: (serviceId: string) => void;
}

export function HomePage({
  onNavigate,
  onSelectServiceForOrder,
}: HomePageProps) {
  const featuredServices = SERVICES.slice(0, 4);
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'سلام، برای مشاوره رایگان طراحی وب‌سایت و خدمات کسب‌وکار پیام می‌دهم.'
  )}`;

  return (
    <div>
      {/* 1. Hero Proposition Section */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold text-blue-800">
                گروه مهندسی و مشاوره کسب‌وکار رسا · استاندارد بین‌المللی توسعه دیجیتال
              </p>
              <h1
                className="mt-4 font-extrabold leading-[1.22] tracking-tight text-slate-900"
                style={{fontSize: 'clamp(2.1rem, 3.8vw, 3.35rem)'}}
              >
                زیرساخت دیجیتال و وب‌سایتی بسازید که مشتری واقعی جذب کند
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
                ما در گروه رسا برای شرکت‌ها و برندهای پیشرو، وب‌سایت‌های
                اختصاصی پرسرعت، هویت بصری متمایز، سئو نتیجه‌محور و سیستم‌های
                سفارش آنلاین طراحی می‌کنیم تا اعتبار برند شما به فروش پایدار
                تبدیل شود.
              </p>
            </div>

            <div className="mt-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', 'consultation-form')}
                  className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg bg-blue-800 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <span>درخواست مشاوره و سفارش آنلاین</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:bg-slate-50"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>گفت‌وگو در واتساپ</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-blue-800" aria-hidden="true" />
                  تحویل با ضمانت سرعت و سئو
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-blue-800" aria-hidden="true" />
                  پشتیبانی مستقیم مهندسی
                </span>
                <span aria-hidden="true">·</span>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-blue-800"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">
                    {COMPANY_INFO.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaFrame
              src="/src/assets/images/hero_business_studio_1796832182214.jpg"
              alt="فضای مدرن استودیو مهندسی و مشاوره کسب‌وکار گروه رسا"
              aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px]"
              className="rounded-2xl border border-slate-200"
              priority
            />
          </div>
        </div>

        {/* Full-Width 4-Column Quantified Impact Strip */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((item) => (
            <div key={item.label} className="bg-white p-6">
              <div className="text-2xl font-extrabold tabular-nums text-slate-900 sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-slate-800">
                {item.label}
              </div>
              <div className="mt-1 text-xs text-slate-500">{item.context}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Core Services Asymmetric Bento Showcase */}
      <section className="border-t border-slate-200/80 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-blue-800">
                خدمات تخصصی کسب‌وکار
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                راهکارهای یکپارچه از طراحی برند تا فروش آنلاین
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-blue-800 transition-colors hover:text-blue-950"
            >
              <span>مشاهده تمام خدمات و جزئیات</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {featuredServices.map((service, index) => {
              const isWide = index === 0 || index === 3;
              return (
                <article
                  key={service.id}
                  className={`flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF9F6] ${
                    isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                  }`}
                >
                  <MediaFrame
                    src={service.imageSrc}
                    alt={service.imageAlt || service.title}
                    title={service.title}
                    aspectClass={isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                  />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>{service.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{service.timeline}</span>
                      </div>
                      <h3 className="mt-2.5 text-lg font-bold text-slate-900">
                        {service.number}. {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-7 text-slate-600">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-200/70 pt-4">
                      <span className="text-xs font-medium text-slate-600">
                        {service.startingBudget}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectServiceForOrder(service.id)}
                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-blue-800 transition-colors hover:text-blue-950"
                      >
                        <span>سفارش این خدمت</span>
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Proof of Impact & Case Outcomes */}
      <section className="border-t border-slate-200/80 bg-[#FAF9F6] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-blue-800">
              نتایج قابل اندازه‌گیری
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              تأثیر واقعی همکاری با گروه رسا در رشد مشتریان
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{cs.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cs.timeframe}</span>
                  </div>
                  <div className="mt-4 text-xl font-extrabold leading-snug tabular-nums text-blue-900">
                    {cs.metric}
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900">
                    {cs.client}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-slate-600">
                    {cs.summary}
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  خدمات اجراشده: {cs.serviceRef}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Customer Testimonials Section */}
      <section
        id="testimonials"
        className="border-t border-slate-200/80 bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-blue-800">
                نظرات و رضایت مشتریان
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                تجربه مدیران و کارفرمایان از همکاری با ما
              </h2>
            </div>
            <div className="text-sm text-slate-600">
              میانگین امتیاز رضایت:{' '}
              <span className="font-bold tabular-nums text-slate-900">
                ۴.۹ از ۵
              </span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#FAF9F6] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1 text-amber-600"
                      aria-label={`امتیاز ${item.rating} از ۵`}
                    >
                      {Array.from({length: item.rating}).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-amber-500 text-amber-500"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-slate-500">
                      {item.serviceUsed}
                    </span>
                  </div>
                  <blockquote className="mt-4 text-sm leading-7 text-slate-700">
                    «{item.quote}»
                  </blockquote>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4">
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      {item.role} · {item.company}
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-blue-900">
                    {item.outcome}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Lead Capture & Consultation Section */}
      <section className="border-t border-slate-200/80 bg-[#FAF9F6] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-blue-800">
                شروع همکاری
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                آماده تحول حضور آنلاین کسب‌وکار خود هستید؟
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                در یک جلسه مشاوره رایگان ۳۰ دقیقه‌ای، وضعیت فعلی کسب‌وکار،
                رقبا و بهترین مسیر طراحی وب‌سایت یا بازاریابی دیجیتال برای
                دستیابی به اهداف فروش شما را بررسی می‌کنیم.
              </p>

              <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-700">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">تلفن مستقیم دفتر:</span>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    dir="ltr"
                    className="font-semibold tabular-nums text-slate-900 hover:text-blue-800"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">ایمیل سازمانی:</span>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-semibold text-slate-900 hover:text-blue-800"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">ساعات پاسخگویی:</span>
                  <span className="font-medium text-slate-900">
                    {COMPANY_INFO.workingHours}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
