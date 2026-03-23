// src/App.js
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS
import './App.css'; // Import custom CSS
import { ThemeProvider } from 'react-bootstrap';
import PlayersList from "./PlayersList.jsx";

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <h1 style={{ textAlign: 'center', margin: '20px' }}>FIFA Player Cards</h1>
        <PlayersList />
      </div>
    </ThemeProvider>
  );
}

export default App;