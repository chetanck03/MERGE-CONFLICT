/**
 * Intent Analysis - Understand user intent from messages
 */

import intentRecognitionService from '../intentRecognitionService'
import { Helpers } from './helpers'

export class IntentAnalyzer {
  /**
   * Analyze user intent from message (enhanced with smart recognition)
   */
  static analyzeIntent(message, walletData, textAnalysis = null) {
    const lower = message.toLowerCase()
    
    console.log('🔍 Analyzing intent for message:', message)
    console.log('🔍 Lowercase message:', lower)
    
    // PRIORITY CHECK: Always check for contract creation first (highest priority)
    // Check for custom contract patterns (voting, escrow, etc.)
    const customContractKeywords = [
      'voting', 'vote', 'escrow', 'multisig', 'multi-sig', 'auction', 
      'lottery', 'staking', 'stake', 'vesting', 'timelock', 'time lock',
      'governance', 'dao', 'crowdfunding', 'crowdsale', 'ico',
      'marketplace', 'exchange', 'swap', 'liquidity', 'pool',
      'write contract', 'write smart contract', 'generate contract',
      'build contract', 'smart contract for', 'contract for'
    ]
    
    const hasCustomKeyword = customContractKeywords.some(keyword => lower.includes(keyword))
    const hasWriteOrCreate = lower.includes('write') || lower.includes('create') || lower.includes('build') || lower.includes('generate')
    const hasContractWord = lower.includes('contract')
    
    if (hasCustomKeyword || (hasWriteOrCreate && hasContractWord && !lower.includes('token') && !lower.includes('nft'))) {
      console.log('✅ Detected custom contract creation')
      return {
        type: 'contract_creation',
        confidence: 0.95,
        requiresBlockchain: true,
        requiresPrivateKey: true,
        params: { description: message, isCustom: true }
      }
    }
    
    // Check for ERC-20 token patterns - more flexible matching
    const hasERC20 = lower.includes('erc-20') || lower.includes('erc20')
    const hasToken = lower.includes('token')
    const hasCreate = lower.includes('create')
    
    if ((hasERC20 || (hasToken && hasCreate)) && !lower.includes('nft')) {
      console.log('✅ Detected ERC-20 token creation')
      return {
        type: 'contract_creation',
        confidence: 0.95,
        requiresBlockchain: true,
        requiresPrivateKey: true,
        params: { description: message }
      }
    }
    
    if (Helpers.containsAny(lower, ['create nft', 'deploy nft', 'nft collection', 'erc-721', 'erc721', 'erc-1155', 'erc1155'])) {
      console.log('✅ Detected NFT creation')
      return {
        type: 'contract_creation',
        confidence: 0.95,
        requiresBlockchain: true,
        requiresPrivateKey: true,
        params: { description: message }
      }
    }
    
    // Use smart intent recognition if available
    if (textAnalysis && textAnalysis.intent) {
      return this.mapSmartIntent(textAnalysis, message)
    }
    
    // Fallback to basic pattern matching
    return this.basicPatternMatching(message, lower)
  }

