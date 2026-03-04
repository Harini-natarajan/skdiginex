import { Link } from 'react-router-dom'

const articles = [
  {
    title: 'Financial Market News: Updates and Investment Insights',
    description:
      'Financial markets are shaped by economic data, earnings, policies, and geopolitical events affecting investor sentiment and asset pricing. Monitoring market trends, sector rotations, and risks is key for investors to align decisions with goals and risk tolerance.',
  },
  {
    title: 'Global Economic Markets: Current Trends and Analysis',
    description:
      'Global economic markets navigate complex dynamics such as inflation, geopolitical tensions, and technological disruptions. Understanding macroeconomic trends and central bank policies helps stakeholders anticipate opportunities and risks in the interconnected world economy.',
  },
  {
    title: 'Tech Market Innovations: Key Developments & Trends',
    description:
      'The technology market is evolving rapidly due to AI breakthroughs, cloud maturation, and cybersecurity imperatives. Emerging platforms reshape business operations and consumer interactions, allowing stakeholders to anticipate disruption and seize transformation opportunities.',
  },
]

const NewsPage = () => {
  return (
    <div className="bg-gray-50 pt-24 min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-gold transition">Home</Link>
          <span>&gt;</span>
          <span className="text-navy font-medium">News</span>
        </nav>
      </div>

      {/* Page Header */}
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-navy">
          News &amp; Trends
        </h1>
        <p className="mt-4 text-gray-600 max-w-3xl mx-auto text-lg px-6">
          Stay informed with the latest breaking news, current events, and
          trending stories from around the world covering politics, business,
          and society.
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

export default NewsPage
