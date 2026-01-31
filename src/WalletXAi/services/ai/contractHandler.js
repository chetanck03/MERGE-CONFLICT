/**
 * Contract Handler - Handle contract creation, deployment, and info
 */

import smartContractService from '../smartContractService'
import marketService from '../marketService'
import { Helpers } from './helpers'

export class ContractHandler {
  /**
   * Get block explorer URL for a network
   */
  static getExplorerUrl(network, address) {
    const explorers = {
      'base': 'https://sepolia.basescan.org',
      'ethereum': 'https://sepolia.etherscan.io',
      'polygon': 'https://amoy.polygonscan.com',
      'bnb': 'https://testnet.bscscan.com',
      'zetachain': 'https://athens.explorer.zetachain.com',
      'somnia': 'https://explorer-testnet.somnia.network',
      'lisk': 'https://sepolia-blockscout.lisk.com',
      'citera': 'https://testnet.citera.network'
    }
    
    const baseUrl = explorers[network] || explorers['base']
    return `${baseUrl}/address/${address}`
  }

  /**
   * Format contract creation response
   */
  static async formatContractCreationResponse(intent, walletData) {
    console.log('🏗️ formatContractCreationResponse called')
    console.log('Intent:', intent)
    console.log('WalletData:', walletData)
    
    if (!walletData?.privateKey) {
      return `Smart Contract Creation Not Available

Your wallet is view-only. To create and deploy contracts:
• Import wallet with private key
• Ensure sufficient balance for gas fees
• Have testnet tokens for deployment

Would you like help importing your wallet?`
    }

    const message = intent.params?.description || ''
    const lower = message.toLowerCase()
    
    console.log('📝 Contract message:', message)
    console.log('📝 Lowercase:', lower)

    // Detect contract type
    if (Helpers.containsAny(lower, ['erc20', 'erc-20', 'token', 'create token', 'deploy token'])) {
      console.log('✅ Detected ERC-20 token, calling formatERC20Creation')
      return this.formatERC20Creation(message, walletData)
    }

    if (Helpers.containsAny(lower, ['nft', 'erc721', 'erc-721', 'create nft', 'deploy nft'])) {
      return this.formatERC721Creation(message, walletData)
    }

    // Check for custom contract keywords
    if (Helpers.containsAny(lower, ['voting', 'escrow', 'multisig', 'auction', 'lottery', 'staking', 'vesting', 'timelock', 'governance', 'dao', 'custom contract', 'write contract', 'smart contract for'])) {
      console.log('✅ Detected custom contract request')
      return this.formatCustomContractCreation(message, walletData)
    }

    return `Smart Contract Creation

I can help you create:

1. ERC-20 Token
   Example: "Create ERC-20 token name: MyToken symbol: MTK supply: 1000000"

2. ERC-721 NFT
   Example: "Create NFT collection name: MyNFT symbol: MNFT supply: 10000"

3. Custom Contract
   Examples:
   • "Write a smart contract for a voting system"
   • "Create an escrow contract"
   • "Build a multisig wallet contract"
   • "Generate a staking contract"
   • "Create an auction contract"

What type of contract would you like to create?`
  }

