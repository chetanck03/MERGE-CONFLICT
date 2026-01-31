/**
 * Intent Recognition Service - Smart text understanding
 * Handles typos, misspellings, and fuzzy matching
 */

class IntentRecognitionService {
  constructor() {
    // Common command patterns with variations and typos
    this.commandPatterns = {
      balance: {
        keywords: [
          'balance', 'balence', 'balanc', 'ballance', 'balnce',
          'wallet', 'walet', 'wallt', 'walett',
          'funds', 'fund', 'money', 'mony', 'cash',
          'how much', 'howmuch', 'how many',
          'show me', 'showme', 'tell me', 'tellme',
          'check', 'chek', 'chck', 'chec'
        ],
        phrases: [
          'check balance', 'chek balance', 'check balence',
          'my balance', 'my balence', 'my wallet',
          'wallet balance', 'walet balance',
          'how much do i have', 'how much i have',
          'show balance', 'show my balance'
        ]
      },
      
      price: {
        keywords: [
          'price', 'pric', 'prce', 'priice',
          'cost', 'cst', 'coost',
          'worth', 'wrth', 'wort',
          'value', 'valu', 'vlue',
          'market', 'markt', 'mrket',
          'rate', 'rat', 'rte'
        ],
        phrases: [
          'eth price', 'eth pric', 'eth cost',
          'price of eth', 'pric of eth',
          'what is eth', 'whats eth', 'what eth',
          'how much is eth', 'how much eth',
          'market price', 'market data'
        ]
      },
      
      send: {
        keywords: [
          'send', 'snd', 'sen', 'seend',
          'transfer', 'tranfer', 'trasfer', 'transfr',
          'pay', 'py', 'pai',
          'give', 'giv', 'gve'
        ],
        phrases: [
          'send eth', 'send money', 'send funds',
          'transfer eth', 'transfer money',
          'pay to', 'send to', 'transfer to'
        ]
      },
      
      network: {
        keywords: [
          'network', 'netwrk', 'netwerk', 'ntwrk',
          'gas', 'gs', 'gass',
          'fee', 'fe', 'fees',
          'block', 'blok', 'blck',
          'chain', 'chn', 'chian',
          'status', 'staus', 'sttus'
        ],
        phrases: [
          'network status', 'network info',
          'gas price', 'gas fee', 'gas cost',
          'check network', 'show network',
          'blockchain status'
        ]
      },
      
      help: {
        keywords: [
          'help', 'hlp', 'halp', 'heelp',
          'what', 'wht', 'wat',
          'how', 'hw', 'hwo',
          'can you', 'canyou', 'can u',
          'explain', 'explan', 'explin',
          'tell', 'tel', 'tll',
          'hey', 'hi', 'hello', 'helo', 'hii', 'heyy', 'heyyy',
          'yo', 'sup', 'wassup', 'whatsup',
          'man', 'bro', 'dude', 'mate'
        ],
        phrases: [
          'what can you do', 'what can u do',
          'help me', 'help pls', 'help please',
          'how to', 'how do i', 'how can i',
          'tell me about', 'explain this',
          'hey man', 'hi there', 'hello there',
          'whats up', 'what up', 'sup man'
        ]
      },
      
      contract: {
        keywords: [
          'contract', 'contrct', 'contrat', 'cntract',
          'smart contract', 'smartcontract',
          'deploy', 'deploi', 'dploy',
          'create', 'crete', 'creat',
          'generate', 'genrate', 'generete',
          'write', 'writ', 'wrte', 'build',
          'token', 'tokn', 'tken',
          'erc20', 'erc-20', 'erc 20',
          'nft', 'nfts', 'erc721', 'erc-721',
          'voting', 'vote', 'escrow', 'escrw',
          'multisig', 'multi-sig', 'multisign',
          'auction', 'aucton', 'bid',
          'lottery', 'lotry', 'raffle',
          'staking', 'stake', 'stak',
          'vesting', 'vest', 'vestng',
          'timelock', 'time lock', 'timelck',
          'governance', 'govern', 'dao',
          'crowdfunding', 'crowdsale', 'ico',
          'marketplace', 'market', 'exchange',
          'swap', 'swp', 'liquidity', 'pool'
        ],
        phrases: [
          'create contract', 'create token',
          'deploy contract', 'deploy token',
          'write contract', 'generate contract',
          'make token', 'create erc20',
          'deploy nft', 'create nft',
          'smart contract for',
          'write a contract for',
          'build a contract',
          'voting system', 'voting contract',
          'escrow contract', 'escrow system',
          'multisig wallet', 'multi-sig wallet',
          'auction contract', 'auction system',
          'staking contract', 'staking pool',
          'dao contract', 'governance contract'
        ]
      },
      
      contractInfo: {
        keywords: [
          'contract details', 'contract info',
          'token details', 'token info',
          'what is', 'whats', 'what\'s',
          'tell me about', 'show me',
          'market value', 'market data',
          'total supply', 'supply'
        ],
        phrases: [
          'contract at', 'token at',
          'what is this contract',
          'show contract details',
          'get token info',
          'market value of'
        ]
      }
    }

    // Token symbols with common typos
    this.tokenSymbols = {
      'ETH': ['eth', 'ether', 'etherium', 'ethereum', 'ethh', 'etth'],
      'MATIC': ['matic', 'matc', 'mtic', 'polygon', 'poly'],
      'BNB': ['bnb', 'binance', 'binnance', 'bnbb'],
      'USDC': ['usdc', 'usd coin', 'usdcoin', 'usdc'],
      'USDT': ['usdt', 'tether', 'teter', 'usdt'],
      'ZETA': ['zeta', 'zta', 'zetachain']
    }
  }

