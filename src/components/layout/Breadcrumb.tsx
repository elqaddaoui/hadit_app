import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

export interface BreadcrumbItem {
  label: string
  path?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav aria-label="التنقل التفصيلي" className="mb-4">
      <ol className="flex items-center gap-1 flex-wrap text-xs">
        <li>
          <Link
            to="/"
            className="text-primary-700 hover:text-primary-800 font-medium transition-colors"
          >
            الرئيسية
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-1">
            <ChevronLeft className="w-3 h-3 text-surface-400" />
            {item.path ? (
              <Link
                to={item.path}
                className="text-primary-700 hover:text-primary-800 font-medium transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-surface-500 font-medium">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
