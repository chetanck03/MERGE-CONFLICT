import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { Menu, X } from 'lucide-react'
import TransactionSidebar from './TransactionSidebar'
import TransactionHeader from './TransactionHeader'
import EscrowTransaction from './EscrowTransaction'
import { NetworkSelector } from '../NetworkAnalytics'

const TransactionLayout = ({ walletData, blockchain }) => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [activeView, setActiveView] = useState('analytics') // Default to analytics view
  const [currentNetwork, setCurrentNetwork] = useState(() => {
    const savedNetwork = localStorage.getItem('selected_network')
    return savedNetwork || blockchain || 'sepolia'
  })

  // Handle network changes
  const handleNetworkChange = (newNetwork) => {
    setCurrentNetwork(newNetwork)
    localStorage.setItem('selected_network', newNetwork)
    
    // Dispatch event for other components
    window.dispatchEvent(new CustomEvent('blockchainChanged', { detail: newNetwork }))
  }

  // Listen for network changes from other components
  useEffect(() => {
    const handleNetworkChangeEvent = (event) => {
      const newNetwork = event.detail
      if (newNetwork && newNetwork !== currentNetwork) {
        setCurrentNetwork(newNetwork)
      }
    }

    const handleStorageChange = (event) => {
      if (event.key === 'selected_network' && event.newValue) {
        setCurrentNetwork(event.newValue)
      }
    }

    window.addEventListener('blockchainChanged', handleNetworkChangeEvent)
    window.addEventListener('storage', handleStorageChange)

    return () => {
      window.removeEventListener('blockchainChanged', handleNetworkChangeEvent)
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [currentNetwork])

  if (!walletData) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center">
        <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
        
        <div className="relative z-10 text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-500"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-6 h-6 bg-purple-400 rounded-full"></div>
              </div>
            </div>
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">Loading Wallet</h2>
          <p className="text-gray-400 mb-4">Preparing your transaction interface...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />

      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          style={{ top: '64px' }}
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Desktop: Fixed width and height, Mobile: Full screen overlay */}
      <div className={`
        ${isMobileSidebarOpen ? 'fixed' : 'relative'} z-50 w-85 border-r border-gray-700/50 bg-gray-900/50 backdrop-blur-sm flex-shrink-0 transition-transform duration-300 ease-in-out
        ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 lg:relative lg:z-10
        ${isMobileSidebarOpen ? 'w-full lg:w-85' : 'hidden lg:block'}
        ${isMobileSidebarOpen ? 'top-0 bottom-0 left-0 right-0 h-screen' : 'h-screen'}
      `}>
        <TransactionSidebar
          walletData={walletData}
          currentNetwork={currentNetwork}
          onNetworkChange={handleNetworkChange}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          activeView={activeView}
          onViewChange={setActiveView}
        />
      </div>

      {/* Main Transaction Area - Hidden when mobile sidebar is open */}
      <div className={`
        relative z-10 flex-1 flex flex-col h-screen w-full lg:w-auto
        ${isMobileSidebarOpen ? 'hidden lg:flex' : 'flex'}
      `}>
        {/* Fixed Transaction Header with Mobile Menu Button */}
        <div className="flex-shrink-0 relative z-50">
          <div className="flex items-center">
            {/* Mobile Menu Button - Only show hamburger menu */}
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-3 text-gray-400 hover:text-white hover:bg-gray-800/50 transition-colors border-r border-gray-700/50"
            >
              <Menu size={20} />
            </button>
            
            {/* Transaction Header Component */}
            <div className="flex-1">
              <TransactionHeader 
                walletData={walletData} 
                currentNetwork={currentNetwork}
              />
            </div>
          </div>
        </div>
        
        {/* Scrollable Transaction Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="p-4 sm:p-6 w-full max-w-full">
            {activeView === 'analytics' ? (
              <div className="w-full max-w-5xl mx-auto">
                <NetworkSelector
                  currentBlockchain={currentNetwork}
                  onBlockchainChange={handleNetworkChange}
                />
              </div>
            ) : (
              <div className="max-w-6xl mx-auto">
                <EscrowTransaction
                  walletData={walletData}
                  blockchain={currentNetwork}
                />
              </div>
            )}
          </div>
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
    </div>
  )
}

export default TransactionLayout