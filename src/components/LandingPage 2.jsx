import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, Bot, Shield, QrCode, TrendingUp, Network, RefreshCw } from 'lucide-react'
import ContactForm from './ContactForm'
import FAQ from './FAQ'
import BlockchainCarousel from './BlockchainCarousel'

// Import blockchain logos for supported networks
import polygonLogo from '../assests/polygon-matic-logo.svg'
import baseLogo from '../assests/base-logo.svg'
import sepoliaLogo from '../assests/sepolia-logo.svg'
import bnbLogo from '../assests/bnb-logo.svg'
import zetachainLogo from '../assests/zetachain-logo.svg'
import somniaLogo from '../assests/somnia.svg'
import citreaLogo from '../assests/citrea-logo.svg'
import liskLogo from '../assests/lisk-logo.svg'
function LandingPage() {
  // Core features organized by category
  const coreFeatures = [
    {
      icon: Bot,
      title: "AI-Powered Smart Contracts",
      description: "Deploy ERC-20, ERC-721, and custom contracts using natural language across all networks"
    },
    {
      icon: Shield,
      title: "Trustless Escrow System",
      description: "Smart contract-powered P2P transactions with claim/refund functionality"
    },
    {
      icon: RefreshCw,
      title: "Temporary Wallets",
      description: "Create, use, and destroy disposable wallets for maximum privacy and testing"
    },
    {
      icon: TrendingUp,
      title: "Network Analytics",
      description: "Real-time price charts, volume analytics, and market data for all networks"
    },
    {
      icon: QrCode,
      title: "QR Code Integration",
      description: "Built-in QR scanner and generator for seamless mobile transactions"
    },
    {
      icon: Network,
      title: "8 EVM Networks",
      description: "Unified experience across Base, Lisk, Polygon, Ethereum, BNB, and more"
    }
  ]

  // Supported blockchain networks - Ethereum first
  const blockchainLogos = [
    { src: sepoliaLogo, name: 'Ethereum', color: '#627EEA' },
    { src: polygonLogo, name: 'Polygon', color: '#8247E5' },
    { src: baseLogo, name: 'Base', color: '#0052FF' },
    { src: liskLogo, name: 'Lisk', color: '#4070F4' },
    { src: bnbLogo, name: 'BNB Chain', color: '#F3BA2F' },
    { src: zetachainLogo, name: 'ZetaChain', color: '#00D4AA' },
    { src: somniaLogo, name: 'Somnia', color: '#FF6B6B' },
    { src: citreaLogo, name: 'Citrea', color: '#FF6B35' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      {/* Hero Section */}
      <div className="relative w-full bg-neutral-950">
        <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

        <section className="relative z-1 mx-auto max-w-full">
          <div className="pointer-events-none absolute h-full w-full overflow-hidden opacity-30 sm:opacity-50 [perspective:200px]">
            <div className="absolute inset-0 [transform:rotateX(35deg)]">
              <div className="animate-grid [inset:0%_0px] [margin-left:-50%] [height:300vh] [width:600vw] [transform-origin:100%_0_0] [background-image:linear-gradient(to_right,rgba(255,255,255,0.15)_1px,transparent_0),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_0)] sm:[background-image:linear-gradient(to_right,rgba(255,255,255,0.25)_1px,transparent_0),linear-gradient(to_bottom,rgba(255,255,255,0.2)_1px,transparent_0)] [background-size:80px_80px] sm:[background-size:120px_120px] [background-repeat:repeat]"></div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent to-90%"></div>
          </div>

          <div className="z-10 mx-auto max-w-screen-xl gap-12 px-4 py-16 sm:py-20 md:py-28 text-gray-600 md:px-8">
            <div className="mx-auto max-w-4xl space-y-6 sm:space-y-8 text-center">
              <h1 className="font-geist group mx-auto w-fit rounded-2xl sm:rounded-3xl border-[2px] border-white/5 bg-gradient-to-tr from-zinc-300/5 via-gray-400/5 to-transparent px-3 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm text-gray-400">
                Secure Multi-Blockchain Wallet
                <ArrowRight className="ml-1 sm:ml-2 inline h-3 w-3 sm:h-4 sm:w-4 duration-300 group-hover:translate-x-1" />
              </h1>

              <h2 className="font-geist mx-auto bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] bg-clip-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tighter text-transparent leading-tight">
                Simplify{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Crypto Access
                </span>
              </h2>

              <p className="mx-auto max-w-3xl text-sm sm:text-lg text-gray-300 leading-relaxed px-4">
                Revolutionary multi-chain wallet platform with <span className="text-purple-400 font-semibold">AI-powered smart contract deployment</span>, trustless escrow system, temporary wallets, and real-time analytics across <span className='text-purple-400 font-semibold'>8 major EVM networks</span>. Deploy contracts with natural language, manage secure transactions, and access comprehensive blockchain tools - all in one platform.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4">
                {/* Primary Button - Launch WalletX */}
                <span className="relative inline-block overflow-hidden rounded-full p-[1.5px] w-full sm:w-auto">
                  <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
                  <div className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-gray-950 backdrop-blur-3xl">
                    <Link
                      to="/dashboard"
                      className="group inline-flex items-center justify-center rounded-full border-[1px] border-transparent bg-gradient-to-tr from-zinc-300/5 via-purple-400/20 to-transparent px-8 sm:px-10 py-3 sm:py-4 text-center text-white transition-colors hover:bg-transparent/90 text-sm sm:text-base font-medium w-full sm:w-auto"
                    >
                      Launch WalletX
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </span>

                {/* Secondary Button - Learn More */}
                <span className="relative inline-block overflow-hidden rounded-full p-[1.5px] w-full sm:w-auto">
                  <Link
                    to="/about"
                    className="inline-flex items-center justify-center border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-medium transition-all duration-200 text-sm sm:text-base w-full sm:w-auto bg-gray-950"
                  >
                    <span>Learn More</span>
                  </Link>
                </span>
              </div>
            </div>

            {/* Video Section */}
            <div className="mt-16 sm:mt-16 md:mt-20 px-2 sm:px-6 lg:px-8 pb-8 sm:pb-0">
              <div className="relative max-w-7xl mx-auto">
                {/* Subtle glow effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-2xl blur-2xl"></div>

                {/* Video container */}
                <div className="relative">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    controlsList="nodownload nofullscreen noremoteplayback"
                    disablePictureInPicture
                    onContextMenu={(e) => e.preventDefault()}
                    className="w-full h-auto rounded-lg sm:rounded-2xl shadow-2xl border border-neutral-700/30"
                    style={{
                      aspectRatio: 'auto'
                    }}
                  >
                    <source src="/wallet.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Blockchain Carousel Section */}
      <BlockchainCarousel />

      {/* Core Features Section */}
      <section className="relative py-20 bg-neutral-950">
        <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-geist mx-auto bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] bg-clip-text text-3xl md:text-4xl lg:text-5xl tracking-tighter text-transparent leading-tight mb-6">
              Revolutionary{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                DeFi Platform
              </span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed mb-12">
              Experience the future of blockchain with AI-powered smart contracts, trustless escrow, and seamless multi-chain operations
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {coreFeatures.map((feature, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-black/40 backdrop-blur-sm border border-neutral-800/50 rounded-2xl p-6 hover:border-neutral-700/50 transition-all duration-300 h-full group-hover:bg-black/60">
                  {/* Icon and Title in one line */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-xl  border border-neutral-700/30 group-hover:border-neutral-600/50 transition-all duration-300">
                      <feature.icon className="text-purple-400 group-hover:text-purple-300 transition-colors duration-300" size={26} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-semibold text-white font-geist group-hover:text-purple-100 transition-colors duration-300">{feature.title}</h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors duration-300">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Features Section */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="font-geist mx-auto bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] bg-clip-text text-3xl md:text-4xl lg:text-5xl tracking-tighter text-transparent leading-tight mb-6">
                Complete{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Blockchain Toolkit
                </span>
              </h2>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Professional-grade platform with advanced features for developers and users
              </p>
            </div>

            {/* Additional Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-black/40 backdrop-blur-sm border border-neutral-800/50 rounded-2xl p-6 hover:border-neutral-700/50 transition-all duration-300 h-full group-hover:bg-black/60">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-xl  border border-neutral-700/30 group-hover:border-neutral-600/50 transition-all duration-300">
                      <CheckCircle className="text-purple-400 group-hover:text-purple-300 transition-colors duration-300" size={26} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-semibold text-white font-geist group-hover:text-purple-100 transition-colors duration-300">HD Wallets</h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors duration-300">BIP39/BIP44 compliant wallet generation with secure import/export</p>
                </div>
              </div>

              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-black/40 backdrop-blur-sm border border-neutral-800/50 rounded-2xl p-6 hover:border-neutral-700/50 transition-all duration-300 h-full group-hover:bg-black/60">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-xl  border border-neutral-700/30 group-hover:border-neutral-600/50 transition-all duration-300">
                      <CheckCircle className="text-purple-400 group-hover:text-purple-300 transition-colors duration-300" size={26} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-semibold text-white font-geist group-hover:text-purple-100 transition-colors duration-300">Gas Controls</h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors duration-300">Manual gas limit and price settings for optimized transactions</p>
                </div>
              </div>

              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-black/40 backdrop-blur-sm border border-neutral-800/50 rounded-2xl p-6 hover:border-neutral-700/50 transition-all duration-300 h-full group-hover:bg-black/60">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-xl  border border-neutral-700/30 group-hover:border-neutral-600/50 transition-all duration-300">
                      <CheckCircle className="text-purple-400 group-hover:text-purple-300 transition-colors duration-300" size={26} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-semibold text-white font-geist group-hover:text-purple-100 transition-colors duration-300">Email Notifications</h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors duration-300">Real-time email alerts for transaction confirmations and updates</p>
                </div>
              </div>

              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-black/40 backdrop-blur-sm border border-neutral-800/50 rounded-2xl p-6 hover:border-neutral-700/50 transition-all duration-300 h-full group-hover:bg-black/60">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-xl  border border-neutral-700/30 group-hover:border-neutral-600/50 transition-all duration-300">
                      <CheckCircle className="text-purple-400 group-hover:text-purple-300 transition-colors duration-300" size={26} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-semibold text-white font-geist group-hover:text-purple-100 transition-colors duration-300">Faucet Access</h3>
                  </div>
                  <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-300 transition-colors duration-300">Integrated testnet faucets for easy testing across all networks</p>
                </div>
              </div>
            </div>
          </div>

          {/* Multi-Chain Ecosystem Section - Redesigned */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="font-geist mx-auto bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] bg-clip-text text-3xl md:text-4xl lg:text-5xl tracking-tighter text-transparent leading-tight mb-6">
                Multi-Chain{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Ecosystem
                </span>
              </h2>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed mb-4">
                Seamlessly interact with <span className='text-purple-500'>8 major EVM networks</span> including Ethereum, Lisk, Polygon, Base, BNB Chain, ZetaChain, Somnia, and Citrea - all from a single unified interface.
              </p>
            </div>

            {/* Network Grid - Responsive 2x4 layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-7xl mx-auto">
              {blockchainLogos.map((logo, index) => (
                <div key={index} className="group relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative bg-black/40 backdrop-blur-sm border border-neutral-800/50 rounded-2xl p-5 sm:p-6 hover:border-neutral-700/50 transition-all duration-300 h-full group-hover:bg-black/60 min-h-[140px] sm:min-h-[160px]">
                    {/* Icon and Title */}
                    <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                      <img 
                        src={logo.src} 
                        alt={logo.name}
                        className="w-12 h-12 sm:w-12 sm:h-12 object-contain group-hover:scale-110 transition-transform duration-300"
                      />
                      <h3 className="text-base sm:text-lg font-semibold text-white font-geist group-hover:text-purple-100 transition-colors duration-300">{logo.name}</h3>
                    </div>
                    <p className="text-gray-400 leading-relaxed text-xs sm:text-sm group-hover:text-gray-300 transition-colors duration-300 text-center sm:text-left">
                      {logo.name === 'Ethereum' && 'World\'s most popular smart contract platform'}
                      {logo.name === 'Polygon' && 'Leading Ethereum scaling solution with low fees'}
                      {logo.name === 'Base' && 'Coinbase L2 network for fast, low-cost transactions'}
                      {logo.name === 'Lisk' && 'Ethereum L2 for scalable blockchain applications'}
                      {logo.name === 'BNB Chain' && 'High-performance blockchain for DeFi and NFTs'}
                      {logo.name === 'ZetaChain' && 'Universal blockchain for cross-chain applications'}
                      {logo.name === 'Somnia' && 'Next-generation blockchain for gaming and metaverse'}
                      {logo.name === 'Citrea' && 'Bitcoin-powered rollup for enhanced scalability'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Bottom text */}
           
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ />

      {/* Contact Section */}
      <ContactForm />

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
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of users who trust WalletX for their cryptocurrency management needs.
          </p>

          {/* Primary Button with Spinning Border */}
          <span className="relative inline-block overflow-hidden rounded-full p-[1.5px]">
            <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
            <div className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-gray-950 backdrop-blur-3xl">
              <Link
                to="/dashboard"
                className="group inline-flex items-center justify-center rounded-full border-[1px] border-transparent bg-gradient-to-tr from-zinc-300/5 via-purple-400/20 to-transparent px-10 py-4 text-center text-white transition-colors hover:bg-transparent/90 text-lg font-medium"
              >
                Start Using WalletX
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </span>
        </div>
      </section>
    </div>
  )
}

export default LandingPage