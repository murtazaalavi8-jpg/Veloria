import {useState} from 'react';
import {Layers, ShieldCheck, Smartphone} from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  title?: string;
  aspectClass?: string;
  className?: string;
  visualType?: 'mobile' | 'cloud';
  priority?: boolean;
}

export function MediaFrame({
  src,
  alt,
  title,
  aspectClass = 'aspect-[4/3]',
  className = '',
  visualType,
  priority = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (!src && visualType === 'mobile') {
    return (
      <div
        className={`relative overflow-hidden bg-slate-900 text-white ${aspectClass} ${className} flex items-center justify-center p-6`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #3b82f6 0%, transparent 45%), radial-gradient(circle at 80% 80%, #1d4ed8 0%, transparent 50%)',
          }}
        />
        <div className="relative z-10 flex w-full max-w-[260px] flex-col gap-3 rounded-2xl border border-slate-700/80 bg-slate-800/90 p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-700 pb-3">
            <span className="text-xs font-medium text-slate-300">پورتال موبایل رسا</span>
            <Smartphone className="h-4 w-4 text-blue-400" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <div className="h-2.5 w-3/4 rounded bg-slate-600" />
            <div className="h-2 w-1/2 rounded bg-slate-700" />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-2.5">
              <div className="text-xs text-slate-400">زمان پاسخ</div>
              <div className="mt-1 text-sm font-semibold tabular-nums text-white">۰.۴ ثانیه</div>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-2.5">
              <div className="text-xs text-slate-400">نصب آفلاین</div>
              <div className="mt-1 text-sm font-semibold text-blue-300">PWA فعال</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!src && visualType === 'cloud') {
    return (
      <div
        className={`relative overflow-hidden bg-slate-100 text-slate-900 ${aspectClass} ${className} flex items-center justify-center p-6`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to left, rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.04) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative z-10 flex w-full max-w-[280px] flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-xs font-semibold text-slate-700">پایش پایداری و امنیت</span>
            <ShieldCheck className="h-4 w-4 text-blue-700" aria-hidden="true" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-slate-500">دسترس‌پذیری سالانه</span>
            <span className="text-lg font-bold tabular-nums text-slate-900">۹۹.۹۸٪</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-[96%] rounded-full bg-blue-700" />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>SSL سازمانی فعال</span>
            <span aria-hidden="true">·</span>
            <span>بکاپ روزانه</span>
          </div>
        </div>
      </div>
    );
  }

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-slate-100 p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="mb-3 h-8 w-8 text-slate-400" aria-hidden="true" />
        <span className="text-sm font-medium text-slate-700">{title || alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className="h-full w-full object-cover transition-transform duration-300 ease-out"
      />
    </div>
  );
}
