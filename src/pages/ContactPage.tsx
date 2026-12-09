import {Clock, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {ConsultationForm} from '../components/ConsultationForm';
import {OfficeMap} from '../components/OfficeMap';
import {COMPANY_INFO} from '../data/businessData';

interface ContactPageProps {
  preselectedServiceId?: string;
}

export function ContactPage({preselectedServiceId}: ContactPageProps) {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'سلام، از صفحه تماس با ما سایت گروه رسا برای مشاوره پیام می‌دهم.'
  )}`;

  return (
    <div>
      {/* Header */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 lg:pt-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-blue-800">
            تماس با گروه رسا
          </p>
          <h1 className="mt-3 text-3xl font-extrabold leading-[1.3] text-slate-900 sm:text-4xl">
            ارتباط مستقیم، درخواست مشاوره و سفارش آنلاین
          </h1>
          <p className="mt-4 text-base leading-8 text-slate-600">
            برای دریافت مشاوره تخصصی، استعلام هزینه پروژه یا هماهنگی جلسه
            حضوری می‌توانید از طریق تلفن مستقیم، واتساپ یا فرم زیر با ما در
            ارتباط باشید.
          </p>
        </div>
      </section>

      {/* Main Content: Contact Info + Form */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-slate-900">
                راه‌های ارتباط مستقیم
              </h2>

              <div className="mt-5 divide-y divide-slate-100 text-sm">
                <div className="flex items-start gap-3 py-3.5">
                  <Phone
                    className="mt-1 h-4 w-4 shrink-0 text-blue-800"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      تلفن دفتر مرکزی و خط همراه
                    </div>
                    <div className="mt-1 flex flex-col gap-1">
                      <a
                        href={COMPANY_INFO.phoneHref}
                        dir="ltr"
                        className="font-bold tabular-nums text-slate-900 hover:text-blue-800"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                      <a
                        href={COMPANY_INFO.mobileHref}
                        dir="ltr"
                        className="font-semibold tabular-nums text-slate-700 hover:text-blue-800"
                      >
                        {COMPANY_INFO.mobileDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 py-3.5">
                  <Mail
                    className="mt-1 h-4 w-4 shrink-0 text-blue-800"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      پست الکترونیک
                    </div>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="mt-1 inline-block font-bold text-slate-900 hover:text-blue-800"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 py-3.5">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-blue-800"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      نشانی دفتر مرکزی
                    </div>
                    <p className="mt-1 leading-6 text-slate-800">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 py-3.5">
                  <Clock
                    className="mt-1 h-4 w-4 shrink-0 text-blue-800"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      ساعات کاری و پاسخگویی
                    </div>
                    <p className="mt-1 text-slate-800">
                      {COMPANY_INFO.workingHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-2">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>تماس تلفنی مستقیم</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>پیام در واتساپ</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <ConsultationForm preselectedServiceId={preselectedServiceId} />
          </div>
        </div>

        {/* Google Map Section */}
        <div className="mt-10">
          <OfficeMap />
        </div>
      </section>
    </div>
  );
}
