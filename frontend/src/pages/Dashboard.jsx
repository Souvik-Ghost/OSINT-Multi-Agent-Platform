import MapDashboard from "../components/MapDashboard";
import ThreatPanel from "../components/ThreatPanel";
import ReportPanel from "../components/ReportPanel";
import { useState } from "react";
import "../index.css";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const runAnalysis = async () => {
    setLoading(true);
    try {
      // Calling dummy lat lon 
      const response = await fetch("http://localhost:8000/analyze?lat=13.0827&lon=80.2707&domain=suspicious.com");
      const result = await response.json();
      setData(result);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Satellite OSINT Dashboard</h1>
        <button onClick={runAnalysis} className="analyze-btn">
          {loading ? "Analyzing..." : "Run Analysis Run"}
        </button>
      </header>
      
      <div className="dashboard-grid">
        <div className="main-panel">
          <MapDashboard />
        </div>
        <div className="side-panel">
          <ThreatPanel data={data?.threat} />
          <ReportPanel data={data?.report} satData={data?.satellite} />
        </div>
      </div>
    </div>
  );
}
