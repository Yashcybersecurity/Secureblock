# AnonReviewBAC - Anonymous Peer Review System with Blockchain Access Control

A decentralized anonymous peer review system built on Ethereum blockchain with bias and access control mechanisms.

## Project Structure

```
AnonReviewBAC/
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── pages/         # Page components
│       ├── components/    # Reusable components
│       ├── utils/         # Utility functions
│       ├── contracts/     # ABI files
│       ├── App.jsx
│       └── index.js
├── smart_contracts/       # Solidity contracts
│   ├── contracts/
│   │   └── AnonReviewBAC.sol
│   ├── scripts/
│   │   └── deploy.js
│   └── hardhat.config.js
├── server/                # Express backend
│   ├── index.js
│   └── package.json
└── README.md
```

## Features

### User Roles
- **Authors**: Submit papers for peer review
- **Reviewers**: Provide anonymous reviews
- **Editors**: Manage the review process
- **Auditors**: Audit the system for bias and access control violations

### Key Capabilities
- Anonymous paper submission and review
- Bias Detection and Analysis (BAC)
- Role-based access control
- Blockchain-based audit trail
- Cryptographic anonymity
- Smart contract-based paper and review management

## Technology Stack

### Frontend
- React 18
- React Router v6
- Ethers.js v6
- Tailwind CSS
- PostCSS

### Backend
- Node.js
- Express.js
- Ethers.js

### Blockchain
- Solidity ^0.8.0
- Ethereum
- Hardhat (development framework)
│   │   └── AnonReviewBAC.sol
│   ├── scripts/
│   │   └── deploy.js
│   ├── test/                  # Contract tests
│   └── hardhat.config.js
├── server/                    # Express backend server
│   ├── index.js
│   └── package.json
├── .gitignore
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MetaMask or compatible Web3 wallet
- Hardhat (for smart contract development)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/AnonReviewBAC.git
   cd AnonReviewBAC
   ```

2. **Install dependencies**
   ```bash
   # Client dependencies
   cd client && npm install
   
   # Smart contract dependencies
   cd ../smart_contracts && npm install
   
   # Server dependencies
   cd ../server && npm install
   ```

3. **Setup environment variables**
   ```bash
   # In smart_contracts/
   cp .env.example .env
   # Fill in your network RPC URLs and private key
   
   # In server/
   cp .env.example .env
   # Configure server settings
   ```

4. **Deploy smart contracts**
   ```bash
   cd smart_contracts
   npx hardhat compile
   npx hardhat run scripts/deploy.js --network localhost
   ```

5. **Start the development server**
   ```bash
   # In server/
   npm start
   
   # In client/ (new terminal)
   npm start
   ```

## Smart Contract Functions

### User Management
- `registerUser(role)` - Register a new user with a specific role
- `getUser(address)` - Retrieve user information

### Paper Submission
- `submitPaper(title, contentHash, reviewDeadline)` - Submit a new paper for review
- `updatePaperStatus(paperId, newStatus)` - Update paper status

### Review Process
- `assignReviewer(paperId, reviewerAddress)` - Assign a reviewer
- `submitReview(paperId, reviewContent, score)` - Submit a review
- `getPaperReviews(paperId)` - Get all reviews for a paper

## Frontend Pages

- **Login** - User authentication and wallet connection
- **AuthorDashboard** - Submit and manage papers
- **ReviewerDashboard** - View assigned papers and submit reviews
- **EditorDashboard** - Manage submissions and make decisions
- **AuditDashboard** - View system audit logs
- **BACReport** - Bias and access control analysis
- **PaperView** - View paper details and reviews

## Backend Components

### Utilities
- **bacDetector.js** - Analyzes papers for bias and access control issues
- **biasChecker.js** - Detailed bias analysis of content

### API Endpoints
- `GET /api/health` - Server health check
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/papers` - Get all papers
- `POST /api/papers` - Submit new paper
- `GET /api/papers/:paperId` - Get paper details
- `GET /api/reviews/:paperId` - Get paper reviews
- `POST /api/reviews` - Submit review
- `POST /api/analyze-bac` - Analyze paper for BAC issues

## Technologies Used

- **Frontend**: React, React Router, Tailwind CSS
- **Blockchain**: Solidity, Hardhat, ethers.js
- **Backend**: Express.js, Node.js
- **Web3**: MetaMask, ethers.js
- **Database**: Blockchain (Ethereum)

## Security Considerations

- All sensitive data should be encrypted
- Implement proper authentication and authorization
- Use IPFS for secure content storage
- Implement rate limiting on API endpoints
- Regular security audits of smart contracts

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For questions or issues, please open an issue on GitHub or contact the development team.

## Roadmap

- [ ] Implement IPFS integration for paper storage
- [ ] Add advanced bias detection algorithms
- [ ] Implement role-based access control (RBAC)
- [ ] Add paper recommendation system
- [ ] Create comprehensive audit logging
- [ ] Implement payment/incentive system
- [ ] Add multi-chain support

---

**Note**: This is a development version. Please ensure proper security audits before production deployment.
