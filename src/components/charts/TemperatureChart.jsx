import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine
} from 'recharts';
import { formatTimeShort } from '../../utils/formatTime';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const temp = payload[0].value;
    const warning = temp !== null && temp > 45;
    return (
      <div className="chart-tooltip">
        <p className="tooltip-time">{label}</p>
        <p style={{ color: warning ? '#ef4444' : payload[0].color }}>
          Temperature: {temp !== null ? `${temp}°C` : 'N/A'}
        </p>
        {warning && <p className="tooltip-warning">⚠️ High Temperature!</p>}
      </div>
    );
  }
  return null;
};

const TemperatureChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  const validTemps = data.filter(d => d.battery_temp !== null);
  
  if (validTemps.length === 0) {
    return (
      <div className="chart-container">
        <h3 className="chart-title">Temperature Over Time</h3>
        <div className="no-data-message">
          <span className="no-data-icon">🌡️</span>
          <p>Temperature sensor data not available</p>
          <p className="no-data-hint">All readings show N/A</p>
        </div>
      </div>
    );
  }

  const chartData = data.map(item => ({
    ...item,
    time: formatTimeShort(item.time),
    temp: item.battery_temp
  }));

  const temps = validTemps.map(d => d.battery_temp);
  const minT = Math.floor(Math.min(...temps) - 5);
  const maxT = Math.ceil(Math.max(...temps) + 5);

  return (
    <div className="chart-container">
      <h3 className="chart-title">Temperature Over Time</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--grid-color)" />
          <XAxis 
            dataKey="time" 
            stroke="var(--axis-color)"
            tick={{ fill: 'var(--text-secondary)', fontSize: 11 }}
            interval="preserveStartEnd"
          />
          <YAxis 
            stroke="var(--axis-color)"
            tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
            domain={[minT, maxT]}
            tickFormatter={(value) => `${value}°C`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <ReferenceLine 
            y={45} 
            stroke="#ef4444" 
            strokeDasharray="5 5" 
            label={{ value: 'Warning', fill: '#ef4444', fontSize: 11 }} 
          />
          <Line 
            type="monotone" 
            dataKey="temp" 
            name="Temperature"
            stroke="#ec4899" 
            strokeWidth={2}
            dot={false}
            connectNulls={true}
            activeDot={{ r: 6, stroke: '#ec4899', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TemperatureChart;
