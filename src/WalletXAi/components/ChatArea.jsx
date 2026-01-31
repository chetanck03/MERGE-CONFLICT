import React, { useState, useEffect, useRef } from 'react'
import { Send, Brain, User } from 'lucide-react'
import toast from 'react-hot-toast'
import aiService from '../services/aiService'

const ChatArea = ({ currentChat, walletData, onUpdateMessages, onUpdateTitle }) => {
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false)
  const messagesEndRef = useRef(null)
  const quickActionsRef = useRef(null)

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [currentChat?.messages])

  // Close quick actions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (quickActionsRef.current && !quickActionsRef.current.contains(event.target)) {
        setIsQuickActionsOpen(false)
      }
    }

    if (isQuickActionsOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('touchstart', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [isQuickActionsOpen])

  // Handle copy to clipboard with toast
  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code)
      .then(() => {
        toast.success('Code copied to clipboard!')
      })
      .catch(err => {
        console.error('Failed to copy:', err)
        toast.error('Failed to copy code')
      })
  }

  // Initialize chat with welcome message
  useEffect(() => {
    if (currentChat && currentChat.messages && currentChat.messages.length === 0 && walletData && walletData.publicKey) {
      const canSign = !!walletData.privateKey
      const walletType = canSign ? 'Full Control' : 'View-Only'
      
      const welcomeMessage = {
        id: Date.now(),
        text: `Hello! I'm WalletX AI, your blockchain assistant.

Wallet Information:
• Address: ${walletData.publicKey.slice(0, 8)}...${walletData.publicKey.slice(-6)}
• Network: ${walletData.network?.toUpperCase() || 'SEPOLIA'}
• Type: ${walletType}

I can help you with:
• Check wallet balance (real-time blockchain data)
• View live token prices & market data
  - Supported: ETH, BNB, MATIC, ZETA
• Monitor network status and gas prices
• ${canSign ? 'Send transactions and manage funds' : 'Analyze wallet activity (view-only)'}
• ${canSign ? 'Create & deploy smart contracts (ERC-20, NFT, custom)' : 'View contract details'}
• Get contract information and market insights
• Provide blockchain analytics

${canSign ? 'Your wallet is ready for transactions and contract deployment!' : 'Note: View-only mode. Import with private key for full access.'}

What would you like to do?`,
        sender: 'bot',
        timestamp: new Date()
      }
      onUpdateMessages(currentChat.id, [welcomeMessage])
    }
  }, [currentChat, walletData, onUpdateMessages])

  // AI message processing
  const sendToWalletXAI = async (message) => {
    try {
      const response = await aiService.processMessage(
        message,
        walletData,
        currentChat?.messages || []
      )
      return response
    } catch (error) {
      console.error('AI error:', error)
      return `I encountered an error: ${error.message}\n\nPlease try again or rephrase your question.`
    }
  }

  // Handle sending messages
  const handleSendMessage = async () => {
    if (!inputValue.trim() || !currentChat) return

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    }

    const updatedMessages = [...currentChat.messages, userMessage]
    onUpdateMessages(currentChat.id, updatedMessages)

    // Update chat title if it's the first user message
    if (currentChat.title === 'New Chat' && inputValue.trim()) {
      const title = inputValue.length > 30 ? inputValue.slice(0, 30) + '...' : inputValue
      onUpdateTitle(currentChat.id, title)
    }

    const userInput = inputValue
    setInputValue('')
    setIsTyping(true)

    // Check if this is a transaction confirmation
    const isConfirmation = ['yes', 'y', 'confirm', 'proceed', 'ok', 'sure', 'go ahead'].includes(userInput.toLowerCase().trim())
    
    // Check if this is a custom contract creation request
    const lower = userInput.toLowerCase()
    const isCustomContractRequest = 
      lower.includes('voting') || lower.includes('escrow') || lower.includes('multisig') || 
      lower.includes('auction') || lower.includes('lottery') || lower.includes('staking') || 
      lower.includes('vesting') || lower.includes('timelock') || lower.includes('governance') || 
      lower.includes('dao') || lower.includes('custom contract') || lower.includes('write contract') || 
      lower.includes('smart contract for') || lower.includes('create a contract')
    
    // If confirming transaction/deployment or creating custom contract, show processing message immediately
    if (isConfirmation || isCustomContractRequest) {
      const processingMessage = {
        id: Date.now() + 1,
        text: isCustomContractRequest 
          ? '⏳ Generating your custom contract...\n\nPlease wait while I create your smart contract.\nThis may take a few seconds...'
          : '⏳ Processing...\n\nPlease wait while your request is being processed.\nThis may take a few seconds...',
        sender: 'bot',
        timestamp: new Date()
      }
      onUpdateMessages(currentChat.id, [...updatedMessages, processingMessage])
    }

    // Get AI response
    const botResponse = await sendToWalletXAI(userInput)
    
    setIsTyping(false)

    const botMessage = {
      id: Date.now() + 2,
      text: botResponse,
      sender: 'bot',
      timestamp: new Date()
    }

    // Replace processing message with actual response if it was a confirmation or custom contract request
    if (isConfirmation || isCustomContractRequest) {
      const messagesWithoutProcessing = updatedMessages
      onUpdateMessages(currentChat.id, [...messagesWithoutProcessing, botMessage])
    } else {
      onUpdateMessages(currentChat.id, [...updatedMessages, botMessage])
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  // Parse markdown text and make URLs clickable
  const parseMarkdown = (text) => {
    if (!text) return text
    
    const result = []
    let currentIndex = 0
    
    // First, handle multi-line code blocks (```language\ncode\n```)
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g
    let match
    let lastIndex = 0
    
    while ((match = codeBlockRegex.exec(text)) !== null) {
      // Add text before code block
      if (match.index > lastIndex) {
        const beforeText = text.substring(lastIndex, match.index)
        result.push(...parseTextLines(beforeText, currentIndex))
        currentIndex += beforeText.split('\n').length
      }
      
      // Capture the code content in a const to avoid closure issues
      const codeLanguage = match[1] || 'code'
      const codeContent = match[2]
      
      // Add code block
      result.push(
        <div key={`code-${currentIndex}`} className="my-3 rounded-lg overflow-hidden border border-gray-600 w-full">
          <div className="bg-gray-700 px-3 py-1 text-xs text-gray-300 font-mono flex items-center justify-between">
            <span>{codeLanguage}</span>
            <button 
              onClick={() => handleCopyCode(codeContent)}
              className="text-xs px-2 py-0.5 bg-gray-600 hover:bg-gray-500 rounded transition-colors"
              title="Copy code"
            >
              Copy
            </button>
          </div>
          <div className="bg-gray-800 p-3 overflow-auto max-h-[500px] w-full">
            <pre className="text-sm text-green-300 font-mono whitespace-pre m-0 min-w-0">
              <code className="block break-all whitespace-pre-wrap">
                {codeContent}
              </code>
            </pre>
          </div>
        </div>
      )
      currentIndex++
      lastIndex = match.index + match[0].length
    }
    
    // Add remaining text after last code block
    if (lastIndex < text.length) {
      const remainingText = text.substring(lastIndex)
      result.push(...parseTextLines(remainingText, currentIndex))
    }
    
    return result.length > 0 ? result : text
  }
  
  // Helper function to parse text lines with inline formatting
  const parseTextLines = (text, startIndex) => {
    const lines = text.split('\n')
    const result = []
    
    lines.forEach((line, lineIndex) => {
      if (!line.trim()) {
        result.push(<br key={`br-${startIndex}-${lineIndex}`} />)
        return
      }
      
      const lineParts = []
      let currentText = line
      
      // Process inline formatting
      let lastIndex = 0
      
      // Find all markdown patterns in order
      const patterns = [
        { regex: /\*\*([^*]+)\*\*/g, type: 'bold' },
        { regex: /\*([^*]+)\*/g, type: 'italic' },
        { regex: /`([^`]+)`/g, type: 'code' },
        { regex: /(https?:\/\/[^\s)]+)/g, type: 'url' }
      ]
      
      const allMatches = []
      patterns.forEach(pattern => {
        let match
        const regex = new RegExp(pattern.regex.source, 'g')
        while ((match = regex.exec(currentText)) !== null) {
          allMatches.push({
            start: match.index,
            end: match.index + match[0].length,
            content: match[1],
            fullMatch: match[0],
            type: pattern.type
          })
        }
      })
      
      // Sort by position
      allMatches.sort((a, b) => a.start - b.start)
      
      // Remove overlapping matches (keep first one)
      const validMatches = []
      allMatches.forEach(match => {
        const overlaps = validMatches.some(existing => 
          (match.start >= existing.start && match.start < existing.end) ||
          (match.end > existing.start && match.end <= existing.end)
        )
        if (!overlaps) {
          validMatches.push(match)
        }
      })
      
      // Build the line with formatted parts
      validMatches.forEach((match, idx) => {
        // Add text before this match
        if (match.start > lastIndex) {
          lineParts.push(currentText.slice(lastIndex, match.start))
        }
        
        // Add formatted match
        const key = `${startIndex}-${lineIndex}-${idx}`
        if (match.type === 'bold') {
          lineParts.push(<strong key={key} className="font-semibold text-white">{match.content}</strong>)
        } else if (match.type === 'italic') {
          lineParts.push(<em key={key} className="italic text-yellow-200">{match.content}</em>)
        } else if (match.type === 'code') {
          lineParts.push(<code key={key} className="bg-gray-700 px-1.5 py-0.5 rounded text-sm font-mono text-green-300">{match.content}</code>)
        } else if (match.type === 'url') {
          lineParts.push(
            <a 
              key={key} 
              href={match.content} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline break-all"
            >
              {match.content}
            </a>
          )
        }
        
        lastIndex = match.end
      })
      
      // Add remaining text
      if (lastIndex < currentText.length) {
        lineParts.push(currentText.slice(lastIndex))
      }
      
      // If no matches, just add the plain text
      if (lineParts.length === 0) {
        lineParts.push(currentText)
      }
      
      result.push(<div key={`line-${startIndex}-${lineIndex}`}>{lineParts}</div>)
    })
    
    return result
  }

  if (!currentChat) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center text-gray-400">
          <p>Select a chat to start conversation</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6 space-y-4 sm:space-y-6">
        {currentChat && currentChat.messages && currentChat.messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} items-start gap-2 sm:gap-3 lg:gap-4 w-full`}
          >
            {message.sender === 'bot' && (
              <div 
                className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)',
                  boxShadow: '0 4px 16px rgba(240, 147, 251, 0.3)'
                }}
              >
                <Brain size={16} className="sm:w-5 sm:h-5 text-white" />
              </div>
            )}
            
            <div className={`
              max-w-[85%] sm:max-w-[75%] lg:max-w-[70%] min-w-0 px-3 sm:px-4 py-2 sm:py-3 rounded-2xl text-white text-sm leading-relaxed break-words overflow-hidden
              ${message.sender === 'user' 
                ? 'bg-gray-800/80 backdrop-blur-sm rounded-br-sm border border-gray-700/50' 
                : 'bg-gray-800/80 backdrop-blur-sm rounded-bl-sm border border-gray-700/50'
              }
            `}>
              {parseMarkdown(message.text)}
            </div>
            
            {message.sender === 'user' && (
              <div 
                className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)',
                  boxShadow: '0 4px 16px rgba(240, 147, 251, 0.3)'
                }}
              >
                <User size={16} className="sm:w-5 sm:h-5 text-white" />
              </div>
            )}
          </div>
        ))}
        
        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-start gap-2 sm:gap-3 lg:gap-4">
            <div 
              className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%)',
                boxShadow: '0 4px 16px rgba(240, 147, 251, 0.3)'
              }}
            >
              <Brain size={16} className="sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="px-3 sm:px-4 py-2 sm:py-3 rounded-2xl rounded-bl-sm bg-gray-800/80 backdrop-blur-sm border border-gray-700/50 text-gray-400 text-sm">
              <div className="flex gap-1 items-center">
                <span>Thinking</span>
                <div className="flex gap-0.5">
                  <div className="w-1 h-1 bg-purple-600 rounded-full animate-bounce [animation-delay:0s]" />
                  <div className="w-1 h-1 bg-purple-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1 h-1 bg-purple-600 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area with Quick Actions */}
      <div className="border-t border-gray-700/50 bg-gray-900/30 backdrop-blur-sm p-3 sm:p-4">
        {/* Input Area */}
        <div className="flex gap-2 sm:gap-3 items-end max-w-4xl mx-auto relative">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Ask me anything about your wallet..."
            className="flex-1 resize-none border border-gray-600 rounded-xl p-2.5 sm:p-3 bg-gray-800/50 text-white text-sm outline-none max-h-[100px] sm:max-h-[120px] placeholder-gray-400 focus:border-purple-500 transition-colors backdrop-blur-sm"
            rows={1}
          />
          
          {/* Quick Actions Dropdown Button */}
          <div className="relative" ref={quickActionsRef}>
            <button
              type="button"
              onClick={() => setIsQuickActionsOpen(!isQuickActionsOpen)}
              className={`p-2.5 sm:p-3 rounded-xl ${isQuickActionsOpen ? 'bg-gray-700' : 'bg-gray-700/50'} hover:bg-gray-700 text-gray-300 hover:text-white flex items-center justify-center transition-all duration-200 flex-shrink-0 border border-gray-600`}
              title="Quick Actions"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="1"/>
                <circle cx="12" cy="5" r="1"/>
                <circle cx="12" cy="19" r="1"/>
              </svg>
            </button>
            
            {/* Dropdown Menu - Shows on click for mobile, hover for desktop */}
            <div className={`absolute bottom-full right-0 mb-2 w-72 bg-gray-800/95 backdrop-blur-md border border-gray-700 rounded-xl shadow-2xl transition-all duration-200 z-50 ${isQuickActionsOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
              <div className="p-3">
                <div className="text-xs text-gray-400 font-semibold px-2 py-1.5 mb-2 border-b border-gray-700">Quick Actions</div>
                
                <button
                  onClick={() => {
                    setInputValue('Check my wallet balance')
                    setIsQuickActionsOpen(false)
                  }}
                  className="w-full text-left px-3 py-2.5 hover:bg-purple-600/20 active:bg-purple-600/30 rounded-lg text-white text-sm transition-colors flex items-start gap-3 group/item"
                >
                  <div>
                    <div className="font-medium text-purple-300 group-hover/item:text-purple-200">1. Check Wallet Balance</div>
                    <div className="text-xs text-gray-400 mt-0.5">View your wallet balance </div>
                  </div>
                </button>

                 <button
                  onClick={() => {
                    setInputValue('Send 0.001 ETH to ')
                    setIsQuickActionsOpen(false)
                  }}
                  className="w-full text-left px-3 py-2.5 hover:bg-orange-600/20 active:bg-orange-600/30 rounded-lg text-white text-sm transition-colors flex items-start gap-3 group/item"
                  disabled={!walletData?.privateKey}
                >
                  <div>
                    <div className={`font-medium ${walletData?.privateKey ? 'text-orange-300 group-hover/item:text-orange-200' : 'text-gray-500'}`}>
                      2. Send Tokens
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {walletData?.privateKey ? 'Transfer tokens to another account' : 'Requires private key'}
                    </div>
                  </div>
                </button>
                
                <button
                  onClick={() => {
                    const networkSymbol = walletData?.network ? 
                      (walletData.network === 'base' || walletData.network === 'sepolia' || walletData.network === 'lisk' ? 'ETH' :
                       walletData.network === 'polygon' ? 'MATIC' :
                       walletData.network === 'bnb' ? 'BNB' :
                       walletData.network === 'zetachain' ? 'ZETA' :
                       walletData.network === 'somnia' ? 'STT' :
                       walletData.network === 'citrea' ? 'cBTC' : 'ETH') : 'ETH'
                    const networkName = walletData?.network?.toUpperCase() || 'SEPOLIA'
                    setInputValue(`What is the current price and market data for ${networkSymbol} on ${networkName} network?`)
                    setIsQuickActionsOpen(false)
                  }}
                  className="w-full text-left px-3 py-2.5 hover:bg-blue-600/20 active:bg-blue-600/30 rounded-lg text-white text-sm transition-colors flex items-start gap-3 group/item"
                >
                  <div>
                    <div className="font-medium text-blue-300 group-hover/item:text-blue-200">
                      3. {walletData?.network ? 
                        (walletData.network === 'base' || walletData.network === 'sepolia' || walletData.network === 'lisk' ? 'ETH' :
                         walletData.network === 'polygon' ? 'MATIC' :
                         walletData.network === 'bnb' ? 'BNB' :
                         walletData.network === 'zetachain' ? 'ZETA' :
                         walletData.network === 'somnia' ? 'STT' :
                         walletData.network === 'citrea' ? 'cBTC' : 'ETH') : 'ETH'} Price & Volume Analytics
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">Live analytics for current network token</div>
                  </div>
                </button>
                
               

                <button
                  onClick={() => {
                    setInputValue('Write a smart contract for a voting system')
                    setIsQuickActionsOpen(false)
                  }}
                  className="w-full text-left px-3 py-2.5 hover:bg-cyan-600/20 active:bg-cyan-600/30 rounded-lg text-white text-sm transition-colors flex items-start gap-3 group/item"
                >
                  <div>
                    <div className="font-medium text-cyan-300 group-hover/item:text-cyan-200">4. Write Smart Contract</div>
                    <div className="text-xs text-gray-400 mt-0.5">Custom contract for any use case</div>
                  </div>
                </button>
                
               
                
                <button
                  onClick={() => {
                    setInputValue('Create an ERC-20 token with name: MyToken, symbol: MTK, supply: 1000000')
                    setIsQuickActionsOpen(false)
                  }}
                  className="w-full text-left px-3 py-2.5 hover:bg-pink-600/20 active:bg-pink-600/30 rounded-lg text-white text-sm transition-colors flex items-start gap-3 group/item"
                >
                  <div>
                    <div className="font-medium text-pink-300 group-hover/item:text-pink-200">5. Create ERC-20 Token</div>
                    <div className="text-xs text-gray-400 mt-0.5">Deploy your own cryptocurrency token</div>
                  </div>
                </button>
                
                <button
                  onClick={() => {
                    setInputValue('Create an NFT collection with name: MyNFT, symbol: MNFT')
                    setIsQuickActionsOpen(false)
                  }}
                  className="w-full text-left px-3 py-2.5 hover:bg-yellow-600/20 active:bg-yellow-600/30 rounded-lg text-white text-sm transition-colors flex items-start gap-3 group/item"
                >
                  <div>
                    <div className="font-medium text-yellow-300 group-hover/item:text-yellow-200">6. Deploy NFT Collection</div>
                    <div className="text-xs text-gray-400 mt-0.5">Create & mint your own NFTs (ERC-1155)</div>
                  </div>
                </button>

                 <button
                  onClick={() => {
                    setInputValue('Show me the current blockchain network status')
                    setIsQuickActionsOpen(false)
                  }}
                  className="w-full text-left px-3 py-2.5 hover:bg-green-600/20 active:bg-green-600/30 rounded-lg text-white text-sm transition-colors flex items-start gap-3 group/item"
                >
                  <div>
                    <div className="font-medium text-green-300 group-hover/item:text-green-200">7. Blockchain Network Status</div>
                    <div className="text-xs text-gray-400 mt-0.5">Block height, gas prices & volume</div>
                  </div>
                </button>
                
                
              </div>
            </div>
          </div>
          
          {/* Send Button with gradient matching website theme */}
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className={`
              p-2.5 sm:p-3 rounded-xl text-white flex items-center justify-center transition-all duration-200 flex-shrink-0 relative overflow-hidden
              ${inputValue.trim() && !isTyping 
                ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:shadow-lg hover:shadow-purple-500/50 hover:scale-105' 
                : 'bg-gray-600 cursor-not-allowed opacity-50'
              }
            `}
            style={inputValue.trim() && !isTyping ? {
              backgroundSize: '200% 200%',
              animation: 'gradientShift 3s ease infinite'
            } : {}}
          >
            <Send size={16} className="sm:w-[18px] sm:h-[18px] relative z-10" />
            {inputValue.trim() && !isTyping && (
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-blue-400/20 animate-pulse"></div>
            )}
          </button>
        </div>
      </div>
      
      {/* CSS for animations */}
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  )
}

export default ChatArea
