export default function ThreatPanel({ data }) {
    if (!data) return <div className="card"><h3>🛡️ Threat Intel</h3><p>Waiting for analysis...</p></div>;
  
    return (
      <div className="card threat-panel">
        <h3>🛡️ Threat Intelligence</h3>
        <div className="data-row">
            <span>Target Domain:</span>
            <strong>{data.domain}</strong>
        </div>
        <div className="data-row">
            <span>Risk Level:</span>
            <span className={`risk-badge ${data.risk.toLowerCase()}`}>{data.risk}</span>
        </div>
        <div className="data-row">
            <span>Open Ports:</span>
            <span>{data.open_ports.join(", ")}</span>
        </div>
        <div className="data-row">
            <span>Malicious IPs:</span>
            <span className="error-text">{data.malicious_ips} Detected</span>
        </div>
      </div>
    );
  }
