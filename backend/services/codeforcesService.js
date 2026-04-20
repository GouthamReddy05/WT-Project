const axios = require("axios");

async function getCodeforces(username) {
  console.log("SERVICE USERNAME:", username);
  try {
    const [userRes, ratingRes, statusRes] = await Promise.all([
      axios.get(`https://codeforces.com/api/user.info?handles=${username}`),
      axios.get(`https://codeforces.com/api/user.rating?handle=${username}`),
      axios.get(`https://codeforces.com/api/user.status?handle=${username}&from=1&count=100`)
    ]);

    if (userRes.data.status !== "OK") {
      return { error: "User not found on Codeforces" };
    }

    const user = userRes.data.result[0];
    const ratingHistory = ratingRes.data.status === "OK" ? ratingRes.data.result : [];
    const submissions = statusRes.data.status === "OK" ? statusRes.data.result : [];

    // Calculate statistics from submissions
    const solvedProblems = new Set();
    const problemsByDifficulty = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, G: 0 };
    const verdictStats = {};
    
    submissions.forEach(sub => {
      if (sub.verdict === "OK") {
        const problemKey = `${sub.problem.contestId}-${sub.problem.index}`;
        solvedProblems.add(problemKey);
      }
      
      if (sub.problem.index && sub.verdict === "OK") {
        problemsByDifficulty[sub.problem.index] = (problemsByDifficulty[sub.problem.index] || 0) + 1;
      }
      
      verdictStats[sub.verdict] = (verdictStats[sub.verdict] || 0) + 1;
    });

    // Recent contests
    const recentContests = ratingHistory.slice(0, 5).map(entry => ({
      contestId: entry.contestId,
      contestName: entry.contestName,
      rating: entry.newRating,
      ratingChange: entry.ratingChange,
      rank: entry.rank,
      ratingUpdateTimeSeconds: entry.ratingUpdateTimeSeconds
    }));

    // Best rank info
    let bestRank = null;
    if (ratingHistory.length > 0) {
      bestRank = Math.min(...ratingHistory.map(r => r.rank));
    }

    return {
      handle: user.handle,
      rating: user.rating || "Unrated",
      maxRating: user.maxRating || "N/A",
      rank: user.rank || "Unrated",
      maxRank: user.maxRank || "N/A",
      contribution: user.contribution || 0,
      contests: ratingHistory.length,
      
      // Extended data
      firstName: user.firstName || "N/A",
      lastName: user.lastName || "N/A",
      country: user.country || "N/A",
      city: user.city || "N/A",
      organization: user.organization || "N/A",
      lastOnlineTimeSeconds: user.lastOnlineTimeSeconds,
      registrationTimeSeconds: user.registrationTimeSeconds,
      
      // Problem solving stats
      totalProblemsSolved: solvedProblems.size,
      problemsByDifficulty,
      verdictStats,
      
      // Contest performance
      recentContests,
      bestRank,
      
      // Submission stats
      totalSubmissions: submissions.length,
      verdictSummary: {
        accepted: verdictStats["OK"] || 0,
        wrongAnswer: verdictStats["WRONG_ANSWER"] || 0,
        timeLimitExceeded: verdictStats["TIME_LIMIT_EXCEEDED"] || 0,
        runtimeError: verdictStats["RUNTIME_ERROR"] || 0,
        compilationError: verdictStats["COMPILATION_ERROR"] || 0
      }
    };

  } catch (err) {
    console.log("CF ERROR:", err.response?.data || err.message);
    return { error: "Codeforces unavailable: " + (err.message || "Unknown error") };
  }
}

module.exports = getCodeforces;