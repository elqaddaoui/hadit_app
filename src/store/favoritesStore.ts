import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface FavoriteHadith {
  bookId: string
  hadithNumber: number
  textPreview: string // First 100 chars
  bookName: string
  savedAt: number
}

interface FavoritesState {
  favorites: FavoriteHadith[]
  addFavorite: (hadith: FavoriteHadith) => void
  removeFavorite: (bookId: string, hadithNumber: number) => void
  isFavorite: (bookId: string, hadithNumber: number) => boolean
  clearAll: () => void
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (hadith) =>
        set((state) => ({
          favorites: [hadith, ...state.favorites],
        })),

      removeFavorite: (bookId, hadithNumber) =>
        set((state) => ({
          favorites: state.favorites.filter(
            (f) => !(f.bookId === bookId && f.hadithNumber === hadithNumber)
          ),
        })),

      isFavorite: (bookId, hadithNumber) =>
        get().favorites.some(
          (f) => f.bookId === bookId && f.hadithNumber === hadithNumber
        ),

      clearAll: () => set({ favorites: [] }),
    }),
    {
      name: 'hadith-favorites',
    }
  )
)
