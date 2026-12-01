# ResQ-AI — Agentic Disaster Assessment & Response System

A polished, fully client-side demo dashboard built for **PromptWars × TechSpark** (ISRO Disaster Management theme).

ResQ-AI demonstrates how satellite imagery, UAV video, road networks and emergency-facility data can be fused by a pipeline of AI agents to assess a flood and recommend an explainable response plan.

> **DEMO DATA:** Every detection, coordinate, resource and facility state in this repository is synthetic. This prototype is not for operational use.

## Quick start

Requirements: Node.js 18+ and npm.

```powershell
cd C:\Users\Dharun\ResQ-AI
npm install
npm run dev
```

Open the URL printed by Vite (default: <http://localhost:5173>).

Production build:

```powershell
npm run build
npm run preview
```

> Map tiles are loaded from Esri World Imagery and CARTO/OSM labels, so an internet connection is required to see the satellite basemap. All markers, polygons, routes and charts still render without tiles.

## Pages

| Page | What it shows |
| --- | --- |
| **Dashboard** | Six headline metrics, fused situational map, priority queue, flood progression, damage donut, incident feed and agent status. |
| **UAV Video Analysis** | Simulated UAV feed with live bounding boxes, class, confidence, track ID and lat/lon; upload your own video; 48-row detection register; GeoJSON and CSV downloads. |
| **Map View** | Esri satellite map with toggles for detections, flood extent, buildings, roads, hospitals, shelters, priority zones and resource routes; before/after satellite slider. |
| **Damage Assessment** | Before/after comparison, building damage classes, land-cover change, infrastructure impact, road status and a 24-building register. |
| **AI Agents** | Six-agent flow diagram with clickable input/output/reasoning traces and an animated “Run analysis” sequence. |
| **Response Plan** | Ranked zones with risk scores and factor contributions, explainable recommendations, resources, team assignments, routes and ETAs. |
| **Georeferencing** | GNSS + camera intrinsics + IMU + ground-plane projection method, error histogram, 32-checkpoint table and 10 m target PASS indicator. |
| **About** | Problem statement, architecture diagram, edge deployment (Jetson / ONNX / TensorRT), ISRO SAR / hyperspectral / high-resolution data linkage and disclaimers. |

## Project structure

```text
ResQ-AI/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
├── public/
│   ├── favicon.svg
│   └── uav-feed.svg                # synthetic top-down UAV scene
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── mockData.json           # all demo datasets
    ├── utils/
    │   └── export.js               # CSV + GeoJSON downloads
    ├── components/
    │   ├── Layout.jsx              # sidebar, topbar, responsive shell
    │   ├── ui.jsx                  # cards, badges, panels, progress
    │   ├── DisasterMap.jsx         # Leaflet map with all layers
    │   └── BeforeAfterMap.jsx      # synchronized satellite compare slider
    └── pages/
        ├── Dashboard.jsx
        ├── UavAnalysis.jsx
        ├── MapPage.jsx
        ├── DamageAssessment.jsx
        ├── Agents.jsx
        ├── ResponsePlan.jsx
        ├── Georeferencing.jsx
        └── About.jsx
```

## Demo dataset

`src/data/mockData.json` contains a Chennai flood scenario centered on Velachery / Perungudi / Pallikaranai / Adyar:

- 48 UAV detections: 18 people, 13 vehicles, 17 buildings
- 24 assessed buildings (7 none, 4 minor, 7 major, 6 destroyed)
- 5 priority zones, including Zone 3 (Velachery West) ranked #1
- 3 hospitals, 4 shelters
- 6 road segments (3 blocked) and 5 resource routes
- 12 boats, 8 medical teams, 10 ambulances and other resources
- 32 georeferencing checkpoints, mean error 6.6 m (target 10 m)
- Six-agent reasoning logs and a 06:00–21:00 flood progression series

## Tech stack

React 18 · Vite 5 · Tailwind CSS 3 · react-leaflet 4 · Recharts 2 · Lucide React

No backend, database, API keys or environment variables are required.

## Notes

- The “video” on the UAV page is a simulated SVG feed with animated bounding boxes. Uploaded videos are rendered locally in the browser and the same demo detections are overlaid.
- “Approve tasking” and “Run analysis” are local UI simulations; they do not contact any external service.
- ISRO mission/sensor names describe intended integration points. ResQ-AI is an independent hackathon prototype and is not affiliated with ISRO.
