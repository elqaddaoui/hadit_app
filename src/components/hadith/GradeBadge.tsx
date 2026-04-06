import React from 'react'
import { getGradeType } from '../../api/hadithService'
import type { HadithGrade } from '../../api/types'

interface GradeBadgeProps {
  grade: HadithGrade
  size?: 'sm' | 'md'
}

export const GradeBadge: React.FC<GradeBadgeProps> = ({ grade, size = 'sm' }) => {
  const type = getGradeType(grade.grade)
  const badgeClass = {
    sahih: 'badge-sahih',
    hasan: 'badge-hasan',
    daif: 'badge-daif',
    default: 'badge-default',
  }[type]

  return (
    <span
      className={`badge ${badgeClass} ${size === 'sm' ? 'text-[10px] px-2 py-0.5' : ''}`}
      title={`${grade.scholar}: ${grade.grade}`}
    >
      {grade.grade}
    </span>
  )
}

interface GradeListProps {
  grades: HadithGrade[]
  compact?: boolean
}

export const GradeList: React.FC<GradeListProps> = ({ grades, compact = true }) => {
  if (!grades || grades.length === 0) return null

  if (compact) {
    // Show only the first grade
    return <GradeBadge grade={grades[0]} />
  }

  return (
    <div className="flex flex-wrap gap-2">
      {grades.map((g, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <GradeBadge grade={g} size="md" />
          <span className="text-xs text-surface-500">{g.scholar}</span>
        </div>
      ))}
    </div>
  )
}
