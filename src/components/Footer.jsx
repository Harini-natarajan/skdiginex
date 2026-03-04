import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-navy to-primaryGreen text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt="SK Diginex" className="h-12 w-auto" />
            </div>
            <p className="text-gray-400 leading-relaxed">
              Your comprehensive search directory for finding the best resources across multiple industries and topics.
            </p>
          </div>

          {/* Topics Column */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Topics</h4>
            <ul className="space-y-3">
              <li><Link to="/business" className="hover:text-gold transition">Business Management &amp; Entrepreneurship</Link></li>
              <li><Link to="/finance" className="hover:text-gold transition">Personal Finance &amp; Money Management</Link></li>
              <li><Link to="/investment" className="hover:text-gold transition">Investment Strategies &amp; Portfolio Management</Link></li>
              <li><Link to="/news" className="hover:text-gold transition">News &amp; Trends</Link></li>
              <li><Link to="/real-estate" className="hover:text-gold transition">Real Estate Guide &amp; Market Insights</Link></li>
              <li><Link to="/travel" className="hover:text-gold transition">Amazing Travel Destinations</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-gold transition">Privacy Policy</a></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-gray-500 text-sm">
          © 2026 SK Diginex IT Solutions Pvt Ltd. All rights reserved. | A comprehensive search directory platform.
        </div>
      </div>
    </footer>
  )
}

export default Footer
