import {AlertTriangle, RotateCcw} from 'lucide-react';
import {Component, ErrorInfo, ReactNode} from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  friendlyMessage: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      friendlyMessage: '',
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let friendly =
      'متأسفانه در ارتباط با پایگاه داده مشکلی پیش آمد. لطفاً دوباره تلاش کنید.';
    try {
      const parsed = JSON.parse(error.message) as {error?: string};
      if (parsed?.error?.includes('Missing or insufficient permissions')) {
        friendly =
          'دسترسی لازم برای انجام این عملیات تایید نشد. اگر مدیر فروشگاه هستید، لطفاً با حساب گوگل مدیریت وارد شوید.';
      } else if (parsed?.error?.includes('Quota exceeded')) {
        friendly =
          'سقف استفاده روزانه پایگاه داده موقتاً تکمیل شده است. لطفاً کمی بعد دوباره امتحان کنید.';
      }
    } catch {
      // Standard non-JSON runtime error
    }
    return {
      hasError: true,
      friendlyMessage: friendly,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('VELORIA UI ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="flex min-h-[60vh] items-center justify-center bg-[#FBF8F6] px-4 py-12"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E8DCD8] bg-white p-7 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-[#854844]">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#1F1918]">
              بروز خطا در بارگذاری بخش
            </h2>
            <p className="mt-2 text-sm leading-7 text-[#5E524F]">
              {this.state.friendlyMessage}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({hasError: false, friendlyMessage: ''});
                window.location.hash = '#home';
              }}
              className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#854844] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E3936]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>بازگشت به صفحه اصلی</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
