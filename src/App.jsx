// App.jsx
import React, { useState } from "react";
import Show from "./components/Show.jsx";

export default function App() {
  const [visible, setVisible] = useState(true);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Hide Timer" : "Show Timer"}
      </button>

      {visible && <Show />}
    </div>
  );
}
