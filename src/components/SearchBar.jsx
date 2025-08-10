import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.length > 2) {
      axios
        .get(`https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=${query}`)
        .then((res) => {
          setSuggestions(res.data.player || []);
        })
        .catch(console.error);
    } else {
      setSuggestions([]);
    }
  }, [query]);

  const handleSelect = (playerName) => {
    navigate(`/player/${encodeURIComponent(playerName)}`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      navigate(`/players/${encodeURIComponent(query)}`);
    }
  };

  return (
    <div style={{ position: "relative", width: "300px", margin: "auto" }}>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search player..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ width: "100%", padding: "10px",  borderRadius:"25px",border:"none",textAlign:"center"}}
        />
      </form>

      {suggestions.length > 0 && (
        <ul
          style={{
            listStyle: "none",
            padding: "0",
            margin: "0",
            position: "absolute",
            top: "40px",
            background: "#fff",
            width: "100%",
            border: "1px solid #ccc",
            borderRadius: "5px",
            zIndex: 1000,
          }}
        >
          {suggestions.slice(0, 5).map((s) => (
            <li
              key={s.idPlayer}
              style={{ padding: "8px", cursor: "pointer", display:"flex" }}
              onClick={() => handleSelect(s.strPlayer)}
            >
             <img src={s.strThumb} style={{width:"30px ",height:"auto",borderRadius:"25px"}}></img>  {s.strPlayer} — {s.strTeam || "No Team"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
