/**
 * Context Data Gatherer - Fetch real blockchain and market data
 */

import blockchainService from '../blockchainService'
import marketService from '../marketService'

export class ContextGatherer {
  /**
   * Gather real data based on intent
   */
  static async gatherContextData(intent, walletData) {
    const data = {}

    try {
      // Get balance data
      if (intent.type === 'balance_check' || intent.type === 'send_transaction') {
        await this.gatherBalanceData(data, walletData)
      }

      // Get network data
      if (intent.type === 'network_info' || intent.type === 'send_transaction') {
        await this.gatherNetworkData(data, walletData)
      }

      // Get price data
      if (intent.type === 'price_check') {
        await this.gatherPriceData(data, intent)
      }

      // Estimate gas for transactions
      if (intent.type === 'send_transaction' && intent.params?.amount && intent.params?.address) {
        await this.gatherGasEstimate(data, intent, walletData)
      }

    } catch (error) {
      console.error('Error gathering context data:', error)
    }

    return data
  }

  /**
   * Gather balance data
   */
  static async gatherBalanceData(data, walletData) {
    if (walletData?.publicKey && walletData?.network) {
      console.log('🔍 Fetching balance for:', walletData.publicKey, 'on', walletData.network)
      const balanceData = await blockchainService.getWalletBalance(
        walletData.publicKey,
        walletData.network
      )
      
      console.log('💰 Balance data received:', balanceData)
      
      if (balanceData.success) {
        const usdData = await marketService.calculateUSDValue(
          balanceData.balance,
          balanceData.symbol
        )
        
        console.log('💵 USD value calculated:', usdData)
        
        data.balance = {
          ...balanceData,
          usdValue: usdData.success ? usdData.usdValue : '0.00'
        }
        
        console.log('✅ Final balance data:', data.balance)
      } else {
        console.log('❌ Balance fetch failed:', balanceData.error)
      }
    } else {
      console.log('⚠️ Missing wallet data:', { publicKey: walletData?.publicKey, network: walletData?.network })
    }
  }

  /**
   * Gather network data
   */
  static async gatherNetworkData(data, walletData) {
    if (walletData?.network) {
      const networkData = await blockchainService.getNetworkInfo(walletData.network)
      if (networkData.success) {
        data.network = networkData
      }
    }
  }

  /**
   * Gather price data
   */
  static async gatherPriceData(data, intent) {
    const tokens = intent.params?.tokens || ['ETH']
    const priceData = await marketService.getMultipleTokenPrices(tokens)
    if (priceData.success) {
      data.prices = priceData.tokens
    }
  }

  /**
   * Gather gas estimate
   */
  static async gatherGasEstimate(data, intent, walletData) {
    if (walletData?.publicKey && walletData?.network) {
      const gasEstimate = await blockchainService.estimateGas(
        walletData.publicKey,
        intent.params.address,
        intent.params.amount,
        walletData.network
      )
      if (gasEstimate.success) {
        data.gasEstimate = gasEstimate
      }
    }
  }
}
