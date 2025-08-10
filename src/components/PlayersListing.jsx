import { useEffect,useState } from "react";
import { useParams} from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function PlayersListing() {
  const { searchTerm } = useParams();
  const [players, setPlayers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`https://www.thesportsdb.com/api/v1/json/123/lookup_all_players.php?id=133739`)
      .then((res) => {
        setPlayers(res.data.player || []);
      })
      .catch(console.error);
  }, [searchTerm]);

  return (
    <div style={{ padding: "20px",display:"flex",justifyContent:"center"}}>
      {players.length === 0 ? (
        <p>No players found.</p>
      ) : (
        <ul style={{ listStyle: "none",padding:0, display:"flex", flexWrap:"wrap", justifyContent:"center"}}>
          {players.map((p) => (
            <li
              key={p.idPlayer}
              style={{ padding: "10px", cursor: "pointer",display:"flex",  alignItems:"center",flexDirection:"column",gap:"7px"}}
              onClick={() => navigate(`/player/${encodeURIComponent(p.strPlayer)}`)}
            >
               <img src={p.strThumb} style={{width:"300px ",height:"auto",borderRadius:"25px"}}></img> <span>{p.strPlayer}</span> <span>{p.strTeam || "No Team"}</span> 
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
