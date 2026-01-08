import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import App from "./app.tsx";
import { HashRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>
);
