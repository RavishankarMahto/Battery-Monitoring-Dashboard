import React, { useState, useEffect, useCallback } from 'react';
import { useTheme } from './context/ThemeContext';
import BatterySelector, { BATTERY_FILES } from './components/BatterySelector';
import ThemeToggle from './components/ThemeToggle';
import StatusPanel from './components/StatusPanel';
import SocChart from './components/charts/SocChart';
import VoltageChart from './components/charts/VoltageChart';
import CurrentChart from './components/charts/CurrentChart';
import TemperatureChart from './components/charts/TemperatureChart';
import DataTable from './components/DataTable';
import { formatTime } from './utils/formatTime';
import { 
  getAverageSoc, 
  getPeakVoltage, 
  getMinVoltage, 
  getTotalChargeCycles, 
  getMaxCurrent,
  getChargingStats,
  formatDuration 
} from './utils/calculateMetrics';

function App() {
  const { isDarkMode } = useTheme();
  const [selectedBattery, setSelectedBattery] = useState(BATTERY_FILES[0].file);
  const [data, setData] = useState([]);
  const [fullData, setFullData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  const sampleData = useCallback((data, maxPoints) => {
    if (data.length <= maxPoints) return data;
    const step = Math.floor(data.length / maxPoints);
    const sampled = [];
    for (let i = 0; i < data.length; i += step) {
      sampled.push(data[i]);
    }
    if (sampled[sampled.length - 1] !== data[data.length - 1]) {
      sampled.push(data[data.length - 1]);
    }
    return sampled;
  }, []);

  const loadBatteryData = useCallback(async (filename) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/data/${filename}`);
      if (!response.ok) throw new Error('Failed to load battery data');
      
      const jsonData = await response.json();
      
      let batteryData = [];
      if (Array.isArray(jsonData) && jsonData[0]?.json?.data) {
        batteryData = jsonData[0].json.data;
      } else if (jsonData.json?.data) {
        batteryData = jsonData.json.data;
      } else if (Array.isArray(jsonData)) {
        batteryData = jsonData;
      }

      setFullData(batteryData);
      const sampled = sampleData(batteryData, 150);
      setData(sampled);
      setLoading(false);
    } catch (err) {
      console.error('Error loading data:', err);
      setError(`Failed to load battery data: ${err.message}`);
      setLoading(false);
    }
  }, [sampleData]);

  useEffect(() => {
    loadBatteryData(selectedBattery);
  }, [selectedBattery, loadBatteryData]);

  const handleBatteryChange = (filename) => {
    setSelectedBattery(filename);
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading battery data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">
          <div className="error-icon">⚠️</div>
          <p>{error}</p>
          <button className="retry-btn" onClick={() => loadBatteryData(selectedBattery)}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  const latest = data[data.length - 1];
  const avgSoc = getAverageSoc(data);
  const peakVoltage = getPeakVoltage(data);
  const minVoltage = getMinVoltage(data);
  const totalCycles = getTotalChargeCycles(data);
  const maxCurrent = getMaxCurrent(data);
  const chargingStats = getChargingStats(fullData);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-top">
          <div className="header-title">
            <h1>Battery Monitoring Dashboard</h1>
            <p>Real-time battery status and performance metrics</p>
          </div>
          <div className="header-controls">
            <BatterySelector 
              selectedBattery={selectedBattery}
              onBatteryChange={handleBatteryChange}
              loading={loading}
            />
            <ThemeToggle />
          </div>
        </div>
        
        <nav className="tab-nav">
          <button 
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button 
            className={`tab-btn ${activeTab === 'charts' ? 'active' : ''}`}
            onClick={() => setActiveTab('charts')}
          >
            📈 All Charts
          </button>
          <button 
            className={`tab-btn ${activeTab === 'table' ? 'active' : ''}`}
            onClick={() => setActiveTab('table')}
          >
            📋 Data Table
          </button>
        </nav>
      </header>

      {activeTab === 'dashboard' && (
        <>
          <StatusPanel data={latest} />

          <div className="charts-grid">
            <SocChart data={data} />
            <VoltageChart data={data} />
          </div>

          <div className="insights-section">
            <h3 className="section-title">Computed Insights</h3>
            <div className="insights-panel">
              <div className="insight-card">
                <div className="insight-label">Average SoC</div>
                <div className="insight-value">{avgSoc}%</div>
              </div>
              <div className="insight-card">
                <div className="insight-label">Peak Voltage</div>
                <div className="insight-value">{peakVoltage}V</div>
              </div>
              <div className="insight-card">
                <div className="insight-label">Min Voltage</div>
                <div className="insight-value">{minVoltage}V</div>
              </div>
              <div className="insight-card">
                <div className="insight-label">Max Current</div>
                <div className="insight-value">{maxCurrent}A</div>
              </div>
              <div className="insight-card">
                <div className="insight-label">Total Cycles</div>
                <div className="insight-value">{totalCycles}</div>
              </div>
            </div>

            <h3 className="section-title" style={{ marginTop: '30px' }}>Time Analysis</h3>
            <div className="time-analysis">
              <div className="time-card charging">
                <div className="time-icon">⚡</div>
                <div className="time-info">
                  <div className="time-label">Charging Time</div>
                  <div className="time-value">{formatDuration(chargingStats.chargingTime)}</div>
                  <div className="time-percent">{chargingStats.chargingPercent}%</div>
                </div>
              </div>
              <div className="time-card discharging">
                <div className="time-icon">🔋</div>
                <div className="time-info">
                  <div className="time-label">Discharging Time</div>
                  <div className="time-value">{formatDuration(chargingStats.dischargingTime)}</div>
                  <div className="time-percent">{chargingStats.dischargingPercent}%</div>
                </div>
              </div>
              <div className="time-card idle">
                <div className="time-icon">💤</div>
                <div className="time-info">
                  <div className="time-label">Idle Time</div>
                  <div className="time-value">{formatDuration(chargingStats.idleTime)}</div>
                  <div className="time-percent">{chargingStats.idlePercent}%</div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'charts' && (
        <div className="all-charts">
          <div className="charts-grid-full">
            <SocChart data={data} />
            <VoltageChart data={data} />
            <CurrentChart data={data} />
            <TemperatureChart data={data} />
          </div>
        </div>
      )}

      {activeTab === 'table' && (
        <DataTable data={sampleData(fullData, 500)} />
      )}

      <footer className="app-footer">
        <div className="last-updated">
          Last Updated: {formatTime(latest?.time)}
        </div>
        <div className="data-info">
          Total Records: {fullData.length.toLocaleString()} | Displayed: {data.length}
        </div>
      </footer>
    </div>
  );
}

export default App;