  /**
   * Map smart intent to our intent types
   */
  static mapSmartIntent(textAnalysis, message) {
    const smartIntent = textAnalysis.intent
    
    switch (smartIntent.type) {
      case 'balance':
        return {
          type: 'balance_check',
          confidence: smartIntent.confidence,
          requiresBlockchain: true,
          requiresPrivateKey: false
        }
      
      case 'price':
        return {
          type: 'price_check',
          confidence: smartIntent.confidence,
          requiresBlockchain: false,
          requiresPrivateKey: false,
          params: { tokens: textAnalysis.tokens || ['ETH'] }
        }
      
      case 'send':
        return {
          type: 'send_transaction',
          confidence: smartIntent.confidence,
          requiresBlockchain: true,
          requiresPrivateKey: true,
          params: {
            amount: textAnalysis.amount,
            address: textAnalysis.address
          }
        }
      
      case 'network':
        return {
          type: 'network_info',
          confidence: smartIntent.confidence,
          requiresBlockchain: true,
          requiresPrivateKey: false
        }
      
      case 'help':
        return {
          type: 'general_help',
          confidence: smartIntent.confidence,
          requiresBlockchain: false,
          requiresPrivateKey: false
        }
      
      case 'contract':
        return {
          type: 'contract_creation',
          confidence: smartIntent.confidence,
          requiresBlockchain: true,
          requiresPrivateKey: true,
          params: {
            description: message,
            tokens: textAnalysis.tokens
          }
        }
      
      case 'contractInfo':
        return {
          type: 'contract_info',
          confidence: smartIntent.confidence,
          requiresBlockchain: true,
          requiresPrivateKey: false,
          params: {
            address: textAnalysis.address
          }
        }
      
      default:
        return {
          type: 'general',
          confidence: 0.6,
          requiresBlockchain: false,
          requiresPrivateKey: false
        }
    }
  }

  /**
   * Basic pattern matching for intent detection
   */
  static basicPatternMatching(message, lower) {
    if (Helpers.containsAny(lower, ['balance', 'how much', 'funds', 'money', 'wallet'])) {
      return {
        type: 'balance_check',
        confidence: 0.95,
        requiresBlockchain: true,
        requiresPrivateKey: false
      }
    }

    if (Helpers.containsAny(lower, ['send', 'transfer', 'pay'])) {
      const amount = Helpers.extractAmount(message)
      const address = Helpers.extractAddress(message)
      
      return {
        type: 'send_transaction',
        confidence: 0.9,
        requiresBlockchain: true,
        requiresPrivateKey: true,
        params: { amount, address }
      }
    }

    if (Helpers.containsAny(lower, ['price', 'cost', 'worth', 'value', 'market'])) {
      const tokens = Helpers.extractTokens(message)
      
      return {
        type: 'price_check',
        confidence: 0.9,
        requiresBlockchain: false,
        requiresPrivateKey: false,
        params: { tokens: tokens.length > 0 ? tokens : ['ETH'] }
      }
    }

    if (Helpers.containsAny(lower, ['network', 'gas', 'block', 'chain', 'status'])) {
      return {
        type: 'network_info',
        confidence: 0.9,
        requiresBlockchain: true,
        requiresPrivateKey: false
      }
    }

    if (Helpers.containsAny(lower, ['details', 'info', 'address', 'show', 'tell me about'])) {
      return {
        type: 'wallet_details',
        confidence: 0.8,
        requiresBlockchain: false,
        requiresPrivateKey: false
      }
    }

    if (Helpers.containsAny(lower, ['contract', 'deploy', 'create token', 'erc20', 'erc-20', 'nft', 'erc721'])) {
      const address = Helpers.extractAddress(message)
      
      if (address) {
        return {
          type: 'contract_info',
          confidence: 0.9,
          requiresBlockchain: true,
          requiresPrivateKey: false,
          params: { address }
        }
      } else {
        return {
          type: 'contract_creation',
          confidence: 0.85,
          requiresBlockchain: true,
          requiresPrivateKey: true,
          params: { description: message }
        }
      }
    }

    if (Helpers.containsAny(lower, ['mint', 'mint nft', 'mint token'])) {
      const address = Helpers.extractAddress(message)
      const quantity = Helpers.extractNumber(message) || 1
      
      if (address) {
        return {
          type: 'mint_nft',
          confidence: 0.9,
          requiresBlockchain: true,
          requiresPrivateKey: true,
          params: { 
            contractAddress: address,
            quantity 
          }
        }
      } else {
        return {
          type: 'mint_nft_needs_address',
          confidence: 0.8,
          requiresBlockchain: false,
          requiresPrivateKey: false,
          params: { quantity }
        }
      }
    }

    return {
      type: 'general',
      confidence: 0.6,
      requiresBlockchain: false,
      requiresPrivateKey: false
    }
  }
}
