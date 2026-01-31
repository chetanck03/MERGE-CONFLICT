/**
 * Helper utilities for AI Service
 */

export class Helpers {
  /**
   * Check if text contains any keywords
   */
  static containsAny(text, keywords) {
    return keywords.some(keyword => text.includes(keyword))
  }

  /**
   * Extract amount from text
   */
  static extractAmount(text) {
    const match = text.match(/(\d+\.?\d*)\s*(eth|matic|bnb|zeta)?/i)
    return match ? match[1] : null
  }

  /**
   * Extract Ethereum address from text
   */
  static extractAddress(text) {
    const match = text.match(/(0x[a-fA-F0-9]{40})/)
    return match ? match[1] : null
  }

  /**
   * Extract number from text
   */
  static extractNumber(text) {
    const match = text.match(/\b(\d+)\b/)
    return match ? parseInt(match[1]) : null
  }

  /**
   * Extract token symbols from text
   */
  static extractTokens(text) {
    const tokens = ['ETH', 'MATIC', 'BNB', 'ZETA', 'USDC', 'USDT', 'DAI']
    return tokens.filter(token => text.toUpperCase().includes(token))
  }

  /**
   * Check if message is a confirmation
   */
  static isConfirmation(message) {
    const lower = message.toLowerCase().trim()
    const confirmations = ['yes', 'y', 'confirm', 'proceed', 'ok', 'okay', 'sure', 'go ahead', 'deploy', 'do it', 'yes deploy', 'deploy it', 'yes deploy it']
    const containsYesDeploy = lower.includes('yes') && lower.includes('deploy')
    const isConfirm = confirmations.includes(lower) || containsYesDeploy
    console.log('🔍 Checking confirmation:', message, '→', isConfirm)
    return isConfirm
  }

  /**
   * Check if message is a cancellation
   */
  static isCancellation(message) {
    const lower = message.toLowerCase().trim()
    return ['no', 'n', 'cancel', 'stop', 'abort', 'nevermind', 'never mind'].includes(lower)
  }
}
