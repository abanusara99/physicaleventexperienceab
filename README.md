# StadiumSync: Physical Event Experience Platform

StadiumSync is a cutting-edge solution designed to transform the physical event experience at large-scale sporting venues. By leveraging real-time data and a premium user interface, it helps attendees navigate crowds, track wait times, and stay coordinated during high-traffic events.

## Key Features
- **Live Crowd Density**: Real-time heatmaps of venue occupancy.
- **Queue Tracker**: Live wait times for concessions, restrooms, and exits.
- **Smart Navigation**: Dynamic routing based on current crowd movement.
- **Event Coordination**: Integrated messaging and coordination for groups.

## Tech Stack
- **Frontend**: Vite + React (Javascript)
- **Backend**: Flask (Python)
- **Styling**: Vanilla CSS (Premium Glassmorphism Design)

---

## Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Python](https://www.python.org/) (v3.8 or higher)

### 1. Backend Setup (Flask)
Navigate to the `backend` directory and set up a virtual environment:

```bash
cd backend
python -m venv goo
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
```

### 2. Frontend Setup (React)
Navigate to the `frontend` directory and install dependencies:

```bash
cd frontend
npm install
```

---

## Running the Project

To see the full experience, you will need to run both the backend and the frontend simultaneously.

### Start the Backend
```bash
cd backend
# Ensure venv is activated
python app.py
```
The backend will run on `http://127.0.0.1:5000`.

### Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
The frontend will run on `http://localhost:5173`. Open this URL in your browser to view the application.

---

## Project Structure
```text
pro_1/
├── backend/          # Flask API and data logic
│   ├── app.py
│   └── requirements.txt
└── frontend/         # Vite React application
    ├── src/
    ├── public/
    └── index.html
```
