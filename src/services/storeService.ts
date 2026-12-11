import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
  deleteDoc,
  Timestamp,
} from 'firebase/firestore';
import {SERVICES} from '../data/businessData';
import {db, handleFirestoreError, OperationType} from '../lib/firebase';
import {
  CurrencyCode,
  OrderLineItem,
  OrderStatus,
  PublicOrderStatus,
  ServiceItem,
  StoreOrder,
} from '../types/business';

export const RECENT_TRACKING_KEY = 'veloria_recent_tracking_v1';

const CATEGORY_LABELS: Record<ServiceItem['category'], string> = {
  gifts: 'باکس تحفه اختصاصی',
  jewelry: 'زیورآلات ظریف',
  accessories: 'اکسسوری و کیف',
  styling: 'مشاوره استایل',
};

export function getCategoryLabel(category: ServiceItem['category']): string {
  return CATEGORY_LABELS[category] || 'زیورآلات ظریف';
}

export function formatFirestoreDate(value: unknown): string {
  if (!value) return 'لحظاتی پیش';
  if (value instanceof Timestamp) {
    return value.toDate().toLocaleDateString('fa-AF', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
  if (typeof value === 'string') return value;
  return 'ثبت‌شده';
}

export async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('خطا در خواندن تصویر انتخاب‌شده'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('فرمت تصویر معتبر نیست'));
      img.onload = () => {
        const maxSide = 680;
        let {width, height} = img;
        if (width > maxSide || height > maxSide) {
          const ratio = Math.min(maxSide / width, maxSide / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('مرورگر امکان فشرده‌سازی تصویر را ندارد'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        let quality = 0.74;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        while (dataUrl.length > 280000 && quality > 0.35) {
          quality -= 0.12;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        if (dataUrl.length > 340000) {
          reject(
            new Error(
              'حجم تصویر پس از فشرده‌سازی هنوز بزرگ است. لطفاً تصویر کوچک‌تری انتخاب کنید.'
            )
          );
          return;
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function subscribeProducts(
  onUpdate: (products: ServiceItem[], fromFirestoreCount: number) => void,
  onError?: (err: unknown) => void
): () => void {
  const path = 'products';
  const q = query(collection(db, path), limit(50));

  return onSnapshot(
    q,
    (snapshot) => {
      const items: ServiceItem[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          number: String(d.number || '۰۱').slice(0, 16),
          title: String(d.title || '').slice(0, 160),
          category: (d.category as ServiceItem['category']) || 'jewelry',
          categoryLabel: String(d.categoryLabel || 'زیورآلات ظریف').slice(0, 60),
          shortDescription: String(d.shortDescription || '').slice(0, 500),
          fullDescription: String(d.fullDescription || '').slice(0, 2000),
          deliverables: Array.isArray(d.deliverables)
            ? d.deliverables.map((x) => String(x)).slice(0, 10)
            : ['بسته‌بندی اختصاصی ولوریا'],
          timeline: String(d.timeline || 'ارسال فوری در کابل').slice(0, 80),
          priceAfn: Number(d.priceAfn || 0),
          priceUsd: Number(d.priceUsd || 0),
          isFree: Boolean(d.isFree),
          availability: String(d.availability || 'موجود').slice(0, 80),
          imageSrc: typeof d.imageSrc === 'string' ? d.imageSrc : undefined,
          imageAlt: typeof d.imageAlt === 'string' ? d.imageAlt : undefined,
          visualType: d.visualType as ServiceItem['visualType'],
          inStock: d.inStock !== false,
          isFromFirestore: true,
        };
      });

      items.sort((a, b) => a.number.localeCompare(b.number, 'fa'));
      onUpdate(items, snapshot.size);
    },
    (error) => {
      if (onError) {
        onError(error);
        return;
      }
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export interface ProductInput {
  id?: string;
  number: string;
  title: string;
  category: ServiceItem['category'];
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  timeline: string;
  priceAfn: number;
  priceUsd: number;
  isFree: boolean;
  availability: string;
  imageSrc?: string;
  imageAlt?: string;
  visualType?: ServiceItem['visualType'];
  inStock: boolean;
}

function makeProductId(title: string): string {
  const clean = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
  const rand = Math.random().toString(36).slice(2, 7);
  return `prd_${clean || 'item'}_${Date.now().toString(36)}_${rand}`;
}

export async function saveProduct(
  input: ProductInput,
  isEditing: boolean
): Promise<string> {
  const productId =
    isEditing && input.id ? input.id : makeProductId(input.title);
  const path = `products/${productId}`;

  const cleanDeliverables = input.deliverables
    .map((x) => x.trim().slice(0, 300))
    .filter(Boolean)
    .slice(0, 10);
  if (cleanDeliverables.length === 0) {
    cleanDeliverables.push('بسته‌بندی رزگلد اختصاصی VELORIA');
  }

  const basePayload: Record<string, unknown> = {
    number: (input.number.trim() || '۰۱').slice(0, 16),
    title: input.title.trim().slice(0, 160),
    category: input.category,
    categoryLabel: getCategoryLabel(input.category).slice(0, 60),
    shortDescription: input.shortDescription.trim().slice(0, 500),
    fullDescription: (input.fullDescription.trim() || input.shortDescription.trim()).slice(0, 2000),
    deliverables: cleanDeliverables,
    timeline: (input.timeline.trim() || 'ارسال همان روز در کابل').slice(0, 80),
    priceAfn: Math.max(0, Math.min(100000000, Math.round(input.priceAfn))),
    priceUsd: Math.max(0, Math.min(1000000, Number(input.priceUsd.toFixed(2)))),
    isFree: Boolean(input.isFree),
    availability: (input.availability.trim() || (input.inStock ? 'موجود در گالری کابل' : 'ناموجود موقت')).slice(0, 80),
    inStock: Boolean(input.inStock),
    updatedAt: serverTimestamp(),
  };

  if (input.imageSrc && input.imageSrc.trim().length > 0) {
    basePayload.imageSrc = input.imageSrc.trim().slice(0, 350000);
    basePayload.imageAlt = (input.imageAlt?.trim() || input.title.trim()).slice(0, 240);
  }
  if (input.visualType) {
    basePayload.visualType = input.visualType;
  } else {
    const fallbackVisual: Record<ServiceItem['category'], ServiceItem['visualType']> = {
      gifts: 'giftbox',
      jewelry: 'jewelry',
      accessories: 'silk',
      styling: 'styling',
    };
    basePayload.visualType = fallbackVisual[input.category];
  }

  try {
    const docRef = doc(db, 'products', productId);
    if (isEditing) {
      await updateDoc(docRef, basePayload);
    } else {
      await setDoc(docRef, {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    }
    return productId;
  } catch (error) {
    handleFirestoreError(
      error,
      isEditing ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function toggleProductStock(
  productId: string,
  inStock: boolean
): Promise<void> {
  const path = `products/${productId}`;
  try {
    await updateDoc(doc(db, 'products', productId), {
      inStock,
      availability: inStock ? 'موجود در گالری کابل' : 'ناموجود موقت',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function removeProduct(productId: string): Promise<void> {
  const path = `products/${productId}`;
  try {
    await deleteDoc(doc(db, 'products', productId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedDefaultProducts(): Promise<void> {
  const path = 'products';
  try {
    const batch = writeBatch(db);
    for (const srv of SERVICES) {
      const ref = doc(db, 'products', srv.id);
      const payload: Record<string, unknown> = {
        number: srv.number,
        title: srv.title,
        category: srv.category,
        categoryLabel: srv.categoryLabel,
        shortDescription: srv.shortDescription,
        fullDescription: srv.fullDescription,
        deliverables: srv.deliverables.slice(0, 10),
        timeline: srv.timeline,
        priceAfn: srv.priceAfn,
        priceUsd: srv.priceUsd,
        isFree: Boolean(srv.isFree),
        availability: srv.availability,
        inStock: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (srv.imageSrc) {
        payload.imageSrc = srv.imageSrc;
      }
      if (srv.imageAlt) {
        payload.imageAlt = srv.imageAlt;
      }
      if (srv.visualType) {
        payload.visualType = srv.visualType;
      }
      batch.set(ref, payload);
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function generateTrackingCode(): string {
  const digits = Math.floor(100000 + Math.random() * 900000).toString();
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `VLR-${digits}-${suffix}`;
}

export interface SubmitOrderInput {
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  items: OrderLineItem[];
  currency: CurrencyCode;
  budgetRange?: string;
  message?: string;
}

export function saveRecentTrackingCode(code: string): void {
  try {
    const raw = localStorage.getItem(RECENT_TRACKING_KEY);
    const prev = raw ? (JSON.parse(raw) as string[]) : [];
    const next = [code, ...prev.filter((c) => c !== code)].slice(0, 6);
    localStorage.setItem(RECENT_TRACKING_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}

export function getRecentTrackingCodes(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_TRACKING_KEY);
    const parsed = raw ? (JSON.parse(raw) as string[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function submitOrder(
  input: SubmitOrderInput
): Promise<{orderId: string; trackingCode: string}> {
  const trackingCode = generateTrackingCode();
  const orderId = `ord_${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2, 7)}`;

  const cleanItems = input.items.slice(0, 25).map((item) => ({
    productId: item.productId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128) || 'custom',
    title: item.title.trim().slice(0, 160),
    quantity: Math.max(1, Math.min(500, Math.round(item.quantity))),
    priceAfn: Math.max(0, Math.round(item.priceAfn)),
    priceUsd: Math.max(0, Number(item.priceUsd.toFixed(2))),
  }));

  const totalAfn = cleanItems.reduce(
    (sum, item) => sum + item.priceAfn * item.quantity,
    0
  );
  const totalUsd = Number(
    cleanItems
      .reduce((sum, item) => sum + item.priceUsd * item.quantity, 0)
      .toFixed(2)
  );
  const itemCount = cleanItems.reduce((sum, item) => sum + item.quantity, 0);
  const itemSummary = cleanItems
    .map((item) => `${item.title} (${item.quantity})`)
    .join(' + ')
    .slice(0, 400);

  const orderDoc: Record<string, unknown> = {
    orderId,
    trackingCode,
    customerName: input.customerName.trim().slice(0, 120),
    phone: input.phone.trim().slice(0, 30),
    address: input.address.trim().slice(0, 400),
    items: cleanItems,
    currency: input.currency,
    totalAfn,
    totalUsd,
    status: 'received',
    adminNote: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (input.email && input.email.trim()) {
    orderDoc.email = input.email.trim().slice(0, 160);
  }
  if (input.budgetRange && input.budgetRange.trim()) {
    orderDoc.budgetRange = input.budgetRange.trim().slice(0, 120);
  }
  if (input.message && input.message.trim()) {
    orderDoc.message = input.message.trim().slice(0, 1500);
  }

  const statusDoc: Record<string, unknown> = {
    orderId,
    trackingCode,
    status: 'received',
    itemCount,
    itemSummary,
    currency: input.currency,
    totalAfn,
    totalUsd,
    adminNote: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'orders', orderId), orderDoc);
    batch.set(doc(db, 'order_status', trackingCode), statusDoc);
    await batch.commit();
    saveRecentTrackingCode(trackingCode);
    return {orderId, trackingCode};
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `orders/${orderId}`);
  }
}

export function subscribeOrderStatus(
  trackingCode: string,
  onData: (status: PublicOrderStatus | null) => void,
  onError?: (err: unknown) => void
): () => void {
  const cleanCode = trackingCode.trim().toUpperCase();
  if (!/^[A-Za-z0-9_-]{8,32}$/.test(cleanCode)) {
    onData(null);
    return () => {};
  }

  const path = `order_status/${cleanCode}`;
  return onSnapshot(
    doc(db, 'order_status', cleanCode),
    (snapshot) => {
      if (!snapshot.exists()) {
        onData(null);
        return;
      }
      const d = snapshot.data();
      onData({
        orderId: String(d.orderId),
        trackingCode: String(d.trackingCode),
        status: (d.status as OrderStatus) || 'received',
        itemCount: Number(d.itemCount || 1),
        itemSummary: String(d.itemSummary || ''),
        currency: (d.currency as CurrencyCode) || 'AFN',
        totalAfn: Number(d.totalAfn || 0),
        totalUsd: Number(d.totalUsd || 0),
        adminNote: String(d.adminNote || ''),
        createdAt: d.createdAt,
        updatedAt: d.updatedAt,
      });
    },
    (error) => {
      if (onError) {
        onError(error);
        return;
      }
      handleFirestoreError(error, OperationType.GET, path);
    }
  );
}

export function subscribeAllOrders(
  onData: (orders: StoreOrder[]) => void,
  onError?: (err: unknown) => void
): () => void {
  const path = 'orders';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));

  return onSnapshot(
    q,
    (snapshot) => {
      const orders: StoreOrder[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          orderId: String(d.orderId || docSnap.id),
          trackingCode: String(d.trackingCode || ''),
          customerName: String(d.customerName || ''),
          phone: String(d.phone || ''),
          email: typeof d.email === 'string' ? d.email : undefined,
          address: String(d.address || ''),
          items: Array.isArray(d.items) ? (d.items as OrderLineItem[]) : [],
          currency: (d.currency as CurrencyCode) || 'AFN',
          totalAfn: Number(d.totalAfn || 0),
          totalUsd: Number(d.totalUsd || 0),
          budgetRange:
            typeof d.budgetRange === 'string' ? d.budgetRange : undefined,
          message: typeof d.message === 'string' ? d.message : undefined,
          status: (d.status as OrderStatus) || 'received',
          adminNote: String(d.adminNote || ''),
          createdAt: d.createdAt,
          updatedAt: d.updatedAt,
        };
      });
      onData(orders);
    },
    (error) => {
      if (onError) {
        onError(error);
        return;
      }
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function updateOrderStatus(
  orderId: string,
  trackingCode: string,
  status: OrderStatus,
  adminNote: string
): Promise<void> {
  const path = `orders/${orderId}`;
  const cleanNote = adminNote.trim().slice(0, 500);
  try {
    const batch = writeBatch(db);
    batch.update(doc(db, 'orders', orderId), {
      status,
      adminNote: cleanNote,
      updatedAt: serverTimestamp(),
    });
    batch.update(doc(db, 'order_status', trackingCode), {
      status,
      adminNote: cleanNote,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteOrderRecord(
  orderId: string,
  trackingCode: string
): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, 'orders', orderId));
    if (trackingCode) {
      batch.delete(doc(db, 'order_status', trackingCode));
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
