/**
 * Smart Contract Service - Generate and deploy smart contracts
 * Handles ERC-20, ERC-1155 (NFT), and custom contracts
 */

import { ethers } from 'ethers'
import { getEVMProvider } from '../../lib/evmWalletUtils'
import { ERC20_ABI, ERC20_BYTECODE } from '../contracts/CompiledERC20.js'
import { ERC1155_ABI, ERC1155_BYTECODE } from '../contracts/CompiledERC1155.js'

class SmartContractService {
  /**
   * Generate ERC-20 token contract code
   */
  generateERC20Contract(params) {
    const {
      name = 'MyToken',
      symbol = 'MTK',
      decimals = 18,
      initialSupply = '1000000',
      mintable = false,
      burnable = false,
      pausable = false
    } = params

    const contract = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
${mintable ? 'import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";' : ''}
${burnable ? 'import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";' : ''}
${pausable ? 'import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";' : ''}
import "@openzeppelin/contracts/access/Ownable.sol";

contract ${name.replace(/\s+/g, '')} is ERC20${mintable ? ', ERC20Burnable' : ''}${pausable ? ', ERC20Pausable' : ''}, Ownable {
    constructor() ERC20("${name}", "${symbol}") Ownable(msg.sender) {
        _mint(msg.sender, ${initialSupply} * 10 ** decimals());
    }
${mintable ? `
    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }
` : ''}${pausable ? `
    function pause() public onlyOwner {
        _pause();
    }

    function unpause() public onlyOwner {
        _unpause();
    }
` : ''}
    function decimals() public pure override returns (uint8) {
        return ${decimals};
    }
}
`

    return {
      success: true,
      code: contract,
      name: name,
      symbol: symbol,
      type: 'ERC-20',
      features: {
        mintable,
        burnable,
        pausable
      }
    }
  }

  /**
   * Generate ERC-721 (NFT) contract code
   */
  generateERC721Contract(params) {
    const {
      name = 'MyNFT',
      symbol = 'MNFT',
      baseURI = '',
      maxSupply = 10000,
      mintPrice = '0.01',
      maxPerWallet = 5
    } = params

    const contract = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

contract ${name.replace(/\s+/g, '')} is ERC721, ERC721URIStorage, Ownable {
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIdCounter;

    uint256 public constant MAX_SUPPLY = ${maxSupply};
    uint256 public constant MINT_PRICE = ${parseFloat(mintPrice)} ether;
    uint256 public constant MAX_PER_WALLET = ${maxPerWallet};
    string private _baseTokenURI;

    mapping(address => uint256) public mintedPerWallet;

    constructor() ERC721("${name}", "${symbol}") Ownable(msg.sender) {
        _baseTokenURI = "${baseURI}";
    }

    function mint(uint256 quantity) public payable {
        require(_tokenIdCounter.current() + quantity <= MAX_SUPPLY, "Max supply reached");
        require(mintedPerWallet[msg.sender] + quantity <= MAX_PER_WALLET, "Max per wallet exceeded");
        require(msg.value >= MINT_PRICE * quantity, "Insufficient payment");

        for (uint256 i = 0; i < quantity; i++) {
            uint256 tokenId = _tokenIdCounter.current();
            _tokenIdCounter.increment();
            _safeMint(msg.sender, tokenId);
        }

        mintedPerWallet[msg.sender] += quantity;
    }

    function ownerMint(address to, uint256 quantity) public onlyOwner {
        require(_tokenIdCounter.current() + quantity <= MAX_SUPPLY, "Max supply reached");
        
        for (uint256 i = 0; i < quantity; i++) {
            uint256 tokenId = _tokenIdCounter.current();
            _tokenIdCounter.increment();
            _safeMint(to, tokenId);
        }
    }

    function setBaseURI(string memory baseURI) public onlyOwner {
        _baseTokenURI = baseURI;
    }

    function _baseURI() internal view override returns (string memory) {
        return _baseTokenURI;
    }

    function tokenURI(uint256 tokenId) public view override(ERC721, ERC721URIStorage) returns (string memory) {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId) public view override(ERC721, ERC721URIStorage) returns (bool) {
        return super.supportsInterface(interfaceId);
    }

    function withdraw() public onlyOwner {
        uint256 balance = address(this).balance;
        payable(owner()).transfer(balance);
    }

    function totalSupply() public view returns (uint256) {
        return _tokenIdCounter.current();
    }
}
`

    return {
      success: true,
      code: contract,
      name: name,
      symbol: symbol,
      type: 'ERC-721 (NFT)',
      features: {
        maxSupply,
        mintPrice,
        maxPerWallet
      }
    }
  }

