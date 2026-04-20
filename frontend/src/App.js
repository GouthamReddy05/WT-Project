import { useState, useEffect } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import GithubCard from "./components/GithubCard";
import LeetcodeCard from "./components/LeetcodeCard";
import CodeforcesCard from "./components/CodeforcesCard";

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [searchHistory, setSearchHistory] = useState(() => {
    const saved = localStorage.getItem("searchHistory");
    return saved ? JSON.parse(saved) : [];
  });
  const [lastSearch, setLastSearch] = useState(null);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  const handleSearch = async ({ github, leetcode, codeforces }) => {
    setLoading(true);
    setError("");
    setData(null);

    try {
      const params = new URLSearchParams();
      if (github.trim()) params.append("github", github.trim());
      if (leetcode.trim()) params.append("leetcode", leetcode.trim());
      if (codeforces.trim()) params.append("codeforces", codeforces.trim());

      if (params.toString() === "") {
        setError("Please enter at least one username");
        setLoading(false);
        return;
      }

      const searchQuery = { github: github.trim(), leetcode: leetcode.trim(), codeforces: codeforces.trim() };
      setLastSearch(searchQuery);

      // Add to search history
      const newHistory = [searchQuery, ...searchHistory.filter(s => 
        JSON.stringify(s) !== JSON.stringify(searchQuery)
      )].slice(0, 5);
      setSearchHistory(newHistory);
      localStorage.setItem("searchHistory", JSON.stringify(newHistory));

      const res = await fetch(
        `http://localhost:5000/api/profile?${params.toString()}`
      );
      const result = await res.json();
      setData(result);
    } catch (err) {
      setError("Failed to fetch data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    if (lastSearch) {
      handleSearch(lastSearch);
    }
  };

  return (
    <div className={`app-container ${darkMode ? "dark" : "light"}`}>
      <div className="app-header">
        <div className="header-content">
          <div className="header-top">
            <h1 className="app-title">
              <span className="title-icon">💻</span>
              Coding Profile Tracker
            </h1>
            <div className="header-controls">
              {lastSearch && (
                <button className="refresh-btn" onClick={handleRefresh} title="Refresh data">
                  🔄
                </button>
              )}
              <button 
                className="theme-toggle" 
                onClick={() => setDarkMode(!darkMode)}
                title={darkMode ? "Light Mode" : "Dark Mode"}
              >
                {darkMode ? "☀️" : "🌙"}
              </button>
            </div>
          </div>
          <p className="app-subtitle">Track your progress across GitHub, LeetCode, and Codeforces</p>
        </div>
      </div>

      <div className="main-container">
        <SearchBar onSearch={handleSearch} searchHistory={searchHistory} />

        {error && <div className="error-message">{error}</div>}

        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Fetching your profile data...</p>
            <div className="loading-dots">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}

        {data && (
          <div className="cards-container">
            {data.github && <GithubCard data={data.github} darkMode={darkMode} />}
            {data.leetcode && <LeetcodeCard data={data.leetcode} darkMode={darkMode} />}
            {data.codeforces && <CodeforcesCard data={data.codeforces} darkMode={darkMode} />}
          </div>
        )}

        {!data && !loading && !error && (
          <div className="welcome-message">
            <p>👋 Enter your usernames above to see your coding profile</p>
            {searchHistory.length > 0 && (
              <div className="recent-message">
                <p>or pick from recent searches</p>
              </div>
            )}
          </div>
        )}
      </div>

      <footer className="app-footer">
        <p>Made with ❤️ | Coding Profile Tracker</p>
      </footer>
    </div>
  );
}

export default App;