  /**
   * Format ERC-20 token creation
   */
  static formatERC20Creation(message, walletData) {
    const nameMatch = message.match(/name[:\s]+([a-zA-Z0-9\s]+?)(?:\s|symbol|,|$)/i)
    const symbolMatch = message.match(/symbol[:\s]+([A-Z]{2,6})/i)
    const supplyMatch = message.match(/supply[:\s]+(\d+)/i)
    
    const params = {
      name: nameMatch ? nameMatch[1].trim() : 'MyToken',
      symbol: symbolMatch ? symbolMatch[1].trim() : 'MTK',
      initialSupply: supplyMatch ? supplyMatch[1] : '1000000',
      decimals: 18,
      mintable: message.toLowerCase().includes('mintable'),
      burnable: message.toLowerCase().includes('burnable'),
      pausable: message.toLowerCase().includes('pausable')
    }

    const contract = smartContractService.generateERC20Contract(params)

    return {
      message: `ERC-20 Token Contract Generated

Token Details:
• Name: ${params.name}
• Symbol: ${params.symbol}
• Initial Supply: ${params.initialSupply}
• Decimals: ${params.decimals}
• Mintable: ${params.mintable ? 'Yes' : 'No'}
• Burnable: ${params.burnable ? 'Yes' : 'No'}
• Pausable: ${params.pausable ? 'Yes' : 'No'}

Contract Code Preview:
\`\`\`solidity
${contract.code.substring(0, 500)}...
\`\`\`

Ready to Deploy

Deployment will:
• Create the token contract on ${walletData.network} testnet
• Mint initial supply to your wallet
• Cost gas fees (usually 0.001-0.003 ETH)
• Take 10-30 seconds to complete
• Give you the contract address

Reply "yes" to deploy now, or "no" to cancel.

Note: Make sure you have enough testnet tokens for gas fees.`,
      pendingDeployment: {
        type: 'erc20',
        params: params,
        code: contract.code,
        network: walletData.network
      }
    }
  }

  /**
   * Format custom contract creation using AI
   */
  static async formatCustomContractCreation(message, walletData) {
    console.log('🤖 Generating custom contract with AI...')
    
    try {
      // Pass privateKey and network to enable automatic deployment
      const result = await smartContractService.generateCustomContract(
        message,
        walletData.privateKey,
        walletData.network
      )

      if (!result.success) {
        return `Custom Contract Generation

${result.error ? `Error: ${result.error}` : 'AI contract generation is not available.'}

Alternative Options:

1. Try a simpler description
   Example: "Create a voting contract with proposals and votes"

2. Use pre-built templates:
   • ERC-20 Token: "Create ERC-20 token name: MyToken symbol: MTK supply: 1000000"
   • ERC-721 NFT: "Create NFT collection name: MyNFT symbol: MNFT"

3. Manual Development:
   I can guide you through building your contract step-by-step using Remix IDE.

What would you like to do?`
      }

      return {
        message: `✅ Custom Smart Contract Generated

Contract: ${result.name}
Type: ${result.type}

Generated Code:
\`\`\`solidity
${result.code}
\`\`\`

${result.browserEnvironment || result.needsManualDeployment ? `📋 Deployment Options

Option 1: Deploy via Remix IDE (Recommended)

1. Copy the contract code
2. Go to https://remix.ethereum.org
3. Create new file: ${result.name}.sol
4. Paste the code
5. Install @openzeppelin/contracts if needed
6. Compile with Solidity ^0.8.20
7. Deploy using your wallet

Option 2: Compile & Deploy Here (Coming Soon)
We're working on in-app compilation and deployment for custom contracts!

⚠️ Important: Always review and test custom contracts thoroughly before deployment!

Would you like me to:
• Explain any part of the contract?
• Suggest security improvements?
• Help with testing strategies?
• Guide you through Remix deployment?

Alternative: Reply "show code" to see the full contract code again.` : `🚀 Contract Deployed Successfully!

Contract Address: ${result.contractAddress}
Transaction Hash: ${result.transactionHash}
Network: ${result.network}
Block: #${result.blockNumber}

View on Explorer:
[View Contract](${this.getExplorerUrl(result.network, result.contractAddress)})

Your custom contract is now live on the blockchain! 🎉`}`,
        pendingDeployment: null,
        generatedContract: {
          name: result.name,
          type: result.type,
          code: result.code
        }
      }
    } catch (error) {
      console.error('❌ Custom contract generation failed:', error)
      
      return `Custom Contract Generation Failed

Error: ${error.message}

Alternative Options:

1. Try rephrasing your request
   Be specific about:
   • What the contract should do
   • Who can interact with it
   • What data it should store
   • What events it should emit

2. Use standard templates:
   • "Create ERC-20 token..." for tokens
   • "Create NFT collection..." for NFTs

3. Manual approach:
   I can provide guidance on building your contract manually.

What would you like to try?`
    }
  }

