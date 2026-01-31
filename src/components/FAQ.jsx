import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "Which blockchain networks does WalletX currently support?",
      answer: "WalletX currently supports 8 major blockchain networks: Ethereum Sepolia, Polygon Amoy, Base Sepolia, Lisk Sepolia, BNB Smart Chain Testnet, ZetaChain Testnet, Somnia Testnet, and Citrea Testnet. All networks feature integrated faucets, transaction history with explorer links, and full wallet functionality including HD wallet generation, seed phrase import/export, AI-powered smart contract deployment, and trustless escrow capabilities."
    },
    {
      question: "How does the AI-powered smart contract deployment work?",
      answer: "WalletX features revolutionary AI-powered smart contract deployment that lets you create and deploy contracts using natural language. Simply describe what you want in plain English - whether it's an ERC-20 token, ERC-721 NFT, or custom contract - and our AI will generate, compile, and deploy it across any of the 8 supported networks. No coding knowledge required! The AI handles all the technical complexity, from Solidity code generation to gas optimization and deployment."
    },
    {
      question: "What is the smart contract escrow system and how secure is it?",
      answer: "WalletX features a built-in trustless escrow system powered by audited smart contracts that enables secure P2P fund transfers with claim and refund functionality. Funds are held in transparent, immutable smart contracts with automatic release conditions and complete transaction transparency. The system includes timeout and refund protocols, allowing senders to recover funds from unclaimed escrows, making it perfect for freelance payments, marketplace transactions, or any situation requiring trusted fund management without intermediaries."
    },
    {
      question: "What are temporary wallets and when should I use them?",
      answer: "Temporary wallets are disposable, privacy-focused wallets perfect for testing, development, one-time transactions, escrow agreements, airdrops, or when you need instant blockchain access without compromising your main wallets. Create, use, and destroy them as needed - they're ideal for maximum privacy and security. You can generate unlimited HD wallets from a single seed phrase or create fresh ones instantly, providing complete anonymity for specific use cases."
    },
    {
      question: "How does the AI assistant help with wallet operations?",
      answer: "WalletX includes an intelligent AI assistant that helps you navigate all platform features. The AI can explain blockchain concepts in simple terms, guide you through smart contract deployment using natural language, help you create escrow agreements, troubleshoot transaction issues, provide step-by-step instructions for any wallet operation, and answer questions about gas fees, network selection, and security best practices. It's like having a blockchain expert available 24/7."
    },
    {
      question: "What advanced features does WalletX offer?",
      answer: "WalletX provides comprehensive blockchain tools including: AI-powered smart contract deployment (ERC-20, ERC-721, custom contracts), trustless P2P escrow system, temporary wallet generation, real-time network analytics with price charts, QR code scanner and generator, manual gas controls, integrated testnet faucets, HD wallet generation with BIP39/BIP44 compliance, seed phrase import/export, email notifications for transactions, and complete transaction history with explorer integration across all 8 networks."
    },
    {
      question: "How does the QR code functionality work?",
      answer: "WalletX includes comprehensive QR code integration for seamless mobile transactions. You can display your wallet address as a QR code for easy sharing, scan QR codes to auto-populate recipient addresses in transactions, download QR codes for offline sharing, and use the auto-detect scanner flow for both regular EVM transactions and escrow agreements. This reduces manual errors and improves the mobile experience significantly."
    },
    {
      question: "Can I deploy my own custom smart contracts?",
      answer: "Absolutely! With WalletX's AI-powered contract deployment, you can create custom smart contracts by simply describing your requirements in natural language. The AI will generate optimized Solidity code, compile it, and deploy it to any of the 8 supported networks. You can create ERC-20 tokens with custom tokenomics, ERC-721 NFT collections with unique features, or completely custom contracts for your specific use case - all without writing a single line of code."
    },
    {
      question: "How secure is WalletX and where are my private keys stored?",
      answer: "WalletX employs enterprise-grade security with complete client-side cryptographic operations. Your private keys never leave your browser and are stored locally with encryption. We use industry-standard BIP-39/BIP-44 compliance, Web Crypto API for secure random generation, and maintain a zero data collection policy. All cryptographic operations happen locally using ethers.js, and smart contracts are audited for security. Your funds and data remain completely under your control."
    },
    {
      question: "Can I import existing wallets from MetaMask, Trust Wallet, or other wallets?",
      answer: "Yes! WalletX supports importing existing wallets using 12 or 24-word mnemonic phrases with full BIP-39 validation and cross-platform compatibility. Since we use standard derivation paths (BIP-44), wallets imported from MetaMask, Trust Wallet, Coinbase Wallet, and other standard wallets work seamlessly. Your existing wallet addresses will be identical, and you'll gain access to WalletX's AI-powered features, escrow system, and multi-chain capabilities."
    },
    {
      question: "Is WalletX completely free to use?",
      answer: "Yes, WalletX is completely free and open source. There are no subscription fees, hidden costs, or premium features. You only pay standard blockchain network fees (gas fees) when making transactions, deploying contracts, or using escrow services. All features including AI-powered smart contract deployment, multi-chain support, QR code functionality, escrow system, temporary wallets, faucet access, and AI assistance are available at no cost."
    },
    {
      question: "What makes WalletX different from other crypto wallets?",
      answer: "WalletX is the only wallet that combines AI-powered smart contract deployment, trustless escrow system, temporary wallet generation, and real-time analytics across 8 EVM networks in one unified platform. Deploy contracts using natural language, create secure P2P escrow agreements, generate disposable wallets for privacy, and access comprehensive blockchain tools - all with an intuitive interface designed for both beginners and advanced users. No other wallet offers this complete suite of DeFi tools with AI assistance."
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="relative py-20 bg-neutral-950">
      <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-geist mx-auto bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] bg-clip-text text-3xl md:text-4xl lg:text-5xl tracking-tighter text-transparent leading-tight mb-4">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Get quick answers to common questions about WalletX
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-black/40 backdrop-blur-sm border border-neutral-800/50 rounded-2xl overflow-hidden hover:border-neutral-700/50 transition-all duration-300 group-hover:bg-black/60">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-neutral-800/30 transition-colors duration-200"
                >
                  <h3 className="text-base font-semibold text-white pr-4">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-purple-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-400 text-base leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