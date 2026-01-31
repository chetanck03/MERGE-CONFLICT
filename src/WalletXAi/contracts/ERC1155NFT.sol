// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * ERC-1155 Multi-Token Standard with Metadata
 * Supports both fungible and non-fungible tokens
 * Better recognized by block explorers as NFTs
 */
contract ERC1155NFT {
    string public name;
    string public symbol;
    string public contractDescription;
    address public owner;
    uint256 public totalSupply;
    uint256 public maxSupply;
    uint256 public mintPrice;
    uint256 public maxPerWallet;
    string public baseMetadataURI;
    
    mapping(uint256 => mapping(address => uint256)) private _balances;
    mapping(address => mapping(address => bool)) private _operatorApprovals;
    mapping(address => uint256) public mintedPerWallet;
    mapping(uint256 => uint256) public tokenSupply;
    
    event TransferSingle(address indexed operator, address indexed from, address indexed to, uint256 id, uint256 value);
    event TransferBatch(address indexed operator, address indexed from, address indexed to, uint256[] ids, uint256[] values);
    event ApprovalForAll(address indexed account, address indexed operator, bool approved);
    event URI(string value, uint256 indexed id);
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }
    
    constructor(
        string memory _name,
        string memory _symbol,
        string memory _description,
        uint256 _maxSupply,
        uint256 _mintPrice,
        uint256 _maxPerWallet,
        string memory _baseURI
    ) {
        name = _name;
        symbol = _symbol;
        contractDescription = _description;
        maxSupply = _maxSupply;
        mintPrice = _mintPrice;
        maxPerWallet = _maxPerWallet;
        baseMetadataURI = _baseURI;
        owner = msg.sender;
    }
    
    function mint(uint256 quantity) public payable {
        require(totalSupply + quantity <= maxSupply, "Max supply reached");
        require(mintedPerWallet[msg.sender] + quantity <= maxPerWallet, "Max per wallet exceeded");
        require(msg.value >= mintPrice * quantity, "Insufficient payment");
        
        for (uint256 i = 0; i < quantity; i++) {
            uint256 tokenId = totalSupply;
            totalSupply++;
            
            _balances[tokenId][msg.sender] = 1;
            tokenSupply[tokenId] = 1;
            mintedPerWallet[msg.sender]++;
            
            emit TransferSingle(msg.sender, address(0), msg.sender, tokenId, 1);
            emit URI(uri(tokenId), tokenId);
        }
    }
    
    function ownerMint(address to, uint256 quantity) public onlyOwner {
        require(totalSupply + quantity <= maxSupply, "Max supply reached");
        
        for (uint256 i = 0; i < quantity; i++) {
            uint256 tokenId = totalSupply;
            totalSupply++;
            
            _balances[tokenId][to] = 1;
            tokenSupply[tokenId] = 1;
            
            emit TransferSingle(msg.sender, address(0), to, tokenId, 1);
            emit URI(uri(tokenId), tokenId);
        }
    }
    
    function balanceOf(address account, uint256 id) public view returns (uint256) {
        require(account != address(0), "Invalid address");
        return _balances[id][account];
    }
    
    function balanceOfBatch(address[] memory accounts, uint256[] memory ids) public view returns (uint256[] memory) {
        require(accounts.length == ids.length, "Length mismatch");
        
        uint256[] memory batchBalances = new uint256[](accounts.length);
        
        for (uint256 i = 0; i < accounts.length; i++) {
            batchBalances[i] = balanceOf(accounts[i], ids[i]);
        }
        
        return batchBalances;
    }
    
    function setApprovalForAll(address operator, bool approved) public {
        require(msg.sender != operator, "Cannot approve self");
        _operatorApprovals[msg.sender][operator] = approved;
        emit ApprovalForAll(msg.sender, operator, approved);
    }
    
    function isApprovedForAll(address account, address operator) public view returns (bool) {
        return _operatorApprovals[account][operator];
    }
    
    function safeTransferFrom(
        address from,
        address to,
        uint256 id,
        uint256 amount,
        bytes memory
    ) public {
        require(to != address(0), "Invalid recipient");
        require(
            from == msg.sender || isApprovedForAll(from, msg.sender),
            "Not authorized"
        );
        
        uint256 fromBalance = _balances[id][from];
        require(fromBalance >= amount, "Insufficient balance");
        
        _balances[id][from] = fromBalance - amount;
        _balances[id][to] += amount;
        
        emit TransferSingle(msg.sender, from, to, id, amount);
    }
    
    function safeBatchTransferFrom(
        address from,
        address to,
        uint256[] memory ids,
        uint256[] memory amounts,
        bytes memory
    ) public {
        require(ids.length == amounts.length, "Length mismatch");
        require(to != address(0), "Invalid recipient");
        require(
            from == msg.sender || isApprovedForAll(from, msg.sender),
            "Not authorized"
        );
        
        for (uint256 i = 0; i < ids.length; i++) {
            uint256 id = ids[i];
            uint256 amount = amounts[i];
            
            uint256 fromBalance = _balances[id][from];
            require(fromBalance >= amount, "Insufficient balance");
            
            _balances[id][from] = fromBalance - amount;
            _balances[id][to] += amount;
        }
        
        emit TransferBatch(msg.sender, from, to, ids, amounts);
    }
    
    function uri(uint256 tokenId) public view returns (string memory) {
        bytes memory dataURI = abi.encodePacked(
            '{',
                '"name": "', name, ' #', _toString(tokenId), '",',
                '"description": "', contractDescription, '",',
                '"image": "', baseMetadataURI, _toString(tokenId), '.png",',
                '"attributes": [',
                    '{"trait_type": "Token ID", "value": ', _toString(tokenId), '},',
                    '{"trait_type": "Collection", "value": "', name, '"}',
                ']',
            '}'
        );
        
        return string(
            abi.encodePacked(
                "data:application/json;utf8,",
                dataURI
            )
        );
    }
    
    function contractURI() public view returns (string memory) {
        bytes memory dataURI = abi.encodePacked(
            '{',
                '"name": "', name, '",',
                '"description": "', contractDescription, '",',
                '"image": "', baseMetadataURI, 'collection.png",',
                '"external_link": "https://walletx.ai"',
            '}'
        );
        
        return string(
            abi.encodePacked(
                "data:application/json;utf8,",
                dataURI
            )
        );
    }
    
    function setBaseURI(string memory _baseURI) public onlyOwner {
        baseMetadataURI = _baseURI;
    }
    
    function setMintPrice(uint256 _mintPrice) public onlyOwner {
        mintPrice = _mintPrice;
    }
    
    function withdraw() public onlyOwner {
        payable(owner).transfer(address(this).balance);
    }
    
    function supportsInterface(bytes4 interfaceId) public pure returns (bool) {
        return
            interfaceId == 0x01ffc9a7 || // ERC165
            interfaceId == 0xd9b67a26 || // ERC1155
            interfaceId == 0x0e89341c;   // ERC1155MetadataURI
    }
    
    function _toString(uint256 value) internal pure returns (string memory) {
        if (value == 0) {
            return "0";
        }
        uint256 temp = value;
        uint256 digits;
        while (temp != 0) {
            digits++;
            temp /= 10;
        }
        bytes memory buffer = new bytes(digits);
        while (value != 0) {
            digits -= 1;
            buffer[digits] = bytes1(uint8(48 + uint256(value % 10)));
            value /= 10;
        }
        return string(buffer);
    }
}
