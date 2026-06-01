/**
 * Blockchain Access Control (BAC) Detector
 * Analyzes papers for potential bias and access control issues
 */

export const bacDetector = {
  /**
   * Analyze paper content for bias and BAC issues
   * @param {Object} paperContent - The paper content to analyze
   * @returns {Object} Analysis results including risk score and issues
   */
  analyze(paperContent) {
    const issues = [];
    let riskScore = 0;

    // Check for potential language bias
    if (paperContent.text) {
      const biasKeywords = [
        'obviously', 'clearly', 'undoubtedly', 'naturally',
        'everyone knows', 'it is well known'
      ];
      
      const biasCount = biasKeywords.filter(
        keyword => paperContent.text.toLowerCase().includes(keyword)
      ).length;

      if (biasCount > 0) {
        issues.push(`Found ${biasCount} potential bias indicators in language`);
        riskScore += biasCount * 5;
      }
    }

    // Check for proper attribution
    if (!paperContent.references || paperContent.references.length === 0) {
      issues.push('Missing or incomplete references');
      riskScore += 10;
    }

    // Check for anonymization
    if (paperContent.authorInfo) {
      issues.push('Author information not properly anonymized');
      riskScore += 15;
    }

    // Check for conflict of interest declarations
    if (!paperContent.conflictOfInterest) {
      issues.push('No conflict of interest statement found');
      riskScore += 8;
    }

    return {
      riskScore: Math.min(riskScore, 100),
      biasCount: issues.length,
      issues,
      recommendations: generateRecommendations(riskScore),
      timestamp: new Date().toISOString(),
    };
  },

  /**
   * Check if a reviewer has potential bias in reviewing a paper
   * @param {Object} reviewer - Reviewer information
   * @param {Object} paper - Paper information
   * @returns {Object} Bias check results
   */
  checkReviewerBias(reviewer, paper) {
    const conflicts = [];

    if (reviewer.institution === paper.authorInstitution) {
      conflicts.push('Same institution as author');
    }

    if (reviewer.recentCollaborations && reviewer.recentCollaborations.includes(paper.authorId)) {
      conflicts.push('Recent collaboration with author');
    }

    if (reviewer.competingInterests && paper.competingInterests) {
      const overlap = reviewer.competingInterests.filter(
        item => paper.competingInterests.includes(item)
      );
      if (overlap.length > 0) {
        conflicts.push(`Competing interests overlap: ${overlap.join(', ')}`);
      }
    }

    return {
      hasConflict: conflicts.length > 0,
      conflicts,
      safe: conflicts.length === 0,
    };
  },
};

/**
 * Generate recommendations based on risk score
 */
function generateRecommendations(riskScore) {
  if (riskScore < 20) return 'Paper appears suitable for review';
  if (riskScore < 40) return 'Minor revisions recommended before review';
  if (riskScore < 60) return 'Moderate concerns - requires editor assessment';
  if (riskScore < 80) return 'Significant issues - may require major revisions';
  return 'Critical issues - recommend desk reject';
}

export default bacDetector;
