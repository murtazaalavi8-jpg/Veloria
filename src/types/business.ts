export type PageRoute = 'home' | 'about' | 'services' | 'track' | 'contact' | 'admin';

export type ServiceCategory = 'all' | 'jewelry' | 'accessories' | 'gifts' | 'styling';

export type CurrencyCode = 'AFN' | 'USD';

export type OrderStatus = 'received' | 'preparing' | 'ready' | 'delivered' | 'cancelled';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  timeline: string;
  priceAfn: number;
  priceUsd: number;
  isFree?: boolean;
  availability: string;
  imageSrc?: string;
  imageAlt?: string;
  visualType?: 'jewelry' | 'silk' | 'giftbox' | 'styling';
  inStock?: boolean;
  isFromFirestore?: boolean;
}

export interface CartItem {
  service: ServiceItem;
  quantity: number;
}

export interface OrderLineItem {
  productId: string;
  title: string;
  quantity: number;
  priceAfn: number;
  priceUsd: number;
}

export interface StoreOrder {
  orderId: string;
  trackingCode: string;
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  items: OrderLineItem[];
  currency: CurrencyCode;
  totalAfn: number;
  totalUsd: number;
  budgetRange?: string;
  message?: string;
  status: OrderStatus;
  adminNote: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface PublicOrderStatus {
  orderId: string;
  trackingCode: string;
  status: OrderStatus;
  itemCount: number;
  itemSummary: string;
  currency: CurrencyCode;
  totalAfn: number;
  totalUsd: number;
  adminNote: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export const ORDER_STATUS_META: Record<
  OrderStatus,
  {
    label: string;
    customerTitle: string;
    customerHint: string;
    badgeClass: string;
    stepIndex: number;
  }
> = {
  received: {
    label: 'درخواست دریافت شد',
    customerTitle: 'سفارش شما ثبت و دریافت شد',
    customerHint: 'تیم ولوریا در کابل سفارش شما را بررسی و تأیید می‌کند.',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-900',
    stepIndex: 0,
  },
  preparing: {
    label: 'در حال آماده‌سازی',
    customerTitle: 'در حال چیدمان و بسته‌بندی اختصاصی',
    customerHint: 'اقلام شما با دقت بررسی و داخل باکس رزگلد ولوریا آماده می‌شوند.',
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-900',
    stepIndex: 1,
  },
  ready: {
    label: 'آماده تحویل / ارسال شد',
    customerTitle: 'بسته آماده تحویل یا در مسیر ارسال است',
    customerHint: 'سفارش شما به پیک کابل تحویل داده شده یا آماده دریافت حضوری در شهر نو است.',
    badgeClass: 'border-violet-200 bg-violet-50 text-violet-900',
    stepIndex: 2,
  },
  delivered: {
    label: 'تحویل داده شد',
    customerTitle: 'سفارش با موفقیت تحویل داده شد',
    customerHint: 'از خرید و اعتماد شما به گالری ولوریا سپاسگزاریم.',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    stepIndex: 3,
  },
  cancelled: {
    label: 'لغو شده',
    customerTitle: 'سفارش لغو گردیده است',
    customerHint: 'برای معلومات بیشتر می‌توانید با واتساپ یا تلفن گالری در تماس شوید.',
    badgeClass: 'border-rose-200 bg-rose-50 text-rose-900',
    stepIndex: -1,
  },
};

export interface CaseStudy {
  id: string;
  client: string;
  sector: string;
  serviceRef: string;
  metric: string;
  timeframe: string;
  summary: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  serviceUsed: string;
  quote: string;
  outcome: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
}

export interface ConsultationRequest {
  id: string;
  trackingCode: string;
  fullName: string;
  phone: string;
  email: string;
  serviceId: string;
  serviceTitle: string;
  budgetRange: string;
  message: string;
  createdAt: string;
}
