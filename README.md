# OSINT Multi-Agent Web Platform

A fully web-based, open-source **Open Source Intelligence (OSINT) Multi-Agent System**. This platform automates the collection, synthesis, and reporting of geospatial data and cyber threat intelligence using specialized autonomous agents.

## 🎯 Project Objective

The primary objective of this project is to create an **enterprise-level intelligence fusion center** in the browser. 

Traditional OSINT involves grueling manual investigation across multiple disjointed tools (satellite mapping platforms, threat lookup databases, port scanners). This project solves that by delegating individual investigation vectors to specialized **AI/Python Agents**, and fusing their output into a centralized, dynamic Risk Dashboard.

## ⚙️ Core Functions & Agents

The platform operates using a distributed multi-agent architecture:

1. 🛰️ **Satellite Analysis Agent**: Scrapes or analyzes specified geographical coordinates (Latitude/Longitude). It tracks metrics like vegetation loss and unauthorized construction detection.
2. 🛡️ **Threat Intelligence Agent**: Investigates specified web target domains. It flags high-risk assets, enumerates open ports (e.g., 22, 3389), and detects hostile IPs.
3. 🧠 **Fusion Agent**: Acts as the orchestrator. It dispatches requests to both the Satellite and Threat agents simultaneously, compiling their independent data feeds into a unified JSON structure.
4. 📄 **Report Generator Agent**: Uses the synthesized data to generate a human-readable threat summary and calculates a **Total Risk Score** (0-100) based on predefined heuristics.

## 🏗️ System Architecture

* **Backend:** Python + FastAPI (handling the agent orchestration layer via REST API)
* **Frontend:** React (scaffolded with Vite) + Vanilla CSS (for dark-mode enterprise UI)
* **GIS/Mapping:** React-Leaflet (rendering real-time OpenStreetMap coordinates)

---

## 🚀 Setup and Installation Guide

### Prerequisites
* **Python 3.8+**
* **Node.js 18+** & **npm**

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/OSINT-Multi-Agent-Platform.git
cd OSINT-Multi-Agent-Platform
```

### 2. Backend Setup
Navigate to the backend directory, install the Python libraries, and run the FastAPI server.
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload
```
*The backend will be running at `http://localhost:8000`. You can view the API documentation at `http://localhost:8000/docs`.*

### 3. Frontend Setup
Open a new terminal window, navigate to the frontend directory, install Node modules, and start the Vite dev server.
```bash
cd frontend
npm install
npm run dev
```
*The frontend dashboard will be running at `http://localhost:5173`.*

---

## 💻 Usage

1. Open `http://localhost:5173` in your web browser.
2. You will be presented with the Satellite OSINT Dashboard.
3. Click the blue **"Run Analysis"** button in the top right.
4. The React application will make an asynchronous call to the FastAPI `Fusion Agent`.
5. The Fusion Agent triggers the underlying Satellite and Threat agents, waits for their responses, and pushes the data back to the UI.
6. The UI dynamically populates the **Threat Intelligence** and **Live Report** panels, updating the risk badges and total risk score.

## 🔮 Future Upgrades Roadmap

This mocked architecture serves as the foundation for the "production" pipeline. Planned upgrades include:
- **LangChain Integration:** Moving from static heuristic agents to LLM-driven autonomous agents capable of web scraping and logical reasoning.
- **Real API Integration:** Connecting the Satellite Agent to the Sentinel Hub API, and Threat Agent to AbuseIPDB API.
- **Database Resilience:** Implementation of PostgreSQL for saving/loading past Intel reports.
- **Dockerization:** Containerizing both the React UI and the FastAPI backend using Docker Compose.
