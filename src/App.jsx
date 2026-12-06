import React, { useState, useEffect } from "react";
import AuthBox from "./AuthBox";
import NewDashboard from "./NewDashboard";

export default function App() {
  const [session, setSession] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    try {
      const savedSession =
        localStorage.getItem("iso_demo_session") ||
        sessionStorage.getItem("iso_demo_session");
      if (savedSession) {
        setSession(JSON.parse(savedSession));
      }
    } catch {
      setSession(null);
    } finally {
      setAuthReady(true);
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    const activeUser = userData || { email: "mahmood815@gmail.com" };
    setSession(activeUser);
    try {
      localStorage.setItem("iso_demo_session", JSON.stringify(activeUser));
    } catch {
      // ignore storage errors
    }
  };

  const handleLogout = () => {
    setSession(null);
    try {
      localStorage.removeItem("iso_demo_session");
      sessionStorage.removeItem("iso_demo_session");
    } catch {
      // ignore storage errors
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F3F5F9] text-slate-700 text-sm font-medium">
        Loading workspace...
      </div>
    );
  }

  // اگر آپ ابھی لاگ ان اسکرین کے بغیر سیدھا نیا ڈیش بورڈ دیکھنا چاہتے ہیں تو نیچے والی شرط ہٹا کر صرف <NewDashboard onLogout={handleLogout} /> رکھ سکتے ہیں
  if (!session) {
    return <AuthBox onAuthSuccess={handleLoginSuccess} />;
  }

  return (
    <NewDashboard
      onLogout={handleLogout}
      onNewEntry={() => console.log("New Entry clicked")}
      onCompanyLogo={() => console.log("Company & Logo clicked")}
      onJsonBackup={() => console.log("JSON Backup clicked")}
      onRestoreJson={() => console.log("Restore JSON clicked")}
      onExportCsv={() => console.log("Export CSV clicked")}
      onExportLogs={() => console.log("Export Logs JSON clicked")}
      onReport={() => console.log("Summary Report clicked")}
    />
  );
}