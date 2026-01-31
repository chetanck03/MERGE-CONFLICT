/**
 * Transaction Handler - Execute and manage transactions
 */

import blockchainService from '../blockchainService'

export class TransactionHandler {
  /**
   * Execute pending transaction
   */
  static async executeTransaction(pendingTransaction, walletData) {
    if (!pendingTransaction) {
      return "No pending transaction to execute."
    }

    if (!walletData?.privateKey) {
      return "Cannot execute transaction: Private key not available."
    }

    const { amount, address, network } = pendingTransaction

    try {
      const result = await blockchainService.sendTransaction(
        walletData.privateKey,
        address,
        amount,
        network || walletData.network
      )

      if (result.success) {
        this.triggerBalanceRefresh()

        const { getNetworkConfig } = await import('../../../lib/networks')
        const networkConfig = getNetworkConfig(network || walletData.network, 'testnet')
        const explorerUrl = networkConfig?.explorerUrl || 'https://sepolia.basescan.org'
        const txUrl = `${explorerUrl}/tx/${result.transactionHash}`

        return `✅ Transaction Sent Successfully!

Transaction Hash:
${result.transactionHash}

View on Block Explorer:
${txUrl}

Transaction Details:
• From: ${result.from.slice(0, 8)}...${result.from.slice(-6)}
• To: ${result.to.slice(0, 8)}...${result.to.slice(-6)}
• Amount: ${result.value} ETH
• Nonce: ${result.nonce}
• Network: ${networkConfig?.name || network}

Status: Broadcasted to network ✓
Your balance will update shortly (refreshing now...).

Click the link above to view your transaction proof on the blockchain explorer.`
      } else {
        return `❌ Transaction Failed

Error: ${result.error}

Please check:
• Sufficient balance for amount + gas
• Valid recipient address
• Network connection

Would you like to try again?`
      }
    } catch (error) {
      return `❌ Transaction Failed

Error: ${error.message}

The transaction could not be completed. Please try again or contact support if the issue persists.`
    }
  }

  /**
   * Trigger balance refresh in sidebar
   */
  static triggerBalanceRefresh() {
    const event = new CustomEvent('refreshBalance', {
      detail: { timestamp: Date.now() }
    })
    window.dispatchEvent(event)
  }
}
