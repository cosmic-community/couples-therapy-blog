import Link from 'next/link'
import { Author } from '@/types'

interface AuthorBoxProps {
  author: Author
}

export default function AuthorBox({ author }: AuthorBoxProps) {
  const photo = author.metadata.photo

  return (
    <div className="bg-sage-50 rounded-2xl p-6">
      <h3 className="text-sm font-medium text-sage-500 uppercase tracking-wide mb-4">
        About the Author
      </h3>
      
      <div className="flex items-start gap-4">
        {/* Photo */}
        {photo?.imgix_url ? (
          <img
            src={`${photo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
            alt={author.metadata.name}
            width={80}
            height={80}
            className="w-20 h-20 rounded-full object-cover flex-shrink-0"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-sage-200 flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">✍️</span>
          </div>
        )}

        {/* Info */}
        <div className="flex-1">
          <Link 
            href={`/authors/${author.slug}`}
            className="text-lg font-bold text-sage-900 hover:text-sage-600 transition-colors"
          >
            {author.metadata.name}
          </Link>
          {author.metadata.credentials && (
            <p className="text-sm text-sage-600 mt-1">{author.metadata.credentials}</p>
          )}
          {author.metadata.bio && (
            <p className="text-sage-700 mt-2 text-sm leading-relaxed">{author.metadata.bio}</p>
          )}
          <Link
            href={`/authors/${author.slug}`}
            className="inline-block mt-3 text-sm text-sage-600 hover:text-sage-800 font-medium"
          >
            View all articles →
          </Link>
        </div>
      </div>
    </div>
  )
}