export const getAverageSoc = (data) => {
  if (!data || data.length === 0) return 0;
  const sum = data.reduce((acc, item) => acc + (item.soc || 0), 0);
  return (sum / data.length).toFixed(1);
};

export const getPeakVoltage = (data) => {
  if (!data || data.length === 0) return 0;
  return Math.max(...data.map(item => item.battery_voltage || 0)).toFixed(2);
};

export const getMinVoltage = (data) => {
  if (!data || data.length === 0) return 0;
  return Math.min(...data.map(item => item.battery_voltage || 0)).toFixed(2);
};

export const getAverageVoltage = (data) => {
  if (!data || data.length === 0) return 0;
  const sum = data.reduce((acc, item) => acc + (item.battery_voltage || 0), 0);
  return (sum / data.length).toFixed(2);
};

export const getMaxCurrent = (data) => {
  if (!data || data.length === 0) return 0;
  return Math.max(...data.map(item => Math.abs(item.current || 0))).toFixed(2);
};

export const getTotalChargeCycles = (data) => {
  if (!data || data.length === 0) return 0;
  return Math.max(...data.map(item => item.charge_cycle || 0));
};

export const getChargingStats = (data) => {
  if (!data || data.length < 2) {
    return { chargingTime: 0, dischargingTime: 0, idleTime: 0, chargingPercent: 0, idlePercent: 0 };
  }

  let chargingTime = 0;
  let dischargingTime = 0;
  let idleTime = 0;

  for (let i = 1; i < data.length; i++) {
    const timeDiff = (data[i].time - data[i - 1].time) / 1000 / 60;
    const current = data[i].current || 0;

    if (current > 0.5) {
      chargingTime += timeDiff;
    } else if (current < -0.5) {
      dischargingTime += timeDiff;
    } else {
      idleTime += timeDiff;
    }
  }

  const totalTime = chargingTime + dischargingTime + idleTime;
  
  return {
    chargingTime: Math.round(chargingTime),
    dischargingTime: Math.round(dischargingTime),
    idleTime: Math.round(idleTime),
    chargingPercent: totalTime > 0 ? ((chargingTime / totalTime) * 100).toFixed(1) : 0,
    dischargingPercent: totalTime > 0 ? ((dischargingTime / totalTime) * 100).toFixed(1) : 0,
    idlePercent: totalTime > 0 ? ((idleTime / totalTime) * 100).toFixed(1) : 0,
  };
};

export const formatDuration = (minutes) => {
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours < 24) return `${hours}h ${mins}m`;
  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;
  return `${days}d ${remainingHours}h`;
};

export const getTemperatureStats = (data) => {
  if (!data || data.length === 0) return { avg: 'N/A', max: 'N/A', min: 'N/A' };
  
  const validTemps = data.filter(d => d.battery_temp !== null).map(d => d.battery_temp);
  
  if (validTemps.length === 0) return { avg: 'N/A', max: 'N/A', min: 'N/A' };
  
  return {
    avg: (validTemps.reduce((a, b) => a + b, 0) / validTemps.length).toFixed(1),
    max: Math.max(...validTemps).toFixed(1),
    min: Math.min(...validTemps).toFixed(1),
  };
};
