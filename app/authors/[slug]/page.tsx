// app/authors/[slug]/page.tsx
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAuthorBySlug, getAuthors, getPostsByAuthor } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

interface AuthorPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)
  
  if (!author) {
    return {
      title: 'Author Not Found | Couples Therapy Blog',
    }
  }

  return {
    title: `${author.metadata.name} | Couples Therapy Blog`,
    description: author.metadata.bio || `Articles by ${author.metadata.name}`,
  }
}

export async function generateStaticParams() {
  const authors = await getAuthors()
  return authors.map((author) => ({ slug: author.slug }))
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)
  const photo = author.metadata.photo

  return (
    <div className="py-16 bg-cream-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <li className="text-sage-700">{author.metadata.name}</li>
          </ol>
        </nav>

        {/* Author Profile */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Photo */}
            {photo?.imgix_url ? (
              <img
                src={`${photo.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                alt={author.metadata.name}
                width={150}
                height={150}
                className="w-36 h-36 rounded-full object-cover shadow-md"
              />
            ) : (
              <div className="w-36 h-36 rounded-full bg-sage-200 flex items-center justify-center">
                <span className="text-4xl">✍️</span>
              </div>
            )}

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-sage-900 mb-2">
                {author.metadata.name}
              </h1>
              {author.metadata.credentials && (
                <p className="text-lg text-sage-600 mb-4">{author.metadata.credentials}</p>
              )}
              {author.metadata.bio && (
                <p className="text-sage-700 leading-relaxed">{author.metadata.bio}</p>
              )}
            </div>
          </div>
        </div>

        {/* Author's Posts */}
        <div>
          <h2 className="text-2xl font-bold text-sage-900 mb-8">
            Articles by {author.metadata.name}
          </h2>
          
          {posts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl">
              <p className="text-sage-600 text-lg">No articles published yet.</p>
              <Link 
                href="/posts"
                className="inline-block mt-4 text-sage-600 hover:text-sage-800 font-medium"
              >
                Browse all articles →
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} showAuthor={false} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}