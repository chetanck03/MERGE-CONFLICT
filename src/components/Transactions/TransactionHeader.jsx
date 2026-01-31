import { useState } from 'react'
import { 
  Copy, 
  Wallet,
  QrCode,
  Brain
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import QRCodeModal from '../Wallet/EthComponents/QRCodeModal'

// Import blockchain logos
import polygonLogo from '../../assests/polygon-matic-logo.svg'
import baseLogo from '../../assests/base-logo.svg'
import sepoliaLogo from '../../assests/sepolia-logo.svg'
import bnbLogo from '../../assests/bnb-logo.svg'
import zetachainLogo from '../../assests/zetachain-logo.svg'
import somniaLogo from '../../assests/somnia.svg'
import liskLogo from '../../assests/lisk-logo.svg'
import citreaLogo from '../../assests/citrea-logo.svg'

const TransactionHeader = ({ walletData, currentNetwork }) => {
  const [showQRModal, setShowQRModal] = useState(false)
  const navigate = useNavigate()

  const networks = [
    { 
      id: 'base', 
      name: 'Base Sepolia', 
      fullName: 'Base Sepolia Testnet',
      logo: baseLogo, 
      symbol: 'ETH',
      color: 'from-blue-500 to-blue-600' 
    },
    { 
      id: 'polygon', 
      name: 'Polygon Amoy', 
      fullName: 'Polygon Amoy Testnet',
      logo: polygonLogo, 
      symbol: 'MATIC',
      color: 'from-purple-500 to-purple-600' 
    },
    { 
      id: 'sepolia', 
      name: 'Ethereum Sepolia', 
      fullName: 'Ethereum Sepolia Testnet',
      logo: sepoliaLogo, 
      symbol: 'ETH',
      color: 'from-gray-500 to-gray-600' 
    },
    { 
      id: 'bnb', 
      name: 'BNB Smart Chain', 
      fullName: 'BNB Smart Chain Testnet',
      logo: bnbLogo, 
      symbol: 'BNB',
      color: 'from-yellow-500 to-yellow-600' 
    },
    { 
      id: 'zetachain', 
      name: 'ZetaChain', 
      fullName: 'ZetaChain Testnet',
      logo: zetachainLogo, 
      symbol: 'ZETA',
      color: 'from-green-500 to-green-600' 
    },
    { 
      id: 'somnia', 
      name: 'Somnia', 
      fullName: 'Somnia Testnet',
      logo: somniaLogo, 
      symbol: 'STT',
      color: 'from-pink-500 to-pink-600' 
    },
    { 
      id: 'lisk', 
      name: 'Lisk Sepolia', 
      fullName: 'Lisk Sepolia Testnet',
      logo: liskLogo, 
      symbol: 'ETH',
      color: 'from-blue-400 to-blue-700' 
    },
    { 
      id: 'citrea', 
      name: 'Citrea', 
      fullName: 'Citrea Testnet',
      logo: citreaLogo, 
      symbol: 'cBTC',
      color: 'from-orange-500 to-yellow-600' 
    }
  ]

  const currentNetworkInfo = networks.find(n => n.id === currentNetwork) || networks[0]

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    toast.success('Address copied!')
  }

  const openAIChat = () => {
    navigate(`/walletx-ai/${walletData.publicKey}`)
  }

  const handleShowQRCode = () => {
    setShowQRModal(true)
  }

  const handleCloseQRModal = () => {
    setShowQRModal(false)
  }

  return (
    <div className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-700/50 p-2 sm:p-3 lg:p-4 relative">
      <div className="flex items-center justify-between gap-2 max-w-7xl">
        <div className="flex items-center gap-1 sm:gap-2 min-w-0 flex-1">
          <div className="min-w-0 flex-1">
            <h1 className="text-white font-semibold text-sm sm:text-base lg:text-lg truncate flex items-center gap-1 sm:gap-2">
              <Wallet size={16} className="sm:w-5 sm:h-5 text-purple-400 flex-shrink-0" />
              <span className="truncate">EVM Wallet #{walletData.index + 1}</span>
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm truncate">
              {currentNetworkInfo.fullName}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
          {/* QR Code Button - Always visible with text */}
          <button
            onClick={handleShowQRCode}
            className="flex items-center justify-center gap-1 px-2 sm:px-3 py-1.5 sm:py-2 hover:bg-gray-800/50 rounded-lg text-gray-100 hover:text-white transition-colors border border-gray-600/50 hover:border-gray-500/50"
            title="Show QR Code"
          >
            <QrCode size={14} className="sm:w-4 sm:h-4 flex-shrink-0" />
            <span className="text-xs sm:text-sm font-medium">QR</span>
          </button>
          
          {/* Wallet Address - Responsive sizing */}
          <div className="bg-gray-800/50 rounded-lg px-1.5 sm:px-2 lg:px-3 py-1 sm:py-1.5 lg:py-2 flex items-center gap-1 border border-gray-600/50 max-w-[120px] sm:max-w-none">
            <span className="text-gray-300 text-xs font-mono truncate">
              <span className="hidden sm:inline">{walletData.publicKey.slice(0, 6)}...{walletData.publicKey.slice(-4)}</span>
              <span className="sm:hidden">{walletData.publicKey.slice(0, 4)}...{walletData.publicKey.slice(-3)}</span>
            </span>
            <button
              onClick={() => copyToClipboard(walletData.publicKey)}
              className="p-0.5 sm:p-1 hover:bg-gray-700/50 rounded cursor-pointer text-gray-400 hover:text-white transition-colors flex-shrink-0"
              title="Copy Address"
            >
              <Copy size={10} className="sm:w-3 sm:h-3" />
            </button>
          </div>

          {/* Modern AI Assistant Button - Smaller on mobile */}
          <div className="relative group">
            <button
              onClick={openAIChat}
              className="
                modern-ai-button
                relative
                w-8 h-8 sm:w-10 sm:h-10
                rounded-lg sm:rounded-xl
                flex items-center justify-center
                cursor-pointer
                transition-all duration-300
                overflow-hidden
                border border-transparent
                hover:scale-105
                active:scale-95
              "
              style={{
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)',
                backgroundSize: '200% 200%',
                animation: 'gradientFlow 3s ease infinite',
                boxShadow: '0 4px 16px rgba(240, 147, 251, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
              }}
              aria-label="AI Wallet Assistant"
            >
              {/* Hover Enhancement Gradient */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-300"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                }}
              />
              
              {/* AI Icon with Brain */}
              <div className="relative z-10 flex items-center justify-center">
                <Brain 
                  size={14} 
                  className="sm:w-4 sm:h-4 text-white drop-shadow-sm group-hover:scale-110 transition-transform duration-300" 
                />
              </div>
              
              {/* Floating Particles - Smaller on mobile */}
              <div className="absolute inset-0 pointer-events-none">
                <div 
                  className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1 w-0.5 h-0.5 sm:w-1 sm:h-1 bg-yellow-300 rounded-full opacity-70"
                  style={{ animation: 'float 2s ease-in-out infinite' }}
                />
                <div 
                  className="absolute bottom-1 left-1 sm:bottom-1.5 sm:left-1.5 w-0.5 h-0.5 sm:w-1 sm:h-1 bg-cyan-300 rounded-full opacity-60"
                  style={{ animation: 'float 2.5s ease-in-out infinite 0.5s' }}
                />
                <div 
                  className="absolute top-1.5 left-0.5 sm:top-2 sm:left-1 w-0.5 h-0.5 bg-pink-300 rounded-full opacity-50"
                  style={{ animation: 'float 3s ease-in-out infinite 1s' }}
                />
              </div>
              
              {/* Pulse Ring */}
              <div className="absolute inset-0 rounded-lg sm:rounded-xl border-2 border-white/20 group-hover:border-white/40 transition-colors duration-300" />
            </button>
            
            {/* AI Badge - Smaller on mobile */}
            <div className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-[6px] sm:text-[8px] font-bold px-1 sm:px-1.5 py-0.5 rounded-full shadow-lg z-10">
              AI
            </div>
            
            {/* Hover Tooltip - Hidden on mobile */}
            <div className="hidden sm:block absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-900/95 text-white text-xs px-2 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-gray-700/50 backdrop-blur-sm z-[9999]">
              AI Assistant
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-b-2 border-transparent border-b-gray-900/95"></div>
            </div>
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      <QRCodeModal
        isOpen={showQRModal}
        onClose={handleCloseQRModal}
        walletAddress={walletData.publicKey}
        walletName={`EVM Wallet #${walletData.index + 1}`}
      />

      {/* CSS Styles for AI Button Animation */}
      <style>{`
        @keyframes gradientFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) scale(1);
            opacity: 0.7;
          }
          50% { 
            transform: translateY(-2px) scale(1.1);
            opacity: 1;
          }
        }
        
        .modern-ai-button:hover {
          box-shadow: 0 12px 40px rgba(240, 147, 251, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }
        
        .modern-ai-button:active {
          box-shadow: 0 4px 16px rgba(240, 147, 251, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }
      `}</style>
    </div>
  )
}

export default TransactionHeader