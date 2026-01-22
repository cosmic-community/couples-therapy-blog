import Link from 'next/link'
import { Author } from '@/types'

interface AuthorCardProps {
  author: Author
}

export default function AuthorCard({ author }: AuthorCardProps) {
  const photo = author.metadata.photo

  return (
    <Link 
      href={`/authors/${author.slug}`}
      className="block bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow"
    >
      <div className="flex flex-col items-center text-center">
        {/* Photo */}
        {photo?.imgix_url ? (
          <img
            src={`${photo.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
            alt={author.metadata.name}
            width={100}
            height={100}
            className="w-24 h-24 rounded-full object-cover mb-4"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-sage-200 flex items-center justify-center mb-4">
            <span className="text-3xl">✍️</span>
          </div>
        )}

        {/* Name */}
        <h3 className="text-lg font-bold text-sage-900 mb-1">
          {author.metadata.name}
        </h3>

        {/* Credentials */}
        {author.metadata.credentials && (
          <p className="text-sm text-sage-600 mb-3">{author.metadata.credentials}</p>
        )}

        {/* Bio */}
        {author.metadata.bio && (
          <p className="text-sm text-sage-500 line-clamp-3">{author.metadata.bio}</p>
        )}
      </div>
    </Link>
  )
}