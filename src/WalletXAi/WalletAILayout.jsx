import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { Menu, X, Brain, RefreshCw } from 'lucide-react'
import ChatSidebar from './components/ChatSidebar'
import ChatArea from './components/ChatArea'
import WalletInfo from './components/WalletInfo'

const WalletAILayout = () => {
  const { walletAddress } = useParams()
  const [walletData, setWalletData] = useState(null)
  const [currentChatId, setCurrentChatId] = useState(null)
  const [chatHistory, setChatHistory] = useState([])
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [showResetDialog, setShowResetDialog] = useState(false)

  // Load wallet data from localStorage
  useEffect(() => {
    const loadWalletData = () => {
      if (!walletAddress) {
        console.log('No wallet address provided')
        return
      }

      console.log('🔍 Loading wallet data for address:', walletAddress)
      console.log('URL params:', { walletAddress })

      // Get the current network from localStorage first
      const savedNetwork = localStorage.getItem('selected_network') || 'sepolia'
      console.log('Saved network from localStorage:', savedNetwork)

      // Debug: Check what's actually in localStorage
      console.log('All localStorage keys:', Object.keys(localStorage).filter(key => key.includes('evm')))

      // First, try to load from unified EVM storage (new system)
      try {
        const unifiedWalletsData = localStorage.getItem('evm_shared_wallets')
        if (unifiedWalletsData) {
          console.log('Found unified EVM wallets data')
          const wallets = JSON.parse(unifiedWalletsData)
          console.log('Unified wallets:', wallets)
          
          const foundWallet = wallets.find(w => w.publicKey === walletAddress)
          if (foundWallet) {
            console.log('✅ Found wallet in unified storage:', foundWallet)
            
            // Console log the wallet keys for AI access
            console.log('🔑 WALLET PUBLIC KEY:', foundWallet.publicKey)
            console.log('🔐 WALLET PRIVATE KEY:', foundWallet.privateKey)
            console.log('📍 WALLET PATH:', foundWallet.path)
            console.log('🌐 WALLET NETWORK:', savedNetwork)
            
            setWalletData({
              ...foundWallet,
              network: savedNetwork // Use saved network from localStorage
            })
            return
          }
        }
      } catch (error) {
        console.error('Error loading from unified storage:', error)
      }

      // Fallback: Try to find wallet data from individual network storage (legacy system)
      const networks = ['base', 'polygon', 'sepolia', 'ethereum', 'bnb', 'zetachain', 'somnia', 'lisk', 'citrea']
      
      for (const network of networks) {
        try {
          const storageKey = `evm_wallets_${network}`
          const walletsData = localStorage.getItem(storageKey)
          
          if (walletsData) {
            console.log(`Checking ${network}:`, 'Found data, parsing...')
            const wallets = JSON.parse(walletsData)
            console.log(`${network} wallets:`, wallets)
            const foundWallet = wallets.find(w => w.publicKey === walletAddress)
            
            if (foundWallet) {
              console.log('✅ Found wallet in', network, 'Wallet data:', foundWallet)
              
              // Console log the wallet keys for AI access
              console.log('🔑 WALLET PUBLIC KEY:', foundWallet.publicKey)
              console.log('🔐 WALLET PRIVATE KEY:', foundWallet.privateKey)
              console.log('📍 WALLET PATH:', foundWallet.path)
              console.log('🌐 WALLET NETWORK:', savedNetwork)
              
              setWalletData({
                ...foundWallet,
                network: savedNetwork // Use saved network from localStorage
              })
              return
            } else {
              console.log(`❌ Wallet not found in ${network}`)
            }
          } else {
            console.log(`No data for ${network}`)
          }
        } catch (error) {
          console.error(`Error loading wallets for ${network}:`, error)
        }
      }

      // If no wallet found, create a mock wallet data with correct index
      console.log('⚠️ Wallet not found in localStorage, trying to determine correct index')
      
      // Try to find the wallet across all networks to get the correct index
      let correctIndex = 0
      let foundNetwork = savedNetwork
      
      for (const network of networks) {
        try {
          const storageKey = `evm_wallets_${network}`
          const walletsData = localStorage.getItem(storageKey)
          
          if (walletsData) {
            const wallets = JSON.parse(walletsData)
            const walletIndex = wallets.findIndex(w => w.publicKey === walletAddress)
            
            if (walletIndex !== -1) {
              correctIndex = walletIndex
              console.log(`Found wallet at index ${correctIndex} in ${network}`)
              break
            }
          }
        } catch (error) {
          console.error(`Error searching wallets in ${network}:`, error)
        }
      }
      
      console.log('⚠️ WARNING: Wallet data incomplete - no private key available')
      console.log('🔑 WALLET PUBLIC KEY:', walletAddress)
      console.log('🔐 WALLET PRIVATE KEY: NOT FOUND')
      
      setWalletData({
        publicKey: walletAddress,
        index: correctIndex,
        network: foundNetwork, // Use saved network
        path: `m/44'/60'/0'/0/${correctIndex}`
      })
    }

    const timer = setTimeout(loadWalletData, 500)
    return () => clearTimeout(timer)
  }, [walletAddress])

  // Listen for network changes from other components
  useEffect(() => {
    const handleNetworkChangeEvent = (event) => {
      const newNetwork = event.detail
      if (newNetwork && walletData) {
        setWalletData(prev => ({
          ...prev,
          network: newNetwork
        }))
      }
    }

    window.addEventListener('networkChanged', handleNetworkChangeEvent)
    return () => window.removeEventListener('networkChanged', handleNetworkChangeEvent)
  }, [walletData])

  // Load chat history from localStorage
  useEffect(() => {
    if (walletAddress) {
      const savedChats = JSON.parse(localStorage.getItem(`wallet_ai_chats_${walletAddress}`) || '[]')
      setChatHistory(savedChats)
      
      // Create or load current chat
      if (savedChats.length === 0) {
        const newChat = {
          id: Date.now(),
          title: 'New Chat',
          walletAddress,
          createdAt: new Date(),
          messages: []
        }
        setChatHistory([newChat])
        setCurrentChatId(newChat.id)
      } else {
        setCurrentChatId(savedChats[0].id)
      }
    }
  }, [walletAddress])

  // Save chat history to localStorage
  useEffect(() => {
    if (chatHistory.length > 0 && walletAddress) {
      localStorage.setItem(`wallet_ai_chats_${walletAddress}`, JSON.stringify(chatHistory))
    }
  }, [chatHistory, walletAddress])

  const createNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: 'New Chat',
      walletAddress,
      createdAt: new Date(),
      messages: []
    }
    setChatHistory(prev => [newChat, ...prev])
    setCurrentChatId(newChat.id)
  }

  const updateChatTitle = (chatId, title) => {
    setChatHistory(prev => 
      prev.map(chat => 
        chat.id === chatId ? { ...chat, title } : chat
      )
    )
  }

  const updateChatMessages = (chatId, messages) => {
    setChatHistory(prev => 
      prev.map(chat => 
        chat.id === chatId ? { ...chat, messages } : chat
      )
    )
  }

  const deleteChat = (chatId) => {
    setChatHistory(prev => prev.filter(chat => chat.id !== chatId))
    if (currentChatId === chatId) {
      const remainingChats = chatHistory.filter(chat => chat.id !== chatId)
      if (remainingChats.length > 0) {
        setCurrentChatId(remainingChats[0].id)
      } else {
        createNewChat()
      }
    }
  }

  const handleResetChat = () => {
    if (currentChatId) {
      deleteChat(currentChatId)
    }
    setShowResetDialog(false)
  }

  const handleNetworkChange = (newNetwork) => {
    // Update wallet data with new network
    setWalletData(prev => ({
      ...prev,
      network: newNetwork
    }))
    
    // Update localStorage to sync with transaction page
    localStorage.setItem('selected_network', newNetwork)
    
    // Dispatch event to notify other components
    const event = new CustomEvent('networkChanged', { detail: newNetwork })
    window.dispatchEvent(event)
    
    console.log('Network changed to:', newNetwork)
  }

  const currentChat = chatHistory.find(chat => chat.id === currentChatId)

  if (!walletData) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center">
        <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
        
        <div className="relative z-10 text-center">
          <div className="flex items-center justify-center mb-6">
            {/* Modern AI Loading Icon */}
            <div className="relative">
              <div
                className="
                  modern-ai-loading
                  relative
                  w-16 h-16
                  rounded-xl
                  flex items-center justify-center
                  transition-all duration-300
                  overflow-hidden
                  border border-transparent
                  animate-pulse
                "
                style={{
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)',
                  backgroundSize: '200% 200%',
                  animation: 'gradientFlow 3s ease infinite, pulse 2s ease-in-out infinite',
                  boxShadow: '0 12px 40px rgba(240, 147, 251, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                }}
              >
                {/* AI Icon with Brain */}
                <div className="relative z-10 flex items-center justify-center">
                  <Brain 
                    size={24} 
                    className="text-white drop-shadow-sm animate-pulse" 
                  />
                </div>
                
                {/* Floating Particles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div 
                    className="absolute top-2 right-2 w-1.5 h-1.5 bg-yellow-300 rounded-full opacity-70"
                    style={{ animation: 'float 2s ease-in-out infinite' }}
                  />
                  <div 
                    className="absolute bottom-3 left-3 w-2 h-2 bg-cyan-300 rounded-full opacity-60"
                    style={{ animation: 'float 2.5s ease-in-out infinite 0.5s' }}
                  />
                  <div 
                    className="absolute top-4 left-2 w-1 h-1 bg-pink-300 rounded-full opacity-50"
                    style={{ animation: 'float 3s ease-in-out infinite 1s' }}
                  />
                </div>
                
                {/* Pulse Ring */}
                <div className="absolute inset-0 rounded-xl border-2 border-white/30 animate-pulse" />
                
                {/* Spinning Ring */}
                <div className="absolute inset-0 rounded-xl border-2 border-transparent border-t-white/50 animate-spin" />
              </div>
              
              {/* AI Badge */}
              <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-bold px-2 py-1 rounded-full shadow-lg z-10 animate-bounce">
                AI
              </div>
            </div>
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">Loading WalletX AI</h2>
          <p className="text-gray-400 mb-4">Preparing your wallet assistant...</p>
          <div className="text-sm text-gray-500">
            Wallet: {walletAddress ? `${walletAddress.slice(0, 8)}...${walletAddress.slice(-6)}` : 'Unknown'}
          </div>

          {/* CSS Styles for Loading Animation */}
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
                transform: translateY(-3px) scale(1.1);
                opacity: 1;
              }
            }
            
            .modern-ai-loading {
              box-shadow: 0 12px 40px rgba(240, 147, 251, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1);
            }
          `}</style>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />

      {/* Reset Confirmation Dialog - Full Screen Centered */}
      {showResetDialog && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowResetDialog(false)}
          />
          
          {/* Dialog */}
          <div className="relative z-10 w-full max-w-md bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden animate-scale-in">
            {/* Header with gradient */}
            <div className="relative p-6 pb-4">
              <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-orange-600/20" />
              <div className="relative flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                  <RefreshCw size={24} className="text-red-400" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">Reset Chat</h3>
                  <p className="text-sm text-gray-400">This action cannot be undone</p>
                </div>
              </div>
            </div>
            
            {/* Content */}
            <div className="px-6 py-4">
              <p className="text-gray-300 text-sm leading-relaxed">
                Are you sure you want to reset this chat? All messages in the current conversation will be permanently deleted.
              </p>
            </div>
            
            {/* Actions */}
            <div className="flex gap-3 p-6 pt-4 bg-gray-900/50">
              <button
                onClick={() => setShowResetDialog(false)}
                className="flex-1 px-4 py-2.5 bg-gray-700/50 hover:bg-gray-700 border border-gray-600 rounded-xl text-gray-300 hover:text-white font-medium transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleResetChat}
                className="flex-1 px-4 py-2.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 rounded-xl text-white font-medium transition-all shadow-lg shadow-red-500/20"
              >
                Reset Chat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Desktop: Fixed, Mobile: Full screen overlay */}
      <div className={`
        relative z-50 w-80 h-full border-r border-gray-700/50 bg-gray-900/50 backdrop-blur-sm flex-shrink-0 transition-transform duration-300 ease-in-out
        ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 lg:relative lg:z-10
        ${isMobileSidebarOpen ? 'fixed w-full lg:w-80' : 'hidden lg:block'}
      `}>
        <ChatSidebar
          chatHistory={chatHistory}
          currentChatId={currentChatId}
          onChatSelect={(chatId) => {
            setCurrentChatId(chatId)
            setIsMobileSidebarOpen(false) // Close mobile sidebar when chat is selected
          }}
          onNewChat={() => {
            createNewChat()
            setIsMobileSidebarOpen(false) // Close mobile sidebar when new chat is created
          }}
          onDeleteChat={deleteChat}
          walletData={walletData}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          onResetChat={() => setShowResetDialog(true)}
        />
      </div>

      {/* Main Chat Area - Hidden when mobile sidebar is open */}
      <div className={`
        relative flex-1 flex flex-col h-full w-full lg:w-auto
        ${isMobileSidebarOpen ? 'hidden lg:flex' : 'flex'}
      `}>
        {/* Fixed Wallet Info Header with Mobile Menu Button */}
        <div className="flex-shrink-0 relative z-[60]">
          <div className="flex items-center">
            {/* Mobile Menu Button - Only show hamburger menu */}
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-3 text-gray-400 hover:text-white hover:bg-gray-800/50 transition-colors border-r border-gray-700/50"
            >
              <Menu size={20} />
            </button>
            
            {/* Wallet Info Component */}
            <div className="flex-1">
              <WalletInfo 
                walletData={walletData} 
                onNetworkChange={handleNetworkChange}
              />
            </div>
          </div>
        </div>
        
        {/* Scrollable Chat Area */}
        <div className="flex-1 overflow-hidden relative z-[1]">
          <ChatArea
            currentChat={currentChat}
            walletData={walletData}
            onUpdateMessages={updateChatMessages}
            onUpdateTitle={updateChatTitle}
          />
        </div>
      </div>

      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'linear-gradient(135deg, rgba(15, 15, 15, 0.95) 0%, rgba(10, 10, 10, 0.95) 100%)',
            color: '#f1f5f9',
            border: '1px solid rgba(147, 51, 234, 0.4)',
            borderRadius: '8px',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.4), 0 0 12px rgba(147, 51, 234, 0.2)',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
            fontWeight: '500',
            minHeight: '48px',
            padding: '12px 16px',
            fontSize: '14px',
            marginTop: '80px',
          },
          success: {
            duration: 3000,
            style: {
              background: 'linear-gradient(135deg, rgba(15, 15, 15, 0.95) 0%, rgba(10, 10, 10, 0.95) 100%)',
              border: '1px solid rgba(16, 185, 129, 0.5)',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.4), 0 0 12px rgba(16, 185, 129, 0.3)',
            },
            iconTheme: {
              primary: '#10b981',
              secondary: '#f1f5f9',
            },
          },
          error: {
            duration: 4000,
            style: {
              background: 'linear-gradient(135deg, rgba(15, 15, 15, 0.95) 0%, rgba(10, 10, 10, 0.95) 100%)',
              border: '1px solid rgba(239, 68, 68, 0.5)',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.4), 0 0 12px rgba(239, 68, 68, 0.3)',
            },
            iconTheme: {
              primary: '#ef4444',
              secondary: '#f1f5f9',
            },
          },
        }}
      />
      
      {/* CSS for dialog animation */}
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
    </div>
  )
}

export default WalletAILayout