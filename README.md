# PowerPredict Frontend

Modern React dashboard for PowerPredict AI-driven project forecasting system.

## Features

- **Project Dashboard**: Overview of all projects with risk indicators
- **Project Details**: Deep dive into individual projects with SHAP insights
- **What-If Analysis**: Interactive scenario testing and impact analysis
- **Risk Visualization**: Charts and graphs for risk assessment
- **Responsive Design**: Mobile-friendly interface

## Quick Start

1. Install dependencies:
```bash
cd powerpredict/frontend
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open http://localhost:3000 in your browser

## Build for Production

```bash
npm run build
npm run preview
```

## Docker

```bash
docker build -t powerpredict-frontend .
docker run -p 3000:3000 powerpredict-frontend
```

## Tech Stack

- **React 18** with Vite for fast development
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Lucide React** for icons
- **React Router** for navigation

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── App.jsx            # Main app component
└── main.jsx          # Entry point
```

## Key Components

- **Dashboard**: Project overview with KPIs and risk charts
- **ProjectCard**: Individual project display with risk indicators
- **SHAPInsights**: AI model explainability visualization
- **WhatIfAnalysis**: Scenario testing interface
- **TimelineChart**: Project progress visualization

## API Integration

The frontend connects to the FastAPI backend at `http://localhost:8000` with automatic proxy configuration in development.
