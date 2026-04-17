# Project Map: StadiumSync

This document provides a high-level overview of the project structure. Internal folders like `node_modules` and the virtual environment `goo` are omitted for clarity.

```text
pro_1/
├── README.md               # Project overview and run instructions
├── map.md                  # This file
├── implementation_plan.md  # Detailed design plan
├── task.md                 # Development checklist
├── backend/                # Flask Backend API
│   ├── app.py              # Main Flask application
│   ├── requirements.txt    # Python dependencies
│   └── goo/                # Virtual environment (Python 3.14)
└── frontend/               # Vite + React Frontend
    ├── index.html          # HTML entry point
    ├── package.json        # Frontend dependencies and scripts
    ├── vite.config.js      # Vite configuration
    ├── public/             # Static assets (icons, etc.)
    └── src/                # React Source Code
        ├── main.jsx        # React entry point
        ├── App.jsx         # Main dashboard component
        ├── App.css         # Component-specific styles
        ├── index.css       # Global premium design system
        └── assets/         # Images and SVG assets
```
