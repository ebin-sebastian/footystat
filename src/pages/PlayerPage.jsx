import React from "react";
import { useParams } from "react-router-dom";
import PlayerProfile from "../components/PlayerProfile";

export default function PlayerPage() {
  const { playerName } = useParams();
  return <PlayerProfile name={decodeURIComponent(playerName)} />;
}