  /**
   * Deploy ERC-20 token contract DIRECTLY to blockchain
   */
  async deployERC20Token(params, privateKey, network = 'base') {
    try {
      console.log('🔧 Starting ERC-20 deployment:', params)
      
      const { name, symbol, decimals = 18, initialSupply } = params

      const provider = getEVMProvider(network, 'testnet')
      if (!provider) {
        throw new Error(`Provider not available for network: ${network}`)
      }
      
      const wallet = new ethers.Wallet(privateKey, provider)
      console.log('👛 Deploying from:', wallet.address)

      // Check balance
      const balance = await provider.getBalance(wallet.address)
      console.log('💰 Balance:', ethers.formatEther(balance), 'ETH')
      
      if (balance === 0n) {
        throw new Error('Insufficient balance for gas fees')
      }

      // Use properly compiled bytecode and ABI from Solidity compiler
      console.log('🏭 Creating contract factory with compiled bytecode...')
      console.log('📝 Bytecode size:', (ERC20_BYTECODE.length - 2) / 2, 'bytes')
      const factory = new ethers.ContractFactory(ERC20_ABI, ERC20_BYTECODE, wallet)

      // Note: The Solidity contract multiplies by 10^18 internally, so we pass the raw number
      console.log('💰 Initial Supply (raw):', initialSupply.toString())

      console.log('🚀 Deploying to blockchain...')
      const contract = await factory.deploy(name, symbol, initialSupply, {
        gasLimit: 1000000
      })
      
      console.log('⏳ Waiting for confirmation...')
      const receipt = await contract.deploymentTransaction().wait()
      
      const contractAddress = await contract.getAddress()

      console.log('✅ Deployed at:', contractAddress)

      return {
        success: true,
        contractAddress,
        transactionHash: receipt.hash,
        deployer: wallet.address,
        name,
        symbol,
        initialSupply,
        decimals,
        network,
        blockNumber: receipt.blockNumber
      }
    } catch (error) {
      console.error('❌ Deployment failed:', error)
      
      // Clean up error message - remove long hex strings
      let errorMsg = error.message
      
      // Remove long hex values from error message
      errorMsg = errorMsg.replace(/0x[a-fA-F0-9]{100,}/g, '[hex data]')
      errorMsg = errorMsg.replace(/value="[^"]{100,}"/g, 'value="[truncated]"')
      
      // Provide user-friendly messages
      if (error.message.includes('insufficient funds')) {
        errorMsg = 'Insufficient funds for gas. Get testnet tokens from faucet.'
      } else if (error.message.includes('nonce')) {
        errorMsg = 'Nonce error. Wait a few seconds and try again.'
      } else if (error.message.includes('BytesLike') || error.message.includes('invalid')) {
        errorMsg = 'Contract deployment error. Please check your wallet balance and network connection.'
      } else if (errorMsg.length > 150) {
        // Truncate very long error messages
        errorMsg = errorMsg.substring(0, 150) + '...'
      }
      
      return {
        success: false,
        error: errorMsg
      }
    }
  }