  /**
   * Analyze user message and correct typos
   */
  analyzeMessage(message) {
    const cleaned = this.cleanMessage(message)
    const corrected = this.correctTypos(cleaned)
    const intent = this.detectIntent(corrected)
    const tokens = this.extractTokens(corrected)
    const amount = this.extractAmount(corrected)
    const address = this.extractAddress(corrected)

    return {
      original: message,
      cleaned: cleaned,
      corrected: corrected,
      intent: intent,
      tokens: tokens,
      amount: amount,
      address: address,
      confidence: this.calculateConfidence(intent, corrected)
    }
  }

  /**
   * Clean message - remove extra spaces, lowercase
   */
  cleanMessage(message) {
    return message
      .toLowerCase()
      .trim()
      .replace(/\s+/g, ' ') // Multiple spaces to single
      .replace(/[^\w\s.]/g, ' ') // Remove special chars except dots
      .trim()
  }

  /**
   * Correct common typos using fuzzy matching
   */
  correctTypos(message) {
    let corrected = message

    // Check each word for typos
    const words = message.split(' ')
    const correctedWords = words.map(word => {
      // Check if it's a known typo
      for (const [category, data] of Object.entries(this.commandPatterns)) {
        for (const keyword of data.keywords) {
          if (this.isSimilar(word, keyword)) {
            return keyword
          }
        }
      }

      // Check token symbols
      for (const [symbol, variations] of Object.entries(this.tokenSymbols)) {
        for (const variation of variations) {
          if (this.isSimilar(word, variation)) {
            return symbol.toLowerCase()
          }
        }
      }

      return word
    })

    return correctedWords.join(' ')
  }

  /**
   * Detect intent from corrected message
   */
  detectIntent(message) {
    const intents = []

    // Check for balance intent
    if (this.matchesPattern(message, this.commandPatterns.balance)) {
      intents.push({ type: 'balance', confidence: 0.9 })
    }

    // Check for price intent
    if (this.matchesPattern(message, this.commandPatterns.price)) {
      intents.push({ type: 'price', confidence: 0.9 })
    }

    // Check for send intent
    if (this.matchesPattern(message, this.commandPatterns.send)) {
      intents.push({ type: 'send', confidence: 0.85 })
    }

    // Check for network intent
    if (this.matchesPattern(message, this.commandPatterns.network)) {
      intents.push({ type: 'network', confidence: 0.9 })
    }

    // Check for help intent
    if (this.matchesPattern(message, this.commandPatterns.help)) {
      intents.push({ type: 'help', confidence: 0.8 })
    }

    // Check for contract creation intent
    if (this.matchesPattern(message, this.commandPatterns.contract)) {
      intents.push({ type: 'contract', confidence: 0.9 })
    }

    // Check for contract info intent
    if (this.matchesPattern(message, this.commandPatterns.contractInfo)) {
      intents.push({ type: 'contractInfo', confidence: 0.85 })
    }

    // Return highest confidence intent
    if (intents.length > 0) {
      intents.sort((a, b) => b.confidence - a.confidence)
      return intents[0]
    }

    return { type: 'general', confidence: 0.5 }
  }

