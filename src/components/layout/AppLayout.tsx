import React from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { BottomNav } from './BottomNav'
import { useSettingsStore } from '../../store/settingsStore'
import { FONT_SIZES } from '../../utils/constants'

export const AppLayout: React.FC = () => {
  const fontSize = useSettingsStore((s) => s.fontSize)
  const fontSizeClass = FONT_SIZES.find((f) => f.id === fontSize)?.class || ''

  return (
    <div className={`min-h-screen flex flex-col ${fontSizeClass}`}>
      <Header />
      <main className="flex-1 pb-20">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
