/**
 * AI Service - Main orchestrator for LLM-like intelligent conversation
 * Uses Google Gemini AI for natural language understanding and responses
 * 
 * This file now uses modular components for better maintainability
 */

import { GoogleGenerativeAI } from '@google/generative-ai'
import intentRecognitionService from './intentRecognitionService'
import { IntentAnalyzer } from './ai/intentAnalyzer'
import { ContextGatherer } from './ai/contextGatherer'
import { ResponseGenerator } from './ai/responseGenerator'
import { TransactionHandler } from './ai/transactionHandler'
import { ContractHandler } from './ai/contractHandler'
import { Helpers } from './ai/helpers'

class AIService {
  constructor() {
    this.apiKey = import.meta.env.VITE_WALLETX_API_KEY
    this.genAI = this.apiKey && this.apiKey !== 'undefined' && this.apiKey.length > 10 
      ? new GoogleGenerativeAI(this.apiKey) 
      : null
    this.conversationHistory = []
    this.pendingTransaction = null
    this.pendingContractDeployment = null
    this.lastGeneratedContract = null // Store last generated contract
  }

  /**
   * Main entry point - Process user message with full context
   */
  async processMessage(userMessage, walletData, conversationHistory = []) {
    try {
      console.log('💬 Processing message:', userMessage)
      console.log('📦 Pending transaction:', this.pendingTransaction)
      console.log('📦 Pending deployment:', this.pendingContractDeployment)
      
      this.conversationHistory = conversationHistory.slice(-10)

      const lowerMessage = userMessage.toLowerCase().trim()
      
      // Check for "show code" request
      if (this.lastGeneratedContract && (
        lowerMessage === 'show code' ||
        lowerMessage === 'show the code' ||
        lowerMessage === 'display code' ||
        lowerMessage === 'view code' ||
        lowerMessage === 'see code' ||
        lowerMessage === 'full code' ||
        lowerMessage === 'show full code' ||
        lowerMessage === 'show contract' ||
        lowerMessage === 'show contract code'
      )) {
        return this.formatContractCodeDisplay(this.lastGeneratedContract)
      }
      
      // Check for confirmation/cancellation FIRST
      if (this.pendingTransaction && Helpers.isConfirmation(lowerMessage)) {
        const result = await TransactionHandler.executeTransaction(this.pendingTransaction, walletData)
        this.pendingTransaction = null
        return result
      }

      if (this.pendingContractDeployment && Helpers.isConfirmation(lowerMessage)) {
        const result = await ContractHandler.executeContractDeployment(this.pendingContractDeployment, walletData)
        this.pendingContractDeployment = null
        return result
      }

      if ((this.pendingTransaction || this.pendingContractDeployment) && Helpers.isCancellation(lowerMessage)) {
        this.pendingTransaction = null
        this.pendingContractDeployment = null
        return "Operation cancelled. Is there anything else I can help you with?"
      }

      // Smart text analysis - handle typos and unclear messages
      const textAnalysis = intentRecognitionService.analyzeMessage(userMessage)
      
      if (textAnalysis.confidence < 0.6 && !Helpers.isConfirmation(lowerMessage) && !Helpers.isCancellation(lowerMessage)) {
        const clarification = intentRecognitionService.generateClarification(textAnalysis)
        if (clarification) {
          return clarification
        }
      }

      const processedMessage = textAnalysis.corrected || userMessage

      // Step 1: Understand what user wants
      const intent = IntentAnalyzer.analyzeIntent(processedMessage, walletData, textAnalysis)
      
      // Step 2: Gather real data based on intent
      const contextData = await ContextGatherer.gatherContextData(intent, walletData)
      
      // Step 3: Generate intelligent response
      const response = await ResponseGenerator.generateResponse(
        processedMessage,
        intent,
        contextData,
        walletData,
        this.apiKey,
        this.conversationHistory
      )

      // Handle responses that include pending state
      if (typeof response === 'object') {
        if (response.pendingTransaction) {
          this.pendingTransaction = response.pendingTransaction
        }
        if (response.pendingDeployment) {
          this.pendingContractDeployment = response.pendingDeployment
        }
        // Store generated contract for "show code" requests
        if (response.generatedContract) {
          this.lastGeneratedContract = response.generatedContract
        }
        return response.message
      }

      return response
    } catch (error) {
      console.error('AI processing error:', error)
      return this.generateErrorResponse(error, userMessage)
    }
  }

  /**
   * Format contract code display for "show code" requests
   */
  formatContractCodeDisplay(contract) {
    return `📋 Full Smart Contract Code

Contract Name: ${contract.name}
Type: ${contract.type}
Language: Solidity ^0.8.20

\`\`\`solidity
${contract.code}
\`\`\`

📊 Contract Details:
• Lines of Code: ${contract.code.split('\n').length}
• Size: ${(contract.code.length / 1024).toFixed(2)} KB
• License: MIT

🚀 Ready to Deploy?

To deploy this contract:
1. Copy the code above
2. Go to https://remix.ethereum.org
3. Create new file: ${contract.name}.sol
4. Paste the code
5. Compile with Solidity ^0.8.20
6. Deploy using your wallet

💡 Need Help?
• "Explain the contract" - Get a detailed explanation
• "Security review" - Check for potential issues
• "Simplify contract" - Generate a simpler version
• "Deploy guide" - Step-by-step deployment instructions

What would you like to do next?`
  }

  /**
   * Generate error response
   */
  generateErrorResponse(error, userMessage) {
    return `I encountered an issue: ${error.message}

Please try:
• Checking your wallet connection
• Verifying network connectivity
• Rephrasing your question

I'm here to help! What else can I assist you with?`
  }
}

export default new AIService()
