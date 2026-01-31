import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Lock, ChevronDown, Check, X } from 'lucide-react'
import toast from 'react-hot-toast'

// Import blockchain logos
import polygonLogo from '../../assests/polygon-matic-logo.svg'
import baseLogo from '../../assests/base-logo.svg'
import sepoliaLogo from '../../assests/sepolia-logo.svg'
import bnbLogo from '../../assests/bnb-logo.svg'
import zetachainLogo from '../../assests/zetachain-logo.svg'
import somniaLogo from '../../assests/somnia.svg'
import liskLogo from '../../assests/lisk-logo.svg'
import citreaLogo from '../../assests/citrea-logo.svg'

const WalletInfo = ({ walletData, onNetworkChange }) => {
  const navigate = useNavigate()
  const [showNetworkDropdown, setShowNetworkDropdown] = useState(false)
  const dropdownRef = useRef(null)

  const networks = [
    { 
      id: 'sepolia', 
      name: 'Ethereum Sepolia', 
      fullName: 'Ethereum Sepolia Testnet',
      logo: sepoliaLogo, 
      symbol: 'ETH',
    },
    { 
      id: 'base', 
      name: 'Base Sepolia', 
      fullName: 'Base Sepolia Testnet',
      logo: baseLogo, 
      symbol: 'ETH',
    },
    { 
      id: 'polygon', 
      name: 'Polygon Amoy', 
      fullName: 'Polygon Amoy Testnet',
      logo: polygonLogo, 
      symbol: 'MATIC',
    },
    { 
      id: 'bnb', 
      name: 'BNB Smart Chain', 
      fullName: 'BNB Smart Chain Testnet',
      logo: bnbLogo, 
      symbol: 'BNB',
    },
    { 
      id: 'zetachain', 
      name: 'ZetaChain', 
      fullName: 'ZetaChain Testnet',
      logo: zetachainLogo, 
      symbol: 'ZETA',
    },
    { 
      id: 'somnia', 
      name: 'Somnia', 
      fullName: 'Somnia Testnet',
      logo: somniaLogo, 
      symbol: 'STT',
    },
    { 
      id: 'lisk', 
      name: 'Lisk Sepolia', 
      fullName: 'Lisk Sepolia Testnet',
      logo: liskLogo, 
      symbol: 'ETH',
    },
    { 
      id: 'citrea', 
      name: 'Citrea', 
      fullName: 'Citrea Testnet',
      logo: citreaLogo, 
      symbol: 'cBTC',
    }
  ]

  const currentNetwork = networks.find(n => n.id === walletData.network) || networks[0]

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNetworkDropdown(false)
      }
    }

    if (showNetworkDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('touchstart', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [showNetworkDropdown])

  const handleNetworkChange = (networkId) => {
    if (onNetworkChange) {
      onNetworkChange(networkId)
    }
    
    localStorage.setItem('selected_network', networkId)
    
    const event = new CustomEvent('networkChanged', { detail: networkId })
    window.dispatchEvent(event)
    
    setShowNetworkDropdown(false)
    toast.success(`Switched to ${networks.find(n => n.id === networkId)?.name}`)
  }

  const goBackToDashboard = () => {
    navigate('/dashboard')
  }

  const goToEscrowPayment = () => {
    navigate(`/transaction/evm/${walletData.publicKey}`)
  }

  return (
    <>
      <div className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-700/50 p-3 sm:p-4 relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
            <button
              onClick={goBackToDashboard}
              className="p-2 hover:bg-gray-800/50 rounded-lg text-gray-400 hover:text-white transition-colors flex-shrink-0"
              title="Back to Dashboard"
            >
              <ArrowLeft size={18} className="sm:w-5 sm:h-5" />
            </button>
            
            <div className="min-w-0 flex-1">
              <h1 className="text-white font-semibold text-base sm:text-lg truncate">
                EVM Wallet #{walletData.index + 1}
              </h1>
              <p className="text-gray-400 text-xs sm:text-sm truncate">
                {currentNetwork.fullName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {/* Network Selector Button */}
            <button
              onClick={() => setShowNetworkDropdown(!showNetworkDropdown)}
              className="flex items-center gap-2 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg px-2 py-1.5 sm:px-3 sm:py-2 transition-colors border border-gray-600/50 hover:border-gray-500/50"
              title={currentNetwork.name}
            >
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full p-0.5 sm:p-1 flex items-center justify-center flex-shrink-0">
                <img src={currentNetwork.logo} alt={currentNetwork.name} className="w-full h-full object-contain" />
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-white text-xs sm:text-sm font-medium">{currentNetwork.name}</div>
                <div className="text-gray-400 text-[10px] sm:text-xs">{currentNetwork.symbol}</div>
              </div>
              <ChevronDown size={14} className={`text-gray-400 transition-transform hidden sm:block ${showNetworkDropdown ? 'rotate-180' : ''}`} />
            </button>

            {/* Escrow Button */}
            <div className="relative">
              <button
                onClick={goToEscrowPayment}
                className="modern-escrow-button relative h-8 sm:h-10 px-3 sm:px-4 rounded-xl flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer transition-all duration-300 overflow-hidden border border-transparent hover:scale-105 active:scale-95"
                style={{
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)',
                  backgroundSize: '200% 200%',
                  animation: 'gradientFlow 3s ease infinite',
                  boxShadow: '0 8px 32px rgba(240, 147, 251, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                }}
              >
                <Lock size={14} className="sm:w-4 sm:h-4 text-white flex-shrink-0" />
                <span className="hidden sm:inline text-white text-xs sm:text-sm font-medium whitespace-nowrap">Escrow</span>
              </button>
              <div className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-lg">$</div>
            </div>
          </div>
        </div>
      </div>

      {/* Network Dropdown Modal - Renders outside parent container */}
      {showNetworkDropdown && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowNetworkDropdown(false)}
          />
          
          {/* Modal */}
          <div 
            ref={dropdownRef}
            className="relative z-[100000] w-full max-w-md bg-gray-800/98 backdrop-blur-md border border-gray-700/50 rounded-2xl shadow-2xl overflow-hidden animate-scale-in"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-700/50 bg-gray-900/50">
              <h3 className="text-white font-semibold text-lg">Select Network</h3>
              <button
                onClick={() => setShowNetworkDropdown(false)}
                className="p-2 hover:bg-gray-700/50 rounded-lg text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Network List */}
            <div className="p-4 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {networks.map((network) => {
                  const isSelected = network.id === walletData.network
                  return (
                    <button
                      key={network.id}
                      onClick={() => handleNetworkChange(network.id)}
                      className={`flex items-center gap-3 p-4 rounded-xl transition-all duration-200 border ${
                        isSelected
                          ? 'bg-purple-600/20 border-purple-500/40 text-purple-300'
                          : 'text-gray-300 hover:bg-gray-700/50 border-gray-600/30 hover:border-gray-600/50 active:bg-gray-700'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full p-2 flex items-center justify-center flex-shrink-0 bg-gray-700/50">
                        <img src={network.logo} alt={network.name} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1 text-left min-w-0">
                        <div className="font-medium text-base">{network.name}</div>
                        <div className="text-xs opacity-70 mt-0.5">{network.symbol}</div>
                      </div>
                      {isSelected && (
                        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-500/20 flex-shrink-0">
                          <Check size={16} className="text-purple-400" />
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CSS Animations */}
      <style>{`
        @keyframes gradientFlow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
        
        .modern-escrow-button:hover {
          box-shadow: 0 12px 40px rgba(240, 147, 251, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </>
  )
}

export default WalletInfo
