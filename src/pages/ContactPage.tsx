import {Clock, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {ConsultationForm} from '../components/ConsultationForm';
import {OfficeMap} from '../components/OfficeMap';
import {COMPANY_INFO} from '../data/businessData';
import {CartItem, CurrencyCode, ServiceItem} from '../types/business';

interface ContactPageProps {
  products: ServiceItem[];
  cartItems: CartItem[];
  currency: CurrencyCode;
  preselectedServiceId?: string;
  prefilledNote?: string;
  onClearCart: () => void;
  onOrderSuccess: (trackingCode: string) => void;
}

export function ContactPage({
  products,
  cartItems,
  currency,
  preselectedServiceId,
  prefilledNote,
  onClearCart,
  onOrderSuccess,
}: ContactPageProps) {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'سلام، از صفحه تماس با ما فروشگاه ولوریا (کابل) برای مشوره پیام می‌دهم.'
  )}`;

  return (
    <div>
      {/* Header */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 lg:pt-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#854844]">
            تماس با ولوریا — کابل، افغانستان
          </p>
          <h1 className="mt-3 text-3xl font-extrabold leading-[1.3] text-[#1F1918] sm:text-4xl">
            ارتباط مستقیم، مشوره خرید و ثبت سفارش آنلاین
          </h1>
          <p className="mt-4 text-base leading-8 text-[#5E524F]">
            برای دریافت مشوره انتخاب تحفه و اکسسوری، هماهنگی ارسال فوری در
            کابل یا بازدید حضوری از گالری شهر نو می‌توانید از طریق تلفن، واتساپ
            یا فرم زیر سفارش خود را ثبت و کد پیگیری دریافت کنید.
          </p>
        </div>
      </section>

      {/* Main Content: Contact Info + Form */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#E8DCD8] bg-white p-6">
              <h2 className="text-lg font-bold text-[#1F1918]">
                راه‌های ارتباط مستقیم با گالری کابل
              </h2>

              <div className="mt-5 divide-y divide-[#F2E9E6] text-sm">
                <div className="flex items-start gap-3 py-3.5">
                  <Phone
                    className="mt-1 h-4 w-4 shrink-0 text-[#854844]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-[#6B5E5B]">
                      تلفن گالری و خط مستقیم واتساپ (افغانستان)
                    </div>
                    <div className="mt-1 flex flex-col gap-1">
                      <a
                        href={COMPANY_INFO.mobileHref}
                        dir="ltr"
                        className="font-bold tabular-nums text-[#1F1918] hover:text-[#854844]"
                      >
                        {COMPANY_INFO.mobileDisplay}
                      </a>
                      <a
                        href={COMPANY_INFO.phoneHref}
                        dir="ltr"
                        className="font-semibold tabular-nums text-[#4A3F3D] hover:text-[#854844]"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 py-3.5">
                  <Mail
                    className="mt-1 h-4 w-4 shrink-0 text-[#854844]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-[#6B5E5B]">
                      پست الکترونیک (ایمیل)
                    </div>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="mt-1 inline-block font-bold text-[#1F1918] hover:text-[#854844]"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 py-3.5">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[#854844]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-[#6B5E5B]">
                      نشانی گالری کابل
                    </div>
                    <p className="mt-1 leading-6 text-[#1F1918]">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 py-3.5">
                  <Clock
                    className="mt-1 h-4 w-4 shrink-0 text-[#854844]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-[#6B5E5B]">
                      ساعات کاری گالری و پاسخگویی
                    </div>
                    <p className="mt-1 text-[#1F1918]">
                      {COMPANY_INFO.workingHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#F2E9E6] pt-5 sm:grid-cols-2">
                <a
                  href={COMPANY_INFO.mobileHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1F1918] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#3A2E2C]"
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
            <ConsultationForm
              products={products}
              cartItems={cartItems}
              currency={currency}
              preselectedServiceId={preselectedServiceId}
              prefilledNote={prefilledNote}
              onClearCart={onClearCart}
              onOrderSuccess={onOrderSuccess}
            />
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
