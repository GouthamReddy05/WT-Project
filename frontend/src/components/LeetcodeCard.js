import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import "./Card.css";

export default function LeetcodeCard({ data }) {
  const difficultyData = [
    { name: "Easy", value: data.easy, fill: "#52c41a" },
    { name: "Medium", value: data.medium, fill: "#faad14" },
    { name: "Hard", value: data.hard, fill: "#f5222d" },
  ];

  const contestData = [
    {
      name: "Contest Stats",
      Rating: Math.round(data.contestRating || 0),
      Contests: data.contests || 0,
    },
  ];

  return (
    <div className="card leetcode-card">
      <div className="card-header">
        <h2>
          <span className="platform-icon">💛</span> LeetCode
        </h2>
      </div>

      {data.error ? (
        <p className="error-text">{data.error}</p>
      ) : (
        <div className="card-content">
          {data.realName && data.realName !== "N/A" && (
            <div className="user-header">
              <h3>{data.realName}</h3>
              <p className="username">@{data.username}</p>
              {data.bio && <p className="bio">{data.bio}</p>}
            </div>
          )}

          <div className="total-solved">
            <div className="big-number">{data.totalSolved}</div>
            <div className="small-text">Problems Solved</div>
            <div className="acceptance-rate">Acceptance Rate: {data.acceptanceRate}%</div>
          </div>

          <div className="chart-container">
            <h3 className="chart-title">📈 Difficulty Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={difficultyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {difficultyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: "#f5f5f5", border: "1px solid #ddd", borderRadius: "8px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="difficulty-breakdown">
            <div className="difficulty-item">
              <div className="difficulty-header">
                <span className="difficulty-label">✅ Easy</span>
                <span className="difficulty-count">{data.easy}/{data.easySubmissions}</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${data.easySubmissions > 0 ? (data.easy / data.easySubmissions) * 100 : 0}%`,
                    backgroundColor: "#52c41a",
                  }}
                ></div>
              </div>
            </div>

            <div className="difficulty-item">
              <div className="difficulty-header">
                <span className="difficulty-label">🟡 Medium</span>
                <span className="difficulty-count">{data.medium}/{data.mediumSubmissions}</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${data.mediumSubmissions > 0 ? (data.medium / data.mediumSubmissions) * 100 : 0}%`,
                    backgroundColor: "#faad14",
                  }}
                ></div>
              </div>
            </div>

            <div className="difficulty-item">
              <div className="difficulty-header">
                <span className="difficulty-label">🔴 Hard</span>
                <span className="difficulty-count">{data.hard}/{data.hardSubmissions}</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${data.hardSubmissions > 0 ? (data.hard / data.hardSubmissions) * 100 : 0}%`,
                    backgroundColor: "#f5222d",
                  }}
                ></div>
              </div>
            </div>
          </div>

          <div className="section-divider"></div>

          <div className="contest-section">
            <h3 className="section-title">🏆 Contest Statistics</h3>
            
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={contestData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="name" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "#f5f5f5", border: "1px solid #ddd", borderRadius: "8px" }}
                  />
                  <Legend />
                  <Bar yAxisId="left" dataKey="Rating" fill="#ffc01e" radius={[8, 8, 0, 0]} />
                  <Bar yAxisId="right" dataKey="Contests" fill="#ff7875" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="stats-grid-3">
              <div className="stat-item">
                <div className="stat-label">Rating</div>
                <div className="stat-value contest-highlight">
                  {data.contestRating ? data.contestRating.toFixed(0) : "N/A"}
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-label">Global Rank</div>
                <div className="stat-value contest-highlight">
                  #{data.globalRanking || "N/A"}
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-label">Contests</div>
                <div className="stat-value contest-highlight">
                  {data.contests || "N/A"}
                </div>
              </div>
            </div>

            {data.topPercentage && (
              <div className="ranking-item">
                <span className="ranking-label">Top Percentage:</span>
                <span className="ranking-value">{data.topPercentage.toFixed(2)}%</span>
              </div>
            )}
          </div>

          {data.skillTags && data.skillTags.length > 0 && (
            <div className="skills-section">
              <h3 className="section-title">🎯 Skills</h3>
              <div className="skill-tags">
                {data.skillTags.slice(0, 8).map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          )}

          {data.recentSubmissions && data.recentSubmissions.length > 0 && (
            <div className="recent-section">
              <h3 className="section-title">📝 Recent Submissions</h3>
              {data.recentSubmissions.map((sub, idx) => (
                <div key={idx} className="submission-item">
                  <span className="sub-title">{sub.title}</span>
                  <span className={`sub-status ${sub.status.toLowerCase()}`}>{sub.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}