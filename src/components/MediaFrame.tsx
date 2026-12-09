import {Sparkles} from 'lucide-react';
import {useState} from 'react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  title?: string;
  aspectClass?: string;
  className?: string;
  visualType?: 'jewelry' | 'silk' | 'giftbox' | 'styling';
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

  if (!src && visualType === 'jewelry') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#F6ECEA] p-6 ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, rgba(154,91,86,0.16) 0%, transparent 55%), radial-gradient(circle at 80% 80%, rgba(176,141,87,0.14) 0%, transparent 50%)',
          }}
        />
        <div className="relative z-10 flex w-full max-w-[260px] flex-col items-center rounded-2xl border border-[#E6D7D3] bg-white/95 p-6 text-center">
          <svg
            viewBox="0 0 120 84"
            className="h-20 w-28"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="60" cy="44" r="24" stroke="#9A5B56" strokeWidth="1.5" />
            <circle cx="60" cy="44" r="18" stroke="#D4B28C" strokeWidth="1" strokeDasharray="3 3" />
            <path
              d="M60 20C64 27 72 30 72 37C72 42 66 45 60 45C54 45 48 42 48 37C48 30 56 27 60 20Z"
              fill="#F5E4E1"
              stroke="#854844"
              strokeWidth="1.3"
            />
            <circle cx="60" cy="36" r="3" fill="#B08D57" />
          </svg>
          <span className="font-veloria mt-2 text-lg font-semibold tracking-widest text-[#1F1918]">
            VELORIA
          </span>
          <span className="mt-1 text-xs text-[#6B5E5B]">
            کلکسیون زیورآلات ظریف رزگلد
          </span>
        </div>
      </div>
    );
  }

  if (!src && visualType === 'silk') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#F4EFEA] p-6 ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-75"
          style={{
            backgroundImage:
              'linear-gradient(135deg, rgba(176,141,87,0.12) 0%, transparent 50%, rgba(154,91,86,0.12) 100%)',
          }}
        />
        <div className="relative z-10 flex w-full max-w-[260px] flex-col items-center rounded-2xl border border-[#E5DBD4] bg-white/95 p-6 text-center">
          <svg
            viewBox="0 0 120 84"
            className="h-20 w-28"
            fill="none"
            aria-hidden="true"
          >
            <rect x="28" y="30" width="64" height="42" rx="8" fill="#F6ECEA" stroke="#854844" strokeWidth="1.4" />
            <path d="M44 30C44 19 76 19 76 30" stroke="#9A5B56" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="60" cy="48" r="4" fill="#B08D57" />
            <path d="M36 44H84" stroke="#D8C3BE" strokeWidth="1" />
          </svg>
          <span className="font-veloria mt-2 text-lg font-semibold tracking-widest text-[#1F1918]">
            SILK &amp; MINI
          </span>
          <span className="mt-1 text-xs text-[#6B5E5B]">
            کیف مینی، اسکارف ابریشمی و اکسسوری
          </span>
        </div>
      </div>
    );
  }

  if (!src && visualType === 'giftbox') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#261D1C] p-6 text-white ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 20%, #C88C84 0%, transparent 48%), radial-gradient(circle at 80% 85%, #B08D57 0%, transparent 52%)',
          }}
        />
        <div className="relative z-10 flex w-full max-w-[260px] flex-col items-center rounded-2xl border border-[#4A3835] bg-[#312524]/90 p-6 text-center">
          <svg
            viewBox="0 0 120 84"
            className="h-20 w-28"
            fill="none"
            aria-hidden="true"
          >
            <rect x="26" y="34" width="68" height="38" rx="4" stroke="#E2C0B9" strokeWidth="1.4" />
            <rect x="22" y="24" width="76" height="12" rx="3" fill="#463331" stroke="#E2C0B9" strokeWidth="1.4" />
            <path d="M60 24V72" stroke="#D4B28C" strokeWidth="1.4" />
            <path d="M60 24C52 14 42 18 46 24C50 24 60 24 60 24ZM60 24C68 14 78 18 74 24C70 24 60 24 60 24Z" stroke="#D4B28C" strokeWidth="1.3" />
          </svg>
          <span className="font-veloria mt-2 text-lg font-semibold tracking-widest text-[#F5E4E1]">
            VIP GIFTING
          </span>
          <span className="mt-1 text-xs text-[#D5C3BF]">
            پکیج‌های اختصاصی سازمانی و مراسم
          </span>
        </div>
      </div>
    );
  }

  if (!src && visualType === 'styling') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#F7F1EE] p-6 ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="relative z-10 flex w-full max-w-[260px] flex-col items-center rounded-2xl border border-[#E6D7D3] bg-white p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E6D7D3] bg-[#FBF8F6] text-[#854844]">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="font-veloria mt-3 text-lg font-semibold tracking-widest text-[#1F1918]">
            STYLING
          </span>
          <span className="mt-1 text-xs text-[#6B5E5B]">
            مشاوره اختصاصی انتخاب و ست‌سازی
          </span>
        </div>
      </div>
    );
  }

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#F6ECEA] p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-veloria text-2xl font-semibold tracking-widest text-[#854844]">
          VELORIA
        </span>
        <span className="mt-2 text-xs font-medium text-[#6B5E5B]">
          {title || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F5ECEA] ${aspectClass} ${className}`}>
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
