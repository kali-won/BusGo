
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ThemeProvider } from "./theme/ThemeContext";

import { NotificationProvider } from "./components/NotificationContext";
import { LanguageProvider } from "./language/LanguageContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
    <LanguageProvider>
      <NotificationProvider>
        <App />
      </NotificationProvider>
    </LanguageProvider>
    </ThemeProvider>
  </StrictMode>
);
{notificationsEnabled ? (
  <>
    {/* Your existing notification content goes here */}
  </>
) : (
  <div className="empty-notifications">
    <Bell size={45} />
    <h3>Notifications are turned off</h3>
    <p>Turn them on in Settings to receive notifications.</p>
    <button onClick={() => navigate("/settings")}>
      Go to Settings
    </button>
  </div>
)}