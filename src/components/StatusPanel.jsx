import React from 'react';
import StatusCard from './StatusCard';

const StatusPanel = ({ data }) => {
  if (!data) return null;

  const soc = data.soc ?? 0;
  const soh = data.soh ?? 0;
  const voltage = data.battery_voltage ?? 0;
  const current = data.current ?? 0;
  const temp = data.battery_temp ?? "N/A";
  const chargeCycle = data.charge_cycle ?? 0;

  return (
    <div className="status-panel">
      <StatusCard 
        title="State of Charge" 
        value={soc} 
        unit="%" 
        alert={soc < 20} 
      />
      <StatusCard 
        title="State of Health" 
        value={soh} 
        unit="%" 
        alert={soh < 80} 
      />
      <StatusCard 
        title="Voltage" 
        value={voltage.toFixed(2)} 
        unit="V" 
      />
      <StatusCard 
        title="Current" 
        value={current.toFixed(2)} 
        unit="A" 
      />
      <StatusCard 
        title="Temperature" 
        value={temp === "N/A" ? temp : temp} 
        unit={temp === "N/A" ? "" : "°C"} 
        alert={typeof temp === 'number' && temp > 45} 
      />
      <StatusCard 
        title="Charge Cycles" 
        value={chargeCycle} 
        unit="" 
      />
    </div>
  );
};

export default StatusPanel;
