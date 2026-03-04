import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ArticlePage from './pages/ArticlePage'
import BusinessPage from './pages/BusinessPage'
import FinancePage from './pages/FinancePage'
import InvestmentPage from './pages/InvestmentPage'
import NewsPage from './pages/NewsPage'
import RealEstatePage from './pages/RealEstatePage'
import TravelPage from './pages/TravelPage'
import SearchResultsPage from './pages/SearchResultsPage'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<ArticlePage />} />
        <Route path="/business" element={<BusinessPage />} />
        <Route path="/finance" element={<FinancePage />} />
        <Route path="/investment" element={<InvestmentPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/real-estate" element={<RealEstatePage />} />
        <Route path="/travel" element={<TravelPage />} />
        <Route path="/search" element={<SearchResultsPage />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
