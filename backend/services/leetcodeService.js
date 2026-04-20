const fetch = (...args) =>
  import('node-fetch').then(({ default: fetch }) => fetch(...args));

const LEETCODE_URL = "https://leetcode.com/graphql";

async function getLeetcode(username) {
  try {
    const headers = {
      "Content-Type": "application/json",
      "Referer": "https://leetcode.com",
      "Origin": "https://leetcode.com",
      "User-Agent": "Mozilla/5.0"
    };

    const profileQuery = {
      query: `
        query getUserProfile($username: String!) {
          matchedUser(username: $username) {
            username
            profile {
              ranking
              realName
              aboutMe
              school
              websites
              countryName
              skillTags
              userAvatar
            }
            submitStats {
              acSubmissionNum {
                difficulty
                count
              }
              totalSubmissionNum {
                difficulty
                count
              }
            }
            problemsSolvedBeatsStats {
              difficulty
              percentage
            }
          }
        }
      `,
      variables: { username }
    };

    const contestQuery = {
      query: `
        query getUserContest($username: String!) {
          userContestRanking(username: $username) {
            rating
            globalRanking
            attendedContestsCount
            totalParticipants
            topPercentage
          }
        }
      `,
      variables: { username }
    };

    const recentSubmissionsQuery = {
      query: `
        query getUserSubmissions($username: String!) {
          recentSubmissionList(username: $username, limit: 20) {
            id
            title
            titleSlug
            timestamp
            statusDisplay
            lang
            runtime
            memory
            hasNotes
            editCodeUrl
            editPlaygroundUrl
          }
        }
      `,
      variables: { username }
    };


    const [profileRes, contestRes, submissionsRes] = await Promise.all([
      fetch(LEETCODE_URL, {
        method: "POST",
        headers,
        body: JSON.stringify(profileQuery)
      }),
      fetch(LEETCODE_URL, {
        method: "POST",
        headers,
        body: JSON.stringify(contestQuery)
      }),
      fetch(LEETCODE_URL, {
        method: "POST",
        headers,
        body: JSON.stringify(recentSubmissionsQuery)
      })
    ]);

    const profileData = await profileRes.json();
    const contestData = await contestRes.json();
    const submissionsData = await submissionsRes.json();

    const user = profileData.data?.matchedUser;
    const contest = contestData.data?.userContestRanking;
    const recentSubmissions = submissionsData.data?.recentSubmissionList || [];

    if (!user) return { error: "User not found" };

    const solvedStats = {};
    const totalStats = {};
    
    user.submitStats.acSubmissionNum.forEach(item => {
      solvedStats[item.difficulty] = item.count;
    });

    user.submitStats.totalSubmissionNum.forEach(item => {
      totalStats[item.difficulty] = item.count;
    });

    // Get problem beats percentage
    const beatsPercentage = {};
    if (user.problemsSolvedBeatsStats) {
      user.problemsSolvedBeatsStats.forEach(stat => {
        beatsPercentage[stat.difficulty] = stat.percentage;
      });
    }

    // Calculate acceptance rate
    const totalSolved = solvedStats["All"] || 0;
    const totalSubmissions = totalStats["All"] || 0;
    const acceptanceRate = totalSubmissions > 0 ? ((totalSolved / totalSubmissions) * 100).toFixed(2) : 0;

    return {
      username: user.username,
      realName: user.profile?.realName || "N/A",
      ranking: user.profile?.ranking || "N/A",
      bio: user.profile?.aboutMe || "No bio",
      school: user.profile?.school || "N/A",
      country: user.profile?.countryName || "N/A",
      skillTags: user.profile?.skillTags || [],
      websites: user.profile?.websites || [],
      avatar: user.profile?.userAvatar || "",
      
      // Problem Statistics
      totalSolved: solvedStats["All"] || 0,
      easy: solvedStats["Easy"] || 0,
      medium: solvedStats["Medium"] || 0,
      hard: solvedStats["Hard"] || 0,
      
      // Submission stats
      totalSubmissions,
      easySubmissions: totalStats["Easy"] || 0,
      mediumSubmissions: totalStats["Medium"] || 0,
      hardSubmissions: totalStats["Hard"] || 0,
      acceptanceRate,
      
      // Beats percentage
      beatsPercentage,

      // Contest Statistics
      contestRating: contest?.rating || "N/A",
      globalRanking: contest?.globalRanking || "N/A",
      contests: contest?.attendedContestsCount || 0,
      totalParticipants: contest?.totalParticipants || "N/A",
      topPercentage: contest?.topPercentage || "N/A",
      
      // Recent submissions
      recentSubmissions: recentSubmissions.slice(0, 5).map(sub => ({
        title: sub.title,
        status: sub.statusDisplay,
        language: sub.lang,
        runtime: sub.runtime,
        memory: sub.memory,
        timestamp: sub.timestamp
      }))
    };

  } catch (err) {
    console.log("LeetCode ERROR:", err.message);
    return { error: "LeetCode unavailable" };
  }
}

module.exports = getLeetcode;