import React from 'react'
import { BookCard } from '../components/books/BookCard'
import { BismillahHeader, OrnamentSeparator } from '../components/common/Ornament'
import { BOOKS_CONFIG } from '../utils/constants'

const HomePage: React.FC = () => {
  return (
    <div className="page-container">
      <BismillahHeader />

      {/* Hero Section */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-700 rounded-2xl mb-4 shadow-lg shadow-primary-700/20">
          <span className="text-white font-amiri text-2xl font-bold">حـ</span>
        </div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">
          جامع الكتب التسعة
        </h1>
        <p className="text-sm text-surface-500 max-w-md mx-auto leading-relaxed">
          موسوعة شاملة لكتب الحديث النبوي التسعة المعتمدة عند أهل السنة والجماعة
          مع الشروح والتخريج
        </p>
      </div>

      <OrnamentSeparator />

      {/* Stats Bar */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="bg-white dark:bg-gray-900 rounded-xl p-3 text-center border border-surface-100">
          <div className="text-lg font-bold text-primary-700">٩</div>
          <div className="text-[10px] text-surface-500">كتب</div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl p-3 text-center border border-surface-100">
          <div className="text-lg font-bold text-primary-700">٦٢,١٦٩</div>
          <div className="text-[10px] text-surface-500">حديث</div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl p-3 text-center border border-surface-100">
          <div className="text-lg font-bold text-primary-700">٧</div>
          <div className="text-[10px] text-surface-500">متاح الآن</div>
        </div>
      </div>

      {/* Books Grid */}
      <section>
        <h2 className="text-base font-bold text-surface-800 dark:text-gray-200 mb-4 flex items-center gap-2">
          <span className="w-1 h-5 bg-primary-700 rounded-full" />
          الكتب التسعة
        </h2>
        <div className="space-y-3">
          {BOOKS_CONFIG.map((book, index) => (
            <BookCard key={book.id} book={book} index={index} />
          ))}
        </div>
      </section>

      {/* Footer note */}
      <div className="mt-8 text-center">
        <OrnamentSeparator />
        <p className="text-xs text-surface-400 leading-relaxed">
          البيانات مستقاة من واجهات برمجية موثوقة
          <br />
          المصادر:{' '}
          <a
            href="https://github.com/fawazahmed0/hadith-api"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline"
          >
            Hadith API
          </a>
          {' · '}
          <a
            href="https://sunnah.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline"
          >
            Sunnah.com
          </a>
          {' · '}
          <a
            href="https://hadeethenc.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline"
          >
            HadeethEnc
          </a>
        </p>
      </div>
    </div>
  )
}

export default HomePage