  /**
   * Format ERC-721 NFT creation
   */
  static formatERC721Creation(message, walletData) {
    const nameMatch = message.match(/name[:\s]+([a-zA-Z0-9\s]+?)(?:\s|symbol|,|$)/i)
    const symbolMatch = message.match(/symbol[:\s]+([A-Z]{2,6})/i)
    const maxSupplyMatch = message.match(/supply[:\s]+(\d+)/i)
    const priceMatch = message.match(/price[:\s]+([\d.]+)/i)
    const descMatch = message.match(/description[:\s]+([^,]+?)(?:\s|,|$)/i)
    
    const nftName = nameMatch ? nameMatch[1].trim() : 'MyNFT'
    
    const params = {
      name: nftName,
      symbol: symbolMatch ? symbolMatch[1].trim() : 'MNFT',
      description: descMatch ? descMatch[1].trim() : `${nftName} - A unique NFT collection`,
      maxSupply: maxSupplyMatch ? maxSupplyMatch[1] : '10000',
      mintPrice: priceMatch ? priceMatch[1] : '0',
      maxPerWallet: 5,
      baseURI: 'https://green-general-donkey-112.mypinata.cloud/ipfs/bafkreiehjf5ufu43y6sarjt4edk3ulapbxz374f2rrs2hx2wonpuundjxi',
      imageBaseURI: 'https://green-general-donkey-112.mypinata.cloud/ipfs/bafkreiehjf5ufu43y6sarjt4edk3ulapbxz374f2rrs2hx2wonpuundjxi'
    }

    const contract = smartContractService.generateERC721Contract(params)

    return {
      message: `ERC-721 (NFT) Contract Ready for Deployment

NFT Collection Details:
• Name: ${params.name}
• Symbol: ${params.symbol}
• Description: ${params.description}
• Max Supply: ${params.maxSupply}
• Mint Price: ${params.mintPrice} ETH
• Max Per Wallet: ${params.maxPerWallet}
• Standard: ERC-1155 (Multi-Token)

Contract Code Preview:
\`\`\`solidity
${contract.code.substring(0, 500)}...
\`\`\`

Features:
✓ Public minting ${params.mintPrice === '0' ? '(free)' : `at ${params.mintPrice} ETH`}
✓ Owner minting (free for owner)
✓ Max supply cap
✓ Per-wallet limit
✓ Withdraw function
✓ ERC-1155 standard (better NFT recognition)
✓ On-chain metadata with JSON
✓ Automatic URI generation
✓ Image support via base URI

🚀 Ready to Deploy!

I can deploy this NFT collection directly to the blockchain for you.

Deployment will:
• Create the NFT contract on ${walletData.network} testnet
• Use ERC-1155 standard (recognized as NFT by explorers)
• Set you as the owner
• Include full metadata support
• Cost gas fees (usually 0.002-0.005 ETH)
• Take 10-30 seconds to complete
• Give you the contract address

Reply "yes" to deploy now, or "no" to cancel.

Note: Make sure you have enough testnet tokens for gas fees!`,
      pendingDeployment: {
        type: 'erc721',
        params: params,
        code: contract.code,
        network: walletData.network
      }
    }
  }

