import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, Trash2, BookOpen, ChevronLeft } from 'lucide-react'
import { useFavoritesStore } from '../store/favoritesStore'
import { getBookConfig } from '../utils/constants'
import { OrnamentSeparator } from '../components/common/Ornament'

const FavoritesPage: React.FC = () => {
  const navigate = useNavigate()
  const { favorites, removeFavorite, clearAll } = useFavoritesStore()

  return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-surface-900 dark:text-white flex items-center gap-2">
          <Heart className="w-5 h-5 text-red-500 fill-red-500" />
          المفضلة
        </h1>
        {favorites.length > 0 && (
          <button
            onClick={() => {
              if (confirm('هل تريد مسح جميع المفضلة؟')) clearAll()
            }}
            className="text-xs text-red-500 hover:text-red-600 flex items-center gap-1 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            مسح الكل
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20">
          <Heart className="w-16 h-16 text-surface-200 mx-auto mb-4" />
          <h3 className="text-base font-semibold text-surface-500 mb-2">
            لا توجد أحاديث مفضلة
          </h3>
          <p className="text-xs text-surface-400 max-w-xs mx-auto leading-relaxed">
            أضف أحاديث إلى المفضلة بالضغط على أيقونة القلب ❤️ عند قراءة أي حديث
          </p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary mt-6 text-sm"
          >
            تصفح الكتب
          </button>
        </div>
      ) : (
        <>
          <p className="text-xs text-surface-500 mb-4">
            {favorites.length.toLocaleString('ar-EG')} حديث في المفضلة
          </p>

          <div className="space-y-3">
            {favorites.map((fav) => {
              const config = getBookConfig(fav.bookId)
              return (
                <div
                  key={`${fav.bookId}-${fav.hadithNumber}`}
                  className="card p-4 animate-fade-in"
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() =>
                        navigate(`/book/${fav.bookId}/hadith/${fav.hadithNumber}`)
                      }
                      className="flex-1 text-right min-w-0"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-base">{config?.icon || '📖'}</span>
                        <span
                          className={`text-xs font-semibold ${config?.color || 'text-surface-700'}`}
                        >
                          {fav.bookName}
                        </span>
                        <span className="text-[10px] text-surface-400">
                          حديث {fav.hadithNumber.toLocaleString('ar-EG')}
                        </span>
                      </div>
                      <p className="hadith-text text-sm text-surface-700 line-clamp-3 leading-relaxed">
                        {fav.textPreview}...
                      </p>
                    </button>

                    <div className="flex flex-col gap-1 flex-shrink-0">
                      <button
                        onClick={() =>
                          removeFavorite(fav.bookId, fav.hadithNumber)
                        }
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 transition-colors"
                        aria-label="إزالة من المفضلة"
                      >
                        <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                      </button>
                      <button
                        onClick={() =>
                          navigate(`/book/${fav.bookId}/hadith/${fav.hadithNumber}`)
                        }
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-100 transition-colors"
                        aria-label="عرض الحديث"
                      >
                        <ChevronLeft className="w-4 h-4 text-surface-400" />
                      </button>
                    </div>
                  </div>

                  <div className="text-[10px] text-surface-300 mt-2">
                    {new Date(fav.savedAt).toLocaleDateString('ar-EG', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}

export default FavoritesPage
