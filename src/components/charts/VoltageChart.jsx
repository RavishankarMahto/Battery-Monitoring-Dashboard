import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { formatTimeShort } from '../../utils/formatTime';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(26, 26, 46, 0.95)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '8px',
        padding: '12px',
        color: '#fff'
      }}>
        <p style={{ marginBottom: '8px', color: '#94a3b8' }}>{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color, margin: '4px 0' }}>
            {entry.name}: {entry.value.toFixed(2)}V
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const VoltageChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  const chartData = data.map(item => ({
    ...item,
    time: formatTimeShort(item.time)
  }));

  const voltages = data.map(d => d.battery_voltage);
  const minV = Math.floor(Math.min(...voltages) - 1);
  const maxV = Math.ceil(Math.max(...voltages) + 1);

  return (
    <div className="chart-container">
      <h3 className="chart-title">Battery Voltage Over Time</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis 
            dataKey="time" 
            stroke="#64748b"
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            interval="preserveStartEnd"
          />
          <YAxis 
            stroke="#64748b"
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            domain={[minV, maxV]}
            tickFormatter={(value) => `${value}V`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Line 
            type="monotone" 
            dataKey="battery_voltage" 
            name="Voltage"
            stroke="#10b981" 
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default VoltageChart;
