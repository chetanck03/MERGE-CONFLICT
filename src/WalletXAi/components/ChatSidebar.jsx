import React, { useState, useEffect } from 'react'
import { Plus, MessageCircle, Trash2, Wallet, Brain, X, RefreshCw, Droplet, ExternalLink, Copy } from 'lucide-react'
import toast from 'react-hot-toast'
import { getEVMBalance } from '../../lib/evmWalletUtils'
import { getNetworkConfig } from '../../lib/networks'

const ChatSidebar = ({ 
  chatHistory, 
  currentChatId, 
  onChatSelect, 
  onNewChat, 
  onDeleteChat, 
  walletData,
  onCloseMobile,
  onResetChat
}) => {
  const [balance, setBalance] = useState('0.000000')
  const [isLoadingBalance, setIsLoadingBalance] = useState(false)

  // Fetch wallet balance
  const fetchBalance = async () => {
    if (!walletData?.publicKey || !walletData?.network) return
    
    setIsLoadingBalance(true)
    try {
      const bal = await getEVMBalance(walletData.network, 'testnet', walletData.publicKey)
      setBalance(parseFloat(bal).toFixed(6))
    } catch (error) {
      console.error('Error fetching balance:', error)
      setBalance('0.000000')
    } finally {
      setIsLoadingBalance(false)
    }
  }

  // Fetch balance on mount and when wallet/network changes
  useEffect(() => {
    fetchBalance()
  }, [walletData?.publicKey, walletData?.network])

  // Listen for balance refresh events from transaction completion
  useEffect(() => {
    const handleRefreshBalance = () => {
      console.log('Balance refresh triggered by transaction')
      fetchBalance()
    }

    window.addEventListener('refreshBalance', handleRefreshBalance)
    
    return () => {
      window.removeEventListener('refreshBalance', handleRefreshBalance)
    }
  }, [walletData?.publicKey, walletData?.network])

  // Get network config for faucet and explorer
  const networkConfig = getNetworkConfig(walletData?.network, 'testnet')
  const networkName = networkConfig?.name || 'Unknown Network'
  const faucetUrl = networkConfig?.faucetUrl
  const explorerUrl = networkConfig?.explorerUrl

  // Get network symbol based on current network
  const getNetworkSymbol = () => {
    const network = walletData?.network
    if (!network) return 'ETH'
    
    switch (network) {
      case 'polygon':
        return 'MATIC'
      case 'bnb':
        return 'BNB'
      case 'zetachain':
        return 'ZETA'
      case 'somnia':
        return 'STT'
      case 'citrea':
        return 'cBTC'
      case 'base':
      case 'sepolia':
      case 'lisk':
      case 'ethereum':
      default:
        return 'ETH'
    }
  }

  const handleGetTestTokens = () => {
    if (faucetUrl) {
      window.open(faucetUrl, '_blank')
    }
  }

  const handleViewOnExplorer = () => {
    if (explorerUrl && walletData?.publicKey) {
      window.open(`${explorerUrl}/address/${walletData.publicKey}`, '_blank')
    }
  }

  // Format chat date/time
  const formatChatDate = (dateString) => {
    const chatDate = new Date(dateString)
    const today = new Date()
    
    // Reset time to midnight for comparison
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    const chatMidnight = new Date(chatDate.getFullYear(), chatDate.getMonth(), chatDate.getDate())
    
    // Check if it's today
    if (todayMidnight.getTime() === chatMidnight.getTime()) {
      // Show time for today's chats
      return `Today ${chatDate.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      })}`
    } else {
      // Show date for older chats
      return chatDate.toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric'
      })
    }
  }
  
  return (
    <div className="h-full flex flex-col">
      {/* Header - Responsive padding with close button */}
      <div className="p-3 sm:p-4 border-b border-gray-700/50">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Modern AI Assistant Icon */}
            <div className="relative group">
              <div
                className="
                  modern-ai-icon
                  relative
                  w-8 h-8 sm:w-10 sm:h-10
                  rounded-xl
                  flex items-center justify-center
                  transition-all duration-300
                  overflow-hidden
                  border border-transparent
                "
                style={{
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)',
                  backgroundSize: '200% 200%',
                  animation: 'gradientFlow 3s ease infinite',
                  boxShadow: '0 8px 32px rgba(240, 147, 251, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                }}
              >
                {/* AI Icon with Brain */}
                <div className="relative z-10 flex items-center justify-center">
                  <Brain 
                    size={16} 
                    className="sm:w-5 sm:h-5 text-white drop-shadow-sm" 
                  />
                </div>
                
                {/* Floating Particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div 
                    className="absolute top-1 right-1 w-0.5 h-0.5 sm:w-1 sm:h-1 bg-yellow-300 rounded-full opacity-70"
                    style={{ animation: 'float 2s ease-in-out infinite' }}
                  />
                  <div 
                    className="absolute bottom-1 left-1 w-0.5 h-0.5 sm:w-1 sm:h-1 bg-cyan-300 rounded-full opacity-60"
                    style={{ animation: 'float 2.5s ease-in-out infinite 0.5s' }}
                  />
                  <div 
                    className="absolute top-1.5 left-0.5 w-0.5 h-0.5 bg-pink-300 rounded-full opacity-50"
                    style={{ animation: 'float 3s ease-in-out infinite 1s' }}
                  />
                </div>
                
                {/* Pulse Ring */}
                <div className="absolute inset-0 rounded-xl border-2 border-white/20 transition-colors duration-300" />
              </div>
              
              {/* AI Badge */}
              <div className="absolute -top-1 -right-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-[8px] font-bold px-1 py-0.5 rounded-full shadow-lg z-10">
                AI
              </div>
            </div>
            <div>
              <h2 className="text-white font-semibold text-sm sm:text-base">WalletX AI</h2>
              <p className="text-gray-400 text-xs sm:text-sm">AI Assistant</p>
            </div>
          </div>
          
          {/* Close button for mobile - only visible on mobile */}
          <button
            onClick={onCloseMobile}
            className="lg:hidden p-2 text-gray-400 hover:text-white hover:bg-gray-800/50 rounded-lg transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Action Buttons - Responsive sizing */}
        <div className="flex gap-2">
          <button
            onClick={onNewChat}
            className="flex-1 flex items-center justify-center gap-2 px-2.5 sm:px-3 py-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 hover:from-purple-600/30 hover:to-pink-600/30 border border-purple-500/30 rounded-lg text-purple-300 hover:text-purple-200 transition-all text-sm font-medium"
            title="Start a new chat"
          >
            <Plus size={14} className="sm:w-4 sm:h-4" />
            <span>New Chat</span>
          </button>
          
          <button
            onClick={onResetChat}
            className="px-2.5 sm:px-3 py-2 bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 rounded-lg text-red-300 hover:text-red-200 transition-all"
            title="Reset current chat"
          >
            <RefreshCw size={14} className="sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {/* Wallet Address Card */}
      <div className="p-3 sm:p-4 border-b border-gray-700/50">
        <div className="bg-gray-800/50 rounded-lg px-3 py-2 flex items-center gap-2 border border-gray-600/50">
          <span className="text-gray-300 text-sm font-mono flex-1">
            {walletData?.publicKey?.slice(0, 8)}...{walletData?.publicKey?.slice(-6)}
          </span>
          <button
            onClick={() => {
              navigator.clipboard.writeText(walletData?.publicKey)
              toast.success('Address copied!')
            }}
            className="p-1 hover:bg-gray-700/50 rounded cursor-pointer text-gray-400 hover:text-white transition-colors flex-shrink-0"
            title="Copy address"
          >
            <Copy size={14} />
          </button>
        </div>
      </div>

      {/* Wallet Balance Card */}
      <div className="p-3 sm:p-4 border-b border-gray-700/50">
        <div 
          className="relative rounded-xl p-4 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(147, 51, 234, 0.15) 100%)',
            border: '1px solid rgba(147, 51, 234, 0.3)',
            boxShadow: '0 4px 16px rgba(147, 51, 234, 0.1)'
          }}
        >
          {/* Background gradient effect */}
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              background: 'radial-gradient(circle at top right, rgba(147, 51, 234, 0.3), transparent 70%)'
            }}
          />
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-white font-semibold text-sm">Wallet Balance</h3>
              <button
                onClick={fetchBalance}
                disabled={isLoadingBalance}
                className="p-1.5 hover:bg-white/10 rounded-lg transition-colors disabled:opacity-50"
              >
                <RefreshCw 
                  size={14} 
                  className={`text-gray-300 ${isLoadingBalance ? 'animate-spin' : ''}`} 
                />
              </button>
            </div>
            
            <div className="mb-2">
              <div className="text-2xl font-bold text-white mb-1">
                {balance} {getNetworkSymbol()}
              </div>
              <div className="text-xs text-purple-300 font-medium">
                {networkName}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-3 sm:p-4 border-b border-gray-700/50">
        <h3 className="text-gray-400 text-xs font-medium mb-3">Quick Actions</h3>
        
        <div className="space-y-2">
          {/* Get Test Tokens Button */}
          {faucetUrl && (
            <button
              onClick={handleGetTestTokens}
              className="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-green-600/20 to-emerald-600/20 hover:from-green-600/30 hover:to-emerald-600/30 border border-green-500/30 rounded-lg text-green-300 hover:text-green-200 transition-all text-sm font-medium group"
            >
              <Droplet size={16} className="flex-shrink-0" />
              <span className="flex-1 text-left">Get Test Tokens</span>
            </button>
          )}
          
          {/* View on Explorer Button */}
          {explorerUrl && (
            <button
              onClick={handleViewOnExplorer}
              className="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 hover:from-blue-600/30 hover:to-indigo-600/30 border border-blue-500/30 rounded-lg text-blue-300 hover:text-blue-200 transition-all text-sm font-medium group"
            >
              <ExternalLink size={16} className="flex-shrink-0" />
              <span className="flex-1 text-left">View on Explorer</span>
            </button>
          )}
        </div>
      </div>

   

      {/* Chat History - Responsive padding and scrolling */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4">
        <h3 className="text-gray-400 text-xs sm:text-sm font-medium mb-2 sm:mb-3">Chat History</h3>
        <div className="space-y-1.5 sm:space-y-2">
          {chatHistory.map((chat) => (
            <div
              key={chat.id}
              className={`group relative flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-lg cursor-pointer transition-colors ${
                currentChatId === chat.id
                  ? 'bg-purple-600/20 border border-purple-500/30'
                  : 'hover:bg-gray-800/50'
              }`}
              onClick={() => onChatSelect(chat.id)}
            >
              <MessageCircle size={14} className="sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-white text-xs sm:text-sm truncate">
                  {chat.title}
                </p>
                <p className="text-gray-500 text-xs">
                  {formatChatDate(chat.createdAt)}
                </p>
              </div>
              
              {/* Delete Button - Always visible on mobile, hover on desktop */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onDeleteChat(chat.id)
                }}
                className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 p-1.5 sm:p-1 hover:bg-red-500/20 rounded text-red-400 hover:text-red-300 transition-all flex-shrink-0"
              >
                <Trash2 size={14} className="sm:w-3.5 sm:h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer - Responsive padding */}
      <div className="p-3 sm:p-4 border-t border-gray-700/50">
        <div className="text-xs text-gray-500 text-center">
          WalletX AI Assistant v1.0
        </div>
      </div>

      {/* CSS Styles for AI Icon Animation */}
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
        
        .modern-ai-icon {
          box-shadow: 0 8px 32px rgba(240, 147, 251, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }
      `}</style>
    </div>
  )
}

export default ChatSidebar