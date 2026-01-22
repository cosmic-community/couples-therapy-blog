import Link from 'next/link'
import { Category } from '@/types'

interface CategoryBadgeProps {
  category: Category
  size?: 'small' | 'large'
}

export default function CategoryBadge({ category, size = 'small' }: CategoryBadgeProps) {
  const sizeClasses = size === 'large' 
    ? 'px-4 py-2 text-sm' 
    : 'px-3 py-1 text-xs'

  return (
    <Link
      href={`/categories/${category.slug}`}
      className={`inline-block bg-sage-100 text-sage-700 rounded-full font-medium hover:bg-sage-200 transition-colors ${sizeClasses}`}
    >
      {category.metadata.name}
    </Link>
  )
}