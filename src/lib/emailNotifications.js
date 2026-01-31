/**
 * EmailJS Integration for WalletX Email Notifications
 * Sends email notifications when escrow transactions are created
 */

import { validateTemplateParams, validateEmailFormat } from './templateValidator'

/**
 * Format network name to title case with special handling
 * @param {string} blockchain - Blockchain name
 * @param {string} network - Network name
 * @returns {string} Formatted network string
 */
const formatNetworkName = (blockchain, network) => {
  // Special cases for blockchain names
  const blockchainMap = {
    'sepolia': 'Sepolia',
    'polygon': 'Polygon',
    'base': 'Base',
    'bnb': 'BNB Smart Chain',
    'zetachain': 'ZetaChain',
    'somnia': 'Somnia',
    'lisk': 'Lisk',
    'citera': 'Citrea'
  }
  
  // Special cases for network names
  const networkMap = {
    'testnet': 'Testnet',
    'mainnet': 'Mainnet'
  }
  
  const formattedBlockchain = blockchainMap[blockchain.toLowerCase()] || 
    blockchain.charAt(0).toUpperCase() + blockchain.slice(1)
  
  const formattedNetwork = networkMap[network.toLowerCase()] || 
    network.charAt(0).toUpperCase() + network.slice(1)
  
  return `${formattedBlockchain} (${formattedNetwork})`
}

/**
 * Get blockchain explorer URL for transaction
 * @param {string} blockchain - The blockchain name
 * @param {string} network - The network name
 * @param {string} txHash - Transaction hash
 * @returns {string} Explorer URL
 */
const getExplorerUrl = (blockchain, network, txHash) => {
  const explorerUrls = {
    polygon: {
      testnet: 'https://amoy.polygonscan.com',
      mainnet: 'https://polygonscan.com'
    },
    base: {
      testnet: 'https://sepolia.basescan.org',
      mainnet: 'https://basescan.org'
    },
    sepolia: {
      testnet: 'https://sepolia.etherscan.io',
      mainnet: 'https://etherscan.io'
    },
    bnb: {
      testnet: 'https://testnet.bscscan.com',
      mainnet: 'https://bscscan.com'
    },
    zetachain: {
      testnet: 'https://zetachain-athens-3.blockscout.com',
      mainnet: 'https://zetachain.blockscout.com'
    },
    somnia: {
      testnet: 'https://somnia-testnet.blockscout.com',
      mainnet: 'https://somnia.blockscout.com'
    },
    lisk: {
      testnet: 'https://sepolia-blockscout.lisk.com',
      mainnet: 'https://blockscout.lisk.com'
    },
    citera: {
      testnet: 'https://explorer-testnet.citera.network',
      mainnet: 'https://explorer.citera.network'
    }
  }

  const baseUrl = explorerUrls[blockchain]?.[network] || explorerUrls[blockchain]?.testnet
  return baseUrl ? `${baseUrl}/tx/${txHash}` : `https://etherscan.io/tx/${txHash}`
}

/**
 * Send escrow creation notification via EmailJS
 * @param {Object} escrowData - Escrow transaction data
 * @returns {Promise<boolean>} Success status
 */
export const sendEscrowNotification = async (escrowData) => {
  try {
    console.log('📧 Starting EmailJS notification process...')
    
    // Import EmailJS
    const emailjs = await import('@emailjs/browser')
    
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    console.log('📧 EmailJS Config:', {
      serviceId: serviceId ? '✅ Set' : '❌ Missing',
      templateId: templateId ? '✅ Set' : '❌ Missing',
      publicKey: publicKey ? '✅ Set' : '❌ Missing',
      targetEmail: escrowData.email
    })

    if (!serviceId || !templateId || !publicKey) {
      console.error('❌ EmailJS not properly configured')
      throw new Error('EmailJS configuration missing. Please check your environment variables.')
    }
    
    console.log(`🎯 Sending email to: ${escrowData.email}`)
    
    // Validate email format
    if (!validateEmailFormat(escrowData.email)) {
      throw new Error('Invalid email address format')
    }

    const explorerUrl = getExplorerUrl(escrowData.blockchain, escrowData.network, escrowData.txHash)
    const currentDate = new Date()

    // Use a simple approach - just send the email directly to the address
    // EmailJS will handle the recipient automatically
    const templateParams = {
      user_email: escrowData.email,  // Simple user email field
      transactionHash: escrowData.txHash,
      recipientAddress: escrowData.recipient,
      amount: escrowData.amount,
      currency: escrowData.symbol,
      network: formatNetworkName(escrowData.blockchain, escrowData.network),
      createdAt: currentDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      dashboardUrl: 'https://walletx.software',
      websiteUrl: 'https://walletx.software',
      supportUrl: 'https://walletx.software/support',
      whitepaperUrl: 'https://walletx.software/whitepaper.pdf',
      currentYear: currentDate.getFullYear(),
      explorerUrl: explorerUrl
    }

    console.log('📤 Template Parameters Being Sent:')
    console.table(templateParams)
    
    // Validate all template parameters
    const validation = validateTemplateParams(templateParams)
    if (!validation.valid) {
      throw new Error(`Missing template variables: ${validation.missing.join(', ')}`)
    }
    
    // Use sendForm method which is more reliable for recipient handling
    const result = await emailjs.send(serviceId, templateId, templateParams, {
      publicKey: publicKey,
      limitRate: {
        id: 'app',
        throttle: 10000,
      },
    })
    
    console.log('✅ EmailJS notification sent successfully:', result)
    return true

  } catch (error) {
    console.error('❌ EmailJS notification failed:', error)
    
    // Create a more descriptive error message
    let errorMessage = 'Unknown error occurred'
    
    if (error.text) {
      errorMessage = error.text
      console.error('📧 EmailJS Error Details:', error.text)
      
      if (error.text.includes('Invalid grant')) {
        errorMessage = 'EmailJS Gmail connection expired. Please reconnect your Gmail account in EmailJS dashboard.'
      } else if (error.text.includes('Template not found')) {
        errorMessage = 'EmailJS template not found. Please check your template ID.'
      } else if (error.text.includes('Service not found')) {
        errorMessage = 'EmailJS service not found. Please check your service ID.'
      } else if (error.text.includes('Invalid public key')) {
        errorMessage = 'Invalid EmailJS public key. Please check your configuration.'
      } else if (error.text.includes('recipients address is corrupted')) {
        errorMessage = 'EmailJS template recipient configuration issue. Check your template settings.'
      }
    } else if (error.message) {
      errorMessage = error.message
    } else if (typeof error === 'string') {
      errorMessage = error
    }
    
    // Create a new error with the descriptive message
    const descriptiveError = new Error(errorMessage)
    descriptiveError.originalError = error
    throw descriptiveError
  }
}

/**
 * Validate email address format
 * @param {string} email - Email address to validate
 * @returns {boolean} Is valid email
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Send test notification (for development/testing)
 * @param {string} email - Test email address
 * @returns {Promise<boolean>} Success status
 */
export const sendTestNotification = async (email) => {
  const testData = {
    email,
    escrowId: '123',
    amount: '0.001',
    symbol: 'ETH',
    recipient: '0x742d35Cc6634C0532925a3b8D4C9db96590c6C87',
    blockchain: 'sepolia',
    network: 'testnet',
    txHash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'
  }

  return await sendEscrowNotification(testData)
}