import {ArrowLeft, Check, Clock, ShoppingBag} from 'lucide-react';
import {useState} from 'react';
import {CurrencySwitcher} from '../components/CurrencySwitcher';
import {MediaFrame} from '../components/MediaFrame';
import {formatDualPrice} from '../data/businessData';
import {CurrencyCode, PageRoute, ServiceCategory, ServiceItem} from '../types/business';

interface ServicesPageProps {
  products: ServiceItem[];
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onSelectServiceForOrder: (serviceId: string) => void;
  onAddToCart: (service: ServiceItem) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const CATEGORIES: {id: ServiceCategory; label: string}[] = [
  {id: 'all', label: 'همه موارد'},
  {id: 'jewelry', label: 'زیورآلات ظریف'},
  {id: 'accessories', label: 'اکسسوری و کیف'},
  {id: 'gifts', label: 'باکس تحفه اختصاصی'},
  {id: 'styling', label: 'مشوره استایل'},
];

export function ServicesPage({
  products,
  currency,
  onCurrencyChange,
  onSelectServiceForOrder,
  onAddToCart,
  onNavigate,
}: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredServices =
    activeCategory === 'all'
      ? products
      : products.filter((srv) => srv.category === activeCategory);

  return (
    <div>
      {/* Header & Interactive Category + Currency Filter */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 lg:pt-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#854844]">
            کلکسیون و خدمات ولوریا — کابل
          </p>
          <h1 className="mt-3 text-3xl font-extrabold leading-[1.3] text-[#1F1918] sm:text-4xl">
            محصولات منتخب، باکس‌های تحفه و مشوره استایل
          </h1>
          <p className="mt-4 text-base leading-8 text-[#5E524F]">
            می‌توانید قیمت‌ها را به افغانی یا دالر مشاهده کنید، هر کلکسیون را
            مستقیماً به سبد خرید اضافه نمایید یا برای بسته‌بندی سفارشی و سفارش‌های
            محافل، فرم مشوره آنلاین را ثبت کنید.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          {/* Interactive Filter Segmented Controls */}
          <div
            role="tablist"
            aria-label="فیلتر دسته‌بندی محصولات و خدمات"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E8DCD8] bg-white p-1.5"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[40px] whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#854844] text-white'
                      : 'text-[#6B5E5B] hover:bg-[#F5ECEA] hover:text-[#1F1918]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <CurrencySwitcher currency={currency} onChange={onCurrencyChange} />
        </div>
      </section>

      {/* Detailed Catalog List */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="space-y-8">
          {filteredServices.map((service) => {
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
                className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-[#E8DCD8] bg-white lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <MediaFrame
                    src={service.imageSrc}
                    alt={service.imageAlt || service.title}
                    title={service.title}
                    visualType={service.visualType}
                    aspectClass="aspect-[4/3] lg:h-full"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B5E5B]">
                      <span>{service.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {service.timeline}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-bold tabular-nums text-[#854844]">
                        {price.primary}
                      </span>
                      {!service.isFree && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{price.secondary}</span>
                        </>
                      )}
                    </div>

                    <h2 className="mt-3 text-xl font-extrabold text-[#1F1918] sm:text-2xl">
                      {service.number}. {service.title}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-[#5E524F]">
                      {service.fullDescription}
                    </p>

                    <div className="mt-6 border-t border-[#F2E9E6] pt-5">
                      <h3 className="text-xs font-bold text-[#1F1918]">
                        ویژگی‌ها و اقلام همراه بسته:
                      </h3>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {service.deliverables.map((del) => (
                          <li
                            key={del}
                            className="flex items-start gap-2 text-xs leading-6 text-[#5E524F]"
                          >
                            <Check
                              className="mt-1 h-3.5 w-3.5 shrink-0 text-[#854844]"
                              aria-hidden="true"
                            />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#F2E9E6] pt-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        disabled={service.inStock === false}
                        onClick={() => onAddToCart(service)}
                        className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#854844] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E3936] disabled:cursor-not-allowed disabled:bg-[#B8A5A1]"
                      >
                        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {service.inStock === false
                            ? 'ناموجود موقت'
                            : 'افزودن به سبد خرید'}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectServiceForOrder(service.id)}
                        className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#DECFCB] bg-[#FBF8F6] px-4 py-2.5 text-sm font-semibold text-[#1F1918] transition-colors hover:bg-[#F5ECEA]"
                      >
                        <span>سفارش سفارشی / مشوره</span>
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="text-xs font-semibold text-[#6B5E5B] transition-colors hover:text-[#854844]"
                    >
                      تماس با گالری کابل
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
