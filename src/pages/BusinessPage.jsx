import { Link } from 'react-router-dom'

const articles = [
  {
    title: 'Choosing the Best Business Credit Cards for Your Company',
    description:
      'Choosing the right business credit cards can streamline spending, build credit, and earn valuable rewards. This guide explains key features, how to maximize perks, and best practices to protect cash flow.',
  },
  {
    title: 'Digital Marketing Strategies for Competitive Markets',
    description:
      'In digital markets, successful strategies require a sophisticated mix of organic visibility, paid acquisition, and conversion optimization. This article examines integrated approaches in search, social, content, and email channels to build competitive advantages in crowded online markets.',
  },
  {
    title: 'Market Expansion Strategies for Sustainable Business Growth',
    description:
      'Exploring market expansion involves strategic planning and market selection to achieve sustainable growth. Learn about geographic diversification, product line extensions, and market penetration tactics that scale revenue while managing risk and quality.',
  },
  {
    title: 'Supply Chain Optimization for Market Responsiveness',
    description:
      'Supply chain optimization balances cost efficiency with market responsiveness. This article explores strategies like demand forecasting, inventory management, and supplier collaboration to reduce waste, improve service, and gain an edge through operational excellence.',
  },
]

const BusinessPage = () => {
  return (
    <div className="bg-gray-50 pt-24 min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-gold transition">
            Home
          </Link>
          <span>&gt;</span>
          <span className="text-navy font-medium">Business</span>
        </nav>
      </div>

      {/* Page Header */}
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-navy">
          Business Management &amp; Entrepreneurship
        </h1>
        <p className="mt-4 text-gray-600 max-w-3xl mx-auto text-lg px-6">
          Navigate the world of business with expert insights on
          entrepreneurship, management strategies, marketing, operations, and
          growth tactics for success.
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
                  <h2 className="text-xl font-bold text-navy mb-4">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    {article.description}
                  </p>
                </div>
                <a
                  href="#"
                  className="mt-6 inline-flex items-center gap-1 text-navy font-medium hover:text-gold transition"
                >
                  Read More
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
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

export default BusinessPage
