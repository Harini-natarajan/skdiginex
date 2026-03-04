import { Link } from 'react-router-dom'

const articles = [
  {
    title: 'Bond Market Fundamentals for Conservative Investors',
    description:
      'The bond market provides crucial income and stability elements for investment portfolios. Understanding bond fundamentals like interest rate impacts, credit quality, and various bond types allows investors to match risk tolerance and income requirements while preserving capital.',
  },
  {
    title: 'Choosing the Right Financial Planning Partner',
    description:
      'Looking for guidance on money decisions? Learn what financial planning services include, how advisors charge, and how to vet a fiduciary. This guide covers budgeting, retirement planning, and building an investment strategy tailored to your goals.',
  },
  {
    title: 'Global Market Investing Strategies for Modern Portfolios',
    description:
      'Explore growth opportunities beyond domestic borders by investing globally. This article highlights strategic approaches to international investing, such as geographic diversification and currency considerations, to enhance portfolio returns while managing volatility.',
  },
  {
    title: 'How to Maximize High Yield Savings in 2026',
    description:
      'High-yield savings accounts offer competitive APY with low risk. Learn to compare interest rates, spot fees, and ensure funds are FDIC insured while building an emergency fund with online banks and the power of compound interest.',
  },
  {
    title: 'Market Volatility and Risk Management Techniques',
    description:
      'Market volatility poses challenges with rapid price swings that threaten wealth. Risk management—like diversification and rebalancing—guides investors through market turbulence, helping align with long-term goals while preserving capital during downturns.',
  },
  {
    title: 'Understanding Mortgage Rates Today: What Affects Them',
    description:
      'Mortgage rates today influence how much homebuyers and refinancers pay over the life of a loan. Learn what moves rates, how to compare offers, and smart steps to lock a competitive deal with confidence.',
  },
  {
    title: 'What a Robo Advisor Is and When to Use One',
    description:
      'Curious about automated investing? Learn how a robo advisor builds ETF portfolios, rebalances automatically, and charges transparent management fees. See who benefits, what to compare, and when human advice still matters.',
  },
]

const FinancePage = () => {
  return (
    <div className="bg-gray-50 pt-24 min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-gold transition">
            Home
          </Link>
          <span>&gt;</span>
          <span className="text-navy font-medium">Finance</span>
        </nav>
      </div>

      {/* Page Header */}
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-navy">
          Personal Finance &amp; Money Management
        </h1>
        <p className="mt-4 text-gray-600 max-w-3xl mx-auto text-lg px-6">
          Master your finances with expert tips on budgeting, investing,
          emergency funds, and retirement planning. Build wealth and achieve
          financial security.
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

export default FinancePage
