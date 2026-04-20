export default function ReportPanel({ data, satData }) {
    if (!data || !satData) return <div className="card"><h3>📄 Live Report</h3><p>Run analysis to generate report.</p></div>;
  
    const isHighRisk = data.risk_score > 70;
  
    return (
      <div className="card report-panel">
        <h3>📄 Agent Fusion Report</h3>
        <p className="summary-text">{data.summary}</p>
        
        <div className="report-metrics">
            <div className="metric">
                <span>Vegetation Loss</span>
                <strong>{satData.vegetation_loss}%</strong>
            </div>
            <div className="metric">
                <span>Confidence</span>
                <strong>{(satData.confidence * 100).toFixed(0)}%</strong>
            </div>
            <div className="metric">
                <span>Construction</span>
                <strong className={satData.construction_detected ? "error-text" : "success-text"}>
                    {satData.construction_detected ? "Detected" : "None"}
                </strong>
            </div>
        </div>
        
        <div className={`score-banner ${isHighRisk ? 'critical' : 'normal'}`}>
            <span>Total Risk Score</span>
            <span className="score-value">{data.risk_score}/100</span>
        </div>
      </div>
    );
  }
