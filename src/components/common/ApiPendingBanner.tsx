import React from 'react'
import { Clock, Server } from 'lucide-react'

interface ApiPendingBannerProps {
  message?: string
  details?: string
}

export const ApiPendingBanner: React.FC<ApiPendingBannerProps> = ({
  message = 'هذه الميزة بانتظار ربط الواجهة البرمجية',
  details,
}) => {
  return (
    <div className="api-pending-banner" role="alert">
      <div className="flex-shrink-0">
        <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
          <Clock className="w-5 h-5 text-amber-600" />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm">{message}</p>
        {details && (
          <p className="text-xs text-amber-600 mt-1 leading-relaxed">{details}</p>
        )}
      </div>
      <Server className="w-4 h-4 text-amber-400 flex-shrink-0" />
    </div>
  )
}
