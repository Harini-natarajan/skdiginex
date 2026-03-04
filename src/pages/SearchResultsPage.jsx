import { useSearchParams, Link } from 'react-router-dom'
import allArticles from '../data/articles'

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const results = query.trim()
    ? allArticles.filter(
        (a) =>
          a.title.toLowerCase().includes(query.toLowerCase()) ||
          a.description.toLowerCase().includes(query.toLowerCase()) ||
          a.category.toLowerCase().includes(query.toLowerCase())
      )
    : []

  return (
    <div className="bg-gray-50 pt-24 min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-gold transition">Home</Link>
          <span>&gt;</span>
          <span className="text-navy font-medium">Search</span>
        </nav>
      </div>

      {/* Header */}
      <section className="text-center py-8">
        <h1 className="text-3xl md:text-4xl font-bold text-navy">
          Search Results
        </h1>
        <p className="mt-3 text-gray-600 text-lg">
          {results.length} result{results.length !== 1 ? 's' : ''} for{' '}
          <span className="font-semibold text-navy">"{query}"</span>
        </p>
      </section>

      {/* Results */}
      <section className="pb-20">
        <div className="max-w-5xl mx-auto px-6">
          {results.length > 0 ? (
            <div className="space-y-6">
              {results.map((article, idx) => (
                <Link
                  key={idx}
                  to={article.path}
                  className="block bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
                >
                  <span className="inline-block bg-gold/20 text-navy text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    {article.category}
                  </span>
                  <h2 className="text-xl font-bold text-navy mb-2">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    {article.description}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <p className="text-gray-500 text-lg">No articles found matching your search.</p>
              <Link to="/" className="mt-4 inline-block text-navy font-medium hover:text-gold transition">
                ← Back to Home
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default SearchResultsPage
