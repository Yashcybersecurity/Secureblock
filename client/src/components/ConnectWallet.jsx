import React, { useState } from 'react';

const ConnectWallet = ({ onConnect }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [account, setAccount] = useState(null);

  const connectWallet = async () => {
    try {
      if (typeof window !== 'undefined' && window.ethereum) {
        const accounts = await window.ethereum.request({
          method: 'eth_requestAccounts',
        });
        setAccount(accounts[0]);
        setIsConnected(true);
        onConnect && onConnect(accounts[0]);
      } else {
        alert('Please install MetaMask');
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
    }
  };

  const disconnectWallet = () => {
    setIsConnected(false);
    setAccount(null);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {!isConnected ? (
        <button
          onClick={connectWallet}
          className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition font-semibold"
        >
          Connect Wallet
        </button>
      ) : (
        <div className="text-center">
          <p className="text-green-600 font-semibold">Wallet Connected</p>
          <p className="text-sm text-gray-600 mt-1">
            {account && `${account.substring(0, 6)}...${account.substring(38)}`}
          </p>
          <button
            onClick={disconnectWallet}
            className="mt-2 bg-gray-500 text-white px-4 py-1 rounded hover:bg-gray-600 text-sm"
          >
            Disconnect
          </button>
        </div>
      )}
    </div>
  );
};

export default ConnectWallet;
