// src/PlayersList.js
import React from "react";
import Player from "./Player.jsx";
import players from "./players";

function PlayersList() {
  return (
    <div className="players-list">
      {players.map((player, index) => (
        // Spread operator to pass all player attributes as props
        <Player key={index} {...player} />
      ))}
    </div>
  );
}

export default PlayersList;