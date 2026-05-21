import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    <div className="stage-label">FeeGuard · desktop prototype v2 · 1280 × 800</div>
  </React.StrictMode>
);
