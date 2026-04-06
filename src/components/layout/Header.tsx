import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowRight, Search, Settings } from 'lucide-react'

export const Header: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-surface-100 dark:border-gray-800">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center gap-3">
        {/* Back button */}
        {!isHome && (
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-surface-100 transition-colors"
            aria-label="رجوع"
          >
            <ArrowRight className="w-5 h-5 text-surface-700" />
          </button>
        )}

        {/* Title / Logo */}
        <div className="flex-1 min-w-0">
          {isHome ? (
            <button onClick={() => navigate('/')} className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-amiri text-sm font-bold">حـ</span>
              </div>
              <div className="text-right">
                <h1 className="text-sm font-bold text-surface-900 dark:text-white leading-tight">
                  جامع الكتب التسعة
                </h1>
                <p className="text-[10px] text-surface-500 leading-tight">
                  موسوعة الحديث النبوي
                </p>
              </div>
            </button>
          ) : (
            <div />
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => navigate('/search')}
            className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-surface-100 transition-colors"
            aria-label="بحث"
          >
            <Search className="w-5 h-5 text-surface-600" />
          </button>
          <button
            onClick={() => navigate('/settings')}
            className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-surface-100 transition-colors"
            aria-label="الإعدادات"
          >
            <Settings className="w-5 h-5 text-surface-600" />
          </button>
        </div>
      </div>
    </header>
  )
}
