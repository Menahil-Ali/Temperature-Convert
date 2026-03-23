import { useState } from "react";
import "./App.css";

function App() {
  // Input temperature value
  const [inputValue, setInputValue] = useState("");

  // Conversion direction: "CtoF" or "FtoC"
  const [direction, setDirection] = useState("CtoF");

  // History log of past conversions
  const [history, setHistory] = useState([]);

  // Result of current conversion
  const [result, setResult] = useState(null);

  // Convert temperature based on selected direction
  const handleConvert = () => {
    const val = parseFloat(inputValue);
    if (isNaN(val)) return; // ignore invalid input

    let converted;
    let label;

    if (direction === "CtoF") {
      // Celsius to Fahrenheit formula
      converted = (val * 9) / 5 + 32;
      label = `${val}°C → ${converted.toFixed(2)}°F`;
    } else {
      // Fahrenheit to Celsius formula
      converted = ((val - 32) * 5) / 9;
      label = `${val}°F → ${converted.toFixed(2)}°C`;
    }

    setResult(converted.toFixed(2));

    // Add conversion to history (newest first)
    setHistory((prev) => [label, ...prev]);
  };

  // Allow converting by pressing Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleConvert();
  };

  // Clear history log
  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="app">
      <h1 className="title">Temperature Converter</h1>

      {/* ── Direction Toggle ── */}
      <div className="toggle-row">
        <button
          className={`btn-toggle ${direction === "CtoF" ? "active" : ""}`}
          onClick={() => { setDirection("CtoF"); setResult(null); }}
        >
          °C → °F
        </button>
        <button
          className={`btn-toggle ${direction === "FtoC" ? "active" : ""}`}
          onClick={() => { setDirection("FtoC"); setResult(null); }}
        >
          °F → °C
        </button>
      </div>

      {/* ── Input Row ── */}
      <div className="input-row">
        <input
          type="number"
          className="temp-input"
          placeholder={direction === "CtoF" ? "Enter °C" : "Enter °F"}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="btn-convert" onClick={handleConvert}>
          Convert
        </button>
      </div>

      {/* ── Result Display ── */}
      {result !== null && (
        <div className="result-box">
          <span className="result-value">{result}</span>
          <span className="result-unit">
            {direction === "CtoF" ? "°F" : "°C"}
          </span>
        </div>
      )}

      {/* ── History Log ── */}
      <div className="history-section">
        <div className="history-header">
          <h2>History</h2>
          {history.length > 0 && (
            <button className="btn-clear" onClick={handleClearHistory}>
              Clear
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="empty-msg">No conversions yet.</p>
        ) : (
          <ul className="history-list">
            {history.map((entry, index) => (
              <li key={index} className="history-item">
                <span className="history-index">#{history.length - index}</span>
                <span className="history-entry">{entry}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
