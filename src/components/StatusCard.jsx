import React from 'react';

const StatusCard = ({ title, value, unit, alert = false }) => {
  return (
    <div className={`card ${alert ? 'card-alert' : ''}`}>
      <div className="card-title">{title}</div>
      <div className="card-value">
        {value}
        {unit && <span className="card-unit">{unit}</span>}
      </div>
    </div>
  );
};

export default StatusCard;
