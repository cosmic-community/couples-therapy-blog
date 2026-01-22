import Link from 'next/link'
import { Post } from '@/types'
import CategoryBadge from './CategoryBadge'

interface PostCardProps {
  post: Post
  showAuthor?: boolean
}

export default function PostCard({ post, showAuthor = true }: PostCardProps) {
  const author = post.metadata.author
  const categories = post.metadata.categories
  const featuredImage = post.metadata.featured_image

  return (
    <article className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Featured Image */}
      {featuredImage?.imgix_url && (
        <Link href={`/posts/${post.slug}`}>
          <div className="aspect-video overflow-hidden">
            <img
              src={`${featuredImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
              alt={post.metadata.title}
              width={400}
              height={225}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Link>
      )}

      <div className="p-6">
        {/* Categories */}
        {categories && categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {categories.slice(0, 2).map((category) => (
              <CategoryBadge key={category.id} category={category} size="small" />
            ))}
          </div>
        )}

        {/* Title */}
        <h3 className="text-xl font-bold text-sage-900 mb-2">
          <Link 
            href={`/posts/${post.slug}`}
            className="hover:text-sage-600 transition-colors"
          >
            {post.metadata.title}
          </Link>
        </h3>

        {/* Excerpt */}
        {post.metadata.excerpt && (
          <p className="text-sage-600 mb-4 line-clamp-2">
            {post.metadata.excerpt}
          </p>
        )}

        {/* Author */}
        {showAuthor && author && (
          <div className="flex items-center pt-4 border-t border-sage-100">
            {author.metadata?.photo?.imgix_url && (
              <img
                src={`${author.metadata.photo.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                alt={author.metadata.name}
                width={32}
                height={32}
                className="w-8 h-8 rounded-full object-cover mr-3"
              />
            )}
            <div>
              <Link 
                href={`/authors/${author.slug}`}
                className="text-sm font-medium text-sage-800 hover:text-sage-600 transition-colors"
              >
                {author.metadata.name}
              </Link>
              {author.metadata.credentials && (
                <p className="text-xs text-sage-500">{author.metadata.credentials}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}