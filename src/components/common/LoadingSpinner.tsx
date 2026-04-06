import React from 'react'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  text?: string
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  text = 'جارٍ التحميل...',
}) => {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  }

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12" role="status">
      <div className="relative">
        <div
          className={`${sizeClasses[size]} border-3 border-surface-200 border-t-primary-700 rounded-full animate-spin`}
          style={{ borderWidth: '3px' }}
        />
      </div>
      {text && (
        <p className="text-surface-500 text-sm font-medium">{text}</p>
      )}
    </div>
  )
}

export const SkeletonCard: React.FC = () => (
  <div className="card p-5 animate-pulse">
    <div className="h-4 bg-surface-200 rounded w-3/4 mb-3" />
    <div className="h-3 bg-surface-100 rounded w-1/2 mb-2" />
    <div className="h-3 bg-surface-100 rounded w-1/3" />
  </div>
)

export const SkeletonList: React.FC<{ count?: number }> = ({ count = 5 }) => (
  <div className="space-y-3">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
)
