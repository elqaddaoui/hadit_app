import React from 'react'
import { AlertTriangle, RefreshCw, WifiOff } from 'lucide-react'

interface ErrorStateProps {
  message?: string
  onRetry?: () => void
  type?: 'error' | 'offline' | 'not-found'
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message,
  onRetry,
  type = 'error',
}) => {
  const icons = {
    error: <AlertTriangle className="w-12 h-12 text-red-400" />,
    offline: <WifiOff className="w-12 h-12 text-surface-400" />,
    'not-found': <AlertTriangle className="w-12 h-12 text-amber-400" />,
  }

  const defaultMessages = {
    error: 'حدث خطأ أثناء تحميل البيانات',
    offline: 'لا يوجد اتصال بالإنترنت',
    'not-found': 'لم يتم العثور على البيانات المطلوبة',
  }

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 px-6 text-center">
      {icons[type]}
      <div>
        <h3 className="text-lg font-semibold text-surface-800 mb-1">
          {type === 'error' ? 'خطأ' : type === 'offline' ? 'غير متصل' : 'غير موجود'}
        </h3>
        <p className="text-surface-500 text-sm leading-relaxed">
          {message || defaultMessages[type]}
        </p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <RefreshCw className="w-4 h-4" />
          إعادة المحاولة
        </button>
      )}
    </div>
  )
}
