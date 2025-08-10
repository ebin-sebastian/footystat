import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ListingPage() {
  const { searchTerm } = useParams();
  const [players, setPlayers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=${searchTerm}`)
      .then((res) => {
        setPlayers(res.data.player || []);
      })
      .catch(console.error);
  }, [searchTerm]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Search Results for "{searchTerm}"</h2>
      {players.length === 0 ? (
        <p>No players found.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {players.map((p) => (
            <li
              key={p.idPlayer}
              style={{ padding: "10px", cursor: "pointer", borderBottom: "1px solid #ccc" }}
              onClick={() => navigate(`/player/${encodeURIComponent(p.strPlayer)}`)}
            >
              {p.strPlayer} — {p.strTeam || "No Team"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
