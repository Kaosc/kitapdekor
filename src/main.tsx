import { MotionConfig } from "motion/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { SepetProvider } from "./lib/sepet";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user" transition={{ duration: 0.3, ease: "easeOut" }}>
      <SepetProvider>
        <App />
      </SepetProvider>
    </MotionConfig>
  </StrictMode>,
);
