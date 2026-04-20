from agents.satellite_agent import analyze_satellite
from agents.threat_agent import analyze_threat
from agents.report_agent import generate_report

def run_analysis(lat, lon, domain):
    sat = analyze_satellite(lat, lon)
    threat = analyze_threat(domain)

    report = generate_report(sat, threat)

    return {
        "satellite": sat,
        "threat": threat,
        "report": report
    }
