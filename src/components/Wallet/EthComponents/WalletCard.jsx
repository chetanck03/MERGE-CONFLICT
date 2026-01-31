import React from 'react'
import { Send, Trash2, Copy, Eye, EyeOff, ExternalLink, Brain, Zap, Stars,Bot } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getBlockchainConfig } from '../../../lib/networks'

const WalletCard = ({ 
    wallet, 
    showPrivateKey, 
    onTogglePrivateKey, 
    onCopyToClipboard, 
    onSendTransaction, 
    onDeleteWallet,
    blockchainSymbol = 'ETH',
    onOpenExplorer
}) => {
    const navigate = useNavigate()
    
    const openExplorer = () => {
        if (onOpenExplorer) {
            onOpenExplorer(wallet.publicKey)
        } else {
            // Default Ethereum mainnet explorer
            window.open(`https://etherscan.io/address/${wallet.publicKey}`, '_blank')
        }
    }

    const handleAIAssistant = () => {
        // Navigate to AI chat page with wallet address
        navigate(`/walletx-ai/${wallet.publicKey}`)
    }
    return (
        <div className="group relative">
            {/* Animated Border Effect - Optimized */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Main Card */}
            <div className="relative bg-black/40 backdrop-blur-sm border border-neutral-800/50 rounded-2xl p-6 hover:border-neutral-700/50 transition-all duration-300 group-hover:bg-black/60">
                {/* Card Header */}
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <h4 className="font-geist text-xl bg-clip-text text-transparent bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)]">
                            EVM Wallet #{wallet.index + 1}
                        </h4>
                        
                        {/* Modern AI Assistant Button */}
                        <div className="relative group">
                            <button
                                onClick={handleAIAssistant}
                                className="
                                    modern-ai-button
                                    relative
                                    w-12 h-12
                                    rounded-xl
                                    flex items-center justify-center
                                    cursor-pointer
                                    transition-all duration-300
                                    overflow-hidden
                                    border border-transparent
                                    hover:scale-105
                                    active:scale-95
                                "
                                style={{
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                                }}
                                title="AI Wallet Assistant"
                                aria-label="AI Wallet Assistant"
                            >
                                {/* Animated Background Gradient */}
                                <div 
                                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    style={{
                                        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)',
                                        backgroundSize: '200% 200%',
                                        animation: 'gradientFlow 3s ease infinite'
                                    }}
                                />
                                
                                {/* AI Icon with Brain */}
                                <div className="relative z-10 flex items-center justify-center">
                                    <Brain 
                                        size={20} 
                                        className="text-white drop-shadow-sm group-hover:scale-110 transition-transform duration-300" 
                                    />
                                </div>
                                
                                {/* Floating Particles */}
                                <div className="absolute inset-0 pointer-events-none">
                                    <div 
                                        className="absolute top-1 right-1 w-1 h-1 bg-yellow-300 rounded-full opacity-70"
                                        style={{ animation: 'float 2s ease-in-out infinite' }}
                                    />
                                    <div 
                                        className="absolute bottom-2 left-2 w-1.5 h-1.5 bg-cyan-300 rounded-full opacity-60"
                                        style={{ animation: 'float 2.5s ease-in-out infinite 0.5s' }}
                                    />
                                    <div 
                                        className="absolute top-3 left-1 w-1 h-1 bg-pink-300 rounded-full opacity-50"
                                        style={{ animation: 'float 3s ease-in-out infinite 1s' }}
                                    />
                                </div>
                                
                                {/* Pulse Ring */}
                                <div className="absolute inset-0 rounded-xl border-2 border-white/20 group-hover:border-white/40 transition-colors duration-300" />
                                
                            </button>
                            
                            {/* AI Badge - Outside button container */}
                            <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-[10px] font-bold px-2 py-1 rounded-full shadow-lg z-10">
                                AI
                            </div>
                            
                            {/* Fixed Hover Tooltip - Outside container */}
                            <div className="absolute -top-14 left-1/2 transform -translate-x-1/2 bg-gray-900/95 text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap border border-gray-700/50 backdrop-blur-sm z-[9999]">
                                AI Assistant
                                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900/95"></div>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 bg-neutral-800/50 px-3 py-1 rounded-full border border-neutral-600 hidden sm:block font-mono">
                            {wallet.path}
                        </span>

                        {/* Send Button with Landing Page Style */}
                        <span className="relative inline-block overflow-hidden rounded-lg p-[1px]">
                            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#10b981_0%,#059669_50%,#10b981_100%)]" />
                            <div className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg bg-neutral-950 backdrop-blur-3xl">
                                <button
                                    onClick={() => onSendTransaction(wallet.publicKey)}
                                    className="inline-flex cursor-pointer items-center justify-center rounded-lg border-[1px] border-transparent bg-gradient-to-tr from-zinc-300/5 via-green-400/20 to-transparent px-3 py-2 text-white font-medium transition-colors hover:bg-transparent/90 text-sm"
                                    title="Send transaction"
                                >
                                    <Send size={14} className="mr-1" />
                                    <span className="hidden  sm:inline">Send</span>
                                </button>
                            </div>
                        </span>

                        {/* Explorer Button
                        <button
                            onClick={openExplorer}
                            className="text-blue-400 hover:text-blue-300 p-2 rounded-lg hover:bg-blue-900/20 transition-colors cursor-pointer border border-blue-500/20 hover:border-blue-500/40"
                            title="View on explorer"
                        >
                            <ExternalLink size={16} />
                        </button> */}

                        <button
                            onClick={() => onDeleteWallet(wallet)}
                            className="text-red-400 hover:text-red-300 p-2 rounded-lg hover:bg-red-900/20 transition-colors cursor-pointer border border-red-500/20 hover:border-red-500/40"
                            title="Remove wallet"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                </div>

                {/* Public Key Section */}
                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-300 mb-3 font-geist">
                        Public Key (Address):
                    </label>
                    <div className="flex items-center gap-2">
                        <div className="flex-1 bg-black/40 border border-neutral-800/50 rounded-lg p-3 overflow-hidden">
                            <code className="text-xs sm:text-sm text-gray-300 font-mono break-all leading-relaxed">
                                {wallet.publicKey}
                            </code>
                        </div>
                        <button
                            onClick={() => onCopyToClipboard(wallet.publicKey)}
                            className="flex items-center gap-1 px-3 py-2.5 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 hover:text-purple-300 border border-purple-500/30 rounded-lg transition-colors cursor-pointer flex-shrink-0 font-medium text-sm"
                        >
                            <Copy size={14} />
                            <span className="hidden sm:inline">Copy</span>
                        </button>
                    </div>
                </div>

                {/* Private Key Section */}
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3 font-geist">
                        Private Key:
                    </label>
                    <div className="flex items-center gap-2">
                        <div className="flex-1 bg-black/40 border border-neutral-800/50 rounded-lg p-3 overflow-hidden">
                            <code className="text-xs sm:text-sm text-gray-300 font-mono break-all leading-relaxed">
                                {showPrivateKey ? wallet.privateKey : '•'.repeat(64)}
                            </code>
                        </div>
                        <div className="flex gap-1 flex-shrink-0">
                            <button
                                onClick={() => onTogglePrivateKey(wallet.id)}
                                className="flex items-center gap-1 px-3 py-2.5 bg-neutral-800/50 hover:bg-neutral-700/50 text-gray-300 hover:text-white border border-neutral-700/50 hover:border-neutral-600/50 rounded-lg transition-colors cursor-pointer font-medium text-sm"
                            >
                                {showPrivateKey ? <EyeOff size={14} /> : <Eye size={14} />}
                                <span className="hidden sm:inline">{showPrivateKey ? 'Hide' : 'Show'}</span>
                            </button>
                            {showPrivateKey && (
                                <button
                                    onClick={() => onCopyToClipboard(wallet.privateKey)}
                                    className="flex items-center gap-2 px-4 py-3 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 hover:text-purple-300 border border-purple-500/30 rounded-lg transition-colors cursor-pointer font-medium"
                                >
                                    <Copy size={16} />
                                    <span className="hidden sm:inline">Copy</span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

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
                        transform: translateY(-4px) scale(1.1);
                        opacity: 1;
                    }
                }
                
                .modern-ai-button:hover {
                    box-shadow: 0 12px 40px rgba(102, 126, 234, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2);
                }
                
                .modern-ai-button:active {
                    box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1);
                }
            `}</style>
        </div>
    )
}

export default WalletCard