import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { FontSizeId } from '../utils/constants'

interface SettingsState {
  fontSize: FontSizeId
  darkMode: boolean
  showDiacritics: boolean
  setFontSize: (size: FontSizeId) => void
  toggleDarkMode: () => void
  toggleDiacritics: () => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      fontSize: 'md',
      darkMode: false,
      showDiacritics: true,

      setFontSize: (size) => set({ fontSize: size }),
      toggleDarkMode: () =>
        set((state) => {
          const newMode = !state.darkMode
          if (newMode) {
            document.documentElement.classList.add('dark')
          } else {
            document.documentElement.classList.remove('dark')
          }
          return { darkMode: newMode }
        }),
      toggleDiacritics: () =>
        set((state) => ({ showDiacritics: !state.showDiacritics })),
    }),
    {
      name: 'hadith-settings',
      onRehydrateStorage: () => (state) => {
        if (state?.darkMode) {
          document.documentElement.classList.add('dark')
        }
      },
    }
  )
)
