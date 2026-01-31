/**
 * Response Formatters - Format responses for different intent types
 */

import marketService from '../marketService'
import blockchainService from '../blockchainService'

export class ResponseFormatters {
  /**
   * Format balance response
   */
  static formatBalanceResponse(data, walletData) {
    if (!data.balance || !data.balance.success) {
      return "I couldn't fetch your balance. Please check your wallet connection."
    }

    const b = data.balance
    return `Wallet Balance

${b.balance} ${b.symbol}
USD Value: ${b.usdValue}
Network: ${b.network}

Wallet Details:
• Address: ${walletData.publicKey.slice(0, 8)}...${walletData.publicKey.slice(-6)}
• Can Sign: ${walletData.privateKey ? 'Yes' : 'No'}
• Type: ${walletData.privateKey ? 'Full Control' : 'View-Only'}

${!walletData.privateKey ? '\nNote: View-only wallet. Import with private key to enable transactions.' : 'Ready to send transactions!'}`
  }

  /**
   * Format price response
   */
  static formatPriceResponse(data) {
    if (!data.prices || data.prices.length === 0) {
      return "I couldn't fetch price data. Please try again."
    }

    const responses = data.prices.map(token => {
      if (!token.success) {
        return `${token.symbol}: Data not available`
      }

      const change = parseFloat(token.change24h)
      const changeSymbol = change >= 0 ? '+' : ''
      
      return `${token.symbol} Market Data

Price: ${token.price}
24h Change: ${changeSymbol}${token.change24h}%
24h Volume: ${marketService.formatNumber(token.volume24h)}
Market Cap: ${marketService.formatNumber(token.marketCap)}`
    })

    return responses.join('\n\n') + '\n\nReal-time market data'
  }

  /**
   * Format network response
   */
  static formatNetworkResponse(data) {
    if (!data.network || !data.network.success) {
      return "I couldn't fetch network information. Please check your connection."
    }

    const n = data.network
    return `${n.networkName} Network Status

Latest Block: #${n.blockNumber.toLocaleString()}
Gas Price: ${n.gasPrice} Gwei
Chain ID: ${n.chainId}
Symbol: ${n.symbol}

Explorer: ${n.explorerUrl}
${n.faucetUrl ? `Faucet: ${n.faucetUrl}` : ''}

Network is operational and healthy.`
  }

  /**
   * Format transaction response
   */
  static formatTransactionResponse(intent, data, walletData) {
    if (!walletData?.privateKey) {
      return `Transaction Not Available

Your wallet is view-only. To send transactions:
• Import wallet with private key
• Ensure sufficient balance
• Have gas fees available

Would you like help importing your wallet?`
    }

    const { amount, address } = intent.params || {}
    
    if (!amount || !address) {
      return `Transaction Ready

To send a transaction, please specify:
• Amount to send (e.g., "0.1 ETH")
• Recipient address (0x...)

Example: "Send 0.1 ETH to 0x123..."

I'll help you estimate gas fees and confirm details.`
    }

    if (!blockchainService.isValidAddress(address)) {
      return `Invalid Address

The address "${address}" is not valid. Please provide a valid Ethereum address starting with 0x.`
    }

    if (!data.balance || parseFloat(data.balance.balance) < parseFloat(amount)) {
      return `Insufficient Balance

You're trying to send ${amount} ${data.balance?.symbol || 'ETH'}
Your balance: ${data.balance?.balance || '0'} ${data.balance?.symbol || 'ETH'}

You don't have enough funds for this transaction.`
    }

    const gas = data.gasEstimate
    if (gas && gas.success) {
      return {
        message: `Transaction Ready

Amount: ${amount} ${data.balance.symbol}
To: ${address.slice(0, 8)}...${address.slice(-6)}
Gas Fee: ~${gas.gasCost} ${data.balance.symbol} (${gas.gasPrice} Gwei)
Total Cost: ~${gas.totalCost} ${data.balance.symbol}

Your Balance: ${data.balance.balance} ${data.balance.symbol}

Would you like me to proceed with this transaction?
Reply "yes" to confirm or "no" to cancel.`,
        pendingTransaction: {
          amount: amount,
          address: address,
          network: walletData.network,
          gasEstimate: gas
        }
      }
    }

    return `Transaction Details

Amount: ${amount} ${data.balance?.symbol || 'ETH'}
To: ${address}

Estimating gas fees...
Please confirm if you'd like to proceed.`
  }

  /**
   * Format wallet details response
   */
  static formatWalletDetailsResponse(walletData, contextData) {
    if (!walletData) {
      return "No wallet connected. Please connect a wallet to view details."
    }

    const balance = contextData.balance
    const network = contextData.network

    return `Wallet Details

Address: ${walletData.publicKey}
Short: ${walletData.publicKey.slice(0, 8)}...${walletData.publicKey.slice(-6)}
Network: ${walletData.network || 'base'}
Type: ${walletData.privateKey ? 'Full Control' : 'View-Only'}

${balance ? `Balance: ${balance.balance} ${balance.symbol} (${balance.usdValue})` : ''}
${network ? `Current Block: #${network.blockNumber}` : ''}

Capabilities:
${walletData.privateKey ? '✓' : '✗'} Send transactions
${walletData.privateKey ? '✓' : '✗'} Sign messages
${walletData.privateKey ? '✓' : '✗'} Interact with DeFi
${walletData.seedPhrase ? '✓' : '✗'} Seed phrase backup`
  }

  /**
   * Format general response
   */
  static formatGeneralResponse(walletData) {
    return `Hello! I'm WalletX AI, your blockchain assistant.

I can help you with:
• Check wallet balance (real-time)
• View token prices (live data)
• Monitor network status
• Send transactions ${walletData?.privateKey ? '(enabled)' : '(requires private key)'}
• Estimate gas fees
• Create & deploy smart contracts
• Mint NFTs from deployed contracts
• Get contract details and market data
• Provide blockchain insights

${walletData ? `Connected to ${walletData.network || 'base'} network` : 'No wallet connected'}

What would you like to do?`
  }
}
