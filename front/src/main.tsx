import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./typography.css";
import "./tokens.css";
import "./design.css";
import "./responsive.css";
import "./home.css";
import "./assistant-schedule.css";
import "./workspace-ui.css";
import "./service-ui.css";
import "./settings.css";
import "./density.css";
import "./account-flow.css";
import "./theme-dark.css";
import "./theme-tokens-dark.css";
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
