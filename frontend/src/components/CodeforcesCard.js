import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from "recharts";
import "./Card.css";

export default function CodeforcesCard({ data }) {
  if (!data) {
    return <p>No Codeforces data available</p>;
  }

  const getRatingColor = (rating) => {
    if (rating === "Unrated") return "#999";
    const num = parseInt(rating);
    if (num < 1200) return "#cccccc";
    if (num < 1400) return "#77ff77";
    if (num < 1600) return "#77ddbb";
    if (num < 1900) return "#aaaaff";
    if (num < 2100) return "#ff8888";
    if (num < 2300) return "#ff5555";
    if (num < 2400) return "#ff3322";
    if (num < 2600) return "#aa0000";
    return "#660000";
  };

  const ratingData = [
    {
      name: "Current",
      rating: parseInt(data.rating) || 0,
    },
    {
      name: "Max",
      rating: parseInt(data.maxRating) || 0,
    },
  ];

  const contestStats = [
    { name: "Contests", value: data.contests || 0 },
    { name: "Contribution", value: data.contribution || 0 },
    { name: "Solved", value: data.totalProblemsSolved || 0 },
  ];

  const verdictData = [
    { name: "Accepted", value: data.verdictSummary?.accepted || 0, fill: "#52c41a" },
    { name: "Wrong", value: data.verdictSummary?.wrongAnswer || 0, fill: "#f5222d" },
    { name: "TLE", value: data.verdictSummary?.timeLimitExceeded || 0, fill: "#faad14" },
  ];

  return (
    <div className="card codeforces-card">
      <div className="card-header">
        <h2>
          <span className="platform-icon">⚡</span> Codeforces
        </h2>
      </div>

      {data.error ? (
        <p className="error-text">{data.error}</p>
      ) : (
        <div className="card-content">
          <div className="handle-section">
            <div className="handle-name">{data.handle}</div>
            {data.firstName && data.firstName !== "N/A" && (
              <p className="cf-subtitle">{data.firstName} {data.lastName !== "N/A" ? data.lastName : ""}</p>
            )}
            {data.organization && data.organization !== "N/A" && (
              <p className="cf-subtitle">🏢 {data.organization}</p>
            )}
          </div>

          <div className="rating-box" style={{ borderLeftColor: getRatingColor(data.rating) }}>
            <div className="rating-main">
              <div className="rating-label">Current Rating</div>
              <div className="rating-number" style={{ color: getRatingColor(data.rating) }}>
                {data.rating}
              </div>
            </div>
            <div className="rating-secondary">
              <div className="rating-label">Max Rating</div>
              <div className="rating-number" style={{ color: getRatingColor(data.maxRating) }}>
                {data.maxRating}
              </div>
            </div>
          </div>

          <div className="chart-container">
            <h3 className="chart-title">📊 Rating Overview</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={ratingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#f5f5f5", border: "1px solid #ddd", borderRadius: "8px" }}
                />
                <Legend />
                <Bar dataKey="rating" fill="#ff5500" radius={[8, 8, 0, 0]}>
                  <Cell fill={getRatingColor(data.rating)} />
                  <Cell fill={getRatingColor(data.maxRating)} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rank-section">
            <div className="rank-item">
              <div className="rank-label">Current Rank</div>
              <div className="rank-value">{data.rank}</div>
            </div>
            <div className="rank-item">
              <div className="rank-label">Best Rank</div>
              <div className="rank-value">{data.bestRank || data.maxRank}</div>
            </div>
          </div>

          <div className="stats-grid-3">
            <div className="stat-item">
              <div className="stat-label">Contests</div>
              <div className="stat-value cf-highlight">{data.contests}</div>
            </div>

            <div className="stat-item">
              <div className="stat-label">Contribution</div>
              <div className="stat-value cf-highlight">+{data.contribution}</div>
            </div>

            <div className="stat-item">
              <div className="stat-label">Solved</div>
              <div className="stat-value cf-highlight">{data.totalProblemsSolved}</div>
            </div>
          </div>

          <div className="chart-container">
            <h3 className="chart-title">📈 Activity Stats</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={contestStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#f5f5f5", border: "1px solid #ddd", borderRadius: "8px" }}
                />
                <Legend />
                <Bar dataKey="value" fill="#ff5500" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {data.problemsByDifficulty && (
            <div className="difficulty-section">
              <h3 className="section-title">🎯 Problems by Difficulty</h3>
              <div className="difficulty-grid">
                {Object.entries(data.problemsByDifficulty)
                  .filter(([_, count]) => count > 0)
                  .map(([letter, count]) => (
                    <div key={letter} className="difficulty-badge">
                      <span className="letter">Problem {letter}</span>
                      <span className="count">{count}</span>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {data.verdictSummary && (
            <div className="verdict-section">
              <h3 className="section-title">📝 Submission Verdicts</h3>
              <div className="verdict-stats">
                <div className="verdict-item accepted">
                  <span className="verdict-label">Accepted</span>
                  <span className="verdict-value">{data.verdictSummary.accepted}</span>
                </div>
                <div className="verdict-item wrong">
                  <span className="verdict-label">Wrong Answer</span>
                  <span className="verdict-value">{data.verdictSummary.wrongAnswer}</span>
                </div>
                <div className="verdict-item tle">
                  <span className="verdict-label">TLE</span>
                  <span className="verdict-value">{data.verdictSummary.timeLimitExceeded}</span>
                </div>
                <div className="verdict-item error">
                  <span className="verdict-label">Compilation Error</span>
                  <span className="verdict-value">{data.verdictSummary.compilationError}</span>
                </div>
              </div>
            </div>
          )}

          {data.recentContests && data.recentContests.length > 0 && (
            <div className="recent-contests">
              <h3 className="section-title">🏆 Recent Contests</h3>
              {data.recentContests.slice(0, 3).map((contest, idx) => (
                <div key={idx} className="contest-item">
                  <span className="contest-name">{contest.contestName}</span>
                  <span className={`contest-change ${contest.ratingChange >= 0 ? 'up' : 'down'}`}>
                    {contest.ratingChange >= 0 ? '+' : ''}{contest.ratingChange}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}