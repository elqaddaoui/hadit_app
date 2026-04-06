import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { BookOpen, ChevronLeft, Hash } from 'lucide-react'
import { getBookSections } from '../api/hadithService'
import { getBookConfig } from '../utils/constants'
import { Breadcrumb } from '../components/layout/Breadcrumb'
import { LoadingSpinner, SkeletonList } from '../components/common/LoadingSpinner'
import { ErrorState } from '../components/common/ErrorState'
import { ApiPendingBanner } from '../components/common/ApiPendingBanner'
import { OrnamentSeparator } from '../components/common/Ornament'
import type { HadithSection } from '../api/types'

const BookPage: React.FC = () => {
  const { bookId } = useParams<{ bookId: string }>()
  const navigate = useNavigate()
  const config = getBookConfig(bookId || '')

  const {
    data: sections,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['bookSections', bookId],
    queryFn: () => getBookSections(bookId!),
    enabled: !!bookId && !!config?.available,
  })

  if (!config) {
    return <ErrorState type="not-found" message="الكتاب غير موجود" />
  }

  if (!config.available) {
    return (
      <div className="page-container">
        <Breadcrumb items={[{ label: config.arabicName }]} />
        <BookHeader config={config} />
        <ApiPendingBanner
          message={`كتاب ${config.arabicName} بانتظار ربط الواجهة البرمجية`}
          details="يتطلب هذا الكتاب مفتاح API من sunnah.com أو مصدر بيانات آخر. قم بإضافة VITE_SUNNAH_API_KEY في ملف .env"
        />
      </div>
    )
  }

  return (
    <div className="page-container">
      <Breadcrumb items={[{ label: config.arabicName }]} />

      <BookHeader config={config} />

      {/* Sharh Info */}
      {config.sharhBook && (
        <div className="bg-gold-50 border border-gold-200 rounded-xl p-3 mb-4 flex items-start gap-3">
          <BookOpen className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-gold-800">الشرح المعتمد</p>
            <p className="text-xs text-gold-600 mt-0.5">{config.sharhBook}</p>
          </div>
        </div>
      )}

      <OrnamentSeparator />

      {/* Sections List */}
      <section>
        <h2 className="text-base font-bold text-surface-800 mb-4 flex items-center gap-2">
          <span className="w-1 h-5 bg-primary-700 rounded-full" />
          أبواب الكتاب
          {sections && (
            <span className="text-xs text-surface-400 font-normal">
              ({sections.length.toLocaleString('ar-EG')} باب)
            </span>
          )}
        </h2>

        {isLoading && <SkeletonList count={8} />}
        {error && (
          <ErrorState
            message="فشل في تحميل أبواب الكتاب"
            onRetry={() => refetch()}
          />
        )}

        {sections && (
          <div className="space-y-2">
            {sections.map((section, index) => (
              <SectionCard
                key={section.number}
                section={section}
                bookId={bookId!}
                index={index}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

// ---- Sub-components ----

const BookHeader: React.FC<{ config: ReturnType<typeof getBookConfig> }> = ({
  config,
}) => {
  if (!config) return null
  return (
    <div className="mb-6">
      <div className="flex items-start gap-4 mb-3">
        <div
          className={`w-14 h-14 rounded-xl flex items-center justify-center text-3xl ${config.bgColor}`}
        >
          {config.icon}
        </div>
        <div className="flex-1">
          <h1 className={`text-xl font-bold ${config.color} mb-1`}>
            {config.arabicName}
          </h1>
          <p className="text-xs text-surface-500 leading-relaxed">
            {config.authorFull}
          </p>
        </div>
      </div>
      <p className="text-sm text-surface-600 leading-relaxed">
        {config.description}
      </p>
      <div className="flex items-center gap-4 mt-3">
        <div className="flex items-center gap-1.5">
          <Hash className="w-3.5 h-3.5 text-surface-400" />
          <span className="text-xs text-surface-500">
            {config.hadithCount.toLocaleString('ar-EG')} حديث
          </span>
        </div>
      </div>
    </div>
  )
}

const SectionCard: React.FC<{
  section: HadithSection
  bookId: string
  index: number
}> = ({ section, bookId, index }) => {
  const navigate = useNavigate()

  return (
    <button
      onClick={() => navigate(`/book/${bookId}/section/${section.number}`)}
      className="card w-full text-right p-4 flex items-center gap-3 group hover:border-primary-200 transition-all animate-slide-up"
      style={{ animationDelay: `${Math.min(index * 30, 300)}ms` }}
    >
      <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
        <span className="text-primary-700 font-bold text-xs">
          {parseInt(section.number).toLocaleString('ar-EG')}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-semibold text-surface-800 group-hover:text-primary-700 transition-colors truncate">
          {section.name}
        </h3>
        <p className="text-[10px] text-surface-400 mt-0.5">
          {section.hadithCount.toLocaleString('ar-EG')} حديث
          {section.hadithRange.first > 0 && (
            <span>
              {' '}
              · من {section.hadithRange.first.toLocaleString('ar-EG')} إلى{' '}
              {section.hadithRange.last.toLocaleString('ar-EG')}
            </span>
          )}
        </p>
      </div>
      <ChevronLeft className="w-4 h-4 text-surface-300 group-hover:text-primary-600 transition-colors flex-shrink-0" />
    </button>
  )
}

export default BookPage
