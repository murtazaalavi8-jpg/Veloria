import {ArrowLeft, Award, CheckCircle2, ShieldCheck, Users} from 'lucide-react';
import {MediaFrame} from '../components/MediaFrame';
import {BRAND_ASSETS, MILESTONES, TEAM_MEMBERS} from '../data/businessData';
import {PageRoute} from '../types/business';

interface AboutPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const METHODOLOGY_STEPS = [
  {
    num: '۰۱',
    title: 'گزینش دقیق متریال و طراحی',
    desc: 'تمامی زیورآلات و اکسسوری‌های ولوریا از نظر کیفیت آبکاری، ضدحساسیت بودن و دوام قفل‌ها و یراق‌آلات بررسی می‌شوند.',
  },
  {
    num: '۰۲',
    title: 'بسته‌بندی اختصاصی رزگلد',
    desc: 'هر سفارش داخل کاغذ ابریشمی، باکس کلکسیونی و ساک دستی رسمی VELORIA همراه با کارت پیام شخصی‌سازی‌شده آماده می‌گردد.',
  },
  {
    num: '۰۳',
    title: 'مشوره صادقانه و ارسال عکس واقعی',
    desc: 'پیش از نهایی شدن خرید یا ارسال تحفه، در صورت تمایل تصویر واقعی باکس آماده‌شده از طریق واتساپ برای شما فرستاده می‌شود.',
  },
  {
    num: '۰۴',
    title: 'تضمین رضایت و تحویل مطمئن در کابل و ولایات',
    desc: 'همراهی تیم پشتیبانی ولوریا از لحظه انتخاب مدل تا تحویل سالم بسته به دست شما یا تحفه‌گیرنده ادامه دارد.',
  },
];

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div>
      {/* About Hero featuring official VELORIA ffinds circular emblem */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#854844]">
              <span className="font-veloria tracking-[0.2em] uppercase">
                VELORIA ffinds
              </span>
              <span aria-hidden="true">·</span>
              <span>داستان برند ولوریا در کابل</span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold leading-[1.3] text-[#1F1918] sm:text-4xl">
              جایی که ظرافت، اصالت و هنر تحفه دادن به هم می‌رسند
            </h1>
            <p className="mt-5 text-base leading-8 text-[#5E524F]">
              ولوریا (VELORIA Accessories &amp; More) با الهام از لطافت رنگ‌های
              رزگلد، صورتی پودری و خطوط کلاسیک زیورآلات ظریف شکل گرفت. هدف ما در
              گالری شهر نو کابل، گردآوری اکسسوری‌هایی است که نه‌تنها استایل
              روزمره و محفلی شما را تکمیل کنند، بلکه با بسته‌بندی امضادار خود
              احساس ارزشمند بودن را در همان نگاه اول منتقل سازند.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#6B5E5B]">
              تیم گزینش و استایل ولوریا تا امروز بیش از ۲,۴۰۰ باکس تحفه شخصی،
              ست زیورآلات عروسی و سفارش VIP شرکتی را در کابل و ولایات افغانستان
              با دقت و سلیقه هنری آماده و تحویل داده است.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-[#E8DCD8] pt-6 text-xs text-[#5E524F]">
              <span className="inline-flex items-center gap-2 font-medium text-[#1F1918]">
                <Award className="h-4 w-4 text-[#854844]" aria-hidden="true" />
                متریال استیل ۳۱۶ ضدحساسیت و ابریشم طبیعی
              </span>
              <span className="inline-flex items-center gap-2 font-medium text-[#1F1918]">
                <ShieldCheck className="h-4 w-4 text-[#854844]" aria-hidden="true" />
                پرداخت آسان به افغانی و دالر در کابل
              </span>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-[400px] overflow-hidden rounded-3xl border border-[#E8DCD8] bg-white p-5 shadow-sm">
              <MediaFrame
                src={BRAND_ASSETS.emblemLogo}
                alt="نشان رسمی و لوگوی رزگلد VELORIA ffinds Accessories & More"
                aspectClass="aspect-square"
                className="rounded-2xl"
                priority
              />
              <div className="mt-4 text-center">
                <div className="font-veloria text-lg font-semibold tracking-[0.2em] text-[#1F1918]">
                  VELORIA ffinds
                </div>
                <div className="mt-0.5 text-xs text-[#6B5E5B]">
                  نشان رسمی گالری ولوریا · کابل، افغانستان
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Milestones */}
      <section className="border-t border-[#E8DCD8] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#854844]">
              مسیر شکل‌گیری و سوابق ولوریا
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#1F1918] sm:text-3xl">
              از گزینش قطعات خاص تا فروشگاه آنلاین کابل و ولایات
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((item) => (
              <div
                key={item.year}
                className="flex flex-col justify-between rounded-2xl border border-[#E8DCD8] bg-[#FBF8F6] p-6"
              >
                <div>
                  <div className="text-2xl font-extrabold tabular-nums text-[#854844]">
                    {item.year}
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#1F1918]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-[#5E524F]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="border-t border-[#E8DCD8] bg-[#FBF8F6] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#854844]">
              استانداردهای کیفیت ولوریا
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#1F1918] sm:text-3xl">
              تعهد ما در انتخاب، بسته‌بندی و ارسال هر سفارش
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {METHODOLOGY_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-[#E8DCD8] bg-white p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold tabular-nums text-[#854844]">
                    {step.num}.
                  </span>
                  <h3 className="text-lg font-bold text-[#1F1918]">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-[#5E524F]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curation & Styling Team */}
      <section className="border-t border-[#E8DCD8] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#854844]">
                تیم گزینش و مشوره استایل
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#1F1918] sm:text-3xl">
                همراهان شما در گالری کابل برای انتخاب بهترین تحفه
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-[#6B5E5B]">
              <Users className="h-4 w-4 text-[#854844]" aria-hidden="true" />
              <span>مشوره تخصصی آنلاین و حضوری در شهر نو</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E8DCD8] bg-[#FBF8F6] p-6"
              >
                <div>
                  <h3 className="text-base font-bold text-[#1F1918]">
                    {member.name}
                  </h3>
                  <div className="mt-1 text-xs font-semibold text-[#854844]">
                    {member.role}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[#5E524F]">
                    {member.specialty}
                  </p>
                </div>
                <div className="mt-5 border-t border-[#E8DCD8] pt-3 text-xs text-[#6B5E5B]">
                  {member.experience}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#4A3835] bg-[#261D1C] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold">
                برای انتخاب تحفه یا ست زیورآلات محفل به راهنمایی نیاز دارید؟
              </h3>
              <p className="mt-2 flex items-center gap-2 text-sm text-[#E8DCD8]">
                <CheckCircle2 className="h-4 w-4 text-[#D4B28C]" aria-hidden="true" />
                <span>با مشاوران ولوریا در کابل در ارتباط باشید تا متناسب با سلیقه و بودجه شما پیشنهاد بفرستیم.</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact', 'consultation-form')}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-[#1F1918] transition-colors hover:bg-[#F5ECEA]"
            >
              <span>درخواست مشوره رایگان</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
