import React, { useState, useCallback, useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Search, X, Filter, BookOpen } from 'lucide-react'
import { searchHadiths } from '../api/hadithService'
import { BOOKS_CONFIG, getBookConfig } from '../utils/constants'
import { HadithCard } from '../components/hadith/HadithCard'
import { LoadingSpinner } from '../components/common/LoadingSpinner'

const SearchPage: React.FC = () => {
  const [query, setQuery] = useState('')
  const [selectedBook, setSelectedBook] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const {
    data: results,
    isLoading,
    isFetching,
  } = useQuery({
    queryKey: ['search', searchTerm, selectedBook],
    queryFn: () => searchHadiths(selectedBook || 'bukhari', searchTerm),
    enabled: searchTerm.length >= 3 && !!selectedBook,
  })

  const handleSearch = useCallback(() => {
    if (query.trim().length >= 3) {
      setSearchTerm(query.trim())
      if (!selectedBook) {
        setSelectedBook('bukhari')
      }
    }
  }, [query, selectedBook])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch()
  }

  const clearSearch = () => {
    setQuery('')
    setSearchTerm('')
    inputRef.current?.focus()
  }

  const availableBooks = BOOKS_CONFIG.filter((b) => b.available)

  return (
    <div className="page-container">
      <h1 className="text-xl font-bold text-surface-900 dark:text-white mb-4">
        البحث في الأحاديث
      </h1>

      {/* Search Input */}
      <div className="relative mb-4">
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="ابحث في نص الحديث..."
            className="w-full bg-white dark:bg-gray-900 border border-surface-200 dark:border-gray-700 rounded-xl py-3 px-4 pr-11 pl-20 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            dir="rtl"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <div className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {query && (
              <button
                onClick={clearSearch}
                className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-surface-100"
              >
                <X className="w-4 h-4 text-surface-400" />
              </button>
            )}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`w-7 h-7 flex items-center justify-center rounded-lg transition-colors ${
                showFilters
                  ? 'bg-primary-50 text-primary-700'
                  : 'hover:bg-surface-100 text-surface-400'
              }`}
            >
              <Filter className="w-4 h-4" />
            </button>
            <button
              onClick={handleSearch}
              className="bg-primary-700 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-primary-800 transition-colors"
            >
              بحث
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="card p-4 mb-4 animate-slide-up">
          <h3 className="text-xs font-bold text-surface-700 mb-3 flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5" />
            اختر الكتاب للبحث فيه
          </h3>
          <div className="flex flex-wrap gap-2">
            {availableBooks.map((book) => (
              <button
                key={book.id}
                onClick={() => setSelectedBook(book.id)}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                  selectedBook === book.id
                    ? 'bg-primary-700 text-white border-primary-700'
                    : 'bg-white border-surface-200 text-surface-600 hover:border-primary-300'
                }`}
              >
                {book.icon} {book.arabicName}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Search Tips */}
      {!searchTerm && (
        <div className="text-center py-16">
          <Search className="w-12 h-12 text-surface-200 mx-auto mb-4" />
          <h3 className="text-sm font-semibold text-surface-500 mb-2">
            ابحث في الأحاديث النبوية
          </h3>
          <div className="text-xs text-surface-400 space-y-1">
            <p>اكتب ثلاثة أحرف على الأقل للبحث</p>
            <p>اختر الكتاب المراد البحث فيه من خيارات الفلتر</p>
            <p className="mt-3 text-amber-600">
              ⓘ البحث يتم في كتاب واحد في كل مرة لتحسين الأداء
            </p>
          </div>
        </div>
      )}

      {/* Results */}
      {(isLoading || isFetching) && (
        <LoadingSpinner text={`جارٍ البحث عن "${searchTerm}"...`} />
      )}

      {searchTerm && !isLoading && !isFetching && results && (
        <>
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs text-surface-500">
              {results.length > 0
                ? `تم العثور على ${results.length.toLocaleString('ar-EG')} نتيجة`
                : 'لم يتم العثور على نتائج'}
              {selectedBook && (
                <span>
                  {' '}
                  في {getBookConfig(selectedBook)?.arabicName}
                </span>
              )}
            </p>
          </div>

          {results.length === 0 && (
            <div className="text-center py-12">
              <p className="text-surface-400 text-sm">
                لم يتم العثور على أحاديث مطابقة
              </p>
              <p className="text-surface-300 text-xs mt-1">
                حاول البحث بكلمات مختلفة أو في كتاب آخر
              </p>
            </div>
          )}

          <div className="space-y-3">
            {results.slice(0, 50).map((hadith) => (
              <HadithCard
                key={`${hadith.bookId}-${hadith.hadithNumber}`}
                hadith={hadith}
                showBookName
              />
            ))}
            {results.length > 50 && (
              <p className="text-center text-xs text-surface-400 py-4">
                يتم عرض أول ٥٠ نتيجة من أصل{' '}
                {results.length.toLocaleString('ar-EG')}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default SearchPage