  /**
   * Deploy ERC-1155 (NFT) contract DIRECTLY to blockchain with full metadata support
   * ERC-1155 is better recognized by block explorers as NFTs
   */
  async deployERC721NFT(params, privateKey, network = 'base') {
    try {
      console.log('🔧 Starting ERC-1155 NFT deployment:', params)
      
      const { 
        name, 
        symbol,
        description = `${name} NFT Collection`,
        maxSupply = 10000, 
        mintPrice = '0', 
        maxPerWallet = 5,
        imageBaseURI = 'https://api.walletx.ai/nft/'
      } = params

      const provider = getEVMProvider(network, 'testnet')
      if (!provider) {
        throw new Error(`Provider not available for network: ${network}`)
      }
      
      const wallet = new ethers.Wallet(privateKey, provider)
      console.log('👛 Deploying from:', wallet.address)

      // Check balance
      const balance = await provider.getBalance(wallet.address)
      console.log('💰 Balance:', ethers.formatEther(balance), 'ETH')
      
      if (balance === 0n) {
        throw new Error('Insufficient balance for gas fees')
      }

      // Use ERC-1155 bytecode (better recognized as NFT by block explorers)
      console.log('🏭 Creating ERC-1155 NFT contract factory...')
      console.log('📝 Bytecode size:', (ERC1155_BYTECODE.length - 2) / 2, 'bytes')
      const factory = new ethers.ContractFactory(ERC1155_ABI, ERC1155_BYTECODE, wallet)

      // Convert mint price to wei
      const mintPriceWei = ethers.parseEther(mintPrice.toString())
      console.log('� DMint Price:', ethers.formatEther(mintPriceWei), 'ETH')
      console.log('� Descrgiption:', description)
      console.log('🖼️  Image Base URI:', imageBaseURI)

      console.log('🚀 Deploying ERC-1155 NFT contract to blockchain...')
      const contract = await factory.deploy(
        name, 
        symbol,
        description,
        maxSupply, 
        mintPriceWei, 
        maxPerWallet,
        imageBaseURI,
        {
          gasLimit: 2500000
        }
      )
      
      console.log('⏳ Waiting for confirmation...')
      const receipt = await contract.deploymentTransaction().wait()
      
      const contractAddress = await contract.getAddress()

      console.log('✅ ERC-1155 NFT Contract deployed at:', contractAddress)

      // 🎨 AUTOMATICALLY MINT 1 NFT to trigger BaseScan NFT recognition
      console.log('🎨 Auto-minting 1 NFT to trigger BaseScan indexing...')
      let mintTxHash = null
      let firstTokenId = '0'
      
      try {
        const mintTx = await contract.ownerMint(wallet.address, 1, {
          gasLimit: 200000
        })
        
        console.log('⏳ Waiting for mint confirmation...')
        const mintReceipt = await mintTx.wait()
        mintTxHash = mintReceipt.hash
        
        console.log('✅ Auto-minted Token ID #0')
        console.log('📤 Mint TX:', mintTxHash)
      } catch (mintError) {
        console.warn('⚠️  Auto-mint failed (non-critical):', mintError.message)
        // Continue even if auto-mint fails - deployment was successful
      }

      return {
        success: true,
        contractAddress,
        transactionHash: receipt.hash,
        mintTransactionHash: mintTxHash,
        deployer: wallet.address,
        name,
        symbol,
        description,
        maxSupply,
        mintPrice,
        maxPerWallet,
        imageBaseURI,
        network,
        blockNumber: receipt.blockNumber,
        firstTokenId,
        autoMinted: mintTxHash ? true : false,
        type: 'ERC-1155',
        hasMetadata: true
      }
    } catch (error) {
      console.error('❌ NFT Deployment failed:', error)
      
      // Clean up error message
      let errorMsg = error.message
      
      // Remove long hex values from error message
      errorMsg = errorMsg.replace(/0x[a-fA-F0-9]{100,}/g, '[hex data]')
      errorMsg = errorMsg.replace(/value="[^"]{100,}"/g, 'value="[truncated]"')
      
      // Provide user-friendly messages
      if (error.message.includes('insufficient funds')) {
        errorMsg = 'Insufficient funds for gas. Get testnet tokens from faucet.'
      } else if (error.message.includes('nonce')) {
        errorMsg = 'Nonce error. Wait a few seconds and try again.'
      } else if (error.message.includes('BytesLike') || error.message.includes('invalid')) {
        errorMsg = 'Contract deployment error. Please check your wallet balance and network connection.'
      } else if (errorMsg.length > 150) {
        // Truncate very long error messages
        errorMsg = errorMsg.substring(0, 150) + '...'
      }
      
      return {
        success: false,
        error: errorMsg
      }
    }
  }

