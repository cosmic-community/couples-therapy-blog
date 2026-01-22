import Link from 'next/link'
import { getPosts, getCategories, getAuthors } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import CategoryBadge from '@/components/CategoryBadge'
import AuthorCard from '@/components/AuthorCard'

export default async function HomePage() {
  const [posts, categories, authors] = await Promise.all([
    getPosts(),
    getCategories(),
    getAuthors()
  ])

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-sage-100 to-cream-100 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-sage-900 mb-6">
              Nurturing Stronger Relationships
            </h1>
            <p className="text-xl text-sage-700 mb-8">
              Expert guidance from licensed therapists to help you and your partner 
              build deeper connections and navigate life&apos;s challenges together.
            </p>
            <Link 
              href="/posts"
              className="inline-flex items-center px-6 py-3 bg-sage-600 text-white font-medium rounded-lg hover:bg-sage-700 transition-colors"
            >
              Explore Articles
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-sage-900 mb-8 text-center">
            Browse by Topic
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <CategoryBadge key={category.id} category={category} size="large" />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-sage-900">Latest Articles</h2>
            <Link 
              href="/posts"
              className="text-sage-600 hover:text-sage-800 font-medium flex items-center"
            >
              View All
              <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          
          {posts.length === 0 ? (
            <p className="text-sage-600 text-center py-8">No posts available yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {posts.slice(0, 4).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Authors Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-sage-900 mb-8 text-center">
            Meet Our Therapists
          </h2>
          
          {authors.length === 0 ? (
            <p className="text-sage-600 text-center py-8">No authors available yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {authors.map((author) => (
                <AuthorCard key={author.id} author={author} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-sage-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Strengthen Your Relationship?
          </h2>
          <p className="text-sage-100 text-lg mb-8">
            Explore our collection of evidence-based articles and start your journey 
            toward a healthier, happier partnership.
          </p>
          <Link
            href="/posts"
            className="inline-flex items-center px-8 py-4 bg-white text-sage-700 font-semibold rounded-lg hover:bg-cream-100 transition-colors"
          >
            Start Reading
          </Link>
        </div>
      </section>
    </div>
  )
}