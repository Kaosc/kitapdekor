import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { SepetProvider } from "./lib/sepet";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SepetProvider>
      <App />
    </SepetProvider>
  </StrictMode>,
);