  /**
   * Mint NFT from deployed ERC-1155 contract
   */
  async mintNFT(contractAddress, quantity, privateKey, network = 'base') {
    try {
      console.log('🎨 Minting NFT from contract:', contractAddress)
      
      const provider = getEVMProvider(network, 'testnet')
      if (!provider) {
        throw new Error(`Provider not available for network: ${network}`)
      }
      
      const wallet = new ethers.Wallet(privateKey, provider)
      console.log('👛 Minting from:', wallet.address)

      // Check balance
      const balance = await provider.getBalance(wallet.address)
      console.log('💰 Balance:', ethers.formatEther(balance), 'ETH')
      
      if (balance === 0n) {
        throw new Error('Insufficient balance for gas fees')
      }

      // Create contract instance
      const contract = new ethers.Contract(contractAddress, ERC1155_ABI, wallet)

      // Get contract info
      const name = await contract.name()
      const symbol = await contract.symbol()
      const totalSupply = await contract.totalSupply()
      
      console.log('📝 Contract:', name, '(' + symbol + ')')
      console.log('📊 Current Supply:', totalSupply.toString())
      console.log('🎯 Minting', quantity, 'NFT(s)...')

      // Mint NFTs (owner mint is free)
      const tx = await contract.ownerMint(wallet.address, quantity, {
        gasLimit: 200000 * quantity
      })
      
      console.log('⏳ Waiting for confirmation...')
      const receipt = await tx.wait()
      
      const newTotalSupply = await contract.totalSupply()
      const firstTokenId = totalSupply.toString()

      console.log('✅ Minted successfully!')

      return {
        success: true,
        transactionHash: receipt.hash,
        blockNumber: receipt.blockNumber,
        gasUsed: receipt.gasUsed.toString(),
        contractAddress,
        name,
        symbol,
        quantity,
        firstTokenId,
        totalSupply: newTotalSupply.toString(),
        network
      }
    } catch (error) {
      console.error('❌ Minting failed:', error)
      
      let errorMsg = error.message
      
      if (error.message.includes('Not owner')) {
        errorMsg = 'You are not the owner of this contract. Only the contract owner can mint NFTs for free.'
      } else if (error.message.includes('insufficient funds')) {
        errorMsg = 'Insufficient funds for gas fees.'
      } else if (error.message.includes('Max supply reached')) {
        errorMsg = 'Maximum supply reached. Cannot mint more NFTs.'
      } else if (errorMsg.length > 150) {
        errorMsg = errorMsg.substring(0, 150) + '...'
      }
      
      return {
        success: false,
        error: errorMsg
      }
    }
  }

