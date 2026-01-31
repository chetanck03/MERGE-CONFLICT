/**
 * Blockchain Service - Real blockchain data and transactions
 * Handles all direct blockchain interactions
 */

import { ethers } from 'ethers'
import { getEVMBalance, getEVMProvider, sendEVMTransaction } from '../../lib/evmWalletUtils'
import { getNetworkConfig } from '../../lib/networks'

class BlockchainService {
  /**
   * Get wallet balance with full details
   */
  async getWalletBalance(walletAddress, network = 'base') {
    try {
      const balance = await getEVMBalance(network, 'testnet', walletAddress)
      const networkConfig = getNetworkConfig(network, 'testnet')
      
      return {
        success: true,
        balance: parseFloat(balance).toFixed(6),
        balanceWei: ethers.parseEther(balance).toString(),
        symbol: networkConfig?.symbol || 'ETH',
        network: networkConfig?.name || network,
        networkId: network,
        address: walletAddress
      }
    } catch (error) {
      console.error('Balance fetch error:', error)
      return {
        success: false,
        error: error.message,
        balance: '0.000000'
      }
    }
  }

  /**
   * Get complete network information
   */
  async getNetworkInfo(network = 'base') {
    try {
      const provider = getEVMProvider(network, 'testnet')
      if (!provider) {
        throw new Error('Provider not available')
      }

      const [blockNumber, feeData, networkData] = await Promise.all([
        provider.getBlockNumber(),
        provider.getFeeData(),
        provider.getNetwork()
      ])

      const networkConfig = getNetworkConfig(network, 'testnet')
      
      const gasPrice = feeData.gasPrice ? 
        (Number(feeData.gasPrice) / 1e9).toFixed(2) : 
        'N/A'
      
      const maxFeePerGas = feeData.maxFeePerGas ? 
        (Number(feeData.maxFeePerGas) / 1e9).toFixed(2) : 
        null

      return {
        success: true,
        blockNumber: blockNumber,
        gasPrice: gasPrice,
        gasPriceGwei: gasPrice,
        maxFeePerGas: maxFeePerGas,
        chainId: Number(networkData.chainId),
        networkName: networkConfig?.name || network,
        rpcUrl: networkConfig?.rpcUrl,
        explorerUrl: networkConfig?.explorerUrl,
        faucetUrl: networkConfig?.faucetUrl,
        symbol: networkConfig?.symbol || 'ETH'
      }
    } catch (error) {
      console.error('Network info error:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Get transaction history (simplified - would need indexer in production)
   */
  async getTransactionHistory(walletAddress, network = 'base', limit = 10) {
    try {
      const provider = getEVMProvider(network, 'testnet')
      if (!provider) {
        throw new Error('Provider not available')
      }

      // Note: This is a simplified version
      // In production, you'd use an indexer like Etherscan API or The Graph
      const currentBlock = await provider.getBlockNumber()
      
      return {
        success: true,
        transactions: [],
        currentBlock: currentBlock,
        message: 'Transaction history requires indexer integration'
      }
    } catch (error) {
      console.error('Transaction history error:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Estimate gas for transaction
   */
  async estimateGas(from, to, amount, network = 'base') {
    try {
      const provider = getEVMProvider(network, 'testnet')
      if (!provider) {
        throw new Error('Provider not available')
      }

      const gasEstimate = await provider.estimateGas({
        from: from,
        to: to,
        value: ethers.parseEther(amount.toString())
      })

      const feeData = await provider.getFeeData()
      const gasPrice = feeData.gasPrice || ethers.parseUnits('20', 'gwei')
      
      const gasCost = gasEstimate * gasPrice
      const gasCostEth = ethers.formatEther(gasCost)

      return {
        success: true,
        gasLimit: gasEstimate.toString(),
        gasPrice: ethers.formatUnits(gasPrice, 'gwei'),
        gasCost: gasCostEth,
        totalCost: (parseFloat(amount) + parseFloat(gasCostEth)).toFixed(6)
      }
    } catch (error) {
      console.error('Gas estimation error:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Send transaction (requires private key)
   */
  async sendTransaction(privateKey, to, amount, network = 'base', gasLimit = '21000') {
    try {
      if (!privateKey) {
        throw new Error('Private key required for sending transactions')
      }

      const txResponse = await sendEVMTransaction(
        network,
        'testnet',
        privateKey,
        to,
        amount.toString(),
        gasLimit
      )

      return {
        success: true,
        transactionHash: txResponse.hash,
        from: txResponse.from,
        to: txResponse.to,
        value: ethers.formatEther(txResponse.value),
        gasLimit: txResponse.gasLimit.toString(),
        nonce: txResponse.nonce
      }
    } catch (error) {
      console.error('Transaction error:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Validate Ethereum address
   */
  isValidAddress(address) {
    try {
      return ethers.isAddress(address)
    } catch {
      return false
    }
  }

  /**
   * Get block details
   */
  async getBlock(blockNumber, network = 'base') {
    try {
      const provider = getEVMProvider(network, 'testnet')
      if (!provider) {
        throw new Error('Provider not available')
      }

      const block = await provider.getBlock(blockNumber)
      
      return {
        success: true,
        number: block.number,
        hash: block.hash,
        timestamp: block.timestamp,
        transactions: block.transactions.length,
        gasUsed: block.gasUsed.toString(),
        gasLimit: block.gasLimit.toString(),
        miner: block.miner
      }
    } catch (error) {
      console.error('Block fetch error:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }
}

export default new BlockchainService()