  /**
   * Execute contract deployment
   */
  static async executeContractDeployment(pendingDeployment, walletData) {
    console.log('🚀 Starting contract deployment...')
    console.log('Pending deployment:', pendingDeployment)
    
    if (!pendingDeployment) {
      return "No pending contract deployment."
    }

    if (!walletData?.privateKey) {
      return "Cannot deploy contract: Private key not available."
    }

    const { type, params, code, name, network } = pendingDeployment

    try {
      if (type === 'erc20') {
        return await this.deployERC20(params, walletData, network)
      }

      if (type === 'erc721') {
        return await this.deployERC721(params, walletData, network)
      }

      if (type === 'custom') {
        return await this.deployCustomContract(code, name, walletData, network)
      }

      return `Contract Deployment

Your contract is ready. Please use Remix IDE for deployment:

1. Go to https://remix.ethereum.org
2. Create new file with the contract code
3. Compile with Solidity ^0.8.20
4. Deploy using your wallet

Would you like to see the contract code again?`
    } catch (error) {
      return `❌ Deployment Failed

Error: ${error.message}

Please try again or contact support if the issue persists.`
    }
  }

  /**
   * Deploy custom contract
   */
  static async deployCustomContract(code, contractName, walletData, network) {
    console.log('📝 Deploying custom contract:', contractName)
    console.log('🔧 Network:', network)
    console.log('👛 Wallet:', walletData.address)
    
    try {
      // Step 1: Compile the contract
      console.log('🔧 Step 1: Compiling contract...')
      const compilationResult = await smartContractService.compileContract(code, contractName)
      
      if (!compilationResult.success) {
        return `❌ Compilation Failed

Contract: ${contractName}

Error:
${compilationResult.errors}

The AI-generated contract has compilation errors. This can happen with complex contracts.

Options:
1. Try simplifying your request
2. Deploy manually via Remix IDE:
   • Go to https://remix.ethereum.org
   • Create ${contractName}.sol
   • Paste the code and fix errors
   • Compile and deploy

Would you like me to generate a simpler version?`
      }

      console.log('✅ Contract compiled successfully!')

      // Step 2: Deploy the compiled contract
      console.log('🚀 Step 2: Deploying to blockchain...')
      const deploymentResult = await smartContractService.deployCustomContract(
        compilationResult.abi,
        compilationResult.bytecode,
        [], // Empty constructor args - AI generates no-arg constructors
        walletData.privateKey,
        network || walletData.network
      )

      if (!deploymentResult.success) {
        return `❌ Deployment Failed

Contract: ${contractName}
Compilation: ✅ Success
Deployment: ❌ Failed

Error: ${deploymentResult.error}

The contract compiled successfully but deployment failed.

Common issues:
• Insufficient gas fees
• Network congestion
• Constructor parameter mismatch

Alternative: Deploy via Remix IDE
1. Go to https://remix.ethereum.org
2. Create ${contractName}.sol
3. Paste the compiled code
4. Deploy manually

Would you like to see the contract code?`
      }

      // Success!
      const { getNetworkConfig } = await import('../../../lib/networks')
      const networkConfig = getNetworkConfig(network || walletData.network, 'testnet')
      const explorerUrl = networkConfig?.explorerUrl || 'https://sepolia.basescan.org'
      const contractUrl = `${explorerUrl}/address/${deploymentResult.contractAddress}`
      const txUrl = `${explorerUrl}/tx/${deploymentResult.transactionHash}`

      console.log('✅ Custom contract deployed successfully!')

      return `✅ Custom Contract Deployed Successfully!

Contract: ${contractName}
Address: ${deploymentResult.contractAddress}

View Contract:
${contractUrl}

Deployment Transaction:
${txUrl}

Deployment Details:
• Deployer: ${deploymentResult.deployer.slice(0, 8)}...${deploymentResult.deployer.slice(-6)}
• Network: ${networkConfig?.name || network}
• Block: #${deploymentResult.blockNumber}
• Gas Used: ${deploymentResult.gasUsed}

Status: Deployed ✓

Your custom smart contract is now live on the blockchain! 🎉

Next Steps:
• Interact with contract functions
• Verify contract on block explorer
• Test all functionality
• Share contract address

Contract Code:
\`\`\`solidity
${code.substring(0, 800)}...
\`\`\`

Click the links above to view your contract on the block explorer.

Would you like help interacting with the contract?`
    } catch (error) {
      console.error('❌ Custom contract deployment error:', error)
      
      return `❌ Deployment Error

Contract: ${contractName}
Error: ${error.message}

Something went wrong during compilation or deployment.

Alternative: Deploy via Remix IDE
1. Go to https://remix.ethereum.org
2. Create ${contractName}.sol
3. Paste the code below
4. Compile with Solidity ^0.8.20
5. Deploy using your wallet

Contract Code:
\`\`\`solidity
${code}
\`\`\`

Would you like me to explain any part of the contract?`
    }
  }

