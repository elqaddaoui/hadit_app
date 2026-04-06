import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, Share2, ChevronLeft } from 'lucide-react'
import type { Hadith } from '../../api/types'
import { GradeBadge } from './GradeBadge'
import { useFavoritesStore } from '../../store/favoritesStore'
import { getBookConfig } from '../../utils/constants'

interface HadithCardProps {
  hadith: Hadith
  showBookName?: boolean
  highlight?: string
}

export const HadithCard: React.FC<HadithCardProps> = ({
  hadith,
  showBookName = false,
  highlight,
}) => {
  const navigate = useNavigate()
  const { isFavorite, addFavorite, removeFavorite } = useFavoritesStore()
  const bookConfig = getBookConfig(hadith.bookId)
  const fav = isFavorite(hadith.bookId, hadith.hadithNumber)

  const toggleFav = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (fav) {
      removeFavorite(hadith.bookId, hadith.hadithNumber)
    } else {
      addFavorite({
        bookId: hadith.bookId,
        hadithNumber: hadith.hadithNumber,
        textPreview: hadith.text.slice(0, 100),
        bookName: bookConfig?.arabicName || '',
        savedAt: Date.now(),
      })
    }
  }

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(hadith.text)
    } catch {}
  }

  // Truncate text for card preview
  const previewText =
    hadith.text.length > 300 ? hadith.text.slice(0, 300) + '...' : hadith.text

  return (
    <article
      className="card p-4 cursor-pointer group hover:border-primary-200 transition-all"
      onClick={() => navigate(`/book/${hadith.bookId}/hadith/${hadith.hadithNumber}`)}
      role="button"
      tabIndex={0}
      aria-label={`حديث رقم ${hadith.hadithNumber}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center">
            <span className="text-primary-700 font-bold text-xs">
              {hadith.hadithNumber.toLocaleString('ar-EG')}
            </span>
          </div>
          {showBookName && bookConfig && (
            <span className={`text-xs font-semibold ${bookConfig.color}`}>
              {bookConfig.arabicName}
            </span>
          )}
          {hadith.grades.length > 0 && <GradeBadge grade={hadith.grades[0]} />}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={handleShare}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-100 transition-colors"
            aria-label="نسخ النص"
          >
            <Share2 className="w-3.5 h-3.5 text-surface-400" />
          </button>
          <button
            onClick={toggleFav}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-100 transition-colors"
            aria-label={fav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
          >
            <Heart
              className={`w-3.5 h-3.5 transition-colors ${
                fav ? 'text-red-500 fill-red-500' : 'text-surface-400'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Hadith Text */}
      <div className="hadith-text text-surface-800 dark:text-gray-200 mb-3">
        {previewText}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-surface-50">
        <span className="text-[10px] text-surface-400">
          المرجع: كتاب {hadith.reference.book} - حديث {hadith.reference.hadith}
        </span>
        <ChevronLeft className="w-4 h-4 text-surface-300 group-hover:text-primary-600 transition-colors" />
      </div>
    </article>
  )
}
