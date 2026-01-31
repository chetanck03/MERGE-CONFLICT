import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Shield, 
  X, 
  ChevronDown, 
  Check,
  Network,
  Droplets,
  ExternalLink,
  RefreshCw,
  ArrowLeft,
  CreditCard,
  TrendingUp
} from 'lucide-react'
import { getBlockchainConfig, getNetworkConfig } from '../../lib/networks'
import { getEVMBalance } from '../../lib/evmWalletUtils'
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

const TransactionSidebar = ({ 
  walletData, 
  currentNetwork, 
  onNetworkChange, 
  onCloseMobile,
  activeView,
  onViewChange
}) => {
  const navigate = useNavigate()
  const [balance, setBalance] = useState('0')
  const [loading, setLoading] = useState(false)
  const [showNetworkDropdown, setShowNetworkDropdown] = useState(false)
  const [isMobilePortrait, setIsMobilePortrait] = useState(false)
  const dropdownRef = useRef(null)

  const networks = [
    { 
      id: 'sepolia', 
      name: 'Ethereum Sepolia', 
      fullName: 'Ethereum Sepolia Testnet',
      logo: sepoliaLogo, 
      symbol: 'ETH',
      color: 'from-gray-500 to-gray-600' 
    },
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
  const blockchainConfig = getBlockchainConfig(currentNetwork)
  const networkConfig = getNetworkConfig(currentNetwork, 'testnet')

  // Fetch balance
  const fetchBalance = async () => {
    setLoading(true)
    try {
      const balanceEth = await getEVMBalance(currentNetwork, 'testnet', walletData.publicKey)
      setBalance(balanceEth)
    } catch (error) {
      console.error('Error fetching balance:', error)
      toast.error(`Failed to fetch balance: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (blockchainConfig && walletData.publicKey) {
      fetchBalance()
    }
  }, [currentNetwork, walletData.publicKey, blockchainConfig])

  // Detect mobile portrait mode
  useEffect(() => {
    const checkOrientation = () => {
      const isPortrait = window.innerHeight > window.innerWidth && window.innerWidth < 768
      setIsMobilePortrait(isPortrait)
    }

    checkOrientation()
    window.addEventListener('resize', checkOrientation)
    window.addEventListener('orientationchange', checkOrientation)

    return () => {
      window.removeEventListener('resize', checkOrientation)
      window.removeEventListener('orientationchange', checkOrientation)
    }
  }, [])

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
    onNetworkChange(networkId)
    setShowNetworkDropdown(false)
    toast.success(`Switched to ${networks.find(n => n.id === networkId)?.name}`)
  }

  const openFaucet = () => {
    if (networkConfig?.faucetUrl) {
      window.open(networkConfig.faucetUrl, '_blank')
    } else {
      toast.error('No faucet available for this network')
    }
  }

  const openExplorer = () => {
    if (networkConfig?.explorerUrl) {
      window.open(`${networkConfig.explorerUrl}/address/${walletData.publicKey}`, '_blank')
    }
  }

  const goBackToDashboard = () => {
    navigate('/dashboard')
  }

  // Handle view change and close mobile sidebar
  const handleViewChange = (view) => {
    if (onViewChange) {
      onViewChange(view)
    }
    // Close mobile sidebar when view is selected
    if (onCloseMobile) {
      onCloseMobile()
    }
  }

  return (
    <>
      <div className="h-full flex flex-col overflow-hidden">
        {/* Mobile Close Button Header */}
        <div className="lg:hidden flex items-center justify-between p-3 border-b border-gray-700/50 bg-gray-900/50">
          <h2 className="text-white font-semibold text-base">Wallet Options</h2>
          <button
            onClick={onCloseMobile}
            className="p-2 hover:bg-gray-800/50 rounded-lg text-gray-400 hover:text-white transition-colors"
            title="Close Menu"
          >
            <X size={20} />
          </button>
        </div>
     
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Back to Dashboard Button Section */}
        <div className="p-3 sm:p-4 border-b border-gray-700/50">
          <button
            onClick={goBackToDashboard}
            className="w-full flex items-center gap-2 sm:gap-3 px-2.5 sm:px-3 py-2 bg-gray-600/20 hover:bg-gray-600/30 border border-gray-500/30 rounded-lg text-gray-300 hover:text-gray-200 transition-colors text-sm"
          >
            <ArrowLeft size={14} className="sm:w-4 sm:h-4" />
            <span>Back to Dashboard</span>
          </button>
        </div>

         {/* Network Selection */}
        <div className="p-3 sm:p-4 border-b border-gray-700/50">
          <h3 className="text-gray-400 text-xs sm:text-sm font-medium mb-2 sm:mb-3 flex items-center gap-2">
            <Network size={14} />
            Network Selection
          </h3>
          
          <div className="relative">
            <button
              onClick={() => setShowNetworkDropdown(!showNetworkDropdown)}
              className="w-full flex items-center gap-2 sm:gap-3 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg px-2.5 sm:px-3 py-2 sm:py-2.5 transition-colors border border-gray-600/50 hover:border-gray-500/50"
            >
              <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full p-1 sm:p-1.5 flex items-center justify-center flex-shrink-0">
                <img src={currentNetworkInfo.logo} alt={currentNetworkInfo.name} className="w-full h-full object-contain" />
              </div>
              <div className="flex-1 text-left min-w-0">
                <div className="text-white text-sm font-medium truncate">{currentNetworkInfo.name}</div>
                <div className="text-gray-400 text-xs">{currentNetworkInfo.symbol}</div>
              </div>
              <ChevronDown size={14} className={`text-gray-400 transition-transform flex-shrink-0 ${showNetworkDropdown ? 'rotate-180' : ''}`} />
            </button>

            {/* Inline Dropdown for Landscape/Desktop */}
            {showNetworkDropdown && !isMobilePortrait && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-gray-800/95 backdrop-blur-sm border border-gray-700/50 rounded-xl shadow-xl z-50 max-h-150 overflow-y-auto">
                <div className="p-2">
                  {networks.map((network) => {
                    const isSelected = network.id === currentNetwork
                    return (
                      <button
                        key={network.id}
                        onClick={() => handleNetworkChange(network.id)}
                        className={`w-full flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg text-sm transition-all ${
                          isSelected
                            ? 'bg-purple-600/20 border border-purple-500/30 text-purple-300'
                            : 'text-gray-300 hover:bg-gray-700/50 border border-transparent hover:border-gray-600/50'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-full p-1.5 flex items-center justify-center flex-shrink-0">
                          <img src={network.logo} alt={network.name} className="w-full h-full object-contain" />
                        </div>
                        <div className="flex-1 text-left min-w-0">
                          <div className="font-medium truncate">{network.name}</div>
                          <div className="text-xs opacity-70">{network.symbol}</div>
                        </div>
                        {isSelected && (
                          <Check size={14} className="text-purple-400 flex-shrink-0" />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* View Navigation */}
        <div className="p-3 sm:p-4 border-b border-gray-700/50">
          <h3 className="text-gray-400 text-xs sm:text-sm font-medium mb-2 sm:mb-3">View Options</h3>
          <div className="space-y-2">
            <button
              onClick={() => handleViewChange('analytics')}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-xs sm:text-sm font-medium ${
                activeView === 'analytics'
                  ? 'bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 hover:text-purple-300 border border-purple-600/30'
                  : 'bg-gray-600/20 hover:bg-gray-600/30 text-gray-400 hover:text-gray-300 border border-gray-600/30'
              }`}
            >
              <TrendingUp size={14} />
              <span>Price & Volume Analytics</span>
            </button>
            <button
              onClick={() => handleViewChange('escrow')}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-xs sm:text-sm font-medium ${
                activeView === 'escrow'
                  ? 'bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 hover:text-purple-300 border border-purple-600/30'
                  : 'bg-gray-600/20 hover:bg-gray-600/30 text-gray-400 hover:text-gray-300 border border-gray-600/30'
              }`}
            >
              <CreditCard size={14} />
              <span>Escrow Payments</span>
            </button>
            
          </div>
        </div>

       

        {/* Wallet Balance */}
        <div className="p-3 sm:p-4 border-b border-gray-700/50">
          <div className="bg-gradient-to-r from-blue-600/20 to-purple-400/20 border border-purple-500/30 rounded-lg p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-300 text-base sm:text-base font-medium">Wallet Balance</h3>
              <button
                onClick={fetchBalance}
                disabled={loading}
                className="p-1 hover:bg-gray-700/50 rounded text-gray-400 hover:text-white transition-colors"
              >
                <RefreshCw className={loading ? 'animate-spin' : ''} size={18} />
              </button>
            </div>
            <p className="text-lg sm:text-xl font-bold text-white mb-1 break-all">
              {loading ? '...' : `${parseFloat(balance).toFixed(6)} ${blockchainConfig?.symbol || 'ETH'}`}
            </p>
            <p className="text-xs text-purple-400 font-medium">
              {currentNetworkInfo.fullName}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="p-3 sm:p-4 border-b border-gray-700/50">
          <h3 className="text-gray-400 text-xs sm:text-sm font-medium mb-2 sm:mb-3">Quick Actions</h3>
          <div className="space-y-2">
            {networkConfig?.faucetUrl && (
              <button
                onClick={openFaucet}
                className="w-full flex items-center gap-2 px-3 py-2 bg-green-600/20 hover:bg-green-600/30 text-green-400 hover:text-green-300 border border-green-600/30 rounded-lg transition-colors text-base sm:text-base font-medium"
              >
                <Droplets size={16} />
                <span>Get Test Tokens</span>
              </button>
            )}
            {networkConfig?.explorerUrl && (
              <button
                onClick={openExplorer}
                className="w-full flex items-center gap-2 px-3 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 hover:text-blue-300 border border-blue-600/30 rounded-lg transition-colors text-base sm:text-base font-medium"
              >
                <ExternalLink size={16} />
                <span>View on Explorer</span>
              </button>
            )}
          </div>
        </div>
      </div>
      </div>

      {/* Modal Dropdown for Mobile Portrait Only */}
      {showNetworkDropdown && isMobilePortrait && (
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
              <div className="grid grid-cols-2 gap-3">
                {networks.map((network) => {
                  const isSelected = network.id === currentNetwork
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

      {/* Click outside to close inline dropdown */}
      {showNetworkDropdown && !isMobilePortrait && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowNetworkDropdown(false)}
        />
      )}

      {/* CSS Animations */}
      <style>{`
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
      `}</style>
    </>
  )
}

export default TransactionSidebar