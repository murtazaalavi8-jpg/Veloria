import {CurrencyCode} from '../types/business';

interface CurrencySwitcherProps {
  currency: CurrencyCode;
  onChange: (currency: CurrencyCode) => void;
}

export function CurrencySwitcher({currency, onChange}: CurrencySwitcherProps) {
  return (
    <div
      role="group"
      aria-label="انتخاب واحد پول"
      className="inline-flex items-center gap-1 rounded-xl border border-[#E8DCD8] bg-white p-1"
    >
      <button
        type="button"
        onClick={() => onChange('AFN')}
        aria-pressed={currency === 'AFN'}
        className={`min-h-[36px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
          currency === 'AFN'
            ? 'bg-[#854844] text-white'
            : 'text-[#6B5E5B] hover:bg-[#F5ECEA] hover:text-[#1F1918]'
        }`}
      >
        افغانی (AFN)
      </button>
      <button
        type="button"
        onClick={() => onChange('USD')}
        aria-pressed={currency === 'USD'}
        className={`min-h-[36px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
          currency === 'USD'
            ? 'bg-[#854844] text-white'
            : 'text-[#6B5E5B] hover:bg-[#F5ECEA] hover:text-[#1F1918]'
        }`}
      >
        دالر ($ USD)
      </button>
    </div>
  );
}
