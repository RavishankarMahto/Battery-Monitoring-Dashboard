# Battery Monitoring Dashboard

A React-based web dashboard for visualizing battery telemetry data. Built for non-technical dealers and operations managers to understand battery status at a glance.

![Dashboard Overview](./screenshots/dashboard-overview.png)

## Live Demo

**Local Development:** `http://localhost:5173/`

## Features

### Mandatory Requirements ✅

| Feature | Status | Description |
|---------|--------|-------------|
| Status Overview | ✅ Done | 6 metric cards: SoC, SoH, Voltage, Current, Temperature, Charge Cycles |
| Time-Series Chart | ✅ Done | SoC & Voltage charts with human-readable timestamps |
| Null Handling | ✅ Done | Temperature shows "N/A" when sensor data unavailable |
| Responsive Layout | ✅ Done | Works on desktop, tablet, and mobile |

### Bonus Features ✅

| Feature | Status | Description |
|---------|--------|-------------|
| Conditional Styling | ✅ Done | Red alerts when SoC < 20% or Temp > 45°C |
| Multiple Charts | ✅ Done | 4 charts: SoC, Voltage, Current, Temperature |
| Data Table | ✅ Done | Sortable, filterable, paginated table |
| Computed Insights | ✅ Done | Avg SoC, Peak Voltage, Charging vs Idle time |
| Theme Toggle | ✅ Done | Dark/Light mode with localStorage persistence |
| Loading States | ✅ Done | Spinner + loading indicators |
| Error Boundary | ✅ Done | Graceful error handling with retry option |

## Screenshots

### Dashboard Overview (Dark Mode)
![Dashboard Dark Mode](./screenshots/dashboard-overview.png)

### State of Charge (SoC) Chart
![SoC Chart](./screenshots/soc-chart.png)

### Battery Voltage Chart
![Voltage Chart](./screenshots/voltage-chart.png)

### All Charts View (SoC, Voltage, Current, Temperature)
![All Charts](./screenshots/all-charts.png)

### Data Table with Sorting & Filtering
![Data Table](./screenshots/data-table.png)

### Computed Insights & Time Analysis (Dark Mode)
![Insights Dark](./screenshots/insights-dark.png)

### Light Mode Theme
![Light Mode](./screenshots/insights-light.png)

## Tech Stack

- **Frontend:** React 18
- **Build Tool:** Vite 5
- **Charts:** Recharts
- **Styling:** CSS3 with CSS Variables

## Project Structure

```
Battery-Monitoring-Dashboard/
├── index.html
├── package.json
├── vite.config.js
├── README.md
│
├── public/
│   └── data/                          # Battery JSON data files
│       ├── TK-51105-04HY-122424.json
│       ├── TK-51105-04HY-122425.json
│       ├── TK-51105-04HY-122437.json
│       ├── TK-51105-04HY-122438.json
│       └── TK-51105-04HY-122439.json
│
├── screenshots/                        # Dashboard screenshots
│
└── src/
    ├── main.jsx                       # Entry point
    ├── App.jsx                        # Main application
    ├── index.css                      # Global styles with theming
    │
    ├── components/
    │   ├── StatusCard.jsx             # Individual metric card
    │   ├── StatusPanel.jsx            # Grid of status cards
    │   ├── BatterySelector.jsx        # Battery unit dropdown
    │   ├── ThemeToggle.jsx            # Dark/Light mode toggle
    │   ├── DataTable.jsx              # Sortable data table
    │   ├── ErrorBoundary.jsx          # Error handling
    │   └── charts/
    │       ├── SocChart.jsx           # State of Charge chart
    │       ├── VoltageChart.jsx       # Voltage trend chart
    │       ├── CurrentChart.jsx       # Current draw pattern
    │       └── TemperatureChart.jsx   # Temperature over time
    │
    ├── context/
    │   └── ThemeContext.jsx           # Theme state management
    │
    └── utils/
        ├── formatTime.js              # Time formatting utilities
        └── calculateMetrics.js        # Metric calculations
```

## Installation & Setup

```bash
# Clone the repository
git clone https://github.com/RavishankarMahto/Battery-Monitoring-Dashboard.git

# Navigate to project directory
cd Battery-Monitoring-Dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173/`

## Data Format

The dashboard expects JSON data in the following format:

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

## Key Metrics Displayed

| Metric | Description | Alert Condition |
|--------|-------------|-----------------|
| **SoC** | State of Charge (%) | Red alert if < 20% |
| **SoH** | State of Health (%) | Red alert if < 80% |
| **Voltage** | Battery Voltage (V) | - |
| **Current** | Current Draw (A) | - |
| **Temperature** | Battery Temp (°C) | Red alert if > 45°C |
| **Charge Cycles** | Total charge cycles | - |

## Computed Insights

- **Average SoC:** Mean state of charge across all data points
- **Peak Voltage:** Maximum voltage recorded
- **Min Voltage:** Minimum voltage recorded
- **Max Current:** Maximum current draw
- **Charging Time:** Total time spent charging (19d 8h)
- **Discharging Time:** Total time spent discharging
- **Idle Time:** Total time in idle state (159d 13h)

## Author

**Ravishankar Mahto**

- GitHub: [@RavishankarMahto](https://github.com/RavishankarMahto)

## License

This project is created as part of a technical assessment for iTarang Technologies Pvt Ltd.
