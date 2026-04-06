import React from 'react'

export const OrnamentSeparator: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`ornament-separator ${className}`}>
    <span className="text-primary-600 text-lg select-none">✦</span>
  </div>
)

export const BismillahHeader: React.FC = () => (
  <div className="text-center py-3">
    <p className="font-amiri text-primary-700 text-xl" style={{ fontFeatureSettings: '"liga" 1' }}>
      بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
    </p>
  </div>
)