  /**
   * Generate custom smart contract using AI
   */
  async generateCustomContract(description, privateKey = null, network = 'base') {
    try {
      const apiKey = import.meta.env.VITE_WALLETX_API_KEY
      
      if (!apiKey || apiKey === 'undefined' || apiKey.length < 10) {
        return {
          success: false,
          error: 'AI API key not configured',
          needsManualDeployment: true
        }
      }

      const { GoogleGenerativeAI } = await import('@google/generative-ai')
      const genAI = new GoogleGenerativeAI(apiKey)
      
      const model = genAI.getGenerativeModel({ 
        model: "gemini-2.5-flash",
        generationConfig: {
          temperature: 0.5,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 8000,
        }
      })

      const prompt = `You are a Solidity smart contract expert. Generate a COMPLETE, FULL smart contract based on this request:

"${description}"

CRITICAL REQUIREMENTS:
1. Write the COMPLETE contract - DO NOT stop mid-way
2. Use Solidity ^0.8.20
3. DO NOT use @openzeppelin imports - write all code from scratch
4. DO NOT import any external contracts or libraries
5. Write Ownable pattern manually if needed (owner variable + onlyOwner modifier)
6. Include ALL functions - do not leave any incomplete
7. MUST include closing braces for all functions and the contract
8. Keep comments MINIMAL - focus on complete code
9. Include SPDX license identifier (MIT)
10. Add security features manually: owner checks, reentrancy guards if needed
11. Include events for state changes
12. Make sure the contract compiles without errors

SECURITY PATTERNS (write manually, no imports):
- Ownable: address public owner; modifier onlyOwner() { require(msg.sender == owner, "Not owner"); _; }
- ReentrancyGuard: bool private locked; modifier nonReentrant() { require(!locked, "Reentrant"); locked = true; _; locked = false; }
- Use call{value: amount}("") instead of transfer() for ETH transfers

IMPORTANT: 
- Write the ENTIRE contract from start to finish
- Do NOT truncate or stop early
- Ensure all functions are complete with closing braces
- The contract MUST be ready to compile
- DO NOT wrap the code in markdown code blocks
- DO NOT add \`\`\`solidity or \`\`\` markers
- Return ONLY the raw Solidity code
- NO EXTERNAL IMPORTS - everything must be self-contained

Generate ONLY the complete Solidity code. Start directly with // SPDX-License-Identifier: and end with the final closing brace of the contract.`

      console.log('🤖 Generating custom contract with AI...')
      const result = await model.generateContent(prompt)
      const response = result.response
      let contractCode = response.text()

      // Clean up the response - remove markdown code blocks if present
      contractCode = contractCode.replace(/```solidity\n?/g, '')
      contractCode = contractCode.replace(/```\n?/g, '')
      contractCode = contractCode.trim()

      // Extract contract name
      const contractNameMatch = contractCode.match(/contract\s+(\w+)/)
      const contractName = contractNameMatch ? contractNameMatch[1] : 'CustomContract'

      console.log('✅ Custom contract generated:', contractName)

      // If privateKey and network provided, compile and deploy automatically
      if (privateKey && network) {
        console.log('🔧 Auto-compiling and deploying to', network, '...')
        
        // Step 1: Compile the contract
        const compilationResult = await this.compileContract(contractCode, contractName)
        
        // Check if compilation is not available in browser
        if (!compilationResult.success && compilationResult.browserEnvironment) {
          console.warn('⚠️  Browser compilation not available, returning code for manual deployment')
          return {
            success: true,
            code: contractCode,
            name: contractName,
            type: 'Custom Contract',
            needsManualDeployment: true,
            canCompile: false,
            browserEnvironment: true,
            instructions: `✅ Custom Contract Generated: ${contractName}

⚠️  In-browser compilation is not available. Please deploy via Remix IDE:

📋 Deployment Steps:

1. Copy the contract code below
2. Go to https://remix.ethereum.org
3. Create new file: ${contractName}.sol
4. Paste the code
5. Go to "Solidity Compiler" tab (left sidebar)
6. Select compiler version: 0.8.20 or higher
7. Click "Compile ${contractName}.sol"
8. Go to "Deploy & Run Transactions" tab
9. Select "Injected Provider - MetaMask"
10. Make sure you're on ${network} testnet
11. Click "Deploy"
12. Confirm the transaction in your wallet

✅ Benefits:
• Visual interface for deployment
• Easy to verify on block explorer
• Full control over gas settings
• Can test functions immediately

💡 After Deployment:
• Copy the contract address
• Verify on block explorer
• Test all functions
• Share with your team

Contract Code:
\`\`\`solidity
${contractCode}
\`\`\`

Need help with any step? Just ask!`
          }
        }
        
        if (!compilationResult.success) {
          return {
            success: false,
            code: contractCode,
            name: contractName,
            type: 'Custom Contract',
            error: 'Compilation failed: ' + (compilationResult.errors || compilationResult.error),
            needsManualDeployment: true
          }
        }

        console.log('✅ Contract compiled successfully')

        // Step 2: Deploy the compiled contract
        // Note: Empty constructor args array - AI should generate contracts with no-arg constructors
        const deploymentResult = await this.deployCustomContract(
          compilationResult.abi,
          compilationResult.bytecode,
          [], // Empty constructor args
          privateKey,
          network
        )

        if (!deploymentResult.success) {
          return {
            success: false,
            code: contractCode,
            name: contractName,
            type: 'Custom Contract',
            compiled: true,
            abi: compilationResult.abi,
            bytecode: compilationResult.bytecode,
            error: 'Deployment failed: ' + deploymentResult.error,
            needsManualDeployment: true
          }
        }

        console.log('✅ Contract deployed successfully!')

        return {
          success: true,
          code: contractCode,
          name: contractName,
          type: 'Custom Contract',
          compiled: true,
          deployed: true,
          contractAddress: deploymentResult.contractAddress,
          transactionHash: deploymentResult.transactionHash,
          deployer: deploymentResult.deployer,
          network: deploymentResult.network,
          blockNumber: deploymentResult.blockNumber,
          gasUsed: deploymentResult.gasUsed,
          abi: compilationResult.abi,
          needsManualDeployment: false
        }
      }

      // If no privateKey/network, return code only for manual deployment
      return {
        success: true,
        code: contractCode,
        name: contractName,
        type: 'Custom Contract',
        needsManualDeployment: true,
        canCompile: true,
        instructions: `📋 Deployment Options:

Option 1: Deploy via Remix IDE (Recommended)
1. Copy the contract code
2. Go to https://remix.ethereum.org
3. Create new file: ${contractName}.sol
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
• Guide you through Remix deployment?`
      }
    } catch (error) {
      console.error('❌ Custom contract generation failed:', error)
      return {
        success: false,
        error: error.message,
        needsManualDeployment: true
      }
    }
  }

