import { Link } from 'react-router-dom'

const articles = [
  {
    title: 'Business Travel Market Strategies and Optimization',
    description:
      'Balancing cost management with productivity and well-being is crucial in business travel. Strategies involving loyalty programs, booking optimization, and travel policy development help control costs while ensuring employee satisfaction and operational efficiency.',
  },
  {
    title: 'Emerging Global Travel Markets and Trends',
    description:
      "Explore the shift towards less-commercialized travel markets offering unique experiences. From Central Asia's historic Silk Road to Africa's stunning landscapes, discover how emerging destinations blend adventure, culture, and affordability with an emphasis on sustainable and responsible travel.",
  },
  {
    title: 'Optimizing Travel Market Booking for Value',
    description:
      'The travel booking market has transformed into a digital landscape with online agencies and comparison tools shaping consumer behavior. Optimizing bookings involves leveraging dynamic pricing, flexibility in travel plans, and utilizing technology for the best deals in flights and accommodations.',
  },
]

const TravelPage = () => {
  return (
    <div className="bg-gray-50 pt-24 min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-gold transition">Home</Link>
          <span>&gt;</span>
          <span className="text-navy font-medium">Travel</span>
        </nav>
      </div>

      {/* Page Header */}
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-navy">
          Amazing Travel Destinations
        </h1>
        <p className="mt-4 text-gray-600 max-w-3xl mx-auto text-lg px-6">
          Discover breathtaking destinations around the world, from ancient
          cultural treasures to stunning natural wonders. Find inspiration for
          your next unforgettable adventure.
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

export default TravelPage
