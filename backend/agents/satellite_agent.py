import random

def analyze_satellite(lat, lon):
    return {
        "location": f"{lat},{lon}",
        "vegetation_loss": random.randint(5, 40),
        "construction_detected": True,
        "confidence": 0.82
    }