  /**
   * Compile Solidity contract using local solc compiler
   * Note: This only works in Node.js environment, not in browser
   */
  async compileContract(sourceCode, contractName) {
    try {
      console.log('🔧 Attempting to compile contract:', contractName)
      
      // Check if we're in a browser environment
      if (typeof window !== 'undefined') {
        console.warn('⚠️  Solidity compiler not available in browser')
        return {
          success: false,
          error: 'Browser compilation not supported',
          needsManualCompilation: true,
          browserEnvironment: true
        }
      }
      
      // Dynamic import of solc (only works in Node.js)
      const solc = await import('solc')
      
      // Prepare the source for compilation
      const input = {
        language: 'Solidity',
        sources: {
          [`${contractName}.sol`]: {
            content: sourceCode
          }
        },
        settings: {
          outputSelection: {
            '*': {
              '*': ['abi', 'evm.bytecode.object', 'evm.deployedBytecode.object']
            }
          },
          optimizer: {
            enabled: true,
            runs: 200
          }
        }
      }

      console.log('📝 Compiling with Solidity compiler...')
      
      const output = JSON.parse(solc.default.compile(JSON.stringify(input)))

      // Check for errors
      if (output.errors) {
        const errors = output.errors.filter(error => error.severity === 'error')
        if (errors.length > 0) {
          console.error('❌ Compilation errors:', errors)
          return {
            success: false,
            errors: errors.map(e => e.formattedMessage).join('\n\n')
          }
        }
        
        // Show warnings
        const warnings = output.errors.filter(error => error.severity === 'warning')
        if (warnings.length > 0) {
          console.warn('⚠️  Compilation warnings:', warnings.length)
        }
      }

      // Extract compiled contract
      const contracts = output.contracts[`${contractName}.sol`]
      if (!contracts || !contracts[contractName]) {
        throw new Error('Contract not found in compilation output')
      }

      const contract = contracts[contractName]
      const abi = contract.abi
      const bytecode = '0x' + contract.evm.bytecode.object

      if (!bytecode || bytecode === '0x') {
        throw new Error('No bytecode generated - contract may have errors')
      }

      console.log('✅ Contract compiled successfully')
      console.log('📝 ABI functions:', abi.filter(item => item.type === 'function').length)
      console.log('📝 Bytecode size:', Math.floor((bytecode.length - 2) / 2), 'bytes')

      return {
        success: true,
        abi,
        bytecode,
        contractName
      }
    } catch (error) {
      console.error('❌ Compilation failed:', error)
      
      // Check if it's a browser environment error
      const isBrowserError = error.message.includes('util.inherits') || 
                            error.message.includes('Cannot find module') ||
                            error.message.includes('externalized')
      
      return {
        success: false,
        error: isBrowserError ? 'Compilation not available in browser' : error.message,
        needsManualCompilation: true,
        browserEnvironment: isBrowserError
      }
    }
  }

