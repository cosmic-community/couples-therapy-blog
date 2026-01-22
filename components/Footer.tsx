import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-sage-800 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">💑</span>
              <span className="font-bold text-xl">Couples Therapy</span>
            </Link>
            <p className="text-sage-300 text-sm">
              Expert guidance for stronger, healthier relationships.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sage-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/posts" className="text-sage-300 hover:text-white transition-colors">
                  Articles
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-semibold text-lg mb-4">About</h3>
            <p className="text-sage-300 text-sm">
              Our blog features articles from licensed marriage and family therapists 
              dedicated to helping couples build stronger connections.
            </p>
          </div>
        </div>

        <div className="border-t border-sage-700 mt-8 pt-8 text-center text-sage-400 text-sm">
          <p>© {currentYear} Couples Therapy Blog. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}