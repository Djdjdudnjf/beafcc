import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { I18nProvider } from "./i18n/I18nProvider";
import { ProgressProvider } from "./lib/progress";
import { SimulatorProvider } from "./lib/simulator";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <I18nProvider>
        <ProgressProvider>
          <SimulatorProvider>
            <App />
          </SimulatorProvider>
        </ProgressProvider>
      </I18nProvider>
    </BrowserRouter>
  </StrictMode>,
);
