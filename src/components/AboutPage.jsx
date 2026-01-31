import React from 'react'
import {
  Shield, CheckCircle, 
  Eye,
  Database, Server, Cpu, Fingerprint, ShieldCheck, Globe2, Sparkles,
  Zap, Lock, Timer, Target, TrendingUp, GitBranch, Bot, ArrowRight
} from 'lucide-react'

function AboutPage() {
  const benefits = [
    "AI-powered smart contract deployment — create ERC-20, ERC-721, and custom contracts using natural language",
    "Trustless escrow system with smart contracts — secure P2P transactions with claim & refund flows",
    "Multi-wallet generation (BIP39/BIP44) — temporary or permanent wallets for maximum privacy",
    "8 blockchain networks — Ethereum, Polygon, Base, Lisk, BNB Chain, ZetaChain, Somnia, and Citrea",
    "Real-time network analytics — price charts, volume data, and market insights for all networks",
    "QR code integration — scan, generate, and share wallet addresses seamlessly",
    "Import/export wallets — cross-platform compatible with MetaMask, Trust Wallet, and more",
    "Integrated faucets — free testnet tokens for all 8 supported networks",
    "AI assistant — intelligent help for features, transactions, and blockchain concepts",
    "Manual gas controls — advanced transaction management with custom gas limits and prices"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      {/* Hero Section with Grid Background */}
      <div className="relative w-full bg-neutral-950">
        <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

        <div className="pointer-events-none absolute h-full w-full overflow-hidden opacity-30 sm:opacity-50 [perspective:200px]">
          <div className="absolute inset-0 [transform:rotateX(35deg)]">
            <div className="animate-grid [inset:0%_0px] [margin-left:-50%] [height:300vh] [width:600vw] [transform-origin:100%_0_0] [background-image:linear-gradient(to_right,rgba(255,255,255,0.15)_1px,transparent_0),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_0)] sm:[background-image:linear-gradient(to_right,rgba(255,255,255,0.25)_1px,transparent_0),linear-gradient(to_bottom,rgba(255,255,255,0.2)_1px,transparent_0)] [background-size:80px_80px] sm:[background-size:120px_120px] [background-repeat:repeat]"></div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent to-90%"></div>
        </div>

        <section className="relative z-10 py-12 pt-24 md:py-20 md:pt-56">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-5xl mx-auto">


              <h1 className="font-geist mx-auto bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] bg-clip-text text-4xl md:text-5xl lg:text-6xl tracking-tighter text-transparent leading-tight mb-6">
                About{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  WalletX
                </span>
              </h1>

              <p className="text-sm md:text-lg text-gray-300 mb-6 leading-relaxed max-w-4xl mx-auto">
                WalletX revolutionizes cryptocurrency access with <span className="text-purple-400 font-semibold">AI-powered smart contract deployment</span>, trustless escrow system, and advanced multi-wallet technology across
                <span className="text-purple-400 font-semibold"> 8 major blockchain networks</span> including <span className="text-purple-400 font-semibold">Ethereum, Polygon, Base, Lisk, BNB Chain, ZetaChain, Somnia, and Citrea</span>.
                Deploy contracts using natural language, create secure P2P escrow agreements, generate temporary wallets for privacy,
                and access real-time network analytics - all with professional-grade HD wallet generation and complete transaction management.
              </p>

              <p className="text-sm md:text-lg text-gray-400 mb-8 leading-relaxed max-w-3xl mx-auto">
                The only wallet combining <span className="text-purple-400 font-semibold">AI-powered contract deployment, trustless escrow, temporary wallets, and real-time analytics</span> across 8 networks.
                Perfect for developers deploying dApps, users needing secure escrow agreements, privacy-focused transactions, or instant blockchain access
                without compromising security. Built with enterprise-level security, QR code integration, and zero data collection.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-6 text-sm md:text-base mb-8">
                <div className="flex items-center space-x-2 text-blue-400">
                  <Bot className="h-4 w-4" />
                  <span className="font-semibold">AI-Powered</span>
                </div>
                <div className="flex items-center space-x-2 text-green-400">
                  <Shield className="h-4 w-4" />
                  <span className="font-semibold">Trustless Escrow</span>
                </div>
                <div className="flex items-center space-x-2 text-purple-400">
                  <Timer className="h-4 w-4" />
                  <span className="font-semibold">Temporary Wallets</span>
                </div>
                <div className="flex items-center space-x-2 text-orange-400">
                  <Sparkles className="h-4 w-4" />
                  <span className="font-semibold">8 Networks</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>




      {/* Mission & Benefits Section */}
      <section className="py-20 bg-neutral-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-geist mx-auto bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] bg-clip-text text-3xl md:text-4xl tracking-tighter text-transparent leading-tight mb-6">
                Revolutionary{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  DeFi Platform
                </span>
              </h2>
              <p className="text-sm md:text-lg text-gray-300 mb-6 leading-relaxed">
                WalletX isn't just another crypto wallet - it's a complete DeFi platform that combines AI-powered smart contract deployment,
                trustless escrow system, and temporary wallet technology. Deploy ERC-20 tokens, ERC-721 NFTs, or custom contracts using natural language,
                create secure P2P escrow agreements, and manage wallets across <span className="text-purple-400 font-semibold">8 major blockchain networks</span>.
              </p>
              <p className="text-sm md:text-lg text-gray-300 mb-6 leading-relaxed">
                Our groundbreaking <span className="text-purple-400 font-semibold">AI-powered contract deployment</span> lets anyone create and deploy
                smart contracts without coding knowledge. Simply describe what you want in plain English, and our AI generates, compiles, and deploys
                optimized Solidity code across any supported network. Combined with our <span className="text-purple-400 font-semibold">trustless escrow system</span>,
                you can create secure P2P transactions with automatic fund release and refund mechanisms.
              </p>
              <p className="text-sm md:text-lg text-gray-300 mb-8 leading-relaxed">
                Built with enterprise-level security using industry-standard BIP39/BIP44 cryptographic methods, integrated real-time network analytics,
                QR code functionality for seamless transactions, intelligent AI assistant for guidance, and zero data collection.
                WalletX bridges the gap between powerful DeFi tools and user-friendly design, making advanced blockchain features accessible to everyone.
              </p>


            </div>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300 text-sm md:text-lg">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-neutral-950/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-geist mx-auto bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] bg-clip-text text-3xl md:text-4xl lg:text-5xl tracking-tighter text-transparent leading-tight mb-6">
                Perfect{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Use Cases
                </span>
              </h2>
              <p className="text-sm md:text-lg text-gray-300 mb-8 leading-relaxed">
                Temporary wallets aren't just a convenience - they're a powerful tool for modern cryptocurrency users.
                Whether you're a developer building the next big dApp, a privacy-conscious individual, or someone who
                needs quick blockchain access, WalletX provides the perfect solution for every scenario.
              </p>

              <div className="text-left space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <Bot className="h-6 w-6 text-blue-500 mr-3" />
                    AI-Powered Smart Contract Deployment
                  </h3>
                  <p className="text-gray-400  text-sm md:text-lg leading-relaxed ml-9">
                    Deploy ERC-20 tokens, ERC-721 NFTs, and custom smart contracts using natural language. No coding required -
                    just describe what you want, and our AI generates, compiles, and deploys optimized Solidity code across any of the 8 supported networks.
                    Perfect for creators, entrepreneurs, and developers who want to launch contracts without technical complexity.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <Lock className="h-6 w-6 text-green-500 mr-3" />
                    Trustless Escrow System
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9">
                    Built-in smart contract escrow enables secure P2P fund transfers without intermediaries. Create escrow agreements
                    with automatic fund release conditions, timeout and refund protocols, and complete transaction transparency.
                    Perfect for freelance payments, marketplace transactions, or any situation requiring trusted fund management.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <Target className="h-6 w-6 text-purple-500 mr-3" />
                    Development & Testing
                  </h3>
                  <p className="text-gray-400  text-sm md:text-lg leading-relaxed ml-9">
                    Create isolated temporary wallets for dApp testing, smart contract interactions, and blockchain development
                    without risking your main funds. Deploy test contracts with AI, test escrow flows, and experiment across 8 networks
                    with integrated faucets. Perfect for developers who need clean testing environments.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <TrendingUp className="h-6 w-6 text-orange-500 mr-3" />
                    Real-Time Network Analytics
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9">
                    Access comprehensive network analytics with real-time price charts, volume data, and market insights for all 8 supported networks.
                    Monitor gas prices, track transaction costs, and make informed decisions with live blockchain data.
                    Perfect for traders and users who want to optimize their transactions.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <Sparkles className="h-6 w-6 text-blue-500 mr-3" />
                    AI Assistant & QR Integration
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9">
                    Built-in AI assistant provides instant help for contract deployment, escrow creation, and transaction workflows.
                    Comprehensive QR code functionality lets you scan, generate, and share wallet addresses seamlessly.
                    Perfect for both beginners learning crypto and experts needing quick feature access.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <Zap className="h-6 w-6 text-purple-500 mr-3" />
                    Privacy & Quick Access
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9">
                    Generate temporary wallets instantly for airdrops, token claims, DeFi interactions, or any situation requiring
                    immediate blockchain access. Maximum privacy with disposable wallets that can be created, used, and destroyed as needed.
                    No setup time, no complicated processes, complete anonymity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Features Section */}
      <section className="relative py-20 bg-neutral-950">
        <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-geist mx-auto bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] bg-clip-text text-3xl md:text-4xl lg:text-5xl tracking-tighter text-transparent leading-tight mb-6">
                Security{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  First
                </span>
              </h2>
              <p className="text-sm md:text-lg text-gray-300 mb-8 leading-relaxed">
                Security isn't an afterthought - it's the foundation of everything we build. WalletX employs
                enterprise-grade security measures with complete client-side cryptographic operations, ensuring
                your private keys never leave your browser and your financial privacy remains intact.
              </p>

              <div className="text-left space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <ShieldCheck className="h-6 w-6 text-green-400 mr-3" />
                    AI-Generated Smart Contracts
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9">
                    All AI-generated smart contracts are compiled and deployed with security best practices. The AI optimizes gas usage,
                    implements standard security patterns, and generates auditable Solidity code. Every contract deployment is transparent
                    and verifiable on the blockchain, ensuring trust and security.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <ShieldCheck className="h-6 w-6 text-green-400 mr-3" />
                    Trustless Escrow Security
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9">
                    Escrow system powered by audited smart contracts with immutable fund management. Funds are held in
                    transparent contracts with automatic release conditions, timeout protocols, and refund mechanisms.
                    No intermediaries, no trust required - just pure blockchain security.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <ShieldCheck className="h-6 w-6 text-green-400 mr-3" />
                    Client-Side Security
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9">
                    Your private keys never leave your browser. All cryptographic operations happen locally using
                    industry-standard libraries like ethers.js, ensuring maximum security for all operations including
                    contract deployment, escrow creation, and transactions.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <Fingerprint className="h-6 w-6 text-blue-400 mr-3" />
                    BIP Standard Compliance
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9">
                    Full BIP-39 mnemonic generation and BIP-44 hierarchical derivation ensure compatibility with
                    MetaMask, Trust Wallet, and other standard wallets. Your wallets work everywhere, with full
                    cross-platform support for all features.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <Eye className="h-6 w-6 text-purple-400 mr-3" />
                    Privacy Controls
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9">
                    Advanced privacy controls let you hide/show private keys and seed phrases with secure display
                    controls. Copy-to-clipboard functionality with automatic clearing enhances security for all sensitive data.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <Database className="h-6 w-6 text-orange-400 mr-3" />
                    Local Storage Only
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9">
                    All wallet data is stored locally in your browser. No server-side storage, no data collection,
                    no tracking - your financial privacy is guaranteed and protected across all features.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Architecture Section */}
      <section className="relative py-20 bg-neutral-950">
        <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-geist mx-auto bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] bg-clip-text text-3xl md:text-4xl lg:text-5xl tracking-tighter text-transparent leading-tight mb-6">
                Technical{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Architecture
                </span>
              </h2>
              <p className="text-sm md:text-lg text-gray-300 mb-8 leading-relaxed">
                WalletX is built on a foundation of modern web technologies and industry-standard blockchain libraries.
                Our architecture prioritizes performance, security, and compatibility while maintaining the flexibility
                to support 8 blockchain networks seamlessly. Integrated with comprehensive multi-chain support including smart contract escrow, QR code functionality, and AI-powered assistance.
              </p>

              <div className="text-left space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <Bot className="h-6 w-6 text-blue-500 mr-3" />
                    AI-Powered Contract Generation
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9 mb-2">
                    Advanced AI system that converts natural language descriptions into production-ready Solidity smart contracts.
                    Supports ERC-20 tokens, ERC-721 NFTs, and custom contracts with automatic compilation, optimization, and deployment
                    across all 8 supported networks. No coding knowledge required - just describe what you want.
                  </p>
                  <div className="text-sm text-blue-400 font-mono ml-9">Natural Language Processing, Solidity Generation, Gas Optimization</div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <Cpu className="h-6 w-6 text-blue-500 mr-3" />
                    Multi-Chain Architecture
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9 mb-2">
                    Built to support 8 major blockchain networks: Ethereum Sepolia, Polygon Amoy, Base Sepolia, Lisk Sepolia, BNB Smart Chain Testnet, 
                    ZetaChain Testnet, Somnia Testnet, and Citrea Testnet. Each network features integrated faucets, transaction history with explorer links, 
                    AI contract deployment, escrow functionality, and comprehensive wallet management.
                  </p>
                  <div className="text-sm text-blue-400 font-mono ml-9">8 Networks, Unified Interface, Cross-Chain Compatible</div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <Server className="h-6 w-6 text-purple-500 mr-3" />
                    Smart Contract Ecosystem
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9 mb-2">
                    Comprehensive smart contract infrastructure including AI-generated contracts, trustless escrow system with claim/refund flows,
                    and automated fund management. All contracts are audited, optimized for gas efficiency, and deployed with transparent
                    transaction tracking across all supported networks.
                  </p>
                  <div className="text-sm text-blue-400 font-mono ml-9">Solidity, AI Generation, Escrow Patterns, Gas Optimization</div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <Server className="h-6 w-6 text-purple-500 mr-3" />
                    EVM Compatibility & Analytics
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9 mb-2">
                    Full EVM compatibility with ethers.js v6.15.0 for robust blockchain interaction. Real-time network analytics with price charts,
                    volume data, and market insights. Support for EIP-155 chain IDs, EIP-1559 gas fees, QR code integration, and seamless
                    MetaMask compatibility across all EVM networks.
                  </p>
                  <div className="text-sm text-blue-400 font-mono ml-9">ethers.js, JSON-RPC, EIP standards, Real-time Analytics</div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <GitBranch className="h-6 w-6 text-green-500 mr-3" />
                    HD Key Derivation & AI Assistant
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9 mb-2">
                    Secure hierarchical deterministic key generation using bip39 and ed25519-hd-key libraries with standard derivation paths.
                    Integrated AI assistant provides intelligent help for contract deployment, escrow creation, transaction workflows,
                    and blockchain concepts - making advanced features accessible to everyone.
                  </p>
                  <div className="text-sm text-blue-400 font-mono ml-9">BIP-39, BIP-44, ed25519-hd-key, AI Assistance</div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center">
                    <Globe2 className="h-6 w-6 text-orange-500 mr-3" />
                    Modern Web Stack
                  </h3>
                  <p className="text-gray-400 text-sm md:text-lg leading-relaxed ml-9 mb-2">
                    Built with React 19, Vite, and TailwindCSS for optimal performance and developer experience.
                    Optimized bundle with crypto polyfills ensures seamless browser compatibility. QR code integration,
                    real-time charts, and responsive design provide a premium user experience across all devices.
                  </p>
                  <div className="text-sm text-blue-400 font-mono ml-9">React 19, Vite, TailwindCSS, QR Integration, Polyfills</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Source & Community Section */}
      <section className="relative py-20 bg-neutral-950">
        <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-geist mx-auto bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] bg-clip-text text-3xl md:text-4xl lg:text-5xl tracking-tighter text-transparent leading-tight mb-6">
              Open Source{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                & Community
              </span>
            </h2>

            <p className="text-sm md:text-lg text-gray-300 mb-6 leading-relaxed">
              WalletX is completely open source and transparent. Every line of code is auditable,
              ensuring you can verify our security claims and privacy commitments. We believe in
              building trust through transparency, not through obscurity.
            </p>

            <p className="text-sm md:text-lg text-gray-300 mb-8 leading-relaxed">
              Our mission is to democratize access to professional-grade cryptocurrency tools while
              maintaining the highest security standards. We welcome contributions from developers
              worldwide who share our vision of making crypto more accessible and secure.
            </p>

            <div className="flex flex-wrap justify-center gap-8 mb-8 text-center">
              <div className="flex flex-col items-center">
                <GitBranch className="h-8 w-8 text-green-400 mb-2" />
                <h4 className="text-white font-semibold mb-1">Open Source</h4>
                <p className="text-gray-400 text-sm">MIT Licensed</p>
              </div>

              <div className="flex flex-col items-center">
                <Shield className="h-8 w-8 text-purple-400 mb-2" />
                <h4 className="text-white font-semibold mb-1">Auditable</h4>
                <p className="text-gray-400 text-sm">Transparent Code</p>
              </div>
            </div>
{/* 
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="https://github.com/chetanck03/SominaWalletX" target="_blank"
                className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <span className="text-gray-600">•</span>
              <a
                href="#"
                className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Documentation</span>
              </a>

            </div> */}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-neutral-950">
        <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="font-geist mx-auto bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] bg-clip-text text-3xl md:text-4xl lg:text-5xl tracking-tighter text-transparent leading-tight mb-6">
            Ready to{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Get Started?
            </span>
          </h2>
          <p className="text-sm md:text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join the revolution in cryptocurrency access. Create your first temporary wallet in seconds
            and experience the perfect blend of convenience, security, and professional features.
          </p>

          {/* Primary Button with Spinning Border */}
          <span className="relative inline-block overflow-hidden rounded-full p-[1.5px]">
            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
            <div className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-gray-950 backdrop-blur-3xl">
              <a
                href="/dashboard"
                className="group inline-flex items-center justify-center rounded-full border-[1px] border-transparent bg-gradient-to-tr from-zinc-300/5 via-purple-400/20 to-transparent px-10 py-4 text-center text-white transition-colors hover:bg-transparent/90 text-lg font-medium"
              >
                Launch WalletX
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </span>
        </div>
      </section>
    </div>
  )
}

export default AboutPage