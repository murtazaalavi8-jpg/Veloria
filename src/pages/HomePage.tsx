import {ArrowLeft, Check, MessageCircle, Phone, ShoppingBag, Star} from 'lucide-react';
import {ConsultationForm} from '../components/ConsultationForm';
import {CurrencySwitcher} from '../components/CurrencySwitcher';
import {MediaFrame} from '../components/MediaFrame';
import {
  BRAND_ASSETS,
  CASE_STUDIES,
  COMPANY_INFO,
  formatDualPrice,
  IMPACT_METRICS,
  TESTIMONIALS,
} from '../data/businessData';
import {CurrencyCode, PageRoute, ServiceItem} from '../types/business';

interface HomePageProps {
  products: ServiceItem[];
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectServiceForOrder: (serviceId: string) => void;
  onAddToCart: (service: ServiceItem) => void;
  onOrderSuccess: (trackingCode: string) => void;
}

export function HomePage({
  products,
  currency,
  onCurrencyChange,
  onNavigate,
  onSelectServiceForOrder,
  onAddToCart,
  onOrderSuccess,
}: HomePageProps) {
  const featuredServices = products.slice(0, 4);
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'سلام، از سایت ولوریا (کابل) برای مشوره انتخاب اکسسوری و ثبت سفارش پیام می‌دهم.'
  )}`;

  return (
    <div>
      {/* 1. Storefront Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#854844]">
                <span className="font-veloria tracking-[0.2em] uppercase">
                  VELORIA ffinds
                </span>
                <span aria-hidden="true">·</span>
                <span>کابل، افغانستان · زیورآلات و تحفه‌های خاص</span>
              </div>
              <h1
                className="mt-4 font-extrabold leading-[1.24] tracking-tight text-[#1F1918]"
                style={{fontSize: 'clamp(2.1rem, 3.8vw, 3.3rem)'}}
              >
                ظرافت اکسسوری‌های ماندگار، در بسته‌بندی امضادار ولوریا
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#5E524F]">
                در گالری ولوریا (شهر نو، کابل)، مجموعه‌ای دست‌چین از زیورآلات
                رزگلد ضدحساسیت، کیف‌های مینی، اسکارف‌های ابریشمی و باکس‌های تحفه
                لوکس را با قیمت شفاف افغانی و دالر، مشوره رایگان و ارسال سریع در
                کابل و ولایات عرضه می‌کنیم.
              </p>
            </div>

            <div className="mt-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#854844] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#6E3936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#854844]"
                >
                  <span>مشاهده کلکسیون و ثبت سفارش</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#DECFCB] bg-white px-5 py-3 text-sm font-semibold text-[#1F1918] transition-colors duration-150 hover:bg-[#F5ECEA]"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>مشوره خرید در واتساپ</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#6B5E5B]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#854844]" aria-hidden="true" />
                  پرداخت به افغانی و دالر
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#854844]" aria-hidden="true" />
                  تحویل همان‌روز در شهر کابل
                </span>
                <span aria-hidden="true">·</span>
                <a
                  href={COMPANY_INFO.mobileHref}
                  className="inline-flex items-center gap-1 font-medium text-[#1F1918] hover:text-[#854844]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">
                    {COMPANY_INFO.mobileDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaFrame
              src={BRAND_ASSETS.editorialBag}
              alt="ساک دستی و بسته‌بندی رزگلد رسمی برند VELORIA Accessories & More"
              aspectClass="aspect-square sm:aspect-[4/3] lg:aspect-auto lg:h-full min-h-[340px]"
              className="rounded-2xl border border-[#E8DCD8]"
              priority
            />
          </div>
        </div>

        {/* Full-Width 4-Column Store Trust Strip */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#E8DCD8] bg-[#E8DCD8] sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((item) => (
            <div key={item.label} className="bg-white p-6">
              <div className="text-2xl font-extrabold tabular-nums text-[#854844] sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#1F1918]">
                {item.label}
              </div>
              <div className="mt-1 text-xs text-[#6B5E5B]">{item.context}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Featured Collections & Services Grid */}
      <section className="border-t border-[#E8DCD8] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold text-[#854844]">
                منتخب کلکسیون و خدمات ولوریا
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#1F1918] sm:text-3xl">
                اکسسوری‌ها، زیورآلات و باکس‌های تحفه اختصاصی
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <CurrencySwitcher currency={currency} onChange={onCurrencyChange} />
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#854844] transition-colors hover:text-[#6E3936]"
              >
                <span>مشاهده تمام کلکسیون‌ها</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredServices.map((service) => {
              const price = formatDualPrice(
                service.priceAfn,
                service.priceUsd,
                currency,
                service.isFree,
                service.id === 'corporate-vip-gifting'
              );
              return (
                <article
                  key={service.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E8DCD8] bg-[#FBF8F6] transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <MediaFrame
                    src={service.imageSrc}
                    alt={service.imageAlt || service.title}
                    title={service.title}
                    visualType={service.visualType}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#6B5E5B]">
                        <span>{service.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.availability}</span>
                      </div>
                      <h3 className="mt-2.5 text-lg font-bold text-[#1F1918]">
                        {service.number}. {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-7 text-[#5E524F]">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8DCD8] pt-4">
                      <div>
                        <div className="text-sm font-bold tabular-nums text-[#854844]">
                          {price.primary}
                        </div>
                        <div className="text-xs tabular-nums text-[#6B5E5B]">
                          {price.secondary}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={service.inStock === false}
                          onClick={() => onAddToCart(service)}
                          className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#854844] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6E3936] disabled:cursor-not-allowed disabled:bg-[#B8A5A1]"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {service.inStock === false
                              ? 'ناموجود موقت'
                              : 'افزودن به سبد'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectServiceForOrder(service.id)}
                          className="inline-flex min-h-[38px] shrink-0 items-center whitespace-nowrap rounded-lg border border-[#DECFCB] bg-white px-3 py-2 text-xs font-semibold text-[#1F1918] transition-colors hover:bg-[#F5ECEA]"
                        >
                          سفارش سفارشی
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Craftsmanship & Special Orders Proof */}
      <section className="border-t border-[#E8DCD8] bg-[#FBF8F6] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#854844]">
              سفارش‌های ویژه محافل و برندها
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#1F1918] sm:text-3xl">
              تجربه تحویل تحفه‌های لوکس در کابل و ولایات
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E8DCD8] bg-white p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6B5E5B]">
                    <span>{cs.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cs.timeframe}</span>
                  </div>
                  <div className="mt-4 text-xl font-extrabold leading-snug tabular-nums text-[#854844]">
                    {cs.metric}
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#1F1918]">
                    {cs.client}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-[#5E524F]">
                    {cs.summary}
                  </p>
                </div>
                <div className="mt-5 border-t border-[#F2E9E6] pt-4 text-xs text-[#6B5E5B]">
                  {cs.serviceRef}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Customer Testimonials */}
      <section
        id="testimonials"
        className="border-t border-[#E8DCD8] bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#854844]">
                نظرات و رضایت مشتریان
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#1F1918] sm:text-3xl">
                تجربه خریداران و همراهان ولوریا در افغانستان
              </h2>
            </div>
            <div className="text-sm text-[#6B5E5B]">
              میانگین امتیاز رضایت:{' '}
              <span className="font-bold tabular-nums text-[#1F1918]">
                ۴.۹ از ۵
              </span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E8DCD8] bg-[#FBF8F6] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1 text-[#B08D57]"
                      aria-label={`امتیاز ${item.rating} از ۵`}
                    >
                      {Array.from({length: item.rating}).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-[#B08D57] text-[#B08D57]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#6B5E5B]">
                      {item.serviceUsed}
                    </span>
                  </div>
                  <blockquote className="mt-4 text-sm leading-7 text-[#4A3F3D]">
                    «{item.quote}»
                  </blockquote>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8DCD8] pt-4">
                  <div>
                    <div className="text-sm font-bold text-[#1F1918]">
                      {item.name}
                    </div>
                    <div className="text-xs text-[#6B5E5B]">
                      {item.role} · {item.company}
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-[#854844]">
                    {item.outcome}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Lead Capture & Consultation Section */}
      <section className="border-t border-[#E8DCD8] bg-[#FBF8F6] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#854844]">
                سفارش اختصاصی و مشوره خرید
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#1F1918] sm:text-3xl">
                تحفه‌ای ماندگار و متناسب با سلیقه خود در کابل بسازید
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#5E524F]">
                چه برای یک تحفه شخصی در شهر کابل و چه برای سفارش‌های محافل
                عروسی و شرکتی، تیم ولوریا آماده است ترکیب دقیق زیورآلات،
                بسته‌بندی رزگلد و کارت اختصاصی شما را با پرداخت آسان افغانی یا
                دالر آماده و تحویل دهد.
              </p>

              <div className="mt-8 space-y-4 border-t border-[#E8DCD8] pt-6 text-sm text-[#4A3F3D]">
                <div className="flex items-center justify-between">
                  <span className="text-[#6B5E5B]">شماره تماس و واتساپ:</span>
                  <a
                    href={COMPANY_INFO.mobileHref}
                    dir="ltr"
                    className="font-semibold tabular-nums text-[#1F1918] hover:text-[#854844]"
                  >
                    {COMPANY_INFO.mobileDisplay}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#6B5E5B]">ایمیل:</span>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-semibold text-[#1F1918] hover:text-[#854844]"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#6B5E5B]">ساعات کاری گالری:</span>
                  <span className="font-medium text-[#1F1918]">
                    {COMPANY_INFO.workingHours}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConsultationForm
                products={products}
                currency={currency}
                onOrderSuccess={onOrderSuccess}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
