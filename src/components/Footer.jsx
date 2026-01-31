import { Link } from 'react-router-dom'
import { Wallet, Heart } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Wallet className="h-8 w-8 text-purple-500" />
              <span className="text-xl font-geist bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
                WalletX
              </span>
            </div>
            
            <p className="text-gray-400 text-sm max-w-md leading-relaxed">
              WalletX revolutionizes cryptocurrency access with AI-powered smart contract deployment, trustless escrow system, and advanced multi-wallet technology across 8 major blockchain networks including Ethereum, Polygon, Base, Lisk, BNB Chain, ZetaChain, Somnia, and Citrea.
            </p>
          </div>

          {/* Quick Links and Support */}
          <div className="grid grid-cols-2 gap-x-8">
            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-white font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/dashboard" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <a href="/whitepaper.pdf" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Whitepaper
                  </a>
                </li>
                <li>
                  <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm">
                    Sitemap
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-neutral-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} WalletX. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm flex items-center mt-2 md:mt-0">
            Made with <Heart className="h-4 w-4 text-red-500 mx-1" /> for the crypto community
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer