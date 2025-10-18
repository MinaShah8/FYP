import { useState } from "react";
import axios from "axios";
import "./Searchbar.css";
import Header from "./Header";
import Footer from "./Footer";

const Searchbar = () => {
  const [position, setPosition] = useState("");
  const [country, setCountry] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const countries = [
    "United States", "United Kingdom", "Canada", "Australia", "Germany",
    "France", "India", "China", "Japan", "Brazil",
    "Mexico", "Italy", "Spain", "Netherlands", "Sweden",
    "Norway", "Switzerland", "South Africa", "New Zealand", "Singapore",
    "Ireland", "Belgium", "Austria", "Denmark", "Finland"
  ];

  const handleCountryClick = () => setShowDropdown(!showDropdown);
  const selectCountry = (selectedCountry) => {
    setCountry(selectedCountry);
    setShowDropdown(false);
  };

  const handleSearch = async () => {
    if (!position && !country) {
      alert("Please enter a keyword or select a country.");
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);

    try {
      // ✅ Correct backend URL
    const apiUrl = "http://localhost:8001/api/scholarships/search";



      console.log("📡 Requesting:", apiUrl);

      const res = await axios.get(apiUrl, {
        params: { position, country },
      });

      console.log("✅ API Response:", res.data);

      if (Array.isArray(res.data) && res.data.length > 0) {
        setResults(res.data);
      } else {
        setError("No results found.");
      }
    } catch (err) {
      console.error("❌ Fetch error:", err.message);
      setError("Error fetching data. Please check backend or API URL.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-container">
      <Header />
      <section className="search-banner">
        <div className="search-form">
          <input
            type="text"
            placeholder="Which scholarship are you looking for..."
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            className="position-input"
          />
          <div className="country-dropdown" onClick={handleCountryClick}>
            <span className="country-display">{country || "Country"} ▼</span>
            {showDropdown && (
              <ul className="dropdown-list">
                {countries.map((c) => (
                  <li key={c} onClick={() => selectCountry(c)}>
                    {c}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button onClick={handleSearch} disabled={loading} className="search-btn">
            {loading ? "Searching..." : "Search"}
          </button>
        </div>

        {loading && <p className="status">Searching...</p>}
        {error && <p className="status">{error}</p>}

        {Array.isArray(results) && results.length > 0 && (
          <div className="results">
            <h2>Search Results</h2>
            <div className="grid-container">
              {results.map((sch, index) => (
                <div key={index} className="result-card">
                  <h3>{sch.name || sch.title}</h3>
                  <p><b>Country:</b> {sch.host_country || "N/A"}</p>
                  <p><b>Degree:</b> {sch.degree_level || "N/A"}</p>
                  <p><b>Deadline:</b> {sch.close_date || "N/A"}</p>
                  {sch.website && (
                    <a href={sch.website} target="_blank" rel="noreferrer">
                      Visit Website
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
};

export default Searchbar;
