import requests

def analyze_threat(domain):
    return {
        "domain": domain,
        "risk": "HIGH",
        "open_ports": [22, 3389],
        "malicious_ips": 2
    }
