import React from 'react';
import {
  AreaChart,
  Area,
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
    const current = payload[0].value;
    const status = current > 0 ? 'Charging' : current < 0 ? 'Discharging' : 'Idle';
    return (
      <div className="chart-tooltip">
        <p className="tooltip-time">{label}</p>
        <p style={{ color: payload[0].color }}>
          Current: {current.toFixed(2)}A
        </p>
        <p className="tooltip-status">Status: {status}</p>
      </div>
    );
  }
  return null;
};

const CurrentChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  const chartData = data.map(item => ({
    ...item,
    time: formatTimeShort(item.time)
  }));

  const currents = data.map(d => d.current || 0);
  const minC = Math.floor(Math.min(...currents) - 2);
  const maxC = Math.ceil(Math.max(...currents) + 2);

  return (
    <div className="chart-container">
      <h3 className="chart-title">Current Draw Pattern</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <defs>
            <linearGradient id="currentGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
            </linearGradient>
          </defs>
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
            domain={[minC, maxC]}
            tickFormatter={(value) => `${value}A`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <ReferenceLine y={0} stroke="var(--text-secondary)" strokeDasharray="3 3" />
          <Area 
            type="monotone" 
            dataKey="current" 
            name="Current"
            stroke="#f59e0b" 
            strokeWidth={2}
            fill="url(#currentGradient)"
            activeDot={{ r: 6, stroke: '#f59e0b', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CurrentChart;
