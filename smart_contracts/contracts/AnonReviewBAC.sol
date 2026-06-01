// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title AnonReviewBAC
 * @dev Anonymous Peer Review System with Blockchain Access Control
 */

contract AnonReviewBAC {
    // Enums for user roles
    enum Role { Author, Reviewer, Editor, Auditor }

    // Structs
    struct User {
        address walletAddress;
        Role role;
        bool isActive;
        uint256 registeredAt;
    }

    struct Paper {
        bytes32 paperId;
        address authorAddress;
        string title;
        string contentHash; // IPFS hash
        uint256 submittedAt;
        PaperStatus status;
        uint256 reviewDeadline;
    }

    struct Review {
        bytes32 reviewId;
        bytes32 paperId;
        address reviewerAddress;
        string contentHash; // IPFS hash
        uint8 score; // 1-10
        uint256 submittedAt;
    }

    enum PaperStatus { Submitted, UnderReview, Accepted, Rejected, Revisions }

    // State variables
    mapping(address => User) public users;
    mapping(bytes32 => Paper) public papers;
    mapping(bytes32 => Review[]) public paperReviews;
    mapping(bytes32 => address[]) public paperAssignedReviewers;
    
    bytes32[] public paperIds;
    address[] public registeredUsers;

    // Events
    event UserRegistered(address indexed userAddress, Role role);
    event PaperSubmitted(bytes32 indexed paperId, address indexed author);
    event ReviewerAssigned(bytes32 indexed paperId, address indexed reviewer);
    event ReviewSubmitted(bytes32 indexed paperId, address indexed reviewer);
    event PaperStatusChanged(bytes32 indexed paperId, PaperStatus newStatus);
    event BiasDetected(bytes32 indexed paperId, string severity);

    // Modifiers
    modifier onlyRegistered() {
        require(users[msg.sender].isActive, "User not registered");
        _;
    }

    modifier onlyRole(Role _role) {
        require(users[msg.sender].role == _role, "Insufficient permissions");
        _;
    }

    modifier paperExists(bytes32 _paperId) {
        require(papers[_paperId].submittedAt != 0, "Paper does not exist");
        _;
    }

    /**
     * @dev Register a new user
     */
    function registerUser(Role _role) public {
        require(!users[msg.sender].isActive, "User already registered");
        
        users[msg.sender] = User({
            walletAddress: msg.sender,
            role: _role,
            isActive: true,
            registeredAt: block.timestamp
        });
        
        registeredUsers.push(msg.sender);
        emit UserRegistered(msg.sender, _role);
    }

    /**
     * @dev Submit a new paper
     */
    function submitPaper(
        string memory _title,
        string memory _contentHash,
        uint256 _reviewDeadline
    ) public onlyRegistered onlyRole(Role.Author) returns (bytes32) {
        bytes32 paperId = keccak256(
            abi.encodePacked(msg.sender, _title, block.timestamp)
        );
        
        papers[paperId] = Paper({
            paperId: paperId,
            authorAddress: msg.sender,
            title: _title,
            contentHash: _contentHash,
            submittedAt: block.timestamp,
            status: PaperStatus.Submitted,
            reviewDeadline: _reviewDeadline
        });
        
        paperIds.push(paperId);
        emit PaperSubmitted(paperId, msg.sender);
        return paperId;
    }

    /**
     * @dev Assign a reviewer to a paper
     */
    function assignReviewer(
        bytes32 _paperId,
        address _reviewerAddress
    ) public onlyRegistered onlyRole(Role.Editor) paperExists(_paperId) {
        require(users[_reviewerAddress].role == Role.Reviewer, "Address is not a reviewer");
        
        paperAssignedReviewers[_paperId].push(_reviewerAddress);
        emit ReviewerAssigned(_paperId, _reviewerAddress);
    }

    /**
     * @dev Submit a review
     */
    function submitReview(
        bytes32 _paperId,
        string memory _reviewContent,
        uint8 _score
    ) public onlyRegistered onlyRole(Role.Reviewer) paperExists(_paperId) {
        require(_score >= 1 && _score <= 10, "Score must be between 1 and 10");
        require(block.timestamp <= papers[_paperId].reviewDeadline, "Review deadline passed");
        
        bytes32 reviewId = keccak256(
            abi.encodePacked(_paperId, msg.sender, block.timestamp)
        );
        
        Review memory review = Review({
            reviewId: reviewId,
            paperId: _paperId,
            reviewerAddress: msg.sender,
            contentHash: _reviewContent,
            score: _score,
            submittedAt: block.timestamp
        });
        
        paperReviews[_paperId].push(review);
        emit ReviewSubmitted(_paperId, msg.sender);
    }

    /**
     * @dev Get reviews for a paper
     */
    function getPaperReviews(bytes32 _paperId)
        public
        view
        paperExists(_paperId)
        returns (Review[] memory)
    {
        return paperReviews[_paperId];
    }

    /**
     * @dev Get assigned reviewers for a paper
     */
    function getPaperReviewers(bytes32 _paperId)
        public
        view
        paperExists(_paperId)
        returns (address[] memory)
    {
        return paperAssignedReviewers[_paperId];
    }

    /**
     * @dev Update paper status
     */
    function updatePaperStatus(bytes32 _paperId, PaperStatus _newStatus)
        public
        onlyRegistered
        onlyRole(Role.Editor)
        paperExists(_paperId)
    {
        papers[_paperId].status = _newStatus;
        emit PaperStatusChanged(_paperId, _newStatus);
    }

    /**
     * @dev Get total number of papers
     */
    function getPaperCount() public view returns (uint256) {
        return paperIds.length;
    }

    /**
     * @dev Get user information
     */
    function getUser(address _address) public view returns (User memory) {
        return users[_address];
    }
}
