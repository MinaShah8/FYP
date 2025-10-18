import { useEffect, useState } from "react";
import axios from "axios";

function UrlList() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchScholarships = async () => {
      try {
        // ✅ Correct backend URL
        const response = await axios.get("http://localhost:8001/api/scholarships");
        setData(response.data);
      } catch (error) {
        console.error("Error fetching scholarships:", error);
      }
    };

    fetchScholarships();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Scholarships</h2>
      {data.length > 0 ? (
        <ul>
          {data.map((item, index) => (
            <li key={index}>
              <strong>{item.name || item.title}</strong> — {item.country || item.host_country}
            </li>
          ))}
        </ul>
      ) : (
        <p>No scholarships found.</p>
      )}
    </div>
  );
}

export default UrlList;