  /**
   * Deploy compiled custom contract to blockchain
   */
  async deployCustomContract(abi, bytecode, constructorArgs, privateKey, network = 'base') {
    try {
      console.log('🚀 Deploying custom contract')
      
      const provider = getEVMProvider(network, 'testnet')
      if (!provider) {
        throw new Error(`Provider not available for network: ${network}`)
      }
      
      const wallet = new ethers.Wallet(privateKey, provider)
      console.log('👛 Deploying from:', wallet.address)

      // Check balance
      const balance = await provider.getBalance(wallet.address)
      console.log('💰 Balance:', ethers.formatEther(balance), 'ETH')
      
      if (balance === 0n) {
        throw new Error('Insufficient balance for gas fees')
      }

      console.log('🏭 Creating contract factory...')
      const factory = new ethers.ContractFactory(abi, bytecode, wallet)

      console.log('🚀 Deploying to blockchain...')
      console.log('📦 Constructor args:', constructorArgs)
      
      const contract = await factory.deploy(...constructorArgs, {
        gasLimit: 5000000
      })
      
      console.log('⏳ Waiting for confirmation...')
      const receipt = await contract.deploymentTransaction().wait()
      
      const contractAddress = await contract.getAddress()

      console.log('✅ Deployed at:', contractAddress)

      return {
        success: true,
        contractAddress,
        transactionHash: receipt.hash,
        deployer: wallet.address,
        network,
        blockNumber: receipt.blockNumber,
        gasUsed: receipt.gasUsed.toString()
      }
    } catch (error) {
      console.error('❌ Deployment failed:', error)
      
      let errorMsg = error.message
      errorMsg = errorMsg.replace(/0x[a-fA-F0-9]{100,}/g, '[hex data]')
      
      if (error.message.includes('insufficient funds')) {
        errorMsg = 'Insufficient funds for gas. Get testnet tokens from faucet.'
      } else if (error.message.includes('invalid opcode')) {
        errorMsg = 'Contract has compilation errors. Please review the code.'
      } else if (errorMsg.length > 200) {
        errorMsg = errorMsg.substring(0, 200) + '...'
      }
      
      return {
        success: false,
        error: errorMsg
      }
    }
  }

  /**
   * Get contract details from deployed address
   */
  async getContractDetails(contractAddress, network = 'base') {
    try {
      const provider = getEVMProvider(network, 'testnet')
      const code = await provider.getCode(contractAddress)
      
      if (code === '0x') {
        throw new Error('Address is not a contract')
      }

      const erc20ABI = [
        "function name() view returns (string)",
        "function symbol() view returns (string)",
        "function decimals() view returns (uint8)",
        "function totalSupply() view returns (uint256)"
      ]

      let contractType = 'Unknown'
      let details = {}

      try {
        const contract = new ethers.Contract(contractAddress, erc20ABI, provider)
        const [name, symbol, decimals, totalSupply] = await Promise.all([
          contract.name(),
          contract.symbol(),
          contract.decimals(),
          contract.totalSupply()
        ])

        contractType = 'ERC-20 Token'
        details = {
          name,
          symbol,
          decimals: decimals.toString(),
          totalSupply: ethers.formatUnits(totalSupply, decimals),
          totalSupplyRaw: totalSupply.toString()
        }
      } catch (e) {
        contractType = 'Custom Contract'
        details = { message: 'Contract detected but type unknown' }
      }

      return {
        success: true,
        address: contractAddress,
        type: contractType,
        network,
        bytecodeSize: code.length,
        ...details
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      }
    }
  }
}

export default new SmartContractService()
