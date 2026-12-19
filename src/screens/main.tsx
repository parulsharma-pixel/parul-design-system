import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/styles/globals.css";
import { Screens } from "@/screens/Screens";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Screens />
  </StrictMode>,
);
