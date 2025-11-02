import React, { useState, useRef, useMemo } from 'react';
import { FiCalendar, FiTrendingDown, FiDollarSign, FiBarChart, FiDownload, FiEye, FiTool } from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import DataTable from '../../components/common/DataTable';
import ExportButtons from '../../components/common/ExportButtons';
import Modal from '../../components/common/Modal';
import { getDepreciationSchedule, getAssetsByCategory, getDepreciationAnalytics, assetCategories, depreciationMethods } from '../../data/assetsData';
import { formatCurrency, formatDate } from '../../utils/formatters';

const DepreciationSchedule = () => {
  const pageRef = useRef();
  const [schedule] = useState(getDepreciationSchedule());
  const [assetsByCategory] = useState(getAssetsByCategory());
  const [analytics] = useState(getDepreciationAnalytics());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(null);

  // Filter data based on selections
  const filteredSchedule = useMemo(() => {
    let filtered = schedule;
    
    if (selectedYear !== 'all') {
      filtered = filtered.filter(item => 
        new Date(item.depreciationDate).getFullYear().toString() === selectedYear
      );
    }
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }
    
    return filtered;
  }, [schedule, selectedYear, selectedCategory]);

  // Prepare chart data
  const yearlyDepreciation = useMemo(() => {
    const years = [...new Set(schedule.map(item => 
      new Date(item.depreciationDate).getFullYear()
    ))].sort();
    
    return years.map(year => {
      const yearSchedule = schedule.filter(item => 
        new Date(item.depreciationDate).getFullYear() === year
      );
      
      const total = yearSchedule.reduce((sum, item) => sum + item.depreciationAmount, 0);
      
      return {
        year: year.toString(),
        amount: total,
        assets: yearSchedule.length
      };
    });
  }, [schedule]);

  const categoryDepreciation = useMemo(() => {
    return Object.entries(assetsByCategory).map(([categoryId, assets]) => {
      const category = assetCategories.find(c => c.id === categoryId);
      const totalDepreciation = assets.reduce((sum, asset) => 
        sum + (asset.accumulatedDepreciation || 0), 0);
      
      return {
        name: category ? category.name : categoryId,
        value: totalDepreciation,
        count: assets.length
      };
    });
  }, [assetsByCategory]);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658'];

  const columns = useMemo(() => ([
    { key: 'assetCode', label: 'Asset Code', sortable: true },
    { key: 'assetName', label: 'Asset Name', sortable: true },
    { key: 'category', label: 'Category', render: (value) => {
      const cat = assetCategories.find(c => c.id === value);
      return cat ? cat.name : value;
    }},
    { key: 'depreciationDate', label: 'Date', render: (value) => formatDate(value) },
    { key: 'bookValue', label: 'Opening Book Value', render: (value) => formatCurrency(value) },
    { key: 'depreciationAmount', label: 'Depreciation', render: (value) => formatCurrency(value) },
    { key: 'accumulatedDepreciation', label: 'Accumulated', render: (value) => formatCurrency(value) },
    { key: 'closingBookValue', label: 'Closing Book Value', render: (value) => formatCurrency(value) },
    { key: 'method', label: 'Method', render: (value) => {
      const method = depreciationMethods.find(m => m.id === value);
      return method ? method.name : value;
    }},
    { key: 'actions', label: 'Actions', render: (_v, row) => (
      <button
        className="btn btn-sm btn-primary"
        onClick={(e) => { e.stopPropagation(); viewAssetSchedule(row); }}
        title="View Full Schedule"
      >
        <FiEye />
      </button>
    )}
  ]), []);

  const exportData = filteredSchedule.map(item => ({
    'Asset Code': item.assetCode,
    'Asset Name': item.assetName,
    'Category': assetCategories.find(c => c.id === item.category)?.name || item.category,
    'Depreciation Date': formatDate(item.depreciationDate),
    'Opening Book Value': formatCurrency(item.bookValue),
    'Depreciation Amount': formatCurrency(item.depreciationAmount),
    'Accumulated Depreciation': formatCurrency(item.accumulatedDepreciation),
    'Closing Book Value': formatCurrency(item.closingBookValue),
    'Depreciation Method': depreciationMethods.find(m => m.id === item.method)?.name || item.method,
    'Depreciation Rate (%)': item.rate,
    'Useful Life (Years)': item.usefulLife,
    'Salvage Value': formatCurrency(item.salvageValue || 0)
  }));

  const exportColumns = [
    { header: 'Asset Code', dataKey: 'Asset Code' },
    { header: 'Asset Name', dataKey: 'Asset Name' },
    { header: 'Category', dataKey: 'Category' },
    { header: 'Depreciation Date', dataKey: 'Depreciation Date' },
    { header: 'Opening Book Value', dataKey: 'Opening Book Value' },
    { header: 'Depreciation Amount', dataKey: 'Depreciation Amount' },
    { header: 'Accumulated Depreciation', dataKey: 'Accumulated Depreciation' },
    { header: 'Closing Book Value', dataKey: 'Closing Book Value' },
    { header: 'Depreciation Method', dataKey: 'Depreciation Method' },
    { header: 'Depreciation Rate (%)', dataKey: 'Depreciation Rate (%)' },
    { header: 'Useful Life (Years)', dataKey: 'Useful Life (Years)' },
    { header: 'Salvage Value', dataKey: 'Salvage Value' }
  ];

  const viewAssetSchedule = (scheduleItem) => {
    // Find all schedule items for this asset
    const assetSchedule = schedule.filter(item => item.assetCode === scheduleItem.assetCode);
    setSelectedAsset({
      ...scheduleItem,
      fullSchedule: assetSchedule.sort((a, b) => new Date(a.depreciationDate) - new Date(b.depreciationDate))
    });
    setShowModal(true);
  };

  const currentYear = new Date().getFullYear();
  const years = [...new Set(schedule.map(item => 
    new Date(item.depreciationDate).getFullYear()
  ))].sort().reverse();

  return (
    <div className="page" ref={pageRef}>
      <div className="page-header">
        <div>
          <h1>Depreciation Schedule</h1>
          <p>Track asset depreciation calculations and schedules</p>
        </div>
        <ExportButtons 
          data={exportData} 
          columns={exportColumns} 
          filename="depreciation-schedule" 
          title="Depreciation Schedule"
          elementRef={pageRef} 
        />
      </div>

      {/* Analytics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <FiCalendar />
          </div>
          <div className="stat-content">
            <h3>{analytics.currentYearDepreciation}</h3>
            <p>Current Year Entries</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon danger">
            <FiTrendingDown />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(analytics.totalDepreciation)}</h3>
            <p>Total Depreciation</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <FiDollarSign />
          </div>
          <div className="stat-content">
            <h3>{formatCurrency(analytics.monthlyAverage)}</h3>
            <p>Monthly Average</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon success">
            <FiBarChart />
          </div>
          <div className="stat-content">
            <h3>{analytics.assetsDepreciating}</h3>
            <p>Assets Depreciating</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="chart-grid">
        <div className="card">
          <div className="card-header">
            <h3>Yearly Depreciation Trend</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={yearlyDepreciation}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis tickFormatter={(value) => `रू ${(value / 1000000).toFixed(1)}M`} />
                <Tooltip formatter={(value) => [formatCurrency(value), 'Depreciation']} />
                <Line 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#8884d8" 
                  strokeWidth={2}
                  dot={{ fill: '#8884d8' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Depreciation by Category</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryDepreciation}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryDepreciation.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <label>Year:</label>
          <select 
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option value="all">All Years</option>
            {years.map(year => (
              <option key={year} value={year.toString()}>{year}</option>
            ))}
          </select>
        </div>
        
        <div className="filter-group">
          <label>Category:</label>
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {assetCategories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
        
        <div className="filter-summary">
          Showing {filteredSchedule.length} depreciation entries
          {selectedYear !== 'all' && ` for ${selectedYear}`}
          {selectedCategory !== 'all' && ` in ${assetCategories.find(c => c.id === selectedCategory)?.name}`}
        </div>
      </div>

      {/* Depreciation Schedule Table */}
      <div className="card">
        <div className="card-header">
          <h3>Depreciation Schedule</h3>
          <div className="card-actions">
            <button className="btn btn-secondary">
              <FiDownload /> Export Schedule
            </button>
          </div>
        </div>
        <DataTable data={filteredSchedule} columns={columns} itemsPerPage={15} />
      </div>

      {/* Asset Schedule Modal */}
      {selectedAsset && (
        <Modal 
          isOpen={showModal} 
          onClose={() => setShowModal(false)}
          title={`Depreciation Schedule - ${selectedAsset.assetName}`}
          size="large"
        >
          <div className="asset-schedule-details">
            <div className="asset-info">
              <div className="info-grid">
                <div className="info-item">
                  <label>Asset Code:</label>
                  <span>{selectedAsset.assetCode}</span>
                </div>
                <div className="info-item">
                  <label>Category:</label>
                  <span>{assetCategories.find(c => c.id === selectedAsset.category)?.name}</span>
                </div>
                <div className="info-item">
                  <label>Depreciation Method:</label>
                  <span>{depreciationMethods.find(m => m.id === selectedAsset.method)?.name}</span>
                </div>
                <div className="info-item">
                  <label>Rate:</label>
                  <span>{selectedAsset.rate}% per annum</span>
                </div>
                <div className="info-item">
                  <label>Useful Life:</label>
                  <span>{selectedAsset.usefulLife} years</span>
                </div>
                <div className="info-item">
                  <label>Salvage Value:</label>
                  <span>{formatCurrency(selectedAsset.salvageValue || 0)}</span>
                </div>
              </div>
            </div>

            <div className="schedule-table">
              <h4>Complete Depreciation Schedule</h4>
              <table className="table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Date</th>
                    <th>Opening Balance</th>
                    <th>Depreciation</th>
                    <th>Accumulated</th>
                    <th>Closing Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedAsset.fullSchedule.map((item, index) => (
                    <tr key={index}>
                      <td>{new Date(item.depreciationDate).getFullYear()}</td>
                      <td>{formatDate(item.depreciationDate)}</td>
                      <td>{formatCurrency(item.bookValue)}</td>
                      <td className="text-danger">{formatCurrency(item.depreciationAmount)}</td>
                      <td className="text-warning">{formatCurrency(item.accumulatedDepreciation)}</td>
                      <td className="text-success">{formatCurrency(item.closingBookValue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="schedule-summary">
              <div className="summary-grid">
                <div className="summary-item">
                  <label>Original Cost:</label>
                  <span>{formatCurrency(selectedAsset.fullSchedule[0]?.bookValue || 0)}</span>
                </div>
                <div className="summary-item">
                  <label>Total Depreciation:</label>
                  <span className="text-danger">
                    {formatCurrency(
                      selectedAsset.fullSchedule.reduce((sum, item) => sum + item.depreciationAmount, 0)
                    )}
                  </span>
                </div>
                <div className="summary-item">
                  <label>Remaining Value:</label>
                  <span className="text-success">
                    {formatCurrency(
                      selectedAsset.fullSchedule[selectedAsset.fullSchedule.length - 1]?.closingBookValue || 0
                    )}
                  </span>
                </div>
                <div className="summary-item">
                  <label>Depreciation Progress:</label>
                  <span>
                    {selectedAsset.fullSchedule.length > 0 ? 
                      Math.round(
                        (selectedAsset.fullSchedule.reduce((sum, item) => sum + item.depreciationAmount, 0) / 
                         selectedAsset.fullSchedule[0]?.bookValue || 1) * 100
                      ) : 0
                    }%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default DepreciationSchedule;
