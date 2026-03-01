import React, { useState, useMemo } from 'react';
import { formatTime } from '../utils/formatTime';

const DataTable = ({ data }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'time', direction: 'desc' });
  const [filter, setFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 15;

  const filteredData = useMemo(() => {
    if (!data) return [];
    return data.filter(item => {
      const searchStr = filter.toLowerCase();
      return (
        item.soc?.toString().includes(searchStr) ||
        item.battery_voltage?.toString().includes(searchStr) ||
        item.current?.toString().includes(searchStr) ||
        formatTime(item.time).toLowerCase().includes(searchStr)
      );
    });
  }, [data, filter]);

  const sortedData = useMemo(() => {
    const sorted = [...filteredData];
    sorted.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      
      if (aVal === null || aVal === undefined) aVal = -Infinity;
      if (bVal === null || bVal === undefined) bVal = -Infinity;
      
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [filteredData, sortConfig]);

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return sortedData.slice(start, start + rowsPerPage);
  }, [sortedData, currentPage]);

  const totalPages = Math.ceil(sortedData.length / rowsPerPage);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return '↕️';
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  const columns = [
    { key: 'time', label: 'Timestamp', format: (v) => formatTime(v) },
    { key: 'soc', label: 'SoC (%)', format: (v) => v ?? 'N/A' },
    { key: 'soh', label: 'SoH (%)', format: (v) => v ?? 'N/A' },
    { key: 'battery_voltage', label: 'Voltage (V)', format: (v) => v?.toFixed(2) ?? 'N/A' },
    { key: 'current', label: 'Current (A)', format: (v) => v?.toFixed(2) ?? 'N/A' },
    { key: 'battery_temp', label: 'Temp (°C)', format: (v) => v ?? 'N/A' },
    { key: 'charge_cycle', label: 'Cycles', format: (v) => v ?? 'N/A' },
  ];

  if (!data || data.length === 0) {
    return (
      <div className="data-table-container">
        <h3 className="table-title">Battery Data Records</h3>
        <p className="no-data">No data available</p>
      </div>
    );
  }

  return (
    <div className="data-table-container">
      <div className="table-header">
        <h3 className="table-title">Battery Data Records</h3>
        <div className="table-controls">
          <input
            type="text"
            placeholder="Search records..."
            value={filter}
            onChange={(e) => { setFilter(e.target.value); setCurrentPage(1); }}
            className="table-search"
          />
          <span className="record-count">{sortedData.length} records</span>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map(col => (
                <th key={col.key} onClick={() => handleSort(col.key)}>
                  {col.label} <span className="sort-icon">{getSortIcon(col.key)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, idx) => (
              <tr key={idx} className={row.soc < 20 ? 'row-alert' : ''}>
                {columns.map(col => (
                  <td key={col.key} className={col.key === 'battery_temp' && row[col.key] === null ? 'null-value' : ''}>
                    {col.format(row[col.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button 
            onClick={() => setCurrentPage(1)} 
            disabled={currentPage === 1}
            className="page-btn"
          >
            ««
          </button>
          <button 
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))} 
            disabled={currentPage === 1}
            className="page-btn"
          >
            «
          </button>
          <span className="page-info">
            Page {currentPage} of {totalPages}
          </span>
          <button 
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} 
            disabled={currentPage === totalPages}
            className="page-btn"
          >
            »
          </button>
          <button 
            onClick={() => setCurrentPage(totalPages)} 
            disabled={currentPage === totalPages}
            className="page-btn"
          >
            »»
          </button>
        </div>
      )}
    </div>
  );
};

export default DataTable;
