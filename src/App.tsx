import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { LoadingSpinner } from './components/common/LoadingSpinner'

// Lazy load pages for code splitting
const HomePage = lazy(() => import('./pages/HomePage'))
const BookPage = lazy(() => import('./pages/BookPage'))
const SectionPage = lazy(() => import('./pages/SectionPage'))
const HadithDetailPage = lazy(() => import('./pages/HadithDetailPage'))
const SearchPage = lazy(() => import('./pages/SearchPage'))
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))

const PageLoader: React.FC = () => (
  <div className="page-container">
    <LoadingSpinner />
  </div>
)

const NotFoundPage: React.FC = () => (
  <div className="page-container text-center py-20">
    <div className="text-6xl mb-4">📖</div>
    <h1 className="text-xl font-bold text-surface-800 mb-2">
      الصفحة غير موجودة
    </h1>
    <p className="text-sm text-surface-500 mb-6">
      الصفحة التي تبحث عنها غير متاحة
    </p>
    <a href="/" className="btn-primary">
      العودة للرئيسية
    </a>
  </div>
)

const App: React.FC = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/book/:bookId" element={<BookPage />} />
          <Route
            path="/book/:bookId/section/:sectionNumber"
            element={<SectionPage />}
          />
          <Route
            path="/book/:bookId/hadith/:hadithNumber"
            element={<HadithDetailPage />}
          />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