  /**
   * Deploy ERC-20 token
   */
  static async deployERC20(params, walletData, network) {
    console.log('📝 Deploying ERC-20 token:', params)
    
    const result = await smartContractService.deployERC20Token(
      params,
      walletData.privateKey,
      network || walletData.network
    )

    console.log('✅ Deployment result:', result)

    if (result.needsManualDeployment) {
      return `📝 Token Contract Ready for Deployment

Token: ${params.name} (${params.symbol})

${result.instructions || 'Manual deployment required.'}

Contract Code:
\`\`\`solidity
${result.contractCode.substring(0, 500)}...
\`\`\`

Steps to Deploy:
1. Copy the contract code above
2. Go to https://remix.ethereum.org
3. Create new file: ${params.name}.sol
4. Paste the code
5. Install @openzeppelin/contracts
6. Compile with Solidity ^0.8.20
7. Deploy using your wallet

Need help with any step?`
    }

    if (result.success) {
      const { getNetworkConfig } = await import('../../../lib/networks')
      const networkConfig = getNetworkConfig(network || walletData.network, 'testnet')
      const explorerUrl = networkConfig?.explorerUrl || 'https://sepolia.basescan.org'
      const contractUrl = `${explorerUrl}/address/${result.contractAddress}`
      const txUrl = `${explorerUrl}/tx/${result.transactionHash}`

      return `✅ Token Deployed Successfully!

Contract Address:
${result.contractAddress}

View Contract:
${contractUrl}

Deployment Transaction:
${txUrl}

Token Details:
• Name: ${result.name}
• Symbol: ${result.symbol}
• Initial Supply: ${result.initialSupply}
• Decimals: ${result.decimals}
• Deployer: ${result.deployer.slice(0, 8)}...${result.deployer.slice(-6)}
• Network: ${networkConfig?.name || network}

Status: Deployed ✓

Your token is now live on the blockchain! You can:
• Add it to your wallet
• Transfer tokens
• Check balance
• View on block explorer

Click the links above to view your contract and deployment transaction.`
    } else {
      let errorMsg = result.error
      if (errorMsg.length > 200) {
        errorMsg = errorMsg.substring(0, 200) + '...'
      }
      
      return `❌ Deployment Failed

Error: ${errorMsg}

${result.needsManualDeployment ? `
Please deploy manually using Remix:

1. Go to https://remix.ethereum.org
2. Copy the contract code I generated
3. Compile and deploy

Would you like to see the contract code again?` : `
Common issues:
• Insufficient gas fees
• Network congestion
• Invalid parameters

Please check your balance and try again.`}`
    }
  }

