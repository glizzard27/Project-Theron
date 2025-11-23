// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title TheronToken
 * @dev Implementation of the Theron (THRN) cryptocurrency token
 * 
 * Token Philosophy: "The Strategic Hunter"
 * Theron represents traders who strategically hunt for opportunities in the crypto market.
 * 
 * Features:
 * - ERC20 standard compliant
 * - Fixed total supply of 1,000,000,000 THRN (1 billion)
 * - Burnable: tokens can be permanently removed from circulation
 * - Pausable: emergency pause functionality for security
 * - Ownable: controlled by deployer address
 * 
 * @author Project Theron Team
 */
contract TheronToken is ERC20, ERC20Burnable, ERC20Pausable, Ownable {
    
    // Total supply: 1 billion tokens with 18 decimals
    uint256 private constant INITIAL_SUPPLY = 1_000_000_000 * 10**18;
    
    /**
     * @dev Constructor that mints the entire supply to the deployer
     * The deployer becomes the owner and receives all tokens
     */
    constructor() ERC20("Theron", "THRN") Ownable(msg.sender) {
        _mint(msg.sender, INITIAL_SUPPLY);
    }
    
    /**
     * @dev Pause token transfers
     * Can only be called by the contract owner
     * Useful for emergency situations
     */
    function pause() public onlyOwner {
        _pause();
    }
    
    /**
     * @dev Unpause token transfers
     * Can only be called by the contract owner
     */
    function unpause() public onlyOwner {
        _unpause();
    }
    
    /**
     * @dev Hook that is called before any transfer of tokens
     * This includes minting and burning
     * Ensures transfers are not paused
     */
    function _update(address from, address to, uint256 value)
        internal
        override(ERC20, ERC20Pausable)
    {
        super._update(from, to, value);
    }
    
    /**
     * @dev Returns the number of decimals used for token amounts
     * Standard ERC20 uses 18 decimals
     */
    function decimals() public pure override returns (uint8) {
        return 18;
    }
}
