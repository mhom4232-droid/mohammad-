
import React, { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-[400px] flex flex-col items-center justify-center p-8 text-center bg-slate-50 dark:bg-slate-900 rounded-[3rem] border-2 border-dashed border-rose-200">
          <div className="w-20 h-20 bg-rose-100 text-rose-500 rounded-3xl flex items-center justify-center mb-6">
            <AlertTriangle size={40} />
          </div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-2">عذراً، حدث خطأ تقني في الصرح</h2>
          <p className="text-slate-500 mb-8 font-bold">يرجى إعادة تحميل الصفحة لمزامنة البيانات مجدداً</p>
          <button 
            onClick={() => window.location.reload()}
            className="flex items-center gap-3 bg-[#004953] text-gold px-8 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-all"
          >
            <RefreshCw size={20} /> تحديث المنصة
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
