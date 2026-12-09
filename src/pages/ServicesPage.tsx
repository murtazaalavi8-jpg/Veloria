import {ArrowLeft, Check, Clock} from 'lucide-react';
import {useState} from 'react';
import {MediaFrame} from '../components/MediaFrame';
import {SERVICES} from '../data/businessData';
import {PageRoute, ServiceCategory} from '../types/business';

interface ServicesPageProps {
  onSelectServiceForOrder: (serviceId: string) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const CATEGORIES: {id: ServiceCategory; label: string}[] = [
  {id: 'all', label: 'همه خدمات'},
  {id: 'web', label: 'فناوری و وب'},
  {id: 'branding', label: 'برندینگ و طراحی'},
  {id: 'marketing', label: 'رشد و بازاریابی'},
  {id: 'consulting', label: 'مشاوره کسب‌وکار'},
];

export function ServicesPage({
  onSelectServiceForOrder,
  onNavigate,
}: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((srv) => srv.category === activeCategory);

  return (
    <div>
      {/* Services Header & Interactive Category Filter */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 lg:pt-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-blue-800">
            کاتالوگ کامل خدمات گروه رسا
          </p>
          <h1 className="mt-3 text-3xl font-extrabold leading-[1.3] text-slate-900 sm:text-4xl">
            خدمات تخصصی طراحی، مهندسی و رشد آنلاین کسب‌وکار
          </h1>
          <p className="mt-4 text-base leading-8 text-slate-600">
            تمامی خدمات با قرارداد شفاف، زمان‌بندی مشخص و پشتیبانی کامل پس از
            تحویل ارائه می‌شوند. با انتخاب هر خدمت می‌توانید مستقیماً سفارش یا
            درخواست مشاوره اختصاصی خود را ثبت کنید.
          </p>
        </div>

        {/* Interactive Filter Segmented Controls */}
        <div
          role="tablist"
          aria-label="فیلتر دسته‌بندی خدمات"
          className="mt-8 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5"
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
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="space-y-8">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-12"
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
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{service.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {service.timeline}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-700">
                      {service.startingBudget}
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl">
                    {service.number}. {service.title}
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {service.fullDescription}
                  </p>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <h3 className="text-xs font-bold text-slate-800">
                      اقلام تحویلی و دستاوردهای کلیدی:
                    </h3>
                    <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {service.deliverables.map((del) => (
                        <li
                          key={del}
                          className="flex items-start gap-2 text-xs leading-6 text-slate-600"
                        >
                          <Check
                            className="mt-1 h-3.5 w-3.5 shrink-0 text-blue-800"
                            aria-hidden="true"
                          />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForOrder(service.id)}
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-blue-800 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-900"
                  >
                    <span>ثبت سفارش و دریافت پیش‌فاکتور</span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="text-xs font-semibold text-slate-600 transition-colors hover:text-blue-800"
                  >
                    سوال دارید؟ تماس با کارشناس
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
