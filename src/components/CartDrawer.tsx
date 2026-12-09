import {MessageCircle, Minus, Plus, ShoppingBag, Trash2, X} from 'lucide-react';
import {COMPANY_INFO, formatDualPrice} from '../data/businessData';
import {CartItem, CurrencyCode} from '../types/business';
import {CurrencySwitcher} from './CurrencySwitcher';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onClose: () => void;
  onUpdateQty: (serviceId: string, delta: number) => void;
  onRemoveItem: (serviceId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  currency,
  onCurrencyChange,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const totalAfn = items.reduce(
    (sum, item) => sum + item.service.priceAfn * item.quantity,
    0
  );
  const totalUsd = items.reduce(
    (sum, item) => sum + item.service.priceUsd * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const formattedTotal = formatDualPrice(totalAfn, totalUsd, currency);

  const buildWhatsappOrderHref = () => {
    const lines = items.map((i) => {
      const unit = formatDualPrice(
        i.service.priceAfn,
        i.service.priceUsd,
        currency,
        i.service.isFree
      );
      return `• ${i.service.title} (${i.quantity} عدد) - ${unit.primary}`;
    });
    const text = `سلام، سفارش جدید از فروشگاه ولوریا (VELORIA - کابل):\n${lines.join(
      '\n'
    )}\nجمع کل: ${formattedTotal.primary} (${formattedTotal.secondary})`;
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید ولوریا"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-[#FBF8F6] text-[#1F1918] shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8DCD8] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#854844]" aria-hidden="true" />
            <h2 className="text-base font-bold">
              سبد خرید ولوریا{' '}
              <span className="tabular-nums text-xs font-medium text-[#6B5E5B]">
                ({totalCount})
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن سبد خرید"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8DCD8] text-[#6B5E5B] transition-colors hover:bg-[#F5ECEA] hover:text-[#1F1918]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Currency Switcher Row */}
        <div className="flex items-center justify-between border-b border-[#E8DCD8] bg-[#FBF8F6] px-5 py-2.5">
          <span className="text-xs font-medium text-[#6B5E5B]">
            نمایش قیمت به:
          </span>
          <CurrencySwitcher currency={currency} onChange={onCurrencyChange} />
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag
                className="h-10 w-10 text-[#C8B7B2]"
                aria-hidden="true"
              />
              <p className="mt-4 text-sm font-bold text-[#1F1918]">
                سبد خرید شما هنوز خالی است
              </p>
              <p className="mt-1.5 max-w-xs text-xs leading-6 text-[#6B5E5B]">
                از بخش محصولات و خدمات، باکس تحفه یا زیورآلات دلخواه خود را
                انتخاب کنید.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({service, quantity}) => {
                const unitPrice = formatDualPrice(
                  service.priceAfn,
                  service.priceUsd,
                  currency,
                  service.isFree
                );
                const lineTotal = formatDualPrice(
                  service.priceAfn * quantity,
                  service.priceUsd * quantity,
                  currency,
                  service.isFree
                );
                return (
                  <div
                    key={service.id}
                    className="rounded-xl border border-[#E8DCD8] bg-white p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs text-[#6B5E5B]">
                          {service.categoryLabel}
                        </div>
                        <h3 className="mt-1 text-sm font-bold text-[#1F1918]">
                          {service.title}
                        </h3>
                        <div className="mt-1.5 text-xs font-semibold tabular-nums text-[#854844]">
                          {unitPrice.primary}
                          {!service.isFree && (
                            <span className="mr-1.5 font-normal text-[#6B5E5B]">
                              · {unitPrice.secondary}
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(service.id)}
                        aria-label={`حذف ${service.title}`}
                        className="rounded-md p-1.5 text-[#8A7A76] transition-colors hover:bg-[#F5ECEA] hover:text-rose-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#F2E9E6] pt-3">
                      <div className="inline-flex items-center gap-2 rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-1.5 py-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(service.id, -1)}
                          aria-label="کاهش تعداد"
                          className="inline-flex h-7 w-7 items-center justify-center rounded text-[#1F1918] hover:bg-white"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[20px] text-center text-xs font-bold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(service.id, 1)}
                          aria-label="افزایش تعداد"
                          className="inline-flex h-7 w-7 items-center justify-center rounded text-[#1F1918] hover:bg-white"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-xs font-bold tabular-nums text-[#1F1918]">
                        {lineTotal.primary}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Checkout Actions */}
        {items.length > 0 && (
          <div className="border-t border-[#E8DCD8] bg-white p-5">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-[#6B5E5B]">جمع کل سفارش:</span>
              <div className="text-left">
                <div className="text-base font-extrabold tabular-nums text-[#1F1918]">
                  {formattedTotal.primary}
                </div>
                {(totalAfn > 0 || totalUsd > 0) && (
                  <div className="text-xs tabular-nums text-[#6B5E5B]">
                    {formattedTotal.secondary}
                  </div>
                )}
              </div>
            </div>
            <p className="mt-1.5 text-xs text-[#6B5E5B]">
              شامل بسته‌بندی اختصاصی VELORIA و تحویل در کابل
            </p>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={onProceedToCheckout}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#854844] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E3936]"
              >
                تکمیل سفارش و ثبت آدرس کابل / ولایات
              </button>
              <a
                href={buildWhatsappOrderHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-emerald-700 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
              >
                <MessageCircle className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>ثبت سریع سفارش در واتساپ</span>
              </a>
              <button
                type="button"
                onClick={onClearCart}
                className="w-full py-1.5 text-xs font-medium text-[#6B5E5B] hover:text-[#1F1918]"
              >
                خالی کردن سبد خرید
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
