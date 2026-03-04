import { Link } from 'react-router-dom'

const articles = [
  {
    title: 'Choosing a Stock Trading App: Features and Safety',
    description:
      'Selecting the right stock trading app requires weighing features, fees, and safeguards. This guide explains what to evaluate—from order types and research tools to security features and costs—so you can trade confidently on mobile investing platforms.',
  },
  {
    title: 'How to Choose a Modern Broker for Smarter Investing',
    description:
      'Choosing a broker can shape your returns and experience. An online brokerage pairs a reliable trading platform with clear fees, strong security, and responsive customer support, but you should compare commissions, tools, and account types.',
  },
  {
    title: 'How to Choose the Right Investment Advisor',
    description:
      'Choosing the right investment advisor can clarify your path to long-term goals. Learn how to vet fiduciary duty, credentials, fees, and services like financial planning and portfolio management so you hire with confidence.',
  },
  {
    title: 'How to Choose the Right IRA Account for Retirement',
    description:
      'Choosing the right IRA account can boost retirement savings and cut taxes. Understand the differences between a traditional IRA and a Roth IRA, the latest contribution limits, and how required minimum distributions shape your plan.',
  },
  {
    title: 'Smart Crypto Investing: Analysis, Strategy, and Forecasts',
    description:
      'Learn how to navigate crypto markets with a data-driven process. We cover cryptocurrency market analysis, the best crypto investment strategies, and how to interpret coin price predictions, turning volatility into actionable, risk-aware decisions.',
  },
]

const InvestmentPage = () => {
  return (
    <div className="bg-gray-50 pt-24 min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-gold transition">Home</Link>
          <span>&gt;</span>
          <span className="text-navy font-medium">Investment</span>
        </nav>
      </div>

      {/* Page Header */}
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-navy">
          Investment Strategies &amp; Portfolio Management
        </h1>
        <p className="mt-4 text-gray-600 max-w-3xl mx-auto text-lg px-6">
          Build wealth through smart investing. Learn about stocks, bonds, ETFs,
          and modern investment strategies from beginner basics to advanced
          portfolio management.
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

export default InvestmentPage
