import { useState } from "react";
import "./SearchBar.css";

export default function SearchBar({ onSearch, searchHistory }) {
  const [github, setGithub] = useState("");
  const [leetcode, setLeetcode] = useState("");
  const [codeforces, setCodeforces] = useState("");
  const [showHistory, setShowHistory] = useState(false);

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      onSearch({ github, leetcode, codeforces });
      setShowHistory(false);
    }
  };

  const handleHistoryClick = (search) => {
    setGithub(search.github);
    setLeetcode(search.leetcode);
    setCodeforces(search.codeforces);
    setShowHistory(false);
    onSearch(search);
  };

  const isValid = github.trim() || leetcode.trim() || codeforces.trim();

  return (
    <div className="search-container">
      <div className="search-box">
        <div className="input-group">
          <span className="input-icon">🐙</span>
          <input
            className="search-input"
            type="text"
            placeholder="GitHub username"
            value={github}
            onChange={(e) => setGithub(e.target.value)}
            onKeyPress={handleKeyPress}
          />
        </div>

        <div className="input-group">
          <span className="input-icon">💛</span>
          <input
            className="search-input"
            type="text"
            placeholder="LeetCode username"
            value={leetcode}
            onChange={(e) => setLeetcode(e.target.value)}
            onKeyPress={handleKeyPress}
          />
        </div>

        <div className="input-group">
          <span className="input-icon">⚡</span>
          <input
            className="search-input"
            type="text"
            placeholder="Codeforces handle"
            value={codeforces}
            onChange={(e) => setCodeforces(e.target.value)}
            onKeyPress={handleKeyPress}
          />
        </div>

        <button
          className={`search-button ${!isValid ? "disabled" : ""}`}
          onClick={() => {
            onSearch({ github, leetcode, codeforces });
            setShowHistory(false);
          }}
          disabled={!isValid}
        >
          <span>🔍</span> Search Profile
        </button>

        {searchHistory.length > 0 && (
          <div className="history-toggle">
            <button
              className="history-btn"
              onClick={() => setShowHistory(!showHistory)}
            >
              📋 Recent ({searchHistory.length})
            </button>
            {showHistory && (
              <div className="history-dropdown">
                {searchHistory.map((search, index) => (
                  <div
                    key={index}
                    className="history-item"
                    onClick={() => handleHistoryClick(search)}
                  >
                    <span className="history-content">
                      {[search.github, search.leetcode, search.codeforces]
                        .filter(Boolean)
                        .join(" • ")}
                    </span>
                    <span className="history-arrow">→</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}