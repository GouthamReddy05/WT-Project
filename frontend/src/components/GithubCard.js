import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import "./Card.css";

export default function GithubCard({ data }) {
  const chartData = [
    {
      name: "Stats",
      Repos: data.repos || 0,
      Followers: data.followers || 0,
      Following: data.following || 0,
      Stars: data.totalStars || 0,
      Forks: data.totalForks || 0,
    },
  ];

  return (
    <div className="card github-card">
      <div className="card-header">
        <h2>
          <span className="platform-icon">🐙</span> GitHub
        </h2>
      </div>

      {data.error ? (
        <p className="error-text">{data.error}</p>
      ) : (
        <div className="card-content">
          <div className="avatar-section">
            <img
              className="avatar"
              src={data.avatar}
              alt={`${data.name || "User"} GitHub Avatar`}
            />
            <div className="user-info">
              <h3>{data.name}</h3>
              <p className="username">@{data.login}</p>
              {data.bio && <p className="bio">{data.bio}</p>}
            </div>
          </div>

          {data.company && data.company !== "N/A" && (
            <div className="info-item">
              <span className="label">🏢 Company:</span>
              <span className="value">{data.company}</span>
            </div>
          )}

          {data.location && data.location !== "N/A" && (
            <div className="info-item">
              <span className="label">📍 Location:</span>
              <span className="value">{data.location}</span>
            </div>
          )}

          {data.twitter && data.twitter !== "N/A" && (
            <div className="info-item">
              <span className="label">🐦 Twitter:</span>
              <span className="value">@{data.twitter}</span>
            </div>
          )}

          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-label">Repositories</div>
              <div className="stat-value github-highlight">{data.repos}</div>
            </div>

            <div className="stat-item">
              <div className="stat-label">Followers</div>
              <div className="stat-value github-highlight">{data.followers}</div>
            </div>

            <div className="stat-item">
              <div className="stat-label">Following</div>
              <div className="stat-value github-highlight">{data.following}</div>
            </div>

            <div className="stat-item">
              <div className="stat-label">Total Stars</div>
              <div className="stat-value github-highlight">⭐ {data.totalStars}</div>
            </div>

            <div className="stat-item">
              <div className="stat-label">Total Forks</div>
              <div className="stat-value github-highlight">🔀 {data.totalForks}</div>
            </div>

            <div className="stat-item">
              <div className="stat-label">Gists</div>
              <div className="stat-value github-highlight">{data.publicGists}</div>
            </div>
          </div>

          {data.topLanguages && data.topLanguages.length > 0 && (
            <div className="languages-section">
              <h3 className="section-title">💻 Top Languages</h3>
              <div className="languages-list">
                {data.topLanguages.map((lang, idx) => (
                  <div key={idx} className="language-tag">
                    <span className="lang-name">{lang.language}</span>
                    <span className="lang-count">{lang.repositories}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="chart-container">
            <h3 className="chart-title">📊 Overall Stats</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#f5f5f5", border: "1px solid #ddd", borderRadius: "8px" }}
                />
                <Legend />
                <Bar dataKey="Repos" fill="#333" radius={[8, 8, 0, 0]} />
                <Bar dataKey="Followers" fill="#667eea" radius={[8, 8, 0, 0]} />
                <Bar dataKey="Stars" fill="#ffc01e" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}