import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'
import { TransactionLayout } from './index'
import { NETWORK_CONFIGS } from '../../lib/networks'

function TransactionPage() {
    const { address } = useParams()
    const navigate = useNavigate()
    const [walletData, setWalletData] = useState(null)
    const [currentBlockchain, setCurrentBlockchain] = useState('base') // Default to base

    useEffect(() => {
        // Get the current blockchain from localStorage
        const savedNetwork = localStorage.getItem('selected_network') || 'sepolia'
        setCurrentBlockchain(savedNetwork)

        // Debug: Log what we're looking for
        console.log('🔍 TransactionPage Debug:')
        console.log('- Looking for wallet address:', address)
        console.log('- Saved network:', savedNetwork)
        console.log('- Available storage keys:', Object.keys(localStorage))

        // Get wallet data from shared EVM wallets storage
        // Since wallets are shared across all EVM chains, check unified storage first
        let foundWallet = null
        
        // First check unified EVM storage
        const unifiedWallets = localStorage.getItem('evm_shared_wallets')
        console.log('- Unified wallets storage:', unifiedWallets)
        if (unifiedWallets) {
            try {
                const wallets = JSON.parse(unifiedWallets)
                console.log('- Parsed wallets:', wallets)
                console.log('- Number of wallets:', wallets.length)
                const wallet = wallets.find(w => w.publicKey === address)
                console.log('- Found wallet in unified storage:', wallet)
                if (wallet) {
                    foundWallet = {
                        ...wallet,
                        blockchain: savedNetwork
                    }
                }
            } catch (error) {
                console.error('Error parsing unified wallet data:', error)
            }
        }
        
        // If not found, try legacy storage for backward compatibility
        if (!foundWallet) {
            // Try to find the wallet in any blockchain's storage
            Object.keys(NETWORK_CONFIGS).forEach(blockchainId => {
                if (!foundWallet) {
                    const storageKey = `evm_wallets_${blockchainId}`
                    const savedWallets = localStorage.getItem(storageKey)
                    
                    if (savedWallets) {
                        try {
                            const wallets = JSON.parse(savedWallets)
                            const wallet = wallets.find(w => w.publicKey === address)
                            if (wallet) {
                                foundWallet = {
                                    ...wallet,
                                    blockchain: savedNetwork
                                }
                            }
                        } catch (error) {
                            console.error(`Error parsing wallet data for ${blockchainId}:`, error)
                        }
                    }
                }
            })
        
            // Also check the old 'evm_wallets' key for backward compatibility
            if (!foundWallet) {
                const savedWallets = localStorage.getItem('evm_wallets')
                if (savedWallets) {
                    try {
                        const wallets = JSON.parse(savedWallets)
                        const wallet = wallets.find(w => w.publicKey === address)
                        if (wallet) {
                            foundWallet = {
                                ...wallet,
                                blockchain: savedNetwork
                            }
                        }
                    } catch (error) {
                        console.error('Error parsing legacy wallet data:', error)
                    }
                }
            }
        }

        if (foundWallet) {
            console.log('✅ Wallet found:', foundWallet)
            setWalletData(foundWallet)
        } else {
            console.log('❌ Wallet not found anywhere!')
            console.log('- Searched in unified storage: evm_shared_wallets')
            console.log('- Searched in legacy storage for all networks')
            console.log('- Address being searched:', address)
            toast.error('Wallet not found')
            navigate('/dashboard')
        }
    }, [address, navigate])

    if (!walletData) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center relative">
                <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
                <div className="relative z-10 text-center">
                    <div className="relative inline-block overflow-hidden rounded-full p-[2px] mb-6">
                        <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#9945ff_0%,#14f195_50%,#9945ff_100%)]" />
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neutral-950 backdrop-blur-3xl">
                            <RefreshCw className="animate-spin text-purple-400" size={32} />
                        </div>
                    </div>
                    <p className="text-lg text-gray-300 font-geist">Loading wallet...</p>
                </div>
            </div>
        )
    }

    return <TransactionLayout walletData={walletData} blockchain={currentBlockchain} />
}

export default TransactionPage