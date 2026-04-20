const axios = require("axios");

async function getGithub(username) {
  try {
    const userRes = await axios.get(
      `https://api.github.com/users/${username}`
    );

    const user = userRes.data;

    const reposRes = await axios.get(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=stars`
    );

    const languageStats = {};
    let totalStars = 0;
    let totalForks = 0;
    
    for (const repo of reposRes.data) {
      if (repo.language) {
        languageStats[repo.language] = (languageStats[repo.language] || 0) + 1;
      }
      totalStars += repo.stargazers_count || 0;
      totalForks += repo.forks_count || 0;
    }

    // Get top 5 languages
    const topLanguages = Object.entries(languageStats)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([lang, count]) => ({ language: lang, repositories: count }));

    return {
      name: user.name || "N/A",
      login: user.login,
      bio: user.bio || "No bio",
      company: user.company || "N/A",
      location: user.location || "N/A",
      email: user.email || "Private",
      repos: user.public_repos,
      followers: user.followers,
      following: user.following,
      avatar: user.avatar_url,
      profileUrl: user.html_url,
      createdAt: user.created_at,
      updatedAt: user.updated_at,
      totalStars,
      totalForks,
      topLanguages,
      publicGists: user.public_gists,
      hireable: user.hireable,
      twitter: user.twitter_username || "N/A"
    };
  } catch (err) {
    console.log("GitHub ERROR:", err.message);
    return { error: "Failed to fetch GitHub data" };
  }
}

module.exports = getGithub;