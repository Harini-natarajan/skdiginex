import { Link } from 'react-router-dom'

const articles = [
  {
    title: 'Analysis of Commercial Real Estate Strategies',
    description:
      'This analysis of commercial real estate covers sectors like office, retail, industrial, and multifamily, examining investment benefits such as stable income from long leases. It explores valuation techniques, market trends, and strategies for optimizing returns through sector selection and property.',
  },
  {
    title: 'Guide to Real Estate Investment Trusts for Investors',
    description:
      'Real Estate Investment Trusts (REITs) offer investors a way to gain exposure to commercial real estate with benefits like tax advantages and high dividend yields. By understanding REIT structures and property sectors, investors can diversify without direct property ownership.',
  },
  {
    title: 'Residential Real Estate Market Trends and Buyer Strategies',
    description:
      'Residential real estate markets shift with interest rates, employment, demographics, and supply-demand dynamics. To make informed decisions, understanding market trends, mortgage options, and buying strategies is crucial for prospective homeowners and investors aiming for long-term goals.',
  },
]

const RealEstatePage = () => {
  return (
    <div className="bg-gray-50 pt-24 min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-gold transition">Home</Link>
          <span>&gt;</span>
          <span className="text-navy font-medium">Real Estate</span>
        </nav>
      </div>

      {/* Page Header */}
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-navy">
          Real Estate Guide &amp; Market Insights
        </h1>
        <p className="mt-4 text-gray-600 max-w-3xl mx-auto text-lg px-6">
          Navigate the real estate market with expert insights on buying,
          selling, and investing in property. From first-time buyers to rental
          property investments.
        </p>
      </section>

      {/* Article Cards */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((article) => (
              <div
                key={article.title}
                className="bg-white rounded-2xl shadow-md p-8 flex flex-col justify-between hover:shadow-lg transition"
              >
                <div>
                  <h2 className="text-xl font-bold text-navy mb-4">{article.title}</h2>
                  <p className="text-gray-600 leading-relaxed">{article.description}</p>
                </div>
                <a href="#" className="mt-6 inline-flex items-center gap-1 text-navy font-medium hover:text-gold transition">
                  Read More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default RealEstatePage
