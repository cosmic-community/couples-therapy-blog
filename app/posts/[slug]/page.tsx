// app/posts/[slug]/page.tsx
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import { getPostBySlug, getPosts } from '@/lib/cosmic'
import CategoryBadge from '@/components/CategoryBadge'
import AuthorBox from '@/components/AuthorBox'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  
  if (!post) {
    return {
      title: 'Post Not Found | Couples Therapy Blog',
    }
  }

  return {
    title: `${post.metadata.title} | Couples Therapy Blog`,
    description: post.metadata.excerpt || 'Read this article on couples therapy.',
  }
}

export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const author = post.metadata.author
  const categories = post.metadata.categories
  const featuredImage = post.metadata.featured_image

  return (
    <article className="py-16 bg-cream-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-sage-500">
            <li>
              <Link href="/" className="hover:text-sage-700 transition-colors">Home</Link>
            </li>
            <li>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li>
              <Link href="/posts" className="hover:text-sage-700 transition-colors">Articles</Link>
            </li>
            <li>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li className="text-sage-700 truncate max-w-xs">{post.metadata.title}</li>
          </ol>
        </nav>

        {/* Categories */}
        {categories && categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((category) => (
              <CategoryBadge key={category.id} category={category} size="small" />
            ))}
          </div>
        )}

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-sage-900 mb-6 leading-tight">
          {post.metadata.title}
        </h1>

        {/* Excerpt */}
        {post.metadata.excerpt && (
          <p className="text-xl text-sage-600 mb-8 leading-relaxed">
            {post.metadata.excerpt}
          </p>
        )}

        {/* Author Info */}
        {author && (
          <div className="flex items-center mb-8 pb-8 border-b border-sage-200">
            {author.metadata?.photo?.imgix_url && (
              <img
                src={`${author.metadata.photo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                alt={author.metadata.name}
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover mr-4"
              />
            )}
            <div>
              <Link 
                href={`/authors/${author.slug}`}
                className="font-semibold text-sage-900 hover:text-sage-600 transition-colors"
              >
                {author.metadata.name}
              </Link>
              {author.metadata.credentials && (
                <p className="text-sm text-sage-500">{author.metadata.credentials}</p>
              )}
            </div>
          </div>
        )}

        {/* Featured Image */}
        {featuredImage?.imgix_url && (
          <div className="mb-10 rounded-2xl overflow-hidden shadow-lg">
            <img
              src={`${featuredImage.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
              alt={post.metadata.title}
              width={800}
              height={400}
              className="w-full h-auto"
            />
          </div>
        )}

        {/* Content */}
        <div className="prose max-w-none">
          {post.metadata.content ? (
            <ReactMarkdown>{post.metadata.content}</ReactMarkdown>
          ) : (
            <p className="text-sage-600">No content available for this post.</p>
          )}
        </div>

        {/* Author Box */}
        {author && (
          <div className="mt-12 pt-12 border-t border-sage-200">
            <AuthorBox author={author} />
          </div>
        )}

        {/* Back Link */}
        <div className="mt-12 pt-8 border-t border-sage-200">
          <Link 
            href="/posts"
            className="inline-flex items-center text-sage-600 hover:text-sage-800 font-medium transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Back to All Articles
          </Link>
        </div>
      </div>
    </article>
  )
}