  /**
   * Check if message matches pattern
   */
  matchesPattern(message, pattern) {
    // Check keywords
    for (const keyword of pattern.keywords) {
      if (message.includes(keyword)) {
        return true
      }
    }

    // Check phrases
    for (const phrase of pattern.phrases) {
      if (message.includes(phrase)) {
        return true
      }
    }

    return false
  }

  /**
   * Check if two words are similar (fuzzy matching)
   */
  isSimilar(word1, word2, threshold = 0.7) {
    if (word1 === word2) return true
    if (word1.length < 3 || word2.length < 3) return word1 === word2

    const distance = this.levenshteinDistance(word1, word2)
    const maxLength = Math.max(word1.length, word2.length)
    const similarity = 1 - (distance / maxLength)

    return similarity >= threshold
  }

  /**
   * Calculate Levenshtein distance (edit distance)
   */
  levenshteinDistance(str1, str2) {
    const matrix = []

    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i]
    }

    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j
    }

    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1]
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1, // substitution
            matrix[i][j - 1] + 1,     // insertion
            matrix[i - 1][j] + 1      // deletion
          )
        }
      }
    }

    return matrix[str2.length][str1.length]
  }

  /**
   * Extract token symbols from message
   */
  extractTokens(message) {
    const tokens = []

    for (const [symbol, variations] of Object.entries(this.tokenSymbols)) {
      for (const variation of variations) {
        if (message.includes(variation)) {
          tokens.push(symbol)
          break
        }
      }
    }

    return tokens.length > 0 ? tokens : ['ETH'] // Default to ETH
  }

  /**
   * Extract amount from message
   */
  extractAmount(message) {
    // Match patterns like: 0.1, 1.5, 100, .5, etc.
    const patterns = [
      /(\d+\.?\d*)\s*(?:eth|matic|bnb|usdc|usdt|zeta)?/i,
      /(\d+\.?\d*)/
    ]

    for (const pattern of patterns) {
      const match = message.match(pattern)
      if (match && match[1]) {
        const amount = parseFloat(match[1])
        if (!isNaN(amount) && amount > 0) {
          return amount.toString()
        }
      }
    }

    return null
  }

  /**
   * Extract Ethereum address from message
   */
  extractAddress(message) {
    // Match 0x followed by 40 hex characters
    const match = message.match(/(0x[a-fA-F0-9]{40})/)
    return match ? match[1] : null
  }

  /**
   * Calculate confidence score
   */
  calculateConfidence(intent, message) {
    let confidence = intent.confidence

    // Boost confidence if message is clear
    const words = message.split(' ')
    if (words.length >= 2 && words.length <= 10) {
      confidence += 0.05
    }

    // Reduce confidence for very short or very long messages
    if (words.length === 1 || words.length > 20) {
      confidence -= 0.1
    }

    return Math.min(Math.max(confidence, 0), 1)
  }

  /**
   * Get suggestions for unclear messages
   */
  getSuggestions(analysis) {
    const suggestions = []

    if (analysis.confidence < 0.6) {
      suggestions.push('Try rephrasing your question')
      suggestions.push('Use simpler words')
    }

    if (analysis.intent.type === 'send' && !analysis.amount) {
      suggestions.push('Specify the amount to send (e.g., "0.1 ETH")')
    }

    if (analysis.intent.type === 'send' && !analysis.address) {
      suggestions.push('Provide the recipient address (0x...)')
    }

    if (analysis.intent.type === 'price' && analysis.tokens.length === 0) {
      suggestions.push('Specify which token (ETH, MATIC, BNB, etc.)')
    }

    return suggestions
  }

  /**
   * Generate helpful response for unclear messages
   */
  generateClarification(analysis) {
    if (analysis.confidence >= 0.7) {
      return null // Message is clear enough
    }

    const suggestions = this.getSuggestions(analysis)

    return `I'm not quite sure what you mean. Here are some suggestions:

${suggestions.map(s => `• ${s}`).join('\n')}

You can try:
• "Check my balance"
• "What is the ETH price?"
• "Send 0.1 ETH to 0x..."
• "Show network status"

What would you like to do?`
  }
}

export default new IntentRecognitionService()
