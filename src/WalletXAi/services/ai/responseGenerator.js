/**
 * Response Generator - Generate intelligent responses using AI or templates
 */

import { GoogleGenerativeAI } from '@google/generative-ai'
import { ResponseFormatters } from './responseFormatters'
import { ContractHandler } from './contractHandler'

export class ResponseGenerator {
  /**
   * Generate intelligent response using Gemini AI or templates
   */
  static async generateResponse(userMessage, intent, contextData, walletData, apiKey, conversationHistory) {
    console.log('🎯 Generating response for intent:', intent.type)
    console.log('📦 Context data:', contextData)
    console.log('👛 Wallet data:', walletData)
    console.log('🔍 Intent object:', JSON.stringify(intent, null, 2))
    
    // For critical intents that need state management, ALWAYS use templates
    const criticalIntents = ['send_transaction', 'contract_creation', 'mint_nft', 'mint_nft_needs_address']
    if (criticalIntents.includes(intent.type)) {
      console.log('📝 Using template for critical intent:', intent.type)
      console.log('✅ Calling generateTemplateResponse...')
      return this.generateTemplateResponse(intent, contextData, walletData)
    }
    
    console.log('⚠️ Not a critical intent, checking Gemini AI...')
    
    // Build comprehensive context
    const context = this.buildContext(userMessage, intent, contextData, walletData, conversationHistory)

    // Try Gemini AI first (if configured)
    if (apiKey && apiKey !== 'undefined' && apiKey.length > 10) {
      try {
        console.log('🤖 Attempting Gemini AI response...')
        const aiResponse = await this.callGeminiAI(context, apiKey)
        console.log('✅ Using Gemini AI response:', aiResponse)
        return aiResponse
      } catch (error) {
        console.error('❌ Gemini AI failed, using template response:', error.message)
      }
    } else {
      console.log('ℹ️ Gemini API not configured, using template response')
    }

    // Fallback to smart templates
    console.log('📝 Using template response for intent:', intent.type)
    return this.generateTemplateResponse(intent, contextData, walletData)
  }

  /**
   * Build context for AI
   */
  static buildContext(userMessage, intent, contextData, walletData, conversationHistory) {
    const recentHistory = conversationHistory.slice(-5)
      .map(msg => `${msg.sender === 'user' ? 'User' : 'Assistant'}: ${msg.text}`)
      .join('\n')

    return `You are WalletX AI, an expert blockchain assistant. Provide accurate, helpful responses based on REAL data.

CONVERSATION HISTORY:
${recentHistory}

USER MESSAGE: "${userMessage}"

INTENT: ${intent.type} (confidence: ${intent.confidence})

WALLET INFO:
${walletData ? `
- Address: ${walletData.publicKey}
- Network: ${walletData.network || 'base'}
- Can Sign: ${walletData.privateKey ? 'Yes' : 'No'}
- Type: ${walletData.privateKey ? 'Full Control' : 'View-Only'}
` : 'No wallet connected'}

REAL BLOCKCHAIN DATA:
${JSON.stringify(contextData, null, 2)}

INSTRUCTIONS:
1. Use ONLY the real data provided above - show EXACT numbers
2. Be professional but concise (200-400 words max)
3. For balance: show exact amount from data with USD value
4. For prices: show current market prices from data
5. For network: show real block number and gas prices
6. For transactions: explain requirements clearly and ask for confirmation
7. If view-only wallet, explain limitations
8. Use bullet points for clarity (use • or - for bullets, NOT *)
9. For contract deployment: provide clear details and ask for confirmation
10. Always use the actual data values, never make up numbers
11. Format addresses and values with proper spacing
12. Use line breaks between sections for readability
13. Do NOT use ** for bold - just use plain text with proper formatting

Generate response:`
  }

  /**
   * Call Gemini AI using official Google SDK
   */
  static async callGeminiAI(prompt, apiKey) {
    try {
      console.log('🤖 Calling Gemini AI with official SDK...')
      console.log('API Key exists:', !!apiKey)
      
      const genAI = new GoogleGenerativeAI(apiKey)
      
      const model = genAI.getGenerativeModel({ 
        model: "gemini-2.5-flash",
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 600,
        }
      })

      console.log('Generating content with model: gemini-2.5-flash')
      const result = await model.generateContent(prompt)
      const response = result.response
      const text = response.text()

      console.log('✅ Gemini AI response successful')
      return text
    } catch (error) {
      console.error('❌ Gemini AI call failed:', error.message)
      
      // If gemini-2.5-flash fails, try gemini-1.5-pro
      if (error.message.includes('not found')) {
        console.log('Trying alternative model: gemini-1.5-pro')
        try {
          const genAI = new GoogleGenerativeAI(apiKey)
          const model = genAI.getGenerativeModel({ 
            model: "gemini-1.5-pro",
            generationConfig: {
              temperature: 0.7,
              topK: 40,
              topP: 0.95,
              maxOutputTokens: 600,
            }
          })
          const result = await model.generateContent(prompt)
          const response = result.response
          const text = response.text()
          console.log('✅ Gemini AI response ')
          return text
        } catch (retryError) {
          console.error('❌ Retry also failed:', retryError.message)
          throw retryError
        }
      }
      throw error
    }
  }

  /**
   * Generate template response (fallback)
   */
  static generateTemplateResponse(intent, contextData, walletData) {
    switch (intent.type) {
      case 'balance_check':
        return ResponseFormatters.formatBalanceResponse(contextData, walletData)
      
      case 'price_check':
        return ResponseFormatters.formatPriceResponse(contextData)
      
      case 'network_info':
        return ResponseFormatters.formatNetworkResponse(contextData)
      
      case 'send_transaction':
        return ResponseFormatters.formatTransactionResponse(intent, contextData, walletData)
      
      case 'wallet_details':
        return ResponseFormatters.formatWalletDetailsResponse(walletData, contextData)
      
      case 'contract_creation':
        return ContractHandler.formatContractCreationResponse(intent, walletData)
      
      case 'contract_info':
        return ContractHandler.formatContractInfoResponse(intent, contextData)
      
      case 'mint_nft':
      case 'mint_nft_needs_address':
        return ContractHandler.formatMintNFTResponse(intent, walletData)
      
      default:
        return ResponseFormatters.formatGeneralResponse(walletData)
    }
  }
}
