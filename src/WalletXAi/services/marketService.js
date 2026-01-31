/**
 * Market Service - Real-time market data from CoinGecko
 * Handles all price, market cap, and trading data
 */

class MarketService {
  constructor() {
    this.apiKey = import.meta.env.VITE_COINGECKO_API_KEY
    this.baseUrl = 'https://api.coingecko.com/api/v3'
    
    // Token ID mapping
    this.tokenMap = {
      'ETH': 'ethereum',
      'MATIC': 'matic-network',
      'BNB': 'binancecoin',
      'ZETA': 'zetachain',
      'STT': 'somnia',
      'cBTC': 'bitcoin',
      'USDC': 'usd-coin',
      'USDT': 'tether',
      'DAI': 'dai'
    }
  }

  /**
   * Get current price for a token
   */
  async getTokenPrice(symbol) {
    try {
      const coinId = this.tokenMap[symbol.toUpperCase()] || 'ethereum'
      
      const response = await fetch(
        `${this.baseUrl}/simple/price?ids=${coinId}&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true&include_market_cap=true`,
        {
          headers: this.apiKey ? {
            'X-CG-Demo-API-Key': this.apiKey
          } : {}
        }
      )

      if (!response.ok) {
        throw new Error('Failed to fetch price data')
      }

      const data = await response.json()
      const tokenData = data[coinId]

      if (!tokenData) {
        throw new Error(`Price data not available for ${symbol}`)
      }

      return {
        success: true,
        symbol: symbol.toUpperCase(),
        price: tokenData.usd?.toFixed(2) || 'N/A',
        priceRaw: tokenData.usd || 0,
        change24h: tokenData.usd_24h_change?.toFixed(2) || '0.00',
        change24hRaw: tokenData.usd_24h_change || 0,
        volume24h: tokenData.usd_24h_vol || 0,
        marketCap: tokenData.usd_market_cap || 0,
        lastUpdated: new Date().toISOString()
      }
    } catch (error) {
      console.error('Price fetch error:', error)
      return {
        success: false,
        error: error.message,
        symbol: symbol.toUpperCase()
      }
    }
  }

  /**
   * Get prices for multiple tokens
   */
  async getMultipleTokenPrices(symbols) {
    try {
      const coinIds = symbols
        .map(s => this.tokenMap[s.toUpperCase()])
        .filter(Boolean)
        .join(',')

      if (!coinIds) {
        throw new Error('No valid tokens provided')
      }

      const response = await fetch(
        `${this.baseUrl}/simple/price?ids=${coinIds}&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true&include_market_cap=true`,
        {
          headers: this.apiKey ? {
            'X-CG-Demo-API-Key': this.apiKey
          } : {}
        }
      )

      if (!response.ok) {
        throw new Error('Failed to fetch price data')
      }

      const data = await response.json()
      
      const results = symbols.map(symbol => {
        const coinId = this.tokenMap[symbol.toUpperCase()]
        const tokenData = data[coinId]

        if (!tokenData) {
          return {
            success: false,
            symbol: symbol.toUpperCase(),
            error: 'Data not available'
          }
        }

        return {
          success: true,
          symbol: symbol.toUpperCase(),
          price: tokenData.usd?.toFixed(2) || 'N/A',
          priceRaw: tokenData.usd || 0,
          change24h: tokenData.usd_24h_change?.toFixed(2) || '0.00',
          change24hRaw: tokenData.usd_24h_change || 0,
          volume24h: tokenData.usd_24h_vol || 0,
          marketCap: tokenData.usd_market_cap || 0
        }
      })

      return {
        success: true,
        tokens: results,
        lastUpdated: new Date().toISOString()
      }
    } catch (error) {
      console.error('Multiple prices fetch error:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Calculate USD value for token amount
   */
  async calculateUSDValue(amount, symbol) {
    try {
      const priceData = await this.getTokenPrice(symbol)
      
      if (!priceData.success) {
        return {
          success: false,
          error: priceData.error
        }
      }

      const usdValue = parseFloat(amount) * priceData.priceRaw

      return {
        success: true,
        amount: amount,
        symbol: symbol.toUpperCase(),
        price: priceData.price,
        usdValue: usdValue.toFixed(2),
        usdValueRaw: usdValue
      }
    } catch (error) {
      console.error('USD calculation error:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Get detailed market data for a token
   */
  async getDetailedMarketData(symbol) {
    try {
      const coinId = this.tokenMap[symbol.toUpperCase()] || 'ethereum'
      
      const response = await fetch(
        `${this.baseUrl}/coins/${coinId}?localization=false&tickers=false&community_data=false&developer_data=false`,
        {
          headers: this.apiKey ? {
            'X-CG-Demo-API-Key': this.apiKey
          } : {}
        }
      )

      if (!response.ok) {
        throw new Error('Failed to fetch detailed market data')
      }

      const data = await response.json()

      return {
        success: true,
        symbol: symbol.toUpperCase(),
        name: data.name,
        price: data.market_data?.current_price?.usd?.toFixed(2) || 'N/A',
        marketCap: data.market_data?.market_cap?.usd || 0,
        volume24h: data.market_data?.total_volume?.usd || 0,
        change24h: data.market_data?.price_change_percentage_24h?.toFixed(2) || '0.00',
        change7d: data.market_data?.price_change_percentage_7d?.toFixed(2) || '0.00',
        change30d: data.market_data?.price_change_percentage_30d?.toFixed(2) || '0.00',
        high24h: data.market_data?.high_24h?.usd?.toFixed(2) || 'N/A',
        low24h: data.market_data?.low_24h?.usd?.toFixed(2) || 'N/A',
        circulatingSupply: data.market_data?.circulating_supply || 0,
        totalSupply: data.market_data?.total_supply || 0,
        maxSupply: data.market_data?.max_supply || null,
        ath: data.market_data?.ath?.usd?.toFixed(2) || 'N/A',
        atl: data.market_data?.atl?.usd?.toFixed(2) || 'N/A',
        lastUpdated: data.last_updated
      }
    } catch (error) {
      console.error('Detailed market data error:', error)
      return {
        success: false,
        error: error.message,
        symbol: symbol.toUpperCase()
      }
    }
  }

  /**
   * Get trending tokens
   */
  async getTrendingTokens() {
    try {
      const response = await fetch(
        `${this.baseUrl}/search/trending`,
        {
          headers: this.apiKey ? {
            'X-CG-Demo-API-Key': this.apiKey
          } : {}
        }
      )

      if (!response.ok) {
        throw new Error('Failed to fetch trending tokens')
      }

      const data = await response.json()

      return {
        success: true,
        trending: data.coins.slice(0, 10).map(coin => ({
          symbol: coin.item.symbol,
          name: coin.item.name,
          rank: coin.item.market_cap_rank,
          priceChange24h: coin.item.data?.price_change_percentage_24h?.usd?.toFixed(2) || '0.00'
        }))
      }
    } catch (error) {
      console.error('Trending tokens error:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Format large numbers for display
   */
  formatNumber(num) {
    if (!num || num === 0) return '0'
    
    const number = parseFloat(num)
    if (number >= 1e12) return (number / 1e12).toFixed(2) + 'T'
    if (number >= 1e9) return (number / 1e9).toFixed(2) + 'B'
    if (number >= 1e6) return (number / 1e6).toFixed(2) + 'M'
    if (number >= 1e3) return (number / 1e3).toFixed(2) + 'K'
    return number.toFixed(2)
  }

  /**
   * Get supported tokens list
   */
  getSupportedTokens() {
    return Object.keys(this.tokenMap)
  }
}

export default new MarketService()
