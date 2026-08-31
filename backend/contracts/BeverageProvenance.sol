// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract BeverageProvenance is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;

    // Struct to hold inventory changes
    struct StockUpdate {
        uint256 timestamp;
        string productId;
        uint256 newStockLevel;
        string action;
    }

    // Mapping for product stock alerts
    mapping(string => StockUpdate[]) public productHistory;

    // Events for tracking
    event ProductMinted(uint256 indexed tokenId, string productId, address owner, string uri);
    event StockUpdated(string indexed productId, uint256 newStockLevel, string action, uint256 timestamp);

    constructor() ERC721("VintoraProvenance", "VNTP") Ownable(msg.sender) {}

    /**
     * @dev Mint a Digital Certificate (NFT) for rare high-value items
     */
    function mintCertificateOfAuthenticity(address to, string memory productId, string memory uri) public onlyOwner returns (uint256) {
        uint256 tokenId = _nextTokenId++;
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);
        
        emit ProductMinted(tokenId, productId, to, uri);
        return tokenId;
    }

    /**
     * @dev Log an immutable inventory stock change on-chain
     */
    function updateStock(string memory productId, uint256 newStockLevel, string memory action) public onlyOwner {
        StockUpdate memory update = StockUpdate({
            timestamp: block.timestamp,
            productId: productId,
            newStockLevel: newStockLevel,
            action: action
        });
        
        productHistory[productId].push(update);
        emit StockUpdated(productId, newStockLevel, action, block.timestamp);
    }
    
    /**
     * @dev Get supply chain history count for a product
     */
    function getProductHistoryCount(string memory productId) public view returns (uint256) {
        return productHistory[productId].length;
    }
}
