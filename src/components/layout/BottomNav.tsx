import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Home, Search, Heart, Settings, BookOpen } from 'lucide-react'

const navItems = [
  { path: '/', label: 'الرئيسية', icon: Home },
  { path: '/search', label: 'البحث', icon: Search },
  { path: '/favorites', label: 'المفضلة', icon: Heart },
  { path: '/settings', label: 'الإعدادات', icon: Settings },
]

export const BottomNav: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-xl border-t border-surface-100 dark:border-gray-800 safe-area-inset-bottom">
      <div className="max-w-4xl mx-auto flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          const Icon = item.icon
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl transition-all min-w-[60px]
                ${
                  isActive
                    ? 'text-primary-700 dark:text-primary-400'
                    : 'text-surface-400 hover:text-surface-600'
                }`}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
            >
              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-all ${isActive ? 'stroke-[2.5]' : ''}`}
                  fill={isActive && item.icon === Heart ? 'currentColor' : 'none'}
                />
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary-700 rounded-full" />
                )}
              </div>
              <span className={`text-[10px] font-medium ${isActive ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
