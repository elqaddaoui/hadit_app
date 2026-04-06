import React from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getSectionHadiths, getBookSections } from '../api/hadithService'
import { getBookConfig } from '../utils/constants'
import { Breadcrumb } from '../components/layout/Breadcrumb'
import { HadithCard } from '../components/hadith/HadithCard'
import { SkeletonList } from '../components/common/LoadingSpinner'
import { ErrorState } from '../components/common/ErrorState'
import { OrnamentSeparator } from '../components/common/Ornament'

const SectionPage: React.FC = () => {
  const { bookId, sectionNumber } = useParams<{
    bookId: string
    sectionNumber: string
  }>()
  const config = getBookConfig(bookId || '')
  const secNum = parseInt(sectionNumber || '0')

  // Fetch section name from book sections
  const { data: sections } = useQuery({
    queryKey: ['bookSections', bookId],
    queryFn: () => getBookSections(bookId!),
    enabled: !!bookId && !!config?.available,
  })

  const sectionName = sections?.find((s) => s.number === sectionNumber)?.name || `القسم ${sectionNumber}`

  const {
    data: hadiths,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['sectionHadiths', bookId, secNum],
    queryFn: () => getSectionHadiths(bookId!, secNum),
    enabled: !!bookId && !!config?.available && secNum > 0,
  })

  if (!config) {
    return <ErrorState type="not-found" message="الكتاب غير موجود" />
  }

  return (
    <div className="page-container">
      <Breadcrumb
        items={[
          { label: config.arabicName, path: `/book/${bookId}` },
          { label: sectionName },
        ]}
      />

      {/* Section Header */}
      <div className="mb-6">
        <div className="flex items-start gap-3 mb-2">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${config.bgColor}`}
          >
            <span className={`font-bold text-xs ${config.color}`}>
              {secNum.toLocaleString('ar-EG')}
            </span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-surface-900 dark:text-white">
              {sectionName}
            </h1>
            <p className="text-xs text-surface-500 mt-0.5">
              {config.arabicName} · باب رقم {secNum.toLocaleString('ar-EG')}
            </p>
          </div>
        </div>
      </div>

      <OrnamentSeparator />

      {/* Hadiths */}
      <section>
        <h2 className="text-sm font-bold text-surface-700 mb-4 flex items-center gap-2">
          <span className="w-1 h-4 bg-primary-700 rounded-full" />
          الأحاديث
          {hadiths && (
            <span className="text-xs text-surface-400 font-normal">
              ({hadiths.length.toLocaleString('ar-EG')} حديث)
            </span>
          )}
        </h2>

        {isLoading && <SkeletonList count={6} />}
        {error && (
          <ErrorState
            message="فشل في تحميل الأحاديث"
            onRetry={() => refetch()}
          />
        )}

        {hadiths && hadiths.length === 0 && (
          <div className="text-center py-12 text-surface-400 text-sm">
            لا توجد أحاديث في هذا القسم
          </div>
        )}

        {hadiths && (
          <div className="space-y-3">
            {hadiths.map((hadith) => (
              <HadithCard key={hadith.hadithNumber} hadith={hadith} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default SectionPage
