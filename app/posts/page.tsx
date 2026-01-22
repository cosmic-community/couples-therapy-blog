import { Metadata } from 'next'
import { getPosts, getCategories } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import CategoryBadge from '@/components/CategoryBadge'

export const metadata: Metadata = {
  title: 'All Articles | Couples Therapy Blog',
  description: 'Browse our complete collection of couples therapy articles on communication, trust, conflict resolution, and more.',
}

export default async function PostsPage() {
  const [posts, categories] = await Promise.all([
    getPosts(),
    getCategories()
  ])

  return (
    <div className="py-16 bg-cream-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-sage-900 mb-4">All Articles</h1>
          <p className="text-lg text-sage-600 max-w-2xl mx-auto">
            Expert insights and practical advice to help strengthen your relationship.
          </p>
        </div>

        {/* Categories Filter */}
        <div className="mb-12">
          <h2 className="text-sm font-medium text-sage-500 uppercase tracking-wide mb-4 text-center">
            Filter by Topic
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <CategoryBadge key={category.id} category={category} />
            ))}
          </div>
        </div>

        {/* Posts Grid */}
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-sage-600 text-lg">No articles available yet.</p>
            <p className="text-sage-500 mt-2">Check back soon for new content!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}