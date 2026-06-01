/**
 * Copyright © 2024-Present Dr.J.Chandra Priya and R. Nikil Sri Shen. All Rights Reserved.
 * @file web3.js
 * @description This file initializes and exports a Web3 instance connected to the user's Ethereum provider
 *              via MetaMask. It also requests access to the user's Ethereum accounts.
 * @authors
 *   - Dr. J. Chandra Priya
 *   - R. Nikil Sri Shen
 * @copyright 2024-Present
 * @license All rights reserved. Unauthorized use, reproduction, or distribution of this code
 *          is strictly prohibited without explicit permission from the authors.
 */

import Web3 from "web3"; // Import the Web3 library for interacting with the Ethereum blockchain

let web3;

// Check if MetaMask (or another Web3 provider) is available
if (window.ethereum) {
  // Request access to the user's Ethereum accounts through MetaMask
  window.ethereum.request({ method: "eth_requestAccounts" }).catch((error) => {
    console.warn("User rejected MetaMask connection:", error);
  });

  console.log("MetaMask provider available");

  // Create a new Web3 instance connected to the user's Ethereum provider (MetaMask)
  web3 = new Web3(window.ethereum);
} else {
  // Fallback: Create a Web3 instance with a default provider (local development)
  console.warn("MetaMask not detected. Using development provider (http://localhost:8545)");
  web3 = new Web3(new Web3.providers.HttpProvider("http://localhost:8545"));
}

console.log(web3);

// Export the Web3 instance for use in other parts of the application
export default web3;
