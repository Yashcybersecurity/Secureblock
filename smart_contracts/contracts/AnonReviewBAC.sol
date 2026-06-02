// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title AnonReviewBAC
 * @dev Anonymous Peer Review System with Blockchain Access Control
 */

contract AnonReviewBAC {
    // Enums for user roles
    enum Role { None, Author, Reviewer, Editor, Auditor }

    // Enums for paper stage
    enum Stage { Submitted, UnderReview, Rebuttal, Decision, Closed }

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
        Stage stage;
        uint256 reviewDeadline;
    }

    struct Review {
        bytes32 reviewId;
        bytes32 paperId;
        address reviewerAddress;
        bytes32 pseudonymousToken; // Anonymization token
        string contentHash; // IPFS hash
        uint8 score; // 1-10
        uint256 submittedAt;
    }

    struct AccessLog {
        bytes32 paperId;
        address accessor;
        uint256 timestamp;
        string action;
    }

    // State variables
    mapping(address => User) public users;
    mapping(bytes32 => Paper) public papers;
    mapping(bytes32 => Review[]) public paperReviews;
    mapping(bytes32 => address[]) public paperAssignedReviewers;
    mapping(bytes32 => bytes32[]) public reviewerTokens; // paperId => pseudonymous tokens
    mapping(bytes32 => AccessLog[]) public accessLogs; // paperId => access logs
    
    bytes32[] public paperIds;
    address[] public registeredUsers;

    // Events
    event UserRegistered(address indexed userAddress, Role role);
    event PaperSubmitted(bytes32 indexed paperId, address indexed author);
    event ReviewerAssigned(bytes32 indexed paperId, address indexed reviewer, bytes32 pseudonymousToken);
    event ReviewSubmitted(bytes32 indexed paperId, address indexed reviewer);
    event PaperStatusChanged(bytes32 indexed paperId, Stage newStatus);
    event BiasDetected(bytes32 indexed paperId, string severity);
    event AccessLogged(bytes32 indexed paperId, address indexed accessor, string action);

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
        require(_role != Role.None, "Role cannot be None");
        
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
            stage: Stage.Submitted,
            reviewDeadline: _reviewDeadline
        });
        
        paperIds.push(paperId);
        logAccess(paperId, "Paper Submitted");
        emit PaperSubmitted(paperId, msg.sender);
        return paperId;
    }

    /**
     * @dev Assign a reviewer to a paper and generate pseudonymous token
     */
    function assignReviewer(
        bytes32 _paperId,
        address _reviewerAddress
    ) public onlyRegistered onlyRole(Role.Editor) paperExists(_paperId) {
        require(users[_reviewerAddress].role == Role.Reviewer, "Address is not a reviewer");
        
        // Generate pseudonymous token for the reviewer
        bytes32 pseudonymousToken = keccak256(
            abi.encodePacked(_paperId, _reviewerAddress, block.timestamp)
        );
        
        paperAssignedReviewers[_paperId].push(_reviewerAddress);
        reviewerTokens[_paperId].push(pseudonymousToken);
        
        logAccess(_paperId, "Reviewer Assigned");
        emit ReviewerAssigned(_paperId, _reviewerAddress, pseudonymousToken);
    }

    /**
     * @dev Submit a review with commitment hash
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
        
        // Generate pseudonymous token for this review
        bytes32 pseudonymousToken = keccak256(
            abi.encodePacked(_paperId, msg.sender, reviewId)
        );
        
        Review memory review = Review({
            reviewId: reviewId,
            paperId: _paperId,
            reviewerAddress: msg.sender,
            pseudonymousToken: pseudonymousToken,
            contentHash: _reviewContent,
            score: _score,
            submittedAt: block.timestamp
        });
        
        paperReviews[_paperId].push(review);
        logAccess(_paperId, "Review Submitted");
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
     * @dev Update paper stage
     */
    function updatePaperStatus(bytes32 _paperId, Stage _newStage)
        public
        onlyRegistered
        onlyRole(Role.Editor)
        paperExists(_paperId)
    {
        papers[_paperId].stage = _newStage;
        logAccess(_paperId, "Stage Updated");
        emit PaperStatusChanged(_paperId, _newStage);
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

    /**
     * @dev Check if a user can access a paper
     */
    function canAccessPaper(bytes32 _paperId, address _user)
        public
        view
        paperExists(_paperId)
        returns (bool)
    {
        // Author can always access their own paper
        if (papers[_paperId].authorAddress == _user) {
            return true;
        }
        
        // Editors can access all papers
        if (users[_user].role == Role.Editor) {
            return true;
        }
        
        // Auditors can access all papers
        if (users[_user].role == Role.Auditor) {
            return true;
        }
        
        // Reviewers can access papers they are assigned to
        if (users[_user].role == Role.Reviewer) {
            address[] memory reviewers = paperAssignedReviewers[_paperId];
            for (uint256 i = 0; i < reviewers.length; i++) {
                if (reviewers[i] == _user) {
                    return true;
                }
            }
        }
        
        return false;
    }

    /**
     * @dev Get anonymized reviews for a paper (returns only pseudonymous tokens and scores)
     */
    function getAnonymizedReviews(bytes32 _paperId)
        public
        view
        paperExists(_paperId)
        returns (bytes32[] memory tokens, uint8[] memory scores)
    {
        Review[] memory reviews = paperReviews[_paperId];
        tokens = new bytes32[](reviews.length);
        scores = new uint8[](reviews.length);
        
        for (uint256 i = 0; i < reviews.length; i++) {
            tokens[i] = reviews[i].pseudonymousToken;
            scores[i] = reviews[i].score;
        }
        
        return (tokens, scores);
    }

    /**
     * @dev Log access to a paper
     */
    function logAccess(bytes32 _paperId, string memory _action)
        internal
    {
        AccessLog memory log = AccessLog({
            paperId: _paperId,
            accessor: msg.sender,
            timestamp: block.timestamp,
            action: _action
        });
        
        accessLogs[_paperId].push(log);
        emit AccessLogged(_paperId, msg.sender, _action);
    }

    /**
     * @dev Get access logs for a paper
     */
    function getAccessLogs(bytes32 _paperId)
        public
        view
        paperExists(_paperId)
        returns (AccessLog[] memory)
    {
        return accessLogs[_paperId];
    }
}
