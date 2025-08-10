import React, { useEffect, useState } from "react";
import axios from "axios";

function PlayerProfile({ name }) {
  const [player, setPlayer] = useState(null);

  useEffect(() => {
    axios
      .get(`https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=${name}`)
      .then((res) => {
        
        if (res.data.player) {
        setPlayer(res.data.player[0]);
        }
      })
      .catch((err) => console.error(err));
  }, [name]);

  if (!player) return <p>Loading player data...</p>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src={player.strThumb} alt={player.strPlayer} style={styles.image} />

        <div style={styles.info}>
          <h2 style={styles.name}>{player.strPlayer}</h2>
          <p><b>Nationality:</b> {player.strNationality}</p>
          <p><b>Position:</b> {player.strPosition}</p>
          <p><b>Team:</b> {player.strTeam}</p>
          <p><b>Height:</b> {player.strHeight || "N/A"}</p>
          <p><b>Weight:</b> {player.strWeight || "N/A"}</p>
          <p><b>Date of Birth:</b> {player.dateBorn || "N/A"}</p>
        </div>
      </div>

      {player.strDescriptionEN && (
        <div style={styles.bio}>
          <h3>Biography</h3>
          <p>{player.strDescriptionEN}</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    maxWidth: "800px",
    margin: "auto",
  },
  card: {
    display: "flex",
    gap: "20px",
    backgroundColor: "#f8f8f8",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
  },
  image: {
    width: "200px",
    borderRadius: "10px",
  },
  info: {
    flex: 1,
  },
  name: {
    marginBottom: "10px",
    fontSize: "1.8em",
    color: "#2c3e50",
  },
  bio: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.05)",
  },
};

export default PlayerProfile;