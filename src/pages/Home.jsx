import React from "react";
import SearchBar from "../components/SearchBar";
import PlayersListing from "../components/PlayersListing";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Football Player Search</h1>
      <SearchBar />
      <PlayersListing />
    </div>
  );
}
