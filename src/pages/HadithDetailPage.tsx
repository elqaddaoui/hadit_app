import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  Heart,
  Share2,
  Copy,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Info,
  MessageSquareText,
} from 'lucide-react'
import { getHadithByNumber, getBookSections } from '../api/hadithService'
import { getBookConfig } from '../utils/constants'
import { Breadcrumb } from '../components/layout/Breadcrumb'
import { GradeList } from '../components/hadith/GradeBadge'
import { LoadingSpinner } from '../components/common/LoadingSpinner'
import { ErrorState } from '../components/common/ErrorState'
import { ApiPendingBanner } from '../components/common/ApiPendingBanner'
import { OrnamentSeparator } from '../components/common/Ornament'
import { useFavoritesStore } from '../store/favoritesStore'

const HadithDetailPage: React.FC = () => {
  const { bookId, hadithNumber } = useParams<{
    bookId: string
    hadithNumber: string
  }>()
  const config = getBookConfig(bookId || '')
  const hadithNum = parseInt(hadithNumber || '0')
  const [showFullChain, setShowFullChain] = useState(false)
  const [copiedText, setCopiedText] = useState(false)

  const { isFavorite, addFavorite, removeFavorite } = useFavoritesStore()

  const {
    data: hadith,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['hadith', bookId, hadithNum],
    queryFn: () => getHadithByNumber(bookId!, hadithNum),
    enabled: !!bookId && !!config?.available && hadithNum > 0,
  })

  // Get section name
  const { data: sections } = useQuery({
    queryKey: ['bookSections', bookId],
    queryFn: () => getBookSections(bookId!),
    enabled: !!bookId && !!config?.available,
  })

  const sectionName =
    sections?.find((s) => s.number === String(hadith?.sectionNumber))?.name || ''

  if (!config) {
    return <ErrorState type="not-found" message="الكتاب غير موجود" />
  }

  if (isLoading) {
    return (
      <div className="page-container">
        <LoadingSpinner text="جارٍ تحميل الحديث..." />
      </div>
    )
  }

  if (error || !hadith) {
    return (
      <div className="page-container">
        <ErrorState
          message="فشل في تحميل الحديث"
          onRetry={() => refetch()}
        />
      </div>
    )
  }

  const fav = isFavorite(hadith.bookId, hadith.hadithNumber)

  const handleCopy = async () => {
    const textToCopy = `${hadith.text}\n\n[${config.arabicName} - حديث رقم ${hadith.hadithNumber}]`
    try {
      await navigator.clipboard.writeText(textToCopy)
      setCopiedText(true)
      setTimeout(() => setCopiedText(false), 2000)
    } catch {}
  }

  const handleFavorite = () => {
    if (fav) {
      removeFavorite(hadith.bookId, hadith.hadithNumber)
    } else {
      addFavorite({
        bookId: hadith.bookId,
        hadithNumber: hadith.hadithNumber,
        textPreview: hadith.text.slice(0, 100),
        bookName: config.arabicName,
        savedAt: Date.now(),
      })
    }
  }

  const handleShare = async () => {
    const shareData = {
      title: `حديث رقم ${hadith.hadithNumber} - ${config.arabicName}`,
      text: hadith.text.slice(0, 200) + '...',
    }
    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        handleCopy()
      }
    } catch {}
  }

  // Try to separate isnad from matn (simplified heuristic)
  const separatorPatterns = [
    'قَالَ رَسُولُ اللَّهِ',
    'قال رسول الله',
    'أَنَّ رَسُولَ اللَّهِ',
    'أن رسول الله',
    'أَنَّ النَّبِيَّ',
    'أن النبي',
    'عَنِ النَّبِيِّ',
    'عن النبي',
    '" ',
  ]

  let isnadPart = ''
  let matnPart = hadith.text
  for (const pattern of separatorPatterns) {
    const idx = hadith.text.indexOf(pattern)
    if (idx > 30) {
      isnadPart = hadith.text.slice(0, idx)
      matnPart = hadith.text.slice(idx)
      break
    }
  }

  return (
    <div className="page-container">
      <Breadcrumb
        items={[
          { label: config.arabicName, path: `/book/${bookId}` },
          ...(hadith.sectionNumber > 0 && sectionName
            ? [
                {
                  label: sectionName,
                  path: `/book/${bookId}/section/${hadith.sectionNumber}`,
                },
              ]
            : []),
          { label: `حديث ${hadithNum.toLocaleString('ar-EG')}` },
        ]}
      />

      {/* Hadith Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center ${config.bgColor}`}
          >
            <span className={`font-bold text-sm ${config.color}`}>
              {hadith.hadithNumber.toLocaleString('ar-EG')}
            </span>
          </div>
          <div>
            <h1 className="text-base font-bold text-surface-900">
              حديث رقم {hadith.hadithNumber.toLocaleString('ar-EG')}
            </h1>
            <p className={`text-xs font-semibold ${config.color}`}>
              {config.arabicName}
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mb-6">
        <button
          onClick={handleCopy}
          className="btn-ghost flex items-center gap-2 text-xs flex-1 justify-center border border-surface-200"
        >
          <Copy className="w-4 h-4" />
          {copiedText ? 'تم النسخ ✓' : 'نسخ'}
        </button>
        <button
          onClick={handleFavorite}
          className={`btn-ghost flex items-center gap-2 text-xs flex-1 justify-center border ${
            fav ? 'border-red-200 text-red-600 bg-red-50' : 'border-surface-200'
          }`}
        >
          <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
          {fav ? 'في المفضلة' : 'المفضلة'}
        </button>
        <button
          onClick={handleShare}
          className="btn-ghost flex items-center gap-2 text-xs flex-1 justify-center border border-surface-200"
        >
          <Share2 className="w-4 h-4" />
          مشاركة
        </button>
      </div>

      {/* Hadith Text */}
      <div className="card p-6 mb-4">
        {isnadPart && (
          <>
            <button
              onClick={() => setShowFullChain(!showFullChain)}
              className="flex items-center gap-2 mb-3 text-xs text-surface-500 hover:text-surface-700 transition-colors"
            >
              <Info className="w-3.5 h-3.5" />
              <span>السند</span>
              {showFullChain ? (
                <ChevronUp className="w-3 h-3" />
              ) : (
                <ChevronDown className="w-3 h-3" />
              )}
            </button>
            {showFullChain && (
              <div className="hadith-text text-surface-500 mb-4 pb-4 border-b border-surface-100 text-sm leading-[2]">
                {isnadPart}
              </div>
            )}
          </>
        )}

        <div className="hadith-text-lg text-surface-900 dark:text-gray-100">
          {matnPart}
        </div>
      </div>

      {/* Grades */}
      {hadith.grades.length > 0 && (
        <div className="card p-4 mb-4">
          <h3 className="text-sm font-bold text-surface-800 mb-3 flex items-center gap-2">
            <span className="w-1 h-4 bg-green-600 rounded-full" />
            تصنيف الحديث
          </h3>
          <GradeList grades={hadith.grades} compact={false} />
        </div>
      )}

      {/* Reference */}
      <div className="card p-4 mb-4">
        <h3 className="text-sm font-bold text-surface-800 mb-2 flex items-center gap-2">
          <span className="w-1 h-4 bg-blue-600 rounded-full" />
          المرجع
        </h3>
        <div className="text-xs text-surface-600 space-y-1">
          <p>الكتاب: {config.arabicName}</p>
          <p>رقم الكتاب: {hadith.reference.book}</p>
          <p>رقم الحديث: {hadith.reference.hadith}</p>
          {hadith.arabicNumber !== hadith.hadithNumber && (
            <p>الترقيم العربي: {hadith.arabicNumber}</p>
          )}
        </div>
      </div>

      <OrnamentSeparator />

      {/* Sharh Section */}
      <div className="card p-5 mb-4">
        <h3 className="text-sm font-bold text-surface-800 mb-3 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-gold-600" />
          <span className="w-1 h-4 bg-gold-500 rounded-full" />
          الشرح
        </h3>
        <ApiPendingBanner
          message="شرح الحديث بانتظار ربط واجهة الشروح"
          details={`الشرح المعتمد: ${config.sharhBook || 'غير محدد'} — سيتم ربطه عبر HadeethEnc API أو جامع شروح السنة (hadithportal.com)`}
        />
      </div>

      {/* Gharib Section */}
      <div className="card p-5 mb-4">
        <h3 className="text-sm font-bold text-surface-800 mb-3 flex items-center gap-2">
          <MessageSquareText className="w-4 h-4 text-purple-600" />
          <span className="w-1 h-4 bg-purple-500 rounded-full" />
          غريب الحديث
        </h3>
        <ApiPendingBanner
          message="شرح غريب الحديث بانتظار الربط"
          details="سيتم إضافة شرح المفردات الغريبة والمصطلحات عند توفر البيانات"
        />
      </div>

      {/* Navigation between hadiths */}
      <div className="flex gap-3 mt-6">
        {hadithNum > 1 && (
          <a
            href={`/book/${bookId}/hadith/${hadithNum - 1}`}
            className="btn-ghost flex-1 text-center text-sm border border-surface-200"
          >
            ← الحديث السابق
          </a>
        )}
        <a
          href={`/book/${bookId}/hadith/${hadithNum + 1}`}
          className="btn-ghost flex-1 text-center text-sm border border-surface-200"
        >
          الحديث التالي →
        </a>
      </div>
    </div>
  )
}

export default HadithDetailPage
