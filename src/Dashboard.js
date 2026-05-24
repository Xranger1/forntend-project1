import React, { useState, useMemo } from 'react';

const Dashboard = ({ expenses }) => {
  const [timeFilter, setTimeFilter] = useState(30); // Default 30 days

  // Filter expenses based on selected time period
  const filteredExpenses = useMemo(() => {
    const now = new Date();
    const cutoffDate = new Date(now.getTime() - (timeFilter * 24 * 60 * 60 * 1000));
    
    return expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate >= cutoffDate;
    }).sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by date (newest first)
  }, [expenses, timeFilter]);

  // Calculate total income and expenses
  const totalIncome = useMemo(() => {
    return filteredExpenses
      .filter(expense => expense.type === 'income')
      .reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
  }, [filteredExpenses]);

  const totalExpenses = useMemo(() => {
    return filteredExpenses
      .filter(expense => expense.type === 'expense')
      .reduce((sum, exp) => sum + parseFloat(exp.amount), 0);
  }, [filteredExpenses]);

  // Prepare data for pie chart
  const pieData = useMemo(() => {
    const data = [];
    
    if (totalIncome > 0) {
      data.push({
        category: 'Income',
        total: totalIncome,
        type: 'income',
        color: '#4ECDC4' // Green for income
      });
    }
    
    if (totalExpenses > 0) {
      data.push({
        category: 'Expenses',
        total: totalExpenses,
        type: 'expense',
        color: '#Ffff' // Red for expenses
      });
    }
    
    return data;
  }, [totalIncome, totalExpenses]);

  // Calculate metrics
  const netTotal = totalIncome - totalExpenses;
  const avgPerDay = timeFilter > 0 ? (totalIncome - totalExpenses) / timeFilter : 0;
  const expenseCount = filteredExpenses.length;

  // Get recent transactions (last 5)
  const recentTransactions = useMemo(() => {
    return filteredExpenses.slice(0, 5); // Get first 5 (most recent)
  }, [filteredExpenses]);

  // Calculate angles for pie chart
  const calculatePieSegments = () => {
    if (pieData.length === 0) return [];
    
    const total = pieData.reduce((sum, item) => sum + item.total, 0);
    let currentAngle = 0;
    
    return pieData.map((item, index) => {
      const percentage = (item.total / total) * 100;
      const angle = (item.total / total) * 360;
      
      const result = {
        ...item,
        percentage,
        startAngle: currentAngle,
        endAngle: currentAngle + angle
      };
      
      currentAngle += angle;
      return result;
    });
  };

  const pieSegments = calculatePieSegments();

  return (
    <div className="dashboard-redesign">
      <div className="dashboard-header">
        <h1>📊 Dashboard Overview</h1>
        <div className="header-actions">
          <select 
            value={timeFilter} 
            onChange={(e) => setTimeFilter(Number(e.target.value))}
            className="time-filter-select"
          >
            <option value={7}>Last 7 Days</option>
            <option value={14}>Last 14 Days</option>
            <option value={30}>Last 30 Days</option>
            <option value={60}>Last 60 Days</option>
            <option value={90}>Last 90 Days</option>
            <option value={365}>Last Year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="metrics-grid">
        <div className="metric-card primary">
          <h3>Total Expenses</h3>
          <p className="metric-value">${totalExpenses.toFixed(2)}</p>
          <div className="metric-trend negative">↘ 2.1%</div>
        </div>
        <div className="metric-card secondary">
          <h3>Total Income</h3>
          <p className="metric-value">${totalIncome.toFixed(2)}</p>
          <div className="metric-trend positive">↗ 5.2%</div>
        </div>
        <div className="metric-card accent">
          <h3>Net Total</h3>
          <p className="metric-value" style={{color: netTotal >= 0 ? '#4ECDC4' : '#FF6B6B'}}>
            ${netTotal.toFixed(2)}
          </p>
          <div className="metric-trend neutral">→ 0.0%</div>
        </div>
        <div className="metric-card warning">
          <h3>Avg per Day</h3>
          <p className="metric-value">${avgPerDay.toFixed(2)}</p>
          <div className="metric-trend neutral">→ 0.0%</div>
        </div>
      </div>

      {/* Pie Chart and Recent Transactions */}
      <div className="content-row">
        <div className="chart-section">
          <h2>Income vs Expenses (Last {timeFilter} Days)</h2>
          <div className="pie-chart-container">
            {pieSegments.length > 0 ? (
              <div className="svg-pie-chart">
                <svg viewBox="0 0 100 100" width="300" height="300">
                  {pieSegments.map((segment, index) => {
                    const startAngle = segment.startAngle * Math.PI / 180;
                    const endAngle = segment.endAngle * Math.PI / 180;
                    
                    const x1 = 50 + 40 * Math.cos(startAngle);
                    const y1 = 50 + 40 * Math.sin(startAngle);
                    const x2 = 50 + 40 * Math.cos(endAngle);
                    const y2 = 50 + 40 * Math.sin(endAngle);
                    
                    const largeArcFlag = segment.endAngle - segment.startAngle <= 180 ? "0" : "1";
                    
                    const pathData = [
                      "M", 50, 50, // Move to center
                      "L", x1, y1, // Draw to start point
                      "A", 40, 40, 0, largeArcFlag, 1, x2, y2, // Draw arc
                      "Z" // Close path
                    ].join(" ");
                    
                    return (
                      <path
                        key={index}
                        d={pathData}
                        fill={segment.color}
                        stroke="#fff"
                        strokeWidth="0.5"
                      />
                    );
                  })}
                  <circle cx="50" cy="50" r="15" fill="#000" />
                  <text x="50" y="52" textAnchor="middle" fill="#ffcc00" fontSize="10" fontWeight="bold">
                    ${(totalIncome + totalExpenses).toFixed(2)}
                  </text>
                </svg>
              </div>
            ) : (
              <div className="no-data-chart">
                <p>No income or expenses to display</p>
              </div>
            )}
          </div>
          <div className="legend">
            {pieSegments.map((segment, index) => (
              <div key={index} className="legend-item">
                <div 
                  className="legend-color" 
                  style={{ backgroundColor: segment.color }}
                ></div>
                <span>{segment.category}: {segment.percentage.toFixed(1)}% (${segment.total.toFixed(2)})</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="top-categories-section">
          <h3>Recent Transactions</h3>
          <div className="categories-list">
            {recentTransactions.length > 0 ? (
              recentTransactions.map((transaction, index) => (
                <div key={index} className="category-item">
                  <div className="category-name">
                    <span style={{ fontWeight: 'bold' }}>{transaction.description}</span>
                    <br />
                    <small>{new Date(transaction.date).toLocaleDateString()}</small>
                  </div>
                  <div className="category-amount" style={{color: transaction.type === 'income' ? '#4ECDC4' : '#FF6B6B'}}>
                    {transaction.type === 'income' ? '+' : '-'}${parseFloat(transaction.amount).toFixed(2)}
                  </div>
                </div>
              ))
            ) : (
              <div className="category-item">
                <div className="category-name">No recent transactions</div>
                <div className="category-amount">-</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;