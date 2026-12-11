import {onAuthStateChanged, signInWithPopup, signOut, User} from 'firebase/auth';
import {
  CheckCircle2,
  ClipboardCheck,
  Edit3,
  Eye,
  ImagePlus,
  LogIn,
  LogOut,
  MessageCircle,
  Package,
  Phone,
  Plus,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import {ChangeEvent, FormEvent, useEffect, useMemo, useState} from 'react';
import {MediaFrame} from '../components/MediaFrame';
import {COMPANY_INFO, formatDualPrice} from '../data/businessData';
import {ADMIN_EMAIL, auth, googleProvider, isAdminUser} from '../lib/firebase';
import {
  compressImageToDataUrl,
  deleteOrderRecord,
  formatFirestoreDate,
  removeProduct,
  saveProduct,
  seedDefaultProducts,
  subscribeAllOrders,
  toggleProductStock,
  updateOrderStatus,
} from '../services/storeService';
import {
  CurrencyCode,
  ORDER_STATUS_META,
  OrderStatus,
  PageRoute,
  ServiceCategory,
  ServiceItem,
  StoreOrder,
} from '../types/business';

interface AdminPageProps {
  products: ServiceItem[];
  firestoreProductCount: number;
  currency: CurrencyCode;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

type AdminTab = 'orders' | 'products';
type OrderFilter = 'all' | OrderStatus;

const CATEGORY_OPTIONS: {id: Exclude<ServiceCategory, 'all'>; label: string}[] = [
  {id: 'jewelry', label: 'زیورآلات ظریف'},
  {id: 'accessories', label: 'اکسسوری و کیف'},
  {id: 'gifts', label: 'باکس تحفه اختصاصی'},
  {id: 'styling', label: 'مشاوره استایل'},
];

const QUICK_ADMIN_NOTES = [
  'سفارش شما دریافت و تایید شد؛ همکاران ما در حال آماده‌سازی هستند.',
  'بسته‌بندی باکس رزگلد ولوریا تکمیل شد و امروز ارسال می‌گردد.',
  'سفارش شما تحویل پیک شد و به‌زودی به آدرس شما در کابل می‌رسد.',
  'سفارش شما آماده دریافت حضوری در گالری شهر نو، مارکیت بهار است.',
];

function toWhatsappPhone(rawPhone: string): string {
  const digits = rawPhone
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[^\d]/g, '');
  if (!digits) return COMPANY_INFO.whatsappNumber;
  if (digits.startsWith('93')) return digits;
  if (digits.startsWith('0')) return `93${digits.slice(1)}`;
  return `93${digits}`;
}

export function AdminPage({
  products,
  firestoreProductCount,
  currency,
  onNavigate,
}: AdminPageProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('orders');
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [orderFilter, setOrderFilter] = useState<OrderFilter>('all');

  // Local draft edits for order status + note
  const [draftStatuses, setDraftStatuses] = useState<Record<string, OrderStatus>>({});
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});
  const [savingOrderId, setSavingOrderId] = useState<string | null>(null);
  const [savedOrderId, setSavedOrderId] = useState<string | null>(null);
  const [confirmDeleteOrderId, setConfirmDeleteOrderId] = useState<string | null>(null);

  // Product CRUD state
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [pNumber, setPNumber] = useState('۰۶');
  const [pTitle, setPTitle] = useState('');
  const [pCategory, setPCategory] = useState<Exclude<ServiceCategory, 'all'>>('jewelry');
  const [pShortDesc, setPShortDesc] = useState('');
  const [pFullDesc, setPFullDesc] = useState('');
  const [pDeliverablesText, setPDeliverablesText] = useState(
    'ضدحساسیت و آبکاری باکیفیت\nبسته‌بندی رزگلد رسمی VELORIA\nارسال سریع در کابل و ولایات'
  );
  const [pTimeline, setPTimeline] = useState('ارسال همان روز در کابل');
  const [pPriceAfn, setPPriceAfn] = useState('2500');
  const [pPriceUsd, setPPriceUsd] = useState('35');
  const [pIsFree, setPIsFree] = useState(false);
  const [pAvailability, setPAvailability] = useState('موجود در گالری کابل');
  const [pInStock, setPInStock] = useState(true);
  const [pImageSrc, setPImageSrc] = useState('');
  const [pFormError, setPFormError] = useState('');
  const [pSaving, setPSaving] = useState(false);
  const [pSuccessMsg, setPSuccessMsg] = useState('');
  const [seeding, setSeeding] = useState(false);
  const [confirmDeleteProductId, setConfirmDeleteProductId] = useState<string | null>(null);

  const authorized = isAdminUser(user);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!authReady || !authorized) {
      setOrders([]);
      return;
    }
    setOrdersLoading(true);
    const unsub = subscribeAllOrders(
      (list) => {
        setOrders(list);
        setOrdersLoading(false);
      },
      (err) => {
        setOrdersLoading(false);
        console.error('Failed to load orders:', err);
      }
    );
    return unsub;
  }, [authReady, authorized]);

  const handleSignIn = async () => {
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error && err.message.includes('popup-closed-by-user')
          ? 'پنجره ورود گوگل بسته شد. لطفاً دوباره امتحان کنید.'
          : 'ورود با حساب گوگل انجام نشد. لطفاً مسدودکننده پاپ‌آپ را بررسی کرده و دوباره تلاش کنید.'
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const openNewProductForm = () => {
    const nextIdx = String(products.length + 1).padStart(2, '0');
    const faIdx = nextIdx.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
    setEditingProductId(null);
    setPNumber(faIdx);
    setPTitle('');
    setPCategory('jewelry');
    setPShortDesc('');
    setPFullDesc('');
    setPDeliverablesText(
      'ضدحساسیت و آبکاری باکیفیت\nبسته‌بندی رزگلد رسمی VELORIA\nارسال سریع در کابل و ولایات'
    );
    setPTimeline('ارسال همان روز در کابل');
    setPPriceAfn('2500');
    setPPriceUsd('35');
    setPIsFree(false);
    setPAvailability('موجود در گالری کابل');
    setPInStock(true);
    setPImageSrc('');
    setPFormError('');
    setShowProductForm(true);
  };

  const openEditProductForm = (item: ServiceItem) => {
    setEditingProductId(item.id);
    setPNumber(item.number);
    setPTitle(item.title);
    setPCategory(item.category);
    setPShortDesc(item.shortDescription);
    setPFullDesc(item.fullDescription);
    setPDeliverablesText(item.deliverables.join('\n'));
    setPTimeline(item.timeline);
    setPPriceAfn(String(item.priceAfn));
    setPPriceUsd(String(item.priceUsd));
    setPIsFree(Boolean(item.isFree));
    setPAvailability(item.availability);
    setPInStock(item.inStock !== false);
    setPImageSrc(item.imageSrc || '');
    setPFormError('');
    setShowProductForm(true);
    window.scrollTo({top: 140, behavior: 'smooth'});
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPFormError('');
    try {
      const compressed = await compressImageToDataUrl(file);
      setPImageSrc(compressed);
    } catch (err) {
      setPFormError(
        err instanceof Error ? err.message : 'خطا در آماده‌سازی تصویر'
      );
    }
  };

  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault();
    setPFormError('');
    setPSuccessMsg('');

    if (pTitle.trim().length < 2) {
      setPFormError('لطفاً نام محصول یا خدمت را وارد کنید.');
      return;
    }
    if (pShortDesc.trim().length < 4) {
      setPFormError('لطفاً توضیح کوتاه محصول را بنویسید.');
      return;
    }

    const numAfn = pIsFree ? 0 : Number(pPriceAfn);
    const numUsd = pIsFree ? 0 : Number(pPriceUsd);
    if (Number.isNaN(numAfn) || numAfn < 0 || Number.isNaN(numUsd) || numUsd < 0) {
      setPFormError('مبلغ افغانی و دالر باید عدد معتبر باشد.');
      return;
    }

    setPSaving(true);
    try {
      const isEditingInFirestore = Boolean(
        editingProductId && products.find((p) => p.id === editingProductId)?.isFromFirestore
      );
      await saveProduct(
        {
          id: editingProductId || undefined,
          number: pNumber,
          title: pTitle,
          category: pCategory,
          shortDescription: pShortDesc,
          fullDescription: pFullDesc || pShortDesc,
          deliverables: pDeliverablesText.split('\n'),
          timeline: pTimeline,
          priceAfn: numAfn,
          priceUsd: numUsd,
          isFree: pIsFree,
          availability: pAvailability,
          imageSrc: pImageSrc || undefined,
          inStock: pInStock,
        },
        isEditingInFirestore
      );
      setShowProductForm(false);
      setEditingProductId(null);
      setPSuccessMsg('محصول با موفقیت در فروشگاه زنده ذخیره و منتشر شد.');
    } catch (err) {
      setPFormError(
        err instanceof Error ? err.message : 'خطا در ذخیره محصول در پایگاه داده'
      );
    } finally {
      setPSaving(false);
    }
  };

  const handleSeedDefaults = async () => {
    setSeeding(true);
    setPSuccessMsg('');
    try {
      await seedDefaultProducts();
      setPSuccessMsg(
        '۵ کلکسیون پیش‌فرض VELORIA در پایگاه داده ثبت شد. اکنون می‌توانید هر کدام را ویرایش یا حذف کنید.'
      );
    } finally {
      setSeeding(false);
    }
  };

  const handleSaveOrderUpdate = async (order: StoreOrder) => {
    const nextStatus = draftStatuses[order.orderId] || order.status;
    const nextNote =
      draftNotes[order.orderId] !== undefined
        ? draftNotes[order.orderId]
        : order.adminNote || '';
    setSavingOrderId(order.orderId);
    try {
      await updateOrderStatus(order.orderId, order.trackingCode, nextStatus, nextNote);
      setSavedOrderId(order.orderId);
      setTimeout(() => {
        setSavedOrderId((prev) => (prev === order.orderId ? null : prev));
      }, 3000);
    } finally {
      setSavingOrderId(null);
    }
  };

  const newOrdersCount = useMemo(
    () => orders.filter((o) => o.status === 'received').length,
    [orders]
  );

  const inProgressCount = useMemo(
    () => orders.filter((o) => o.status === 'preparing' || o.status === 'ready').length,
    [orders]
  );

  const filteredOrders = useMemo(() => {
    if (orderFilter === 'all') return orders;
    return orders.filter((o) => o.status === orderFilter);
  }, [orders, orderFilter]);

  if (!authReady) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-sm text-[#6B5E5B]">
        در حال بررسی دسترسی مدیریت فروشگاه...
      </div>
    );
  }

  if (!user) {
    return (
      <section className="mx-auto max-w-lg px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-[#E8DCD8] bg-white p-7 sm:p-9">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5ECEA] text-[#854844]">
            <Package className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-[#1F1918]">
            پنل مدیریت فروشگاه VELORIA
          </h1>
          <p className="mt-3 text-sm leading-7 text-[#5E524F]">
            از این بخش می‌توانید حتی پس از انتشار وب‌سایت، اجناس جدید با عکس و
            قیمت افغانی/دالر اضافه کنید، موجودی را تغییر دهید و سفارش‌های
            ثبت‌شده مشتریان را تایید و مدیریت کنید.
          </p>

          {authError && (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
              {authError}
            </div>
          )}

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={handleSignIn}
              disabled={signingIn}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#854844] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E3936] disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>
                {signingIn ? 'در حال اتصال به گوگل...' : 'ورود با حساب گوگل مدیریت'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex min-h-[42px] w-full items-center justify-center rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-4 py-2 text-xs font-semibold text-[#4A3F3D] hover:bg-[#F5ECEA]"
            >
              بازگشت به صفحه اصلی فروشگاه
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!authorized) {
    return (
      <section className="mx-auto max-w-lg px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-rose-200 bg-white p-7 sm:p-9">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-700">
            <ShieldAlert className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-xl font-extrabold text-[#1F1918]">
            عدم دسترسی به پنل مدیریت
          </h1>
          <p className="mt-2 text-sm leading-7 text-[#5E524F]">
            حساب فعلی شما (<span dir="ltr" className="font-semibold">{user.email}</span>)
            به‌عنوان مدیر فروشگاه ثبت نشده است. لطفاً با حساب مالک فروشگاه (
            <span dir="ltr" className="font-semibold">{ADMIN_EMAIL}</span>) وارد شوید.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1F1918] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3A2E2C]"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>خروج و تغییر حساب گوگل</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex min-h-[42px] items-center rounded-lg border border-[#E8DCD8] px-4 py-2 text-xs font-semibold text-[#4A3F3D] hover:bg-[#F5ECEA]"
            >
              بازگشت به فروشگاه
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
      {/* Top Admin Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E8DCD8] pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold text-[#854844]">
            مدیریت زنده فروشگاه VELORIA · کابل
          </p>
          <h1 className="mt-1.5 text-2xl font-extrabold text-[#1F1918] sm:text-3xl">
            کنترل اجناس و سفارش‌های مشتریان
          </h1>
          <p className="mt-1 text-xs text-[#6B5E5B]">
            واردشده با حساب مدیریت:{' '}
            <span dir="ltr" className="font-semibold text-[#1F1918]">
              {user.email}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#DECFCB] bg-white px-3.5 py-2 text-xs font-semibold text-[#1F1918] hover:bg-[#F5ECEA]"
          >
            <Eye className="h-4 w-4 text-[#854844]" aria-hidden="true" />
            <span>مشاهده فروشگاه زنده</span>
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3.5 py-2 text-xs font-semibold text-[#5E524F] hover:bg-[#F5ECEA]"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>خروج</span>
          </button>
        </div>
      </div>

      {/* KPI Metrics Row */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E8DCD8] bg-white p-5">
          <div className="text-xs font-medium text-[#6B5E5B]">
            سفارش‌های جدید در انتظار تایید
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold tabular-nums text-[#854844]">
              {newOrdersCount}
            </span>
            <span className="text-xs text-[#6B5E5B]">
              از کل {orders.length} سفارش
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[#E8DCD8] bg-white p-5">
          <div className="text-xs font-medium text-[#6B5E5B]">
            در حال آماده‌سازی یا ارسال
          </div>
          <div className="mt-2 text-2xl font-extrabold tabular-nums text-[#1F1918]">
            {inProgressCount}
          </div>
        </div>

        <div className="rounded-xl border border-[#E8DCD8] bg-white p-5">
          <div className="text-xs font-medium text-[#6B5E5B]">
            اجناس ثبت‌شده در پایگاه داده
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold tabular-nums text-[#1F1918]">
              {firestoreProductCount}
            </span>
            <span className="text-xs text-[#6B5E5B]">
              {firestoreProductCount === 0
                ? '(نمایش اقلام نمونه پیش‌فرض)'
                : 'محصول فعال'}
            </span>
          </div>
        </div>
      </div>

      {/* Primary Section Tabs */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          className="inline-flex rounded-xl border border-[#E8DCD8] bg-white p-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'orders'}
            onClick={() => setActiveTab('orders')}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
              activeTab === 'orders'
                ? 'bg-[#854844] text-white'
                : 'text-[#5E524F] hover:bg-[#F5ECEA]'
            }`}
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>سفارش‌های مشتریان</span>
            {newOrdersCount > 0 && (
              <span
                className={`rounded px-1.5 py-0.5 text-[11px] tabular-nums ${
                  activeTab === 'orders'
                    ? 'bg-white/20 text-white'
                    : 'bg-amber-100 text-amber-900'
                }`}
              >
                {newOrdersCount} جدید
              </span>
            )}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'products'}
            onClick={() => setActiveTab('products')}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
              activeTab === 'products'
                ? 'bg-[#854844] text-white'
                : 'text-[#5E524F] hover:bg-[#F5ECEA]'
            }`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>مدیریت اجناس و قیمت‌ها ({products.length})</span>
          </button>
        </div>

        {activeTab === 'products' && (
          <button
            type="button"
            onClick={openNewProductForm}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#854844] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6E3936]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>افزودن جنس یا باکس جدید</span>
          </button>
        )}
      </div>

      {/* TAB 1: ORDERS MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="mt-6 space-y-5">
          {/* Status Filter Strip */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                {id: 'all', label: 'همه سفارش‌ها'},
                {id: 'received', label: 'دریافت‌شده (جدید)'},
                {id: 'preparing', label: 'در حال آماده‌سازی'},
                {id: 'ready', label: 'آماده تحویل / ارسال'},
                {id: 'delivered', label: 'تحویل داده شد'},
              ] as {id: OrderFilter; label: string}[]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setOrderFilter(f.id)}
                className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  orderFilter === f.id
                    ? 'border-[#854844] bg-[#854844] text-white'
                    : 'border-[#E8DCD8] bg-white text-[#5E524F] hover:bg-[#F5ECEA]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {ordersLoading ? (
            <div className="rounded-2xl border border-[#E8DCD8] bg-white p-10 text-center text-sm text-[#6B5E5B]">
              در حال دریافت لیست سفارش‌ها...
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="rounded-2xl border border-[#E8DCD8] bg-white p-10 text-center">
              <ClipboardCheck
                className="mx-auto h-10 w-10 text-[#C8B7B2]"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-bold text-[#1F1918]">
                هنوز سفارشی در این وضعیت ثبت نشده است
              </p>
              <p className="mt-1 text-xs text-[#6B5E5B]">
                هر زمان مشتری از سبد خرید یا فرم صفحه تماس سفارش بدهد، بلافاصله
                در اینجا نمایش داده می‌شود.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => {
                const currentStatus = draftStatuses[order.orderId] || order.status;
                const currentNote =
                  draftNotes[order.orderId] !== undefined
                    ? draftNotes[order.orderId]
                    : order.adminNote || '';
                const statusMeta = ORDER_STATUS_META[order.status];
                const totalFormatted = formatDualPrice(
                  order.totalAfn,
                  order.totalUsd,
                  currency
                );
                const whatsappHref = `https://wa.me/${toWhatsappPhone(
                  order.phone
                )}?text=${encodeURIComponent(
                  `سلام ${order.customerName} عزیز،\nسفارش شما از گالری VELORIA کابل با کد پیگیری ${order.trackingCode} دریافت و ثبت شد.\nوضعیت فعلی: ${
                    ORDER_STATUS_META[currentStatus].label
                  }${
                    currentNote ? `\nتوضیح فروشگاه: ${currentNote}` : ''
                  }\nمی‌توانید وضعیت لحظه‌ای سفارش خود را در سایت VELORIA بخش «پیگیری سفارش» با همین کد مشاهده کنید.`
                )}`;

                return (
                  <article
                    key={order.orderId}
                    className="rounded-2xl border border-[#E8DCD8] bg-white p-5 sm:p-6"
                  >
                    {/* Header row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2E9E6] pb-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          dir="ltr"
                          className="rounded-md bg-[#FBF8F6] px-2.5 py-1 text-xs font-extrabold tabular-nums text-[#1F1918] border border-[#E8DCD8]"
                        >
                          {order.trackingCode}
                        </span>
                        <span
                          className={`rounded-md border px-2.5 py-1 text-xs font-bold ${statusMeta.badgeClass}`}
                        >
                          {statusMeta.label}
                        </span>
                        <span className="text-xs text-[#6B5E5B]">
                          {formatFirestoreDate(order.createdAt)}
                        </span>
                      </div>

                      <div className="text-left">
                        <div className="text-sm font-extrabold tabular-nums text-[#854844]">
                          {totalFormatted.primary}
                        </div>
                        <div className="text-[11px] tabular-nums text-[#6B5E5B]">
                          {totalFormatted.secondary}
                        </div>
                      </div>
                    </div>

                    {/* Customer & Items Grid */}
                    <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
                      <div className="space-y-2 text-xs leading-6 text-[#4A3F3D] lg:col-span-5">
                        <div>
                          <span className="text-[#6B5E5B]">نام مشتری: </span>
                          <span className="font-bold text-[#1F1918]">
                            {order.customerName}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[#6B5E5B]">شماره تماس:</span>
                          <a
                            href={`tel:${order.phone}`}
                            dir="ltr"
                            className="inline-flex items-center gap-1 font-bold tabular-nums text-[#854844] hover:underline"
                          >
                            <Phone className="h-3 w-3" aria-hidden="true" />
                            {order.phone}
                          </a>
                        </div>
                        <div>
                          <span className="text-[#6B5E5B]">آدرس تحویل: </span>
                          <span className="font-medium text-[#1F1918]">
                            {order.address}
                          </span>
                        </div>
                        {order.budgetRange && (
                          <div>
                            <span className="text-[#6B5E5B]">محدوده بودجه: </span>
                            <span>{order.budgetRange}</span>
                          </div>
                        )}
                        {order.message && (
                          <div className="rounded-lg bg-[#FBF8F6] p-2.5 text-[#4A3F3D] border border-[#F2E9E6]">
                            <span className="font-semibold text-[#6B5E5B]">
                              پیام / متن کارت مشتری:{' '}
                            </span>
                            {order.message}
                          </div>
                        )}
                      </div>

                      {/* Ordered Items */}
                      <div className="lg:col-span-7">
                        <div className="rounded-xl border border-[#F2E9E6] bg-[#FBF8F6] p-3.5">
                          <div className="text-xs font-bold text-[#1F1918]">
                            اقلام سفارش‌داده‌شده:
                          </div>
                          <ul className="mt-2 divide-y divide-[#EDE2DF] text-xs">
                            {order.items.map((line, idx) => (
                              <li
                                key={`${line.productId}-${idx}`}
                                className="flex items-center justify-between gap-2 py-2"
                              >
                                <span className="font-medium text-[#1F1918]">
                                  {line.title} ×{' '}
                                  <span className="tabular-nums font-bold">
                                    {line.quantity}
                                  </span>
                                </span>
                                <span className="tabular-nums text-[#6B5E5B]">
                                  {new Intl.NumberFormat('fa-AF').format(
                                    line.priceAfn * line.quantity
                                  )}{' '}
                                  افغانی (${line.priceUsd * line.quantity})
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Status Update & Confirmation Message */}
                        <div className="mt-4 rounded-xl border border-[#E8DCD8] bg-white p-4">
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                            <div className="sm:col-span-5">
                              <label className="mb-1 block text-[11px] font-semibold text-[#5E524F]">
                                تغییر مرحله آماده سازی:
                              </label>
                              <select
                                value={currentStatus}
                                onChange={(e) =>
                                  setDraftStatuses((prev) => ({
                                    ...prev,
                                    [order.orderId]: e.target.value as OrderStatus,
                                  }))
                                }
                                className="min-h-[40px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3 text-xs font-semibold text-[#1F1918] focus:border-[#854844] focus:outline-none"
                              >
                                <option value="received">۱. درخواست دریافت شد</option>
                                <option value="preparing">۲. در حال آماده‌سازی</option>
                                <option value="ready">۳. آماده تحویل / ارسال شد</option>
                                <option value="delivered">۴. تحویل داده شد</option>
                                <option value="cancelled">لغو شده</option>
                              </select>
                            </div>

                            <div className="sm:col-span-7">
                              <label className="mb-1 block text-[11px] font-semibold text-[#5E524F]">
                                پیام تاییدیه به مشتری (قابل مشاهده در پیگیری سفارش):
                              </label>
                              <input
                                type="text"
                                value={currentNote}
                                onChange={(e) =>
                                  setDraftNotes((prev) => ({
                                    ...prev,
                                    [order.orderId]: e.target.value,
                                  }))
                                }
                                placeholder="مثال: سفارش شما تایید شد؛ ساعت ۳ عصر ارسال می‌شود."
                                className="min-h-[40px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3 text-xs text-[#1F1918] focus:border-[#854844] focus:outline-none"
                              />
                            </div>
                          </div>

                          {/* Quick preset notes */}
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {QUICK_ADMIN_NOTES.map((preset) => (
                              <button
                                key={preset}
                                type="button"
                                onClick={() =>
                                  setDraftNotes((prev) => ({
                                    ...prev,
                                    [order.orderId]: preset,
                                  }))
                                }
                                className="rounded border border-[#E8DCD8] bg-[#FBF8F6] px-2 py-1 text-[11px] text-[#5E524F] transition-colors hover:bg-[#F5ECEA] hover:text-[#1F1918]"
                              >
                                + {preset.slice(0, 38)}...
                              </button>
                            ))}
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <button
                                type="button"
                                disabled={savingOrderId === order.orderId}
                                onClick={() => handleSaveOrderUpdate(order)}
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#854844] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#6E3936] disabled:opacity-60"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>
                                  {savingOrderId === order.orderId
                                    ? 'در حال ذخیره...'
                                    : 'ثبت وضعیت و اطلاع به مشتری'}
                                </span>
                              </button>

                              <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-emerald-700 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
                              >
                                <MessageCircle className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                                <span>تایید و پیام در واتساپ</span>
                              </a>

                              {savedOrderId === order.orderId && (
                                <span className="text-xs font-semibold text-emerald-700">
                                  به‌روزرسانی شد!
                                </span>
                              )}
                            </div>

                            {confirmDeleteOrderId === order.orderId ? (
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={async () => {
                                    await deleteOrderRecord(
                                      order.orderId,
                                      order.trackingCode
                                    );
                                    setConfirmDeleteOrderId(null);
                                  }}
                                  className="rounded-md bg-rose-700 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-800"
                                >
                                  تایید حذف
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteOrderId(null)}
                                  className="rounded-md border border-[#E8DCD8] px-2.5 py-1 text-[11px] text-[#5E524F]"
                                >
                                  انصراف
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteOrderId(order.orderId)}
                                className="inline-flex items-center gap-1 text-[11px] text-[#8A7A76] hover:text-rose-700"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>حذف</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: INVENTORY / PRODUCTS CRUD */}
      {activeTab === 'products' && (
        <div className="mt-6 space-y-6">
          {pSuccessMsg && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
              {pSuccessMsg}
            </div>
          )}

          {firestoreProductCount === 0 && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
              <div>
                <h2 className="text-sm font-bold text-amber-950">
                  شروع سریع مدیریت اجناس
                </h2>
                <p className="mt-1 text-xs leading-6 text-amber-900">
                  در حال حاضر پایگاه داده شما خالی است و سایت ۵ مورد نمونه را
                  نشان می‌دهد. می‌توانید با یک کلیک این ۵ مورد را وارد پایگاه داده
                  کنید یا مستقیم جنس جدید بسازید.
                </p>
              </div>
              <button
                type="button"
                disabled={seeding}
                onClick={handleSeedDefaults}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#854844] px-4 py-2 text-xs font-semibold text-white hover:bg-[#6E3936] disabled:opacity-60"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>
                  {seeding ? 'در حال ثبت...' : 'درج ۵ محصول نمونه برای ویرایش'}
                </span>
              </button>
            </div>
          )}

          {/* Product Add/Edit Form */}
          {showProductForm && (
            <form
              onSubmit={handleSaveProduct}
              className="rounded-2xl border border-[#854844]/40 bg-white p-6"
            >
              <div className="flex items-center justify-between border-b border-[#F2E9E6] pb-4">
                <h2 className="text-lg font-extrabold text-[#1F1918]">
                  {editingProductId
                    ? 'ویرایش مشخصات جنس / کلکسیون'
                    : 'درج جنس یا باکس تحفه جدید در فروشگاه'}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowProductForm(false)}
                  className="text-xs font-semibold text-[#6B5E5B] hover:text-[#1F1918]"
                >
                  بستن فرم
                </button>
              </div>

              {pFormError && (
                <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-800">
                  {pFormError}
                </div>
              )}

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#4A3F3D]">
                    شماره نمایش
                  </label>
                  <input
                    type="text"
                    value={pNumber}
                    onChange={(e) => setPNumber(e.target.value)}
                    placeholder="۰۶"
                    className="min-h-[42px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3 text-sm focus:border-[#854844] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-6">
                  <label className="mb-1 block text-xs font-semibold text-[#4A3F3D]">
                    نام محصول یا کلکسیون <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={pTitle}
                    onChange={(e) => setPTitle(e.target.value)}
                    placeholder="مثال: ست گردنبند و گوشواره مروارید رزگلد"
                    className="min-h-[42px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3 text-sm focus:border-[#854844] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-4">
                  <label className="mb-1 block text-xs font-semibold text-[#4A3F3D]">
                    دسته‌بندی
                  </label>
                  <select
                    value={pCategory}
                    onChange={(e) =>
                      setPCategory(
                        e.target.value as Exclude<ServiceCategory, 'all'>
                      )
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3 text-sm focus:border-[#854844] focus:outline-none"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <label className="mb-1 block text-xs font-semibold text-[#4A3F3D]">
                    قیمت به افغانی (AFN)
                  </label>
                  <input
                    type="number"
                    min="0"
                    disabled={pIsFree}
                    value={pIsFree ? '0' : pPriceAfn}
                    onChange={(e) => setPPriceAfn(e.target.value)}
                    dir="ltr"
                    className="min-h-[42px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3 text-left text-sm tabular-nums focus:border-[#854844] focus:outline-none disabled:opacity-50"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className="mb-1 block text-xs font-semibold text-[#4A3F3D]">
                    قیمت به دالر (USD $)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    disabled={pIsFree}
                    value={pIsFree ? '0' : pPriceUsd}
                    onChange={(e) => setPPriceUsd(e.target.value)}
                    dir="ltr"
                    className="min-h-[42px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3 text-left text-sm tabular-nums focus:border-[#854844] focus:outline-none disabled:opacity-50"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className="mb-1 block text-xs font-semibold text-[#4A3F3D]">
                    زمان تحویل / آماده‌سازی
                  </label>
                  <input
                    type="text"
                    value={pTimeline}
                    onChange={(e) => setPTimeline(e.target.value)}
                    className="min-h-[42px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3 text-sm focus:border-[#854844] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className="mb-1 block text-xs font-semibold text-[#4A3F3D]">
                    برچسب موجودی
                  </label>
                  <input
                    type="text"
                    value={pAvailability}
                    onChange={(e) => setPAvailability(e.target.value)}
                    className="min-h-[42px] w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] px-3 text-sm focus:border-[#854844] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-6 sm:col-span-12">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#1F1918]">
                    <input
                      type="checkbox"
                      checked={pInStock}
                      onChange={(e) => setPInStock(e.target.checked)}
                      className="h-4 w-4 accent-[#854844]"
                    />
                    <span>در گالری موجود و قابل سفارش است</span>
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#1F1918]">
                    <input
                      type="checkbox"
                      checked={pIsFree}
                      onChange={(e) => setPIsFree(e.target.checked)}
                      className="h-4 w-4 accent-[#854844]"
                    />
                    <span>مشاوره یا خدمت رایگان</span>
                  </label>
                </div>

                {/* Image Upload or URL */}
                <div className="sm:col-span-12 rounded-xl border border-[#E8DCD8] bg-[#FBF8F6] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#1F1918]">
                        <ImagePlus className="h-4 w-4 text-[#854844]" aria-hidden="true" />
                        <span>تصویر جنس (آپلود از موبایل/کمپیوتر یا لینک عکس)</span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#6B5E5B]">
                        تصویرهای آپلودشده به‌طور خودکار کم‌حجم و بهینه می‌شوند تا
                        صفحه سریع بارگذاری شود.
                      </p>
                    </div>
                    <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#DECFCB] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1F1918] hover:bg-[#F5ECEA]">
                      <Upload className="h-3.5 w-3.5 text-[#854844]" aria-hidden="true" />
                      <span>انتخاب عکس از دستگاه</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <input
                      type="url"
                      dir="ltr"
                      value={pImageSrc.startsWith('data:') ? '' : pImageSrc}
                      onChange={(e) => setPImageSrc(e.target.value)}
                      placeholder="https://... (اختیاری: آدرس مستقیم عکس)"
                      className="min-h-[38px] flex-1 rounded-lg border border-[#E8DCD8] bg-white px-3 text-left text-xs focus:border-[#854844] focus:outline-none"
                    />
                    {pImageSrc && (
                      <div className="flex items-center gap-2">
                        <img
                          src={pImageSrc}
                          alt="پیش‌نمایش محصول"
                          className="h-12 w-12 rounded-lg border border-[#E8DCD8] object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setPImageSrc('')}
                          className="text-xs font-semibold text-rose-700 hover:underline"
                        >
                          حذف عکس
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="sm:col-span-6">
                  <label className="mb-1 block text-xs font-semibold text-[#4A3F3D]">
                    توضیح کوتاه (برای کارت صفحه اصلی){' '}
                    <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    rows={3}
                    value={pShortDesc}
                    onChange={(e) => setPShortDesc(e.target.value)}
                    placeholder="معرفی مختصر جنس، رنگ و جنس متریال..."
                    className="w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] p-3 text-sm focus:border-[#854844] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-6">
                  <label className="mb-1 block text-xs font-semibold text-[#4A3F3D]">
                    ویژگی‌ها و اقلام همراه (هر مورد در یک سطر)
                  </label>
                  <textarea
                    rows={3}
                    value={pDeliverablesText}
                    onChange={(e) => setPDeliverablesText(e.target.value)}
                    className="w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] p-3 text-sm focus:border-[#854844] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-12">
                  <label className="mb-1 block text-xs font-semibold text-[#4A3F3D]">
                    توضیحات کامل صفحه محصولات
                  </label>
                  <textarea
                    rows={3}
                    value={pFullDesc}
                    onChange={(e) => setPFullDesc(e.target.value)}
                    placeholder="جزئیات کامل‌تر درباره سایز، بسته‌بندی، نحوه ارسال در کابل و ولایات..."
                    className="w-full rounded-lg border border-[#E8DCD8] bg-[#FBF8F6] p-3 text-sm focus:border-[#854844] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#F2E9E6] pt-4">
                <button
                  type="submit"
                  disabled={pSaving}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#854844] px-6 py-2 text-xs font-semibold text-white hover:bg-[#6E3936] disabled:opacity-60"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {pSaving ? 'در حال ذخیره...' : 'ذخیره و انتشار در سایت'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowProductForm(false)}
                  className="inline-flex min-h-[42px] items-center rounded-lg border border-[#E8DCD8] px-4 py-2 text-xs font-semibold text-[#5E524F]"
                >
                  انصراف
                </button>
              </div>
            </form>
          )}

          {/* Product Inventory Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {products.map((item) => {
              const price = formatDualPrice(
                item.priceAfn,
                item.priceUsd,
                currency,
                item.isFree
              );
              const inStock = item.inStock !== false;
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E8DCD8] bg-white sm:flex-row"
                >
                  <div className="w-full sm:w-40 shrink-0">
                    <MediaFrame
                      src={item.imageSrc}
                      alt={item.imageAlt || item.title}
                      title={item.title}
                      visualType={item.visualType}
                      aspectClass="aspect-[4/3] sm:h-full"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-[#6B5E5B]">{item.categoryLabel}</span>
                        <span
                          className={`rounded border px-2 py-0.5 font-bold ${
                            inStock
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                              : 'border-rose-200 bg-rose-50 text-rose-800'
                          }`}
                        >
                          {inStock ? 'موجود' : 'ناموجود'}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-sm font-bold text-[#1F1918]">
                        {item.number}. {item.title}
                      </h3>
                      <div className="mt-1 text-xs font-bold tabular-nums text-[#854844]">
                        {price.primary}{' '}
                        {!item.isFree && (
                          <span className="font-normal text-[#6B5E5B]">
                            · {price.secondary}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F2E9E6] pt-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditProductForm(item)}
                          className="inline-flex items-center gap-1 rounded-md border border-[#E8DCD8] bg-[#FBF8F6] px-2.5 py-1 text-[11px] font-semibold text-[#1F1918] hover:bg-[#F5ECEA]"
                        >
                          <Edit3 className="h-3 w-3" aria-hidden="true" />
                          <span>ویرایش</span>
                        </button>
                        {item.isFromFirestore && (
                          <button
                            type="button"
                            onClick={() => toggleProductStock(item.id, !inStock)}
                            className="inline-flex items-center rounded-md border border-[#E8DCD8] px-2.5 py-1 text-[11px] font-semibold text-[#5E524F] hover:bg-[#F5ECEA]"
                          >
                            {inStock ? 'علامت ناموجود' : 'موجود کردن'}
                          </button>
                        )}
                      </div>

                      {item.isFromFirestore ? (
                        confirmDeleteProductId === item.id ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={async () => {
                                await removeProduct(item.id);
                                setConfirmDeleteProductId(null);
                              }}
                              className="rounded bg-rose-700 px-2 py-1 text-[11px] font-semibold text-white"
                            >
                              حذف قطعی
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteProductId(null)}
                              className="text-[11px] text-[#6B5E5B]"
                            >
                              لغو
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteProductId(item.id)}
                            className="inline-flex items-center gap-1 text-[11px] text-[#8A7A76] hover:text-rose-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>حذف</span>
                          </button>
                        )
                      ) : (
                        <span className="text-[10px] text-[#8A7A76]">
                          نمونه اولیه (برای ویرایش ذخیره کنید)
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
