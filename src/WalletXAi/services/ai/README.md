# AI Service Architecture

The AI Service has been refactored into modular components inside the `ai` folder for better organization and easier handling.

## File Structure

```
services/
├── aiService.js (120 lines) - Main orchestrator
├── aiService.backup.js - Original backup
├── blockchainService.js
├── marketService.js
├── smartContractService.js
├── intentRecognitionService.js
└── ai/ (AI-specific modules)
    ├── helpers.js
    ├── intentAnalyzer.js
    ├── contextGatherer.js
    ├── responseGenerator.js
    ├── responseFormatters.js
    ├── transactionHandler.js
    ├── contractHandler.js
    └── README.md
```

1. **helpers.js** - Utility functions
   - `containsAny()` - Check if text contains keywords
   - `extractAmount()` - Extract amount from text
   - `extractAddress()` - Extract Ethereum address
   - `extractNumber()` - Extract numbers
   - `extractTokens()` - Extract token symbols
   - `isConfirmation()` - Check for confirmation messages
   - `isCancellation()` - Check for cancellation messages

2. **intentAnalyzer.js** - Intent recognition
   - `analyzeIntent()` - Analyze user intent from message
   - `mapSmartIntent()` - Map smart intent to intent types
   - `basicPatternMatching()` - Fallback pattern matching

3. **contextGatherer.js** - Data gathering
   - `gatherContextData()` - Main data gathering function
   - `gatherBalanceData()` - Fetch balance data
   - `gatherNetworkData()` - Fetch network data
   - `gatherPriceData()` - Fetch price data
   - `gatherGasEstimate()` - Estimate gas fees

4. **responseGenerator.js** - AI response generation
   - `generateResponse()` - Main response generator
   - `buildContext()` - Build context for AI
   - `callGeminiAI()` - Call Gemini AI API
   - `generateTemplateResponse()` - Fallback templates

5. **responseFormatters.js** - Response formatting
   - `formatBalanceResponse()` - Format balance info
   - `formatPriceResponse()` - Format price info
   - `formatNetworkResponse()` - Format network info
   - `formatTransactionResponse()` - Format transaction info
   - `formatWalletDetailsResponse()` - Format wallet details
   - `formatGeneralResponse()` - Format general help

6. **transactionHandler.js** - Transaction execution
   - `executeTransaction()` - Execute pending transaction
   - `triggerBalanceRefresh()` - Refresh balance in UI

7. **contractHandler.js** - Contract operations
   - `formatContractCreationResponse()` - Format contract creation
   - `formatERC20Creation()` - Handle ERC-20 creation
   - `formatERC721Creation()` - Handle ERC-721 creation
   - `executeContractDeployment()` - Deploy contracts
   - `deployERC20()` - Deploy ERC-20 token
   - `deployERC721()` - Deploy ERC-721 NFT
   - `formatContractInfoResponse()` - Get contract info
   - `formatMintNFTResponse()` - Mint NFTs

## Benefits

✅ **Easier to maintain** - Each file has a single responsibility
✅ **Easier to debug** - Issues are isolated to specific files
✅ **Easier to test** - Can test each component independently
✅ **Easier to extend** - Add new features without touching other code
✅ **Better organization** - Clear separation of concerns
✅ **Smaller files** - No more 1600+ line files!

## Original File

The original aiService.js (1609 lines) is backed up as:
- `aiService.backup.js` - Full backup of original code

## How It Works

1. User sends message → **aiService.js** (main orchestrator)
2. Check confirmations → **helpers.js**
3. Analyze intent → **intentAnalyzer.js**
4. Gather data → **contextGatherer.js**
5. Generate response → **responseGenerator.js**
   - Format response → **responseFormatters.js**
   - Handle contracts → **contractHandler.js**
   - Handle transactions → **transactionHandler.js**
6. Return response to user

## Usage

The API remains the same - just import and use:

```javascript
import aiService from './services/aiService'

const response = await aiService.processMessage(
  userMessage,
  walletData,
  conversationHistory
)
```

Everything works exactly the same, but now the code is organized and maintainable!
