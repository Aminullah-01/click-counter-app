import React, { useState } from "react";

export default function ClickCounter() {
  const [count, setCount] = useState(0);
  const limit = 10; // Example threshold

  // Increase counter
  const handleIncrease = () => {
    if (count < limit) {
      setCount(count + 1);
    }
  };

  // Decrease counter
  const handleDecrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Click Counter</h1>
      <p style={styles.counter}>Count: {count}</p>

      <div style={styles.buttonGroup}>
        <button style={styles.button} onClick={handleIncrease}>
          Increase
        </button>
        <button style={styles.button} onClick={handleDecrease}>
          Decrease
        </button>
      </div>

      {count === 0 && <p style={styles.warning}>Counter cannot go below zero!</p>}
      {count === limit && <p style={styles.limit}>🚨 You've reached the limit!</p>}
    </div>
  );
}

// Inline styling for clean UI
const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "20px",
  },
  counter: {
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  buttonGroup: {
    marginTop: "20px",
  },
  button: {
    margin: "10px",
    padding: "10px 20px",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#4CAF50",
    color: "white",
    transition: "0.3s",
  },
  warning: {
    marginTop: "15px",
    color: "red",
    fontWeight: "bold",
  },
  limit: {
    marginTop: "15px",
    color: "orange",
    fontWeight: "bold",
  },
};
