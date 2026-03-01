# Battery Monitoring Dashboard

A React-based dashboard for monitoring battery status and performance metrics.

## Features

- **Real-time Status Cards**: SoC, SoH, Voltage, Current, Temperature, Charge Cycles
- **Interactive Charts**: SoC and Voltage trends over time using Recharts
- **Insights Panel**: Average SoC, Peak/Min Voltage, Max Current, Total Cycles
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Alert System**: Visual alerts for low SoC (<20%) and high temperature (>45°C)

## Project Structure

```
src/
├── components/
│   ├── StatusPanel.jsx    # Grid of status cards
│   ├── StatusCard.jsx     # Individual metric card
│   └── charts/
│       ├── SocChart.jsx   # State of Charge line chart
│       └── VoltageChart.jsx # Voltage line chart
├── utils/
│   ├── formatTime.js      # Time formatting utilities
│   └── calculateMetrics.js # Metric calculation functions
├── App.jsx                # Main application component
├── main.jsx               # React entry point
└── index.css              # Global styles
```

## Setup & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Data Format

The dashboard expects JSON data in this format:

```json
[
  {
    "json": {
      "status": "SUCCESS",
      "data": [
        {
          "time": 1756665507522,
          "soc": 35,
          "soh": 100,
          "battery_voltage": 52.73,
          "current": 0,
          "charge_cycle": 1,
          "battery_temp": null
        }
      ]
    }
  }
]
```

## Technologies

- React 18
- Vite 5
- Recharts (for charts)
- CSS Grid (responsive layout)
