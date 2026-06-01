/**
 * Bias Checker Utility
 * Provides detailed bias analysis for academic papers
 */

export const biasChecker = {
  /**
   * Comprehensive bias analysis of paper content
   * @param {string} text - The text to analyze
   * @returns {Object} Detailed bias analysis
   */
  analyzePaperBias(text) {
    if (!text) {
      return { error: 'No text provided for analysis' };
    }

    const analysis = {
      genderBias: checkGenderBias(text),
      racialBias: checkRacialBias(text),
      languageBias: checkLanguageBias(text),
      methodologicalBias: checkMethodologicalBias(text),
      confirmationBias: checkConfirmationBias(text),
      overallScore: 0,
      flags: [],
    };

    // Calculate overall score
    analysis.overallScore = Math.round(
      (analysis.genderBias.score + 
       analysis.racialBias.score + 
       analysis.languageBias.score + 
       analysis.methodologicalBias.score + 
       analysis.confirmationBias.score) / 5
    );

    // Collect all flags
    [
      analysis.genderBias,
      analysis.racialBias,
      analysis.languageBias,
      analysis.methodologicalBias,
      analysis.confirmationBias,
    ].forEach(category => {
      if (category.flags) {
        analysis.flags.push(...category.flags);
      }
    });

    return analysis;
  },

  /**
   * Analyze review for potential biased feedback
   * @param {string} reviewText - The review content
   * @param {string} paperTitle - The paper title (for context)
   * @returns {Object} Review bias analysis
   */
  analyzeReviewBias(reviewText, paperTitle) {
    const issues = [];
    let biasScore = 0;

    // Check for personal attacks
    const personalAttackWords = ['incompetent', 'stupid', 'ridiculous', 'nonsense'];
    personalAttackWords.forEach(word => {
      if (reviewText.toLowerCase().includes(word)) {
        issues.push(`Personal attack detected: "${word}"`);
        biasScore += 20;
      }
    });

    // Check for lack of constructive feedback
    const constructiveKeywords = ['suggest', 'recommend', 'consider', 'could improve'];
    const hasConstructive = constructiveKeywords.some(
      keyword => reviewText.toLowerCase().includes(keyword)
    );
    if (!hasConstructive) {
      issues.push('Review lacks constructive feedback');
      biasScore += 10;
    }

    // Check for vague criticisms
    const vagueWords = ['bad', 'poor', 'weak', 'unclear'];
    const vagueCount = vagueWords.filter(
      word => reviewText.toLowerCase().includes(word)
    ).length;
    if (vagueCount > 2) {
      issues.push(`Multiple vague criticisms found (${vagueCount})`);
      biasScore += vagueCount * 3;
    }

    return {
      biasScore: Math.min(biasScore, 100),
      issues,
      isBiased: biasScore > 30,
      recommendations: issues.length > 0 ? 'Review appears potentially biased' : 'Review appears fair',
    };
  },
};

function checkGenderBias(text) {
  const genderBiasWords = {
    male: ['he', 'his', 'him', 'mankind', 'manpower'],
    female: ['she', 'her', 'hers', 'woman', 'ladies'],
    biasedPhrases: ['hysterical', 'emotional', 'hormonal'],
  };

  let score = 0;
  const flags = [];

  if (text.match(/\b(he|his|him)\b/gi) && !text.match(/\b(she|her|hers)\b/gi)) {
    flags.push('Potential gender bias: predominantly male pronouns');
    score += 15;
  }

  genderBiasWords.biasedPhrases.forEach(phrase => {
    if (text.toLowerCase().includes(phrase)) {
      flags.push(`Gender stereotyping detected: "${phrase}"`);
      score += 10;
    }
  });

  return { score: Math.min(score, 50), flags };
}

function checkRacialBias(text) {
  // Placeholder for racial bias detection
  // This should be implemented with careful consideration
  return { score: 0, flags: [] };
}

function checkLanguageBias(text) {
  const biasedPhrases = [
    'obviously', 'clearly', 'undoubtedly', 'naturally',
    'all experts agree', 'everyone knows', 'it is well known',
  ];

  let score = 0;
  const flags = [];

  biasedPhrases.forEach(phrase => {
    if (text.toLowerCase().includes(phrase)) {
      flags.push(`Assumptive language detected: "${phrase}"`);
      score += 5;
    }
  });

  return { score: Math.min(score, 50), flags };
}

function checkMethodologicalBias(text) {
  const issues = [];
  let score = 0;

  // Check for cherry-picked data
  if (text.toLowerCase().includes('selected studies') || 
      text.toLowerCase().includes('chosen data')) {
    issues.push('Potential data cherry-picking');
    score += 15;
  }

  // Check for selective citations
  if (text.toLowerCase().includes('some studies show') && 
      !text.toLowerCase().includes('however') &&
      !text.toLowerCase().includes('contrary')) {
    issues.push('Possible selective citation without counterarguments');
    score += 10;
  }

  return { score: Math.min(score, 50), flags: issues };
}

function checkConfirmationBias(text) {
  const confirmationWords = [
    'confirms', 'validates', 'supports', 'proves',
  ];

  let score = 0;
  const flags = [];

  const count = confirmationWords.filter(
    word => text.toLowerCase().includes(word)
  ).length;

  if (count > 5) {
    flags.push(`Confirmation bias indicators found (${count} occurrences)`);
    score += 10;
  }

  return { score: Math.min(score, 50), flags };
}

export default biasChecker;
