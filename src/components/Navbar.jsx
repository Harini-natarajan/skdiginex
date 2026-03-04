import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.png'
import allArticles from '../data/articles'

const Navbar = () => {
  const [query, setQuery] = useState('')
  const [showResults, setShowResults] = useState(false)
  const searchRef = useRef(null)
  const navigate = useNavigate()

  const filtered = query.trim()
    ? allArticles.filter(
        (a) =>
          a.title.toLowerCase().includes(query.toLowerCase()) ||
          a.description.toLowerCase().includes(query.toLowerCase()) ||
          a.category.toLowerCase().includes(query.toLowerCase())
      )
    : []

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowResults(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
      setShowResults(false)
      setQuery('')
    }
  }

  const handleResultClick = (path) => {
    setShowResults(false)
    setQuery('')
    navigate(path)
  }

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <img src={logo} alt="Somaskanda Diginex IT Solutions" className="h-28 w-auto" />
        </Link>

        {/* Search Bar */}
        <div ref={searchRef} className="relative flex-1 max-w-md mx-6 hidden md:block">
          <form onSubmit={handleSubmit} className="flex">
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setShowResults(true)
              }}
              onFocus={() => query.trim() && setShowResults(true)}
              placeholder="Search articles..."
              className="w-full border border-gray-300 rounded-l-lg px-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition"
            />
            <button
              type="submit"
              className="bg-navy hover:bg-primaryGreen text-white px-4 py-2 rounded-r-lg transition"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>

          {/* Dropdown Results */}
          {showResults && query.trim() && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-80 overflow-y-auto z-50">
              {filtered.length > 0 ? (
                filtered.slice(0, 8).map((article, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleResultClick(article.path)}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition"
                  >
                    <p className="text-sm font-medium text-navy truncate">{article.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{article.category}</p>
                  </button>
                ))
              ) : (
                <div className="px-4 py-3 text-sm text-gray-500">No results found</div>
              )}
              {filtered.length > 0 && (
                <button
                  onClick={handleSubmit}
                  className="w-full text-center px-4 py-2 text-sm text-navy font-medium hover:bg-gray-50 transition"
                >
                  View all {filtered.length} result{filtered.length !== 1 ? 's' : ''}
                </button>
              )}
            </div>
          )}
        </div>

        <div className="space-x-6 hidden md:flex">
          <a href="#" className="hover:text-gold">Home</a>
          <a href="#" className="hover:text-gold">Insights</a>
          <a href="#" className="hover:text-gold">Contact</a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
