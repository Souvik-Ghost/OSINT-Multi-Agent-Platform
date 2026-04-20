from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from agents.fusion_agent import run_analysis

app = FastAPI()

# Add CORS middleware for frontend UI at localhost:5173
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/analyze")
def analyze(lat: float, lon: float, domain: str):
    result = run_analysis(lat, lon, domain)
    return result
