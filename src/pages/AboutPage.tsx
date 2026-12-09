import {ArrowLeft, Award, CheckCircle2, ShieldCheck, Users} from 'lucide-react';
import {MediaFrame} from '../components/MediaFrame';
import {MILESTONES, TEAM_MEMBERS} from '../data/businessData';
import {PageRoute} from '../types/business';

interface AboutPageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const METHODOLOGY_STEPS = [
  {
    num: '۰۱',
    title: 'تحلیل بازار و معماری نیازها',
    desc: 'پیش از هر خط کد یا طراحی، مدل درآمدی، مشتریان هدف و مزیت رقابتی شما را مستندسازی می‌کنیم.',
  },
  {
    num: '۰۲',
    title: 'طراحی سیستم بصری و تجربه کاربری',
    desc: 'ساختار صفحات با تمرکز بر سادگی مسیر سفارش، خوانایی تایپوگرافی فارسی و انطباق کامل با موبایل طراحی می‌شود.',
  },
  {
    num: '۰۳',
    title: 'توسعه استاندارد و بهینه‌سازی سئو',
    desc: 'پیاده‌سازی با کدنویسی تمیز، سرعت بارگذاری بالا و ساختار فنی منطبق با آخرین الگوریتم‌های گوگل.',
  },
  {
    num: '۰۴',
    title: 'آموزش، تحویل شفاف و رشد مستمر',
    desc: 'تحویل کامل دسترسی‌ها، آموزش تیم شما و پشتیبانی مهندسی برای پایداری و ارتقای مداوم نرخ تبدیل.',
  },
];

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div>
      {/* About Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold text-blue-800">
              درباره گروه مهندسی و مشاوره رسا
            </p>
            <h1 className="mt-3 text-3xl font-extrabold leading-[1.3] text-slate-900 sm:text-4xl">
              ۹ سال تجربه در خلق زیرساخت‌های دیجیتال معتبر برای کسب‌وکارها
            </h1>
            <p className="mt-5 text-base leading-8 text-slate-600">
              گروه رسا در سال ۱۳۹۶ با هدف پر کردن شکاف میان «طراحی زیبا» و
              «نتیجه‌بخشی واقعی تجاری» بنیان‌گذاری شد. ما باور داریم یک وب‌سایت
              یا سیستم برندینگ موفق، نه صرفاً یک ویترین نمایشی، بلکه موتور
              اعتمادسازی و جذب مشتری برای کسب‌وکار است.
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              امروز تیم چندتخصصی ما متشکل از مهندسان نرم‌افزار، طراحان تجربه
              کاربری و استراتژیست‌های سئو و رشد، بیش از ۱۸۰ پروژه موفق را برای
              شرکت‌های صنعتی، بازرگانی، خدماتی و استارتاپ‌ها به سرانجام رسانده
              است.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-6 text-xs text-slate-600">
              <span className="inline-flex items-center gap-2 font-medium text-slate-800">
                <Award className="h-4 w-4 text-blue-800" aria-hidden="true" />
                فرآیندهای منطبق با استاندارد ISO 9001
              </span>
              <span className="inline-flex items-center gap-2 font-medium text-slate-800">
                <ShieldCheck className="h-4 w-4 text-blue-800" aria-hidden="true" />
                ضمانت کیفیت کد و سئو فنی
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaFrame
              src="/src/assets/images/about_team_collaboration_1796832183624.jpg"
              alt="همفکری تیم استراتژی، طراحی و مهندسی گروه رسا در دفتر مرکزی"
              aspectClass="aspect-[4/3] lg:h-full"
              className="rounded-2xl border border-slate-200"
              priority
            />
          </div>
        </div>
      </section>

      {/* Work History & Milestones */}
      <section className="border-t border-slate-200/80 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-blue-800">
              سوابق و مسیر رشد شرکت
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              از هسته مهندسی وب تا شریک استراتژیک برندهای منطقه
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((item) => (
              <div
                key={item.year}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#FAF9F6] p-6"
              >
                <div>
                  <div className="text-2xl font-extrabold tabular-nums text-blue-800">
                    {item.year}
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Methodology */}
      <section className="border-t border-slate-200/80 bg-[#FAF9F6] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-blue-800">
              روش‌شناسی اجرای پروژه
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              چگونه پروژه‌های شما را به نتیجه قطعی می‌رسانیم؟
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {METHODOLOGY_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold tabular-nums text-blue-800">
                    {step.num}.
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="border-t border-slate-200/80 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-blue-800">
                تیم رهبری و متخصصان
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                متخصصانی که مستقیماً روی پروژه شما کار می‌کنند
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-slate-600">
              <Users className="h-4 w-4 text-blue-800" aria-hidden="true" />
              <span>تیم تمام‌وقت مهندسی، طراحی و سئو</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#FAF9F6] p-6"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {member.name}
                  </h3>
                  <div className="mt-1 text-xs font-semibold text-blue-800">
                    {member.role}
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {member.specialty}
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-200/70 pt-3 text-xs text-slate-500">
                  {member.experience}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-slate-900 p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold">
                مطمئن نیستید کدام سرویس برای مرحله فعلی کسب‌وکار شما مناسب‌تر است؟
              </h3>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>با دریافت مشاوره رایگان، نقشه راه دقیق و برآورد هزینه دریافت کنید.</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact', 'consultation-form')}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100"
            >
              <span>رزرو جلسه مشاوره</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
