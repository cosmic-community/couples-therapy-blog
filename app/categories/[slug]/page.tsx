// app/categories/[slug]/page.tsx
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCategoryBySlug, getCategories, getPostsByCategory } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  
  if (!category) {
    return {
      title: 'Category Not Found | Couples Therapy Blog',
    }
  }

  return {
    title: `${category.metadata.name} | Couples Therapy Blog`,
    description: category.metadata.description || `Articles about ${category.metadata.name}`,
  }
}

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((category) => ({ slug: category.slug }))
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const posts = await getPostsByCategory(category.id)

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
            <li>
              <Link href="/posts" className="hover:text-sage-700 transition-colors">Articles</Link>
            </li>
            <li>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li className="text-sage-700">{category.metadata.name}</li>
          </ol>
        </nav>

        {/* Category Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-sage-100 rounded-full mb-6">
            <span className="text-2xl">🏷️</span>
          </div>
          <h1 className="text-4xl font-bold text-sage-900 mb-4">{category.metadata.name}</h1>
          {category.metadata.description && (
            <p className="text-lg text-sage-600 max-w-2xl mx-auto">
              {category.metadata.description}
            </p>
          )}
        </div>

        {/* Posts Grid */}
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-sage-600 text-lg">No articles in this category yet.</p>
            <Link 
              href="/posts"
              className="inline-block mt-4 text-sage-600 hover:text-sage-800 font-medium"
            >
              Browse all articles →
            </Link>
          </div>
        ) : (
          <>
            <p className="text-sage-500 text-center mb-8">
              {posts.length} {posts.length === 1 ? 'article' : 'articles'}
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}