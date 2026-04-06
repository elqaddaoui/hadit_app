import React from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Lock } from 'lucide-react'
import type { BookConfig } from '../../utils/constants'

interface BookCardProps {
  book: BookConfig
  index: number
}

export const BookCard: React.FC<BookCardProps> = ({ book, index }) => {
  const navigate = useNavigate()

  const handleClick = () => {
    if (book.available) {
      navigate(`/book/${book.slug}`)
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={!book.available}
      className={`card w-full text-right p-4 group transition-all duration-200 animate-slide-up
        ${
          book.available
            ? 'hover:shadow-lg hover:border-primary-200 active:scale-[0.98] cursor-pointer'
            : 'opacity-60 cursor-not-allowed'
        }`}
      style={{ animationDelay: `${index * 50}ms` }}
      aria-label={`${book.arabicName} - ${book.author}`}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl ${book.bgColor}`}
        >
          {book.icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`font-bold text-base ${book.color} group-hover:underline decoration-1 underline-offset-4`}>
              {book.arabicName}
            </h3>
            {!book.available && (
              <Lock className="w-3.5 h-3.5 text-surface-400 flex-shrink-0" />
            )}
          </div>
          <p className="text-xs text-surface-500 mb-2 leading-relaxed">
            {book.author}
          </p>
          <p className="text-xs text-surface-400 line-clamp-2 leading-relaxed">
            {book.description}
          </p>
        </div>

        {/* Stats */}
        <div className="flex flex-col items-center flex-shrink-0">
          <div className={`text-sm font-bold ${book.color}`}>
            {book.hadithCount.toLocaleString('ar-EG')}
          </div>
          <div className="text-[10px] text-surface-400">حديث</div>
        </div>
      </div>

      {/* Unavailable badge */}
      {!book.available && (
        <div className="mt-3 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 text-xs text-amber-700">
          بانتظار ربط الواجهة البرمجية (API)
        </div>
      )}
    </button>
  )
}
