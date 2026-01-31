import React from 'react'
import { TrendingUp, BarChart3, DollarSign, Activity } from 'lucide-react'

const PriceVolumeAnalytics = ({ currentNetwork }) => {
  // Mock data for demonstration
  const mockData = {
    currentPrice: '$2,938.63',
    priceChange: '+2.45%',
    volume24h: '$11,375.2M',
    volumeChange: '-8.2%',
    marketCap: '$353.2B',
    marketCapChange: '+1.8%'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
          <TrendingUp size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Price & Volume Analytics</h1>
          <p className="text-gray-400">Real-time market data and trading insights</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-400 text-sm font-medium">Current Price</h3>
            <DollarSign size={16} className="text-green-400" />
          </div>
          <p className="text-2xl font-bold text-white mb-1">{mockData.currentPrice}</p>
          <p className="text-green-400 text-sm font-medium">{mockData.priceChange}</p>
        </div>

        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-400 text-sm font-medium">24h Trading Volume</h3>
            <BarChart3 size={16} className="text-purple-400" />
          </div>
          <p className="text-2xl font-bold text-white mb-1">{mockData.volume24h}</p>
          <p className="text-red-400 text-sm font-medium">{mockData.volumeChange}</p>
        </div>

        <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-400 text-sm font-medium">Market Cap</h3>
            <Activity size={16} className="text-blue-400" />
          </div>
          <p className="text-2xl font-bold text-white mb-1">{mockData.marketCap}</p>
          <p className="text-green-400 text-sm font-medium">{mockData.marketCapChange}</p>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white text-lg font-semibold">Price & Volume Chart</h3>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-purple-600/20 text-purple-400 border border-purple-600/30 rounded-lg text-sm">7 Days</button>
            <button className="px-3 py-1 bg-gray-600/20 text-gray-400 border border-gray-600/30 rounded-lg text-sm">30 Days</button>
            <button className="px-3 py-1 bg-gray-600/20 text-gray-400 border border-gray-600/30 rounded-lg text-sm">90 Days</button>
          </div>
        </div>
        
        {/* Chart Container */}
        <div className="h-96 bg-gray-900/50 rounded-lg border border-gray-700/30 flex items-center justify-center">
          <div className="text-center">
            <TrendingUp size={48} className="text-gray-600 mx-auto mb-4" />
            <h4 className="text-gray-400 text-lg font-medium mb-2">Chart Coming Soon</h4>
            <p className="text-gray-500 text-sm">Interactive price and volume charts will be available here</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4">
        <h3 className="text-white text-sm font-semibold mb-3">Legend</h3>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <span className="text-gray-400 text-sm">Trading Volume (Purple Line)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-gray-400 text-sm">Token Price (Green Line)</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PriceVolumeAnalytics