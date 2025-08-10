import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ListingPage from "./pages/ListingPage";
import PlayerPage from "./pages/PlayerPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/players/:searchTerm" element={<ListingPage />} />
        <Route path="/player/:playerName" element={<PlayerPage />} />
      </Routes>
    </Router>
  );
}
