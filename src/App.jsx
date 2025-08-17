import { useState } from "react";

function CounterToggleApp() {
  // Counter state
  const [count, setCount] = useState(0);

  // Toggle state
  const [show, setShow] = useState(true);

  // Dark/Light mode state
  const [darkMode, setDarkMode] = useState(false);

  // Styles based on darkMode
  const appStyle = {
    textAlign: "center",
    minHeight: "100vh",
    padding: "20px",
    backgroundColor: darkMode ? "#121212" : "#f4f4f4",
    color: darkMode ? "#ffffff" : "#000000",
    transition: "all 0.3s ease",
  };

  return (
    <div style={appStyle}>
      <h2>🔥 Counter, Toggle & Dark/Light Mode App</h2>

      {/* Counter Section */}
      <div style={{ marginBottom: "30px" }}>
        <h3>Counter: {count}</h3>
        <button onClick={() => setCount(count + 1)}>➕ Increase</button>
        <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>
          ➖ Decrease
        </button>
        <button onClick={() => setCount(0)} style={{ marginLeft: "10px" }}>
          🔄 Reset
        </button>
      </div>

      {/* Toggle Section */}
      <div style={{ marginBottom: "30px" }}>
        <button onClick={() => setShow(!show)}>
          {show ? "🙈 Hide Text" : "👀 Show Text"}
        </button>
        {show && <p style={{ marginTop: "15px" }}>✨ Hello! This is toggled text.</p>}
      </div>

      {/* Dark/Light Mode Section */}
      <div>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Switch to Light Mode" : "🌙 Switch to Dark Mode"}
        </button>
      </div>
    </div>
  );
}

export default CounterToggleApp;