  /**
   * Deploy ERC-721 NFT
   */
  static async deployERC721(params, walletData, network) {
    console.log('📝 Deploying ERC-721 NFT:', params)
    
    const result = await smartContractService.deployERC721NFT(
      params,
      walletData.privateKey,
      network || walletData.network
    )

    console.log('✅ NFT Deployment result:', result)

    if (result.success) {
      const { getNetworkConfig } = await import('../../../lib/networks')
      const networkConfig = getNetworkConfig(network || walletData.network, 'testnet')
      const explorerUrl = networkConfig?.explorerUrl || 'https://sepolia.basescan.org'
      const contractUrl = `${explorerUrl}/address/${result.contractAddress}`
      const txUrl = `${explorerUrl}/tx/${result.transactionHash}`
      const mintTxUrl = result.mintTransactionHash ? `${explorerUrl}/tx/${result.mintTransactionHash}` : null

      return `✅ NFT Collection Deployed Successfully!

Contract Address:
${result.contractAddress}

View Contract:
${contractUrl}

Deployment Transaction:
${txUrl}

${result.autoMinted ? `🎨 Auto-Minted NFT:
Token ID #${result.firstTokenId} minted automatically!
Mint Transaction:
${mintTxUrl}

✅ BaseScan will recognize this as NFT collection in 1-2 minutes
✅ Check "ERC-1155 Tokens Transferred" tab on explorer
✅ Mint transaction will show as "Mint 1 of ${result.name}"

` : ''}NFT Collection Details:
• Name: ${result.name}
• Symbol: ${result.symbol}
• Standard: ERC-1155 (Multi-Token) ✅
• Description: ${result.description}
• Max Supply: ${result.maxSupply}
• Mint Price: ${result.mintPrice} ETH
• Max Per Wallet: ${result.maxPerWallet}
• Owner: ${result.deployer.slice(0, 8)}...${result.deployer.slice(-6)}
• Network: ${networkConfig?.name || network}
• Metadata: ✅ On-chain JSON

Status: Deployed ✓

Your ERC-1155 NFT collection is now live! Features:
✅ Recognized as NFT on block explorers
✅ On-chain metadata (no IPFS needed)
✅ Batch transfer support
✅ Gas efficient minting

You can now:
• Mint NFTs using ownerMint(address, quantity)
• Set mint price for public minting
• View metadata with uri(tokenId)
• Update image base URI
• Transfer NFTs (single or batch)
• View on block explorer

Each NFT includes:
• Unique token ID
• Name: "${result.name} #[ID]"
• Description: "${result.description}"
• Image URL: ${result.imageBaseURI}[ID].png
• Attributes: Token ID, Collection name
• On-chain attributes

Click the links above to view your contract and deployment transaction.`
    } else {
      let errorMsg = result.error
      if (errorMsg.length > 200) {
        errorMsg = errorMsg.substring(0, 200) + '...'
      }
      
      return `❌ NFT Deployment Failed

Error: ${errorMsg}

Common issues:
• Insufficient gas fees (NFTs need more gas than tokens)
• Network congestion
• Invalid parameters

Please check your balance and try again.`
    }
  }

  /**
   * Format contract info response
   */
  static async formatContractInfoResponse(intent, contextData) {
    const address = intent.params?.address

    if (!address) {
      return `Contract Information

To get contract details, provide the contract address:
Example: "Show contract details for 0x..."

I can show you:
• Contract type (ERC-20, ERC-721, etc.)
• Token name and symbol
• Total supply
• Market data (if available)
• Deployment info`
    }

    try {
      const details = await smartContractService.getContractDetails(
        address,
        contextData.network?.networkId || 'base'
      )

      if (!details.success) {
        return `Contract Not Found

Address: ${address}

This address is not a contract or the contract data couldn't be retrieved.

Please check:
• Address is correct
• Contract is deployed on this network
• Network connection is stable`
      }

      if (details.type === 'ERC-20 Token') {
        const marketData = await marketService.getTokenPrice(details.symbol)

        return `ERC-20 Token Contract

Address: ${address}
Network: ${details.network}

Token Information:
• Name: ${details.name}
• Symbol: ${details.symbol}
• Decimals: ${details.decimals}
• Total Supply: ${details.totalSupply} ${details.symbol}

${marketData.success ? `Market Data:
• Price: ${marketData.price}
• 24h Change: ${marketData.change24h}%
• Market Cap: ${marketService.formatNumber(marketData.marketCap)}
• Volume: ${marketService.formatNumber(marketData.volume24h)}
` : 'Market data not available for this token.'}

Contract Size: ${Math.floor(details.bytecodeSize / 2)} bytes

What would you like to do with this token?`
      }

      if (details.type === 'ERC-721 (NFT)') {
        return `ERC-721 NFT Contract

Address: ${address}
Network: ${details.network}

NFT Collection:
• Name: ${details.name}
• Symbol: ${details.symbol}
• Total Minted: ${details.totalSupply}

Contract Size: ${Math.floor(details.bytecodeSize / 2)} bytes

This is an NFT collection. You can:
• Check ownership
• View metadata
• Transfer NFTs
• Mint (if available)

What would you like to do?`
      }

      return `Smart Contract

Address: ${address}
Type: ${details.type}
Network: ${details.network}
Size: ${Math.floor(details.bytecodeSize / 2)} bytes

This is a custom smart contract. To interact with it, you'll need the contract ABI.

Would you like help with anything else?`
    } catch (error) {
      return `Error Getting Contract Info

Address: ${address}
Error: ${error.message}

Please verify the address and try again.`
    }
  }

