// Show.jsx
import React, { useEffect, useState } from "react";
import "./Show.css";

export default function Show() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log("Timer Started!");

    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // Cleanup: stop timer when component is removed
    return () => {
      clearInterval(interval);
      console.log("Timer Stopped! (Component Unmounted)");
    };
  }, []);

  return (
    <div className="show-container">
      <h1>Show/Hide Timer</h1>
      <p>Timer: {seconds} seconds</p>
    </div>
  );
}
