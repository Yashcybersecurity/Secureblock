const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AnonReviewBAC", function () {
  let anonReviewBAC;
  let owner, author, reviewer, editor, auditor;

  beforeEach(async function () {
    const AnonReviewBAC = await ethers.getContractFactory("AnonReviewBAC");
    anonReviewBAC = await AnonReviewBAC.deploy();
    await anonReviewBAC.deployed();

    [owner, author, reviewer, editor, auditor] = await ethers.getSigners();
  });

  describe("User Registration", function () {
    it("Should allow users to register", async function () {
      const authorAddress = author.address;
      const roleAuthor = 0; // Author role

      await anonReviewBAC.connect(author).registerUser(roleAuthor);
      const user = await anonReviewBAC.getUser(authorAddress);

      expect(user.isActive).to.equal(true);
      expect(user.role).to.equal(roleAuthor);
    });

    it("Should prevent duplicate registration", async function () {
      const roleAuthor = 0;

      await anonReviewBAC.connect(author).registerUser(roleAuthor);

      await expect(
        anonReviewBAC.connect(author).registerUser(roleAuthor)
      ).to.be.revertedWith("User already registered");
    });
  });

  describe("Paper Submission", function () {
    beforeEach(async function () {
      await anonReviewBAC.connect(author).registerUser(0); // Register as author
    });

    it("Should allow authors to submit papers", async function () {
      const title = "Test Paper";
      const contentHash = "QmTestHash123456789";
      const reviewDeadline = Math.floor(Date.now() / 1000) + 30 * 24 * 60 * 60; // 30 days

      const tx = await anonReviewBAC
        .connect(author)
        .submitPaper(title, contentHash, reviewDeadline);
      const receipt = await tx.wait();

      expect(receipt.status).to.equal(1);
    });

    it("Should not allow non-authors to submit papers", async function () {
      await anonReviewBAC.connect(reviewer).registerUser(1); // Register as reviewer

      const title = "Test Paper";
      const contentHash = "QmTestHash123456789";
      const reviewDeadline = Math.floor(Date.now() / 1000) + 30 * 24 * 60 * 60;

      await expect(
        anonReviewBAC.connect(reviewer).submitPaper(title, contentHash, reviewDeadline)
      ).to.be.revertedWith("Insufficient permissions");
    });
  });

  describe("Review Process", function () {
    let paperId;

    beforeEach(async function () {
      // Register users
      await anonReviewBAC.connect(author).registerUser(0); // Author
      await anonReviewBAC.connect(reviewer).registerUser(1); // Reviewer
      await anonReviewBAC.connect(editor).registerUser(2); // Editor

      // Submit a paper
      const title = "Test Paper";
      const contentHash = "QmTestHash123456789";
      const reviewDeadline = Math.floor(Date.now() / 1000) + 30 * 24 * 60 * 60;

      const tx = await anonReviewBAC
        .connect(author)
        .submitPaper(title, contentHash, reviewDeadline);
      const receipt = await tx.wait();

      // Extract paperId from event
      const submitEvent = receipt.events.find(
        (e) => e.event === "PaperSubmitted"
      );
      paperId = submitEvent.args.paperId;
    });

    it("Should allow editors to assign reviewers", async function () {
      await anonReviewBAC
        .connect(editor)
        .assignReviewer(paperId, reviewer.address);

      const reviewers = await anonReviewBAC.getPaperReviewers(paperId);
      expect(reviewers).to.include(reviewer.address);
    });

    it("Should allow reviewers to submit reviews", async function () {
      await anonReviewBAC
        .connect(editor)
        .assignReviewer(paperId, reviewer.address);

      const reviewContent = "QmReviewHash123456789";
      const score = 8;

      const tx = await anonReviewBAC
        .connect(reviewer)
        .submitReview(paperId, reviewContent, score);
      const receipt = await tx.wait();

      expect(receipt.status).to.equal(1);
    });

    it("Should reject invalid review scores", async function () {
      await anonReviewBAC
        .connect(editor)
        .assignReviewer(paperId, reviewer.address);

      const reviewContent = "QmReviewHash123456789";
      const invalidScore = 15; // Score > 10

      await expect(
        anonReviewBAC
          .connect(reviewer)
          .submitReview(paperId, reviewContent, invalidScore)
      ).to.be.revertedWith("Score must be between 1 and 10");
    });
  });

  describe("Paper Status", function () {
    let paperId;

    beforeEach(async function () {
      await anonReviewBAC.connect(author).registerUser(0);
      await anonReviewBAC.connect(editor).registerUser(2);

      const title = "Test Paper";
      const contentHash = "QmTestHash123456789";
      const reviewDeadline = Math.floor(Date.now() / 1000) + 30 * 24 * 60 * 60;

      const tx = await anonReviewBAC
        .connect(author)
        .submitPaper(title, contentHash, reviewDeadline);
      const receipt = await tx.wait();

      const submitEvent = receipt.events.find(
        (e) => e.event === "PaperSubmitted"
      );
      paperId = submitEvent.args.paperId;
    });

    it("Should allow editors to update paper status", async function () {
      const newStatus = 1; // UnderReview

      const tx = await anonReviewBAC
        .connect(editor)
        .updatePaperStatus(paperId, newStatus);
      const receipt = await tx.wait();

      expect(receipt.status).to.equal(1);
    });

    it("Should not allow non-editors to update paper status", async function () {
      const newStatus = 1;

      await expect(
        anonReviewBAC.connect(author).updatePaperStatus(paperId, newStatus)
      ).to.be.revertedWith("Insufficient permissions");
    });
  });
});
