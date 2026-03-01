import React from 'react';

const BATTERY_FILES = [
  { id: 'TK-51105-04HY-122424', file: 'TK-51105-04HY-122424.json', label: 'Battery 122424' },
  { id: 'TK-51105-04HY-122425', file: 'TK-51105-04HY-122425.json', label: 'Battery 122425' },
  { id: 'TK-51105-04HY-122437', file: 'TK-51105-04HY-122437.json', label: 'Battery 122437' },
  { id: 'TK-51105-04HY-122438', file: 'TK-51105-04HY-122438.json', label: 'Battery 122438' },
  { id: 'TK-51105-04HY-122439', file: 'TK-51105-04HY-122439.json', label: 'Battery 122439' },
];

const BatterySelector = ({ selectedBattery, onBatteryChange, loading }) => {
  return (
    <div className="battery-selector">
      <label htmlFor="battery-select">Select Battery Unit:</label>
      <select
        id="battery-select"
        value={selectedBattery}
        onChange={(e) => onBatteryChange(e.target.value)}
        disabled={loading}
      >
        {BATTERY_FILES.map((battery) => (
          <option key={battery.id} value={battery.file}>
            {battery.label}
          </option>
        ))}
      </select>
      {loading && <span className="loading-indicator">Loading...</span>}
    </div>
  );
};

export { BATTERY_FILES };
export default BatterySelector;