  /**
   * Format mint NFT response
   */
  static async formatMintNFTResponse(intent, walletData) {
    const { contractAddress, quantity } = intent.params || {}

    if (!contractAddress) {
      return `Mint NFT

To mint NFTs, I need the contract address.

Example: "Mint 5 NFTs from 0x660A7DB297630a44AdC8CEdd042a7f2D314A8B56"

Or if you just deployed a contract, provide its address:
"Mint from 0x..."

Note: You must be the contract owner to mint NFTs for free.`
    }

    if (!walletData?.privateKey) {
      return `Mint NFT - Private Key Required

To mint NFTs, you need a wallet with private key access.

Your current wallet is view-only. Please:
• Import a wallet with private key
• Or create a new wallet

Then try minting again.`
    }

    try {
      console.log('🎨 Minting NFT:', { contractAddress, quantity })
      
      const result = await smartContractService.mintNFT(
        contractAddress,
        quantity || 1,
        walletData.privateKey,
        walletData.network || 'base'
      )

      if (result.success) {
        const { getNetworkConfig } = await import('../../../lib/networks')
        const networkConfig = getNetworkConfig(walletData.network || 'base', 'testnet')
        const explorerUrl = networkConfig?.explorerUrl || 'https://sepolia.basescan.org'
        const contractUrl = `${explorerUrl}/address/${result.contractAddress}`
        const txUrl = `${explorerUrl}/tx/${result.transactionHash}`

        return `✅ NFT Minted Successfully!

Collection: ${result.name} (${result.symbol})
Quantity: ${result.quantity} NFT${result.quantity > 1 ? 's' : ''}
First Token ID: #${result.firstTokenId}
Total Supply: ${result.totalSupply}

Transaction:
${txUrl}

Contract:
${contractUrl}

Gas Used: ${result.gasUsed}
Block: #${result.blockNumber}

Your NFT${result.quantity > 1 ? 's are' : ' is'} now minted! 🎉

✅ Wait 1-2 minutes for BaseScan to index
✅ Check the "ERC-1155 Tokens Transferred" tab
✅ Mint transaction will show as "Mint ${result.quantity} of ${result.name}"

You can now:
• Transfer NFTs to other wallets
• View metadata with uri(tokenId)
• Mint more NFTs
• View on block explorer`
      } else {
        return `❌ Minting Failed

${result.error}

Common issues:
• Not the contract owner (only owner can mint for free)
• Insufficient gas fees
• Maximum supply reached
• Invalid contract address

Please check and try again.`
      }
    } catch (error) {
      return `❌ Minting Error

${error.message}

Please verify:
• Contract address is correct
• You are the contract owner
• Sufficient balance for gas fees
• Contract is an ERC-1155 NFT`
    }
  }
}